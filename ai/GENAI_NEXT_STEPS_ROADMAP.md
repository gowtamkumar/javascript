# Generative AI Learning Roadmap (Next Steps for Node.js Developers)

> **Current Foundation Completed:** LLM Integration (`ChatGoogle`), LangChain, Embeddings (`gemini-embedding-001`), PostgreSQL + `pgvector`, and Basic RAG (`ingest.js`, `server.js`, `llm.js`).

---

## Phase 1: Advanced RAG (Upgrade Your Current Project)

- [ ] **1. Chat History / Conversation Memory**
  - **What:** Store previous user/assistant messages and pass relevant history to the LLM.
  - **Why:** Allows users to ask follow-up questions (e.g., *"Explain that second point in more detail"*).
- [ ] **2. Express API + Streaming (SSE)**
  - **What:** Replace the CLI (`readline`) with an Express HTTP endpoint using Server-Sent Events (SSE).
  - **Why:** Lets web/mobile frontends receive tokens live as they are generated.
- [ ] **3. Metadata Filtering & Score Thresholds**
  - **What:** Filter `pgvector` queries by `metadata` (`source`, `page`, `userId`) and discard low-similarity chunks.
  - **Why:** Prevents unrelated chunks from polluting the LLM context and supports multi-user/multi-document apps.
- [ ] **4. Hybrid Search (Vector + Full-Text)**
  - **What:** Combine `pgvector` semantic search with PostgreSQL Full-Text Search (`tsvector` / `GIN` index).
  - **Why:** Vector search excels at meaning; keyword search excels at exact IDs, function names, and error codes.
- [ ] **5. Better Chunking & Re-ranking**
  - **What:** Experiment with chunk sizes, markdown/code-aware splitters, and re-ranking top results before sending to the LLM.
  - **Why:** Higher retrieval accuracy directly reduces hallucinations.

> **Mini-Project:** Turn your `ai/rag` CLI into an Express API with `/ingest` (upload PDF) and `/chat` (streaming response with source page citations + chat history).

---

## Phase 2: Structured Output & Tool Calling

- [ ] **6. Structured Output (JSON + Zod)**
  - **What:** Force the LLM to return strictly typed JSON matching a `zod` schema instead of free-form text.
  - **Why:** Essential when your backend needs reliable fields (e.g., `{ sentiment, category, actionItems }`) to store in a DB or render UI.
- [ ] **7. Tool / Function Calling**
  - **What:** Define JavaScript tools (e.g., query Postgres, fetch weather/API, send email) that the LLM can decide to invoke with arguments.
  - **Why:** Turns a passive chatbot into an assistant that can take real actions.

> **Mini-Project:** Build a personal expense or task assistant that extracts structured JSON from natural text and saves/queries records in PostgreSQL via tools.

---

## Phase 3: AI Agents & Workflows

- [ ] **8. AI Agents (ReAct Loop)**
  - **What:** Build an agent loop where the model reasons, calls a tool (or RAG), observes the result, and repeats until the task is complete.
  - **Why:** Handles multi-step questions where one search or tool call isn't enough.
- [ ] **9. LangGraph.js**
  - **What:** Build stateful, graph-based agent workflows with branching, loops, retries, and human-in-the-loop approval.
  - **Why:** Gives predictable control over complex multi-step or multi-agent systems in production.

> **Mini-Project:** Build a research/coding assistant that searches your `pgvector` docs, runs a web search if needed, and drafts a verified summary.

---

## Phase 4: MCP & Multimodal AI

- [ ] **10. MCP (Model Context Protocol)**
  - **What:** Build an MCP server exposing your database, files, or APIs as standardized tools/resources.
  - **Why:** Lets any MCP-compatible AI client or agent connect to your tools without custom glue code.
- [ ] **11. Multimodal AI**
  - **What:** Process images, audio, or PDF diagrams/screenshots alongside text.
  - **Why:** Real-world documents and user inputs aren't always plain text.
- [ ] **12. Local Models (Ollama)**
  - **What:** Run open-source LLMs and embedding models locally via Ollama.
  - **Why:** Zero API cost, full data privacy, and no rate limits during development or offline use.

---

## Phase 5: Production, Security & Evaluation

- [ ] **13. Prompt Engineering & Guardrails**
  - **What:** Defend against prompt injection, validate inputs/outputs, and enforce strict system boundaries.
  - **Why:** Keeps user-facing AI safe and on-topic.
- [ ] **14. Observability & Tracing**
  - **What:** Integrate tracing tools (e.g., LangSmith or Langfuse) to inspect latency, token usage, retrieved chunks, and errors.
  - **Why:** You cannot debug or optimize what you cannot see.
- [ ] **15. RAG Evaluation & Caching**
  - **What:** Measure answer faithfulness and retrieval relevance; cache embeddings/responses (e.g., with Redis or Postgres).
  - **Why:** Ensures quality doesn't regress and cuts API latency and cost.

---

## Recommended Order of Focus
1. **Start immediately with:** Phase 1 (`Chat Memory` + `Express Streaming`) and Phase 2 (`Structured Output` + `Tool Calling`).
2. **Next:** Phase 3 (`LangGraph.js`) and Phase 4 (`MCP`).
3. **Before deploying to real users:** Phase 5 (`Guardrails`, `Tracing`, and `Evaluation`).
