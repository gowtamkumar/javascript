import { PGVectorStore } from "@langchain/community/vectorstores/pgvector";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import dotenv from "dotenv";

dotenv.config();
// ১. Google-এর Embedding মডেল সেটআপ (টেক্সটকে ভেক্টরে রূপান্তর করার জন্য)
const embedding = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001",
  apiKey: process.env.GEMINI_API_KEY,
});
// ২. pgvector ডাটাবেস কানেকশন ও টেবিল কনফিগারেশন
const config = {
  postgresConnectionOptions: {
    connectionString: process.env.DATABASE_URL,
  },
  tableName: "rag_documents",
  columns: {
    idColumnName: "id",
    vectorColumnName: "vector",
    contentColumnName: "content",
    metadataColumnName: "metadata",
  },
  distanceStrategy: "cosine",
};
// ৩. Vector Store তৈরি ও এক্সপোর্ট করা
export async function getVectorStore() {
  const vectorStore = await PGVectorStore.initialize(embedding, config);
  return vectorStore;
}
