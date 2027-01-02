import { ChatGoogle } from "@langchain/google";
import dotenv from "dotenv";
dotenv.config();

async function getLLmResponse(prompt, context = "") {
  const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await model.stream([
    {
      role: "system",
      content: `You are a helpful assistant. Answer the user's question using ONLY the provided context below. If the answer is not in the context, say "Sorry, I don't have that information."
      Context:
      ${context}`,
    },
    {
      role: "user",
      content: prompt,
    },
  ]);

  return response;
}

export default getLLmResponse;
