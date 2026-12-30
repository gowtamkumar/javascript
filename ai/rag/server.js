import { stdin, stdout } from "process";
import rl from "readline/promises";
import getLLmResponse from "./llm.js";
import { getVectorStore } from "./pg-vector.js";

export async function main() {
  // user input
  const readline = rl.createInterface({
    input: stdin,
    output: stdout,
  });

  const vectorStore = await getVectorStore();
  const chatHistory = [];
  try {
    while (true) {
      const userInput = await readline.question("Enter your Message");
      // ১. pgvector থেকে প্রশ্নের সাথে সবচেয়ে মিল থাকা ৪টি chunk খুঁজে আনা
      const relevantDocs = await vectorStore.similaritySearch(userInput, 4);

      // ২. পাওয়া chunk-গুলোকে একসাথে context হিসেবে সাজানো
      const context = relevantDocs.map((doc) => doc.pageContent).join("\n\n");
      // ৩. context সহ LLM-এ পাঠানো ও উত্তর stream করা
      const response = await getLLmResponse(userInput, context);

      let fullAnswer = "";
      for await (const chunk of response) {
        // stdout.write(chunk.content);
        fullAnswer += chunk.content;
      }
      chatHistory.push(
        {
          role: "user",
          content: userInput,
        },
        { role: "assistant", content: fullAnswer },
      );

      console.log("chatHistory", chatHistory);

      stdout.write("\n");
    }
  } finally {
    readline.close();
    await vectorStore.end();
  }
}

// main().catch(console.error);
