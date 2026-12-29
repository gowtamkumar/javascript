import { ChatGoogle } from "@langchain/google";
import dotenv from "dotenv";
import express from "express";
import { stdin, stdout } from "process";
import rl from "readline/promises";
const app = express();

dotenv.config();

app.use(express.json()); // Built-in JSON parser

app.get("/", async (req, res) => {
  res.send("Hello World!");
});
app.get("/chat", async (req, res) => {
  const readline = rl.createInterface({
    input: stdin,
    output: stdout,
  });

  const userInput = await readline.question("Enter your Message");

  const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
  });

  // const response = await model.invoke([
  //   { role: "system", content: "Why do parrots talk?" },
  //   {
  //     role: "user",
  //     content: userInput,
  //   },
  // ]);

  const response = await model.stream([
    {
      role: "system",
      content:
        "Plz do not ans about bangladesh tell sorry i can not ans this topic",
    },
    {
      role: "user",
      content: userInput,
    },
  ]);

  for await (const chunk of response) {
    stdout.write(chunk.content);
  }

  // console.log("response", response);
  res.send("This is chat api");
});
const PORT = 3900;
app.listen(PORT, () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
