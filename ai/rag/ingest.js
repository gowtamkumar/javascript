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

  //  const docs = await splitter.createDocuments(
  //   [text],
  //   [{ source: "data.txt" }], // metadata
  // );
  // ৩. pgvector-এ সেভ করা
  const vectorStore = await getVectorStore();
  await vectorStore.addDocuments(nonEmptyChunks);

  console.log(`${nonEmptyChunks.length}টি chunk সফলভাবে pgvector-এ সেভ হয়েছে!`);
  // ৪. ডাটাবেস কানেকশন বন্ধ করা যাতে স্ক্রিপ্ট শেষ হয়
  await vectorStore.end();
}

ingest().catch(console.error);
