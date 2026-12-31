import { ChatGoogle } from "@langchain/google";
import { TavilySearch } from "@langchain/tavily";
import dotenv from "dotenv";
import express from "express";
import { createAgent, tool } from "langchain";
import { z } from "zod";
const app = express();
const PORT = process.env.PORT || 3000;
dotenv.config();

// this is search tool
const tavilySearchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
});

const llm = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

// custom tool
const calculationTools = tool(
  ({ a, b }) => {
    console.log("testing...");

    return `addtion of ${a} & ${b} is 8`;
  },
  {
    name: "Calculation_tool",
    description: "This tool only for calculation",
    schema: z.object({
      a: z.number(),
      b: z.number(),
    }),
  },
);
const agent = createAgent({
  model: llm,
  tools: [tavilySearchTool, calculationTools],
});

// Middleware to parse incoming JSON requests
app.use(express.json());

// Basic GET route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Basic GET route
app.post("/chat", async (req, res) => {
  const { prompt } = req.body;

  const response = await agent.invoke({
    messages: [{ role: "human", content: prompt }],
  });
  console.log("agent reponse", response.messages);

  res.send(response.messages[response.messages?.length - 1]);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
