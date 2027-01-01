import { ChatGoogle } from "@langchain/google";
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { PostgresSaver } from "@langchain/langgraph-checkpoint-postgres";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { TavilySearch } from "@langchain/tavily";
import dotenv from "dotenv";
import express from "express";
import { tool } from "langchain";

import { z } from "zod";

const app = express();
const PORT = process.env.PORT || 3000;
dotenv.config();

// Middleware to parse incoming JSON requests
app.use(express.json());

// db connection
const checkpointer = PostgresSaver.fromConnString(process.env.DATABASE_URL);
await checkpointer.setup();
// Memory
// const checkpointer = new MemorySaver();
// this is search tool
const tavilySearchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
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

const tools = [tavilySearchTool, calculationTools];

const llm = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
}).bindTools(tools);

const toolNode = new ToolNode(tools);

const agent = async (state) => {
  const result = await llm.invoke(state.messages);
  return { messages: [result] };
};

const shouldContinue = (state) => {
  if (state.messages[state.messages.length - 1].tool_calls.length > 0) {
    return "tool_node";
  } else {
    return "__end__";
  }
};

const graph = new StateGraph(MessagesAnnotation)
  .addNode("agent", agent)
  .addNode("tool_node", toolNode)
  .addEdge("__start__", "agent")
  .addConditionalEdges("agent", shouldContinue)
  .addEdge("tool_node", "agent")
  .compile({ checkpointer });

// Basic GET route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Basic GET route
app.post("/chat", async (req, res) => {
  const { prompt } = req.body;

  const result = await graph.invoke(
    {
      messages: [{ role: "user", content: prompt }],
    },
    { configurable: { thread_id: "user_Id" } }, // this configurable for memory
  );

  res.send(result.messages[result.messages.length - 1].content);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
