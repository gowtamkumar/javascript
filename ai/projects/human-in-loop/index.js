import { ChatGoogle } from "@langchain/google";
import {
  Command,
  interrupt,
  StateGraph,
  StateSchema,
} from "@langchain/langgraph";
import { PostgresSaver } from "@langchain/langgraph-checkpoint-postgres";
import dotenv from "dotenv";
import express from "express";
import { randomUUID } from "node:crypto";
import z from "zod";
const app = express();
const PORT = process.env.PORT || 3000;
dotenv.config();

// Middleware to parse incoming JSON requests
app.use(express.json());

// db connection
const checkpointer = PostgresSaver.fromConnString(process.env.DATABASE_URL);
await checkpointer.setup();

const llm = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

// custom state
const customState = new StateSchema({
  prompt: z.string(),
  approvalRequires: z.boolean(),
  aiResponse: z.string(),
  approved: z.boolean(),
  result: z.string(),
});

const agent = async (state) => {
  const result = await llm.invoke([
    {
      role: "system",
      content: `
      you are helpfull sssistant. 
      if then user is greeting of asking a normal aquestion,
      response noramal and set approvalRequires to false.
      
      if the request requires a sentive external action, such as sending and email or delting
      file set approvalRequires to true

      return JSON with:
      {
      "response":"your response",
      "approvalRequires": true or false
      }

      `,
    },
    { role: "user", content: state.prompt },
  ]);

  const cleanJson = result.content
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  const parsed = JSON.parse(cleanJson);
  return {
    aiResponse: parsed.response,
    approvalRequires: parsed.approvalRequires,
  };
};
const approvalNode = async (state) => {
  const answer = interrupt({
    message: "Do you approve this action?",
    prompt: state.prompt,
    aiResponse: state.aiResponse,
  });
  return { approved: String(answer).trim().toLowerCase() === "yes" };
};
const actionNode = async (state) => {
  if (state.approved) {
    return {
      result: `approved ${state.aiResponse}`,
    };
  }
  return {
    result: "action reject by human",
  };
};

const shouldContinue = async (state) => {
  if (state.approvalRequires) {
    return "approval";
  }
  return "__end__";
};

const graph = new StateGraph(customState)
  .addNode("agent", agent)
  .addNode("approval", approvalNode)
  .addNode("action", actionNode)
  .addEdge("__start__", "agent")
  .addConditionalEdges("agent", shouldContinue)
  .addEdge("approval", "action")
  .addEdge("action", "__end__")
  .compile({ checkpointer });

// Basic GET route
app.post("/chat", async (req, res) => {
  const { prompt } = req.body;

  const threadId = randomUUID();

  const result = await graph.invoke(
    {
      prompt,
    },
    { configurable: { thread_id: threadId } },
  );
  console.log(result);

  return res.json({
    threadId,
    ai: result.aiResponse,
  });
});

app.post("/chat/resume", async (req, res) => {
  const { threadId, answer } = req.body;

  const result = await graph.invoke(new Command({ resume: String(answer) }), {
    configurable: { thread_id: threadId },
  });

  return res.json({
    threadId,
    ai: result.aiResponse,
  });
});

// Basic GET route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
