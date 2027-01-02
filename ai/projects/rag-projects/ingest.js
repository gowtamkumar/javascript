import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { getVectorStore } from "./pg-vector.js";

async function ingest() {
  // ১. ডকুমেন্ট পড়া (উদাহরণ: আপনার যেকোনো .txt বা .md ফাইলের পাথ দিন)
  // const text = await fs.readFile("./data.txt", "utf-8");
  const pdfLoader = new PDFLoader("PDF-Guide-Node-Andrew-Mead-v3.pdf");

  const docsLoad = await pdfLoader.load();
  // ২. টেক্সটকে ছোট ছোট chunk-এ ভাগ করা
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
  });

  const chunks = await splitter.splitDocuments(docsLoad);

  // ৩. খালি (empty/whitespace) chunk বাদ দেওয়া যাতে empty vector না তৈরি হয়
  const nonEmptyChunks = chunks.filter(
    (doc) => doc.pageContent && doc.pageContent.trim().length > 0,
  );

  // ৪. pgvector-এ সেভ করা (rate-limit এড়াতে ছোট batch-এ এবং একে একে সেভ করা)
  const vectorStore = await getVectorStore();

  // Embedding কাজ করছে কিনা আগে যাচাই করা
  const testVec = await vectorStore.embeddings.embedQuery("test");
  if (!testVec || testVec.length === 0) {
    throw new Error(
      "Embedding model returned an empty vector. Check GEMINI_API_KEY and embedding model name in pg-vector.js.",
    );
  }

  async function embedBatchWithRetry(batch, maxRetries = 5) {
    const texts = batch.map((doc) => doc.pageContent);
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      const vectors = await vectorStore.embeddings.embedDocuments(texts);
      const hasEmpty = vectors.some((v) => !v || v.length === 0);
      if (!hasEmpty) return vectors;

      const waitMs = attempt * 15000; // 15s, 30s, 45s...
      console.log(
        `Rate limit hit. Waiting ${waitMs / 1000}s (retry ${attempt}/${maxRetries})...`,
      );
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
    throw new Error("Failed to embed batch after retries.");
  }

  const batchSize = 20;
  for (let i = 0; i < nonEmptyChunks.length; i += batchSize) {
    const batch = nonEmptyChunks.slice(i, i + batchSize);
    const vectors = await embedBatchWithRetry(batch);
    await vectorStore.addVectors(vectors, batch);
    console.log(
      `Saved ${Math.min(i + batchSize, nonEmptyChunks.length)} / ${nonEmptyChunks.length} chunks`,
    );
    // API rate-limit এড়াতে ছোট বিরতি
    if (i + batchSize < nonEmptyChunks.length) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  console.log(`${nonEmptyChunks.length}টি chunk সফলভাবে pgvector-এ সেভ হয়েছে!`);
  // ৫. ডাটাবেস কানেকশন বন্ধ করা যাতে স্ক্রিপ্ট শেষ হয়
  await vectorStore.end();
}

ingest().catch(console.error);
