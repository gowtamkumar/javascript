import { ChatGoogle } from "@langchain/google";
import dotenv from "dotenv";
dotenv.config();

async function getLLmResponse(prompt) {
  const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await model.stream([
    {
      role: "system",
      content:
        "Plz do not ans about bangladesh tell sorry i can not ans this topic",
    },
    {
      role: "user",
      content: prompt,
    },
  ]);

  return response;
}

export default getLLmResponse;
