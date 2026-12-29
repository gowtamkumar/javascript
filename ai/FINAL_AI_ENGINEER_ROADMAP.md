# 🚀 AI Engineer Master Roadmap (JavaScript / TypeScript)

> **একটি মাত্র ফাইনাল ডক:** শূন্য থেকে একজন প্রোডাকশন-রেডি **Full-Stack JS/TS AI Engineer → AI Agent Engineer → AI Systems / SaaS Architect** হওয়ার সহজ, গোছানো ও গভীর (Deeply Researched) স্টাডি ও এক্সিকিউশন প্ল্যান।

---

## 🧭 ১. বিগ পিকচার: পুরো AI ইঞ্জিনিয়ারিং আসলে কী?

একজন JS/TS ডেভেলপার হিসেবে আপনাকে PhD-লেভেলের ম্যাথ বা মডেল ট্রেইনিং শিখতে হবে না। আপনার কাজ হলো **বিদ্যমান শক্তিশালী LLM-গুলোর সাথে ডেটা, টুলস, সিকিউরিটি ও সফটওয়্যার আর্কিটেকচার যুক্ত করে বাস্তব প্রোডাক্ট বানানো।**

```text
User / Frontend (Next.js / React + SSE / WebSocket Streaming UI)
       │
       ▼
AI Gateway & Guardrails (Auth, RBAC, Prompt Injection Defense, Rate Limit, Redis Cache)
       │
       ├──► RAG Layer (Chunking → Embeddings → PostgreSQL pgvector → Hybrid Search + Rerank)
       │
       ├──► Agent Layer (LangGraph.js: Planning → Tool Calling → Memory → Human Approval)
       │
       ├──► Protocol & Tools (MCP Server, ERP DBs, External APIs)
       │
       └──► Observability & Evals (Langfuse Tracing, Cost Tracking, Automated LLM-as-a-Judge)
```

### আপনার ক্যারিয়ার ও টেক স্ট্যাক
- **ক্যারিয়ার ট্র্যাক:** `AI Application Engineer` → `AI Agent Engineer` → `AI Systems / SaaS Architect`
- **JS/TS দিয়ে ১০০% সম্ভব:** OpenAI/Gemini SDK, LangChain.js, LangGraph.js, MCP SDK, `pgvector`, Transformers.js—সবই JS/TS-এ প্রোডাকশন-রেডি। *(Python শুধু তখনই লাগবে যদি মডেল Train/Fine-tune করেন বা Python ব্যাকএন্ড টিমে কাজ করেন।)*
- **আপনার মূল সুবিধা (Competitive Advantage):** আপনি ইতোমধ্যে Multi-tenant SaaS, ERP workflows, Compliance ও Complex business logic বোঝেন। সাধারণ টিউটোরিয়াল-সর্বস্ব ডেভেলপারদের চেয়ে এটাই আপনাকে অনেক এগিয়ে রাখবে।
- **শুরুতে যা এড়িয়ে চলবেন:** Advanced math, Scratch থেকে মডেল বানানো, Deep research papers, Custom LLM training।

---

## ⚡ ২. প্রথম ৭ দিনের Quick-Start Sprint (আজই শুরু করুন)

সব পড়ার আগে প্রথম সপ্তাহেই হাতে-কলমে নিচের ৪টি কাজ করে ফ্লো-টা বুঝে নিন:
- **Day 1–2:** Node.js + Gemini/OpenAI SDK দিয়ে একটি সিম্পল AI Chatbot বানান।
- **Day 3–4:** এতে **Streaming**, **Conversation Memory**, এবং **Zod Structured Output** যোগ করুন।
- **Day 5–6:** **Embeddings**, **`pgvector`**, এবং **Basic RAG** চালিয়ে দেখুন।
- **Day 7:** একটি ছোট **PDF/Doc Q&A** স্ক্রিপ্ট চালিয়ে টেস্ট করুন।

---

## 🗓️ ৩. ৬ মাসের Step-by-Step স্টাডি ও এক্সিকিউশন প্ল্যান

*(সপ্তাহে ৫ দিন ২ ঘণ্টা করে স্টাডি + ১ দিন ৩–৪ ঘণ্টা মিনি প্রজেক্ট + ১ দিন রিভিউ ও GitHub পুশ)*

---

### 🩵 Month 1: LLM Foundations, Prompting, SDKs & Local AI

**লক্ষ্য:** LLM কীভাবে কাজ করে তা বোঝা, নির্ভরযোগ্য JSON আউটপুট নেওয়া, Streaming Chat UI বানানো এবং লোকাল মডেল চালানো।

- **সপ্তাহ ১ — Core Concepts & Prompt Engineering:**
  - *শিখবেন:* Tokens, Context Window, Temperature, Top-P, Roles (`system`, `user`, `assistant`), Zero-shot, Few-shot, Chain-of-Thought (CoT), Delimiter isolation।
  - *প্র্যাকটিস:* `ai/generative-ai/01-prompt-engineering/` (`README.md`, `demo-prompt.js`)
- **সপ্তাহ ২ — Official SDKs & Structured Data:**
  - *শিখবেন:* `openai` ও `@google/generative-ai` দিয়ে Text, Streaming, Chat session, Multimodal (Image/Text)। `zod` দিয়ে ১০০% ভ্যালিড JSON এক্সট্রাকশন।
  - *প্র্যাকটিস:* `ai/generative-ai/02-official-sdks/` (`01` থেকে `05` সব ফাইল)
- **সপ্তাহ ৩ — Streaming APIs (SSE / WebSockets) & Async Pipelines:**
  - *শিখবেন:* Node.js/NestJS/Fastify-তে Server-Sent Events (SSE) ও WebSocket দিয়ে রিয়েল-টাইম AI টোকেন স্ট্রিমিং এবং ফ্রন্টএন্ডে `fetch` ReadableStream হ্যান্ডলিং।
- **সপ্তাহ ৪ — Local LLMs (Ollama):**
  - *শিখবেন:* Docker দিয়ে Ollama + Open WebUI চালানো (`qwen2.5-coder`, `deepseek-coder`, `llama3`, `gemma`), VRAM ও Quantization-এর বেসিক।
  - *প্র্যাকটিস:* `ai/ollama-ai/` (`docker-compose.yml`, `README.md`)

#### 🛠️ Month 1 অ্যাপ্লিকেশন এক্সাম্পল
1. **Next.js Streaming AI Chat App:** Cloud (Gemini/OpenAI) ও Local (Ollama) মডেল সুইচিং, Markdown/Code হাইলাইটিং এবং চ্যাট হিস্ট্রি সেভ থাকবে।
2. **Structured Invoice / CV Parser:** অগোছালো টেক্সট বা রিসিট থেকে `zod` স্কিমা অনুযায়ী ক্লিন JSON (`vendor`, `items[]`, `total`, `date`) বের করবে।

---

### 💚 Month 2: Embeddings, Vector DB & Production RAG

**লক্ষ্য:** LLM-এর Context Window সীমাবদ্ধতা কাটিয়ে নিজের প্রাইভেট বা কোম্পানির ডেটা (PDF, Docs, DB) থেকে নির্ভুল উত্তর দেওয়া।

- **সপ্তাহ ১ — Vector Math & Embeddings:**
  - *শিখবেন:* Vector space, Cosine similarity, Dot product, Embedding models (`text-embedding-004`, `text-embedding-3-small`, লোকাল `Transformers.js`)।
  - *প্র্যাকটিস:* `ai/generative-ai/03-embeddings-vector-db/` (`01` থেকে `03`)
- **সপ্তাহ ২ — Document Ingestion & Chunking:**
  - *শিখবেন:* `pdf-parse` / `cheerio` দিয়ে PDF/HTML লোডিং। Recursive Character Splitter, Token-based chunking, Chunk overlap (যেমন 500–1000 tokens + 15% overlap)।
- **সপ্তাহ ৩ — Vector Database (`PostgreSQL + pgvector`):**
  - *শিখবেন:* PostgreSQL + `pgvector` (HNSW index), Metadata filtering (`org_id`, `category`, `date`), এবং **Multi-tenant vector isolation**।
  - *প্র্যাকটিস:* `ai/generative-ai/03-embeddings-vector-db/` (`04-pgvector-schema.sql`, `05-pgvector-node.js`)
- **সপ্তাহ ৪ — Vanilla RAG → LangChain.js → Advanced RAG:**
  - *শিখবেন:* Vanilla RAG, LangChain.js (`LCEL`), **Hybrid Search** (Postgres Full-Text + Vector Search), **Re-ranking** (Cohere/Cross-encoder), এবং **HyDE**।
  - *প্র্যাকটিস:* `ai/generative-ai/04-rag/` (`01` থেকে `03`)

#### 🛠️ Month 2 অ্যাপ্লিকেশন এক্সাম্পল
1. **Multi-Tenant "Chat with Your Docs" (Next.js + PostgreSQL `pgvector`):** PDF আপলোড → Chunk & Embed → প্রশ্ন করলে উত্তর + **Citation (ফাইল ও পেজ নম্বর)** দেখাবে।
2. **Semantic E-Commerce / Inventory Search:** ন্যাচারাল ল্যাঙ্গুয়েজ সার্চ + Metadata ফিল্টার (`price`, `in_stock`)।

---

### 💙 Month 3: AI Agents, LangGraph.js, MCP & Automation

**লক্ষ্য:** AI-কে দিয়ে শুধু কথা না বলিয়ে নিজে পরিকল্পনা করে টুল কল করে বাস্তব কাজ করানো।

- **সপ্তাহ ১ — Tool Calling & ReAct Agent:**
  - *শিখবেন:* Function/Tool calling, JSON schema parameters, Tool error recovery, এবং `Think → Act → Observe → Repeat` লুপ।
  - *প্র্যাকটিস:* `ai/generative-ai/05-ai-agents/` (`01-function-calling.js`, `02-react-agent.js`)
- **সপ্তাহ ২ — LangGraph.js (Stateful Agents):**
  - *শিখবেন:* `@langchain/langgraph` দিয়ে `State`, `Nodes`, `Edges`, `Conditional Routing`, এবং Postgres **Checkpointing** (মাঝপথে থেমে পরে রিজিউম করা)।
- **সপ্তাহ ৩ — Multi-Agent & Human-in-the-Loop (HITL):**
  - *শিখবেন:* Supervisor-Worker আর্কিটেকচার এবং সেন্সিটিভ অ্যাকশনের আগে (ইমেইল/পেমেন্ট/DB আপডেট) মানুষের অ্যাপ্রুভাল নেওয়া। *(বিকল্প হিসেবে `Mastra` বা `CrewAI` ধারণা রাখা)*
- **সপ্তাহ ৪ — MCP (Model Context Protocol):**
  - *শিখবেন:* `@modelcontextprotocol/sdk` দিয়ে TypeScript MCP Server (Tools + Resources + Prompts) তৈরি করে যেকোনো AI Agent বা Client-এর সাথে কানেক্ট করা।
  - *প্র্যাকটিস:* `ai/mcp/weather/src/index.ts`

#### 🛠️ Month 3 অ্যাপ্লিকেশন এক্সাম্পল
1. **Autonomous Research Agent (LangGraph.js):** টপিক দিলে ওয়েব সার্চ করবে → ড্রাফট লিখবে → Critic নোড ভুল ধরলে নিজেই সংশোধন করে ফাইনাল রিপোর্ট দেবে।
2. **Customer Support Agent with Human Approval:** FAQ নিজে উত্তর দেবে, কিন্তু রিফান্ড চাইলে গ্রাফ পজ হয়ে অ্যাডমিনের অ্যাপ্রুভাল চাইবে।
3. **Custom ERP MCP Server (`TypeScript`):** ডাটাবেজ থেকে `get_pending_invoices` ও `create_incident_report` টুল এক্সপোজ করবে।

---

### 🧡 Month 4: AI Evaluation & Enterprise Security

**লক্ষ্য:** প্রোটোটাইপকে প্রোডাকশন-নির্ভরযোগ্য করা—অ্যাকুরেসি মাপা, হ্যালুসিনেশন কমানো এবং সিকিউরিটি নিশ্চিত করা।

- **সপ্তাহ ১–২ — AI Evaluation (Evals):**
  - *শিখবেন:* Golden Dataset (৫০–১০০টি টেস্ট কেস) তৈরি, **LLM-as-a-Judge** (Faithfulness, Answer Relevance, Context Precision স্কোরিং), এবং Prompt/Model পরিবর্তনের আগে Regression Testing।
- **সপ্তাহ ৩–৪ — AI Security, Permissions & Guardrails:**
  - *শিখবেন:* Direct/Indirect Prompt Injection ডিফেন্স, PII মাস্কিং, Output Zod validation, **RBAC (Role-Based Access Control)** ও **AI Audit Logs**।
  - *প্র্যাকটিস:* `ai/generative-ai/05-ai-agents/03-ai-security-guardrails.js`

#### 🛠️ Month 4 অ্যাপ্লিকেশন এক্সাম্পল
1. **Automated RAG Eval Runner (`eval.ts`):** ৫০টি টেস্ট প্রশ্নে RAG চালিয়ে Accuracy ও Hallucination রিপোর্ট তৈরি করবে।
2. **AI Guardrail & RBAC Middleware (NestJS/Fastify):** ইনপুটে Prompt Injection ও PII চেক করবে, ইউজারের রোল অনুযায়ী টুল পারমিশন দেবে এবং Audit Log সেভ করবে।

---

### 💜 Month 5: Production Infra, Observability, Cost & Edge AI

**লক্ষ্য:** সিনিয়র AI ইঞ্জিনিয়ারের মতো স্কেলিং, খরচ নিয়ন্ত্রণ, মনিটরিং এবং লো-ল্যাটেন্সি ইনফ্রাস্ট্রাকচার তৈরি করা।

- **সপ্তাহ ১ — Observability & Tracing:**
  - *শিখবেন:* **Langfuse** (বা LangSmith / Helicone) ইন্টিগ্রেট করে প্রতিটি LLM কলের Latency, Token usage ও ডলার খরচ ট্র্যাক করা।
- **সপ্তাহ ২ — Caching, Routing & Queues:**
  - *শিখবেন:* **Redis Semantic Caching** (একই ধরনের প্রশ্নে জিরো LLM খরচ), Model Routing (সহজ কাজে ছোট মডেল, কঠিন কাজে বড় মডেল), BullMQ দিয়ে ব্যাকগ্রাউন্ড PDF প্রসেসিং।
- **সপ্তাহ ৩ — Self-Hosted & GPU Infra:**
  - *শিখবেন:* Docker, GPU servers, CUDA basics, **vLLM** (হাই-থ্রুপুট ইনফারেন্স), Kubernetes basics ও AI Gateway load balancing।
- **সপ্তাহ ৪ — Edge AI & Browser Models:**
  - *শিখবেন:* `Transformers.js`, ONNX Runtime Web, WebGPU দিয়ে ব্রাউজার বা Cloudflare Workers / Vercel Edge-এ মডেল চালানো।

#### 🛠️ Month 5 অ্যাপ্লিকেশন এক্সাম্পল
1. **Production AI Gateway (Fastify/NestJS + Redis + Langfuse):** Semantic Cache চেক করবে → Rate limit করবে → Cloud API ডাউন হলে Local Ollama-তে fallback করবে → Langfuse-এ ট্রেস পাঠাবে।

---

### 🏆 Month 6: Flagship Capstone Projects & Job / SaaS Readiness

**লক্ষ্য:** সব স্কিল একসাথে করে ২টি পূর্ণাঙ্গ, লাইভ ডিপ্লয় করা এন্টারপ্রাইজ-গ্রেড প্রজেক্ট তৈরি করা।

#### 🚀 Capstone 1: **AI ERP Assistant / AssureOps Copilot** *(সবচেয়ে হাই-ভ্যালু)*
- **স্ট্যাক:** Next.js + TypeScript + NestJS/Fastify + PostgreSQL (`pgvector`) + Redis + Official SDKs + LangGraph.js + Langfuse + Docker।
- **ফিচার:**
  - Multi-tenant RAG (`org_id` + RBAC)
  - Natural language commands: *"Create incident report"*, *"Generate compliance audit"*, *"Summarize participant notes"*, *"Find missing compliance evidence"*
  - Human-in-the-loop approval + Full AI Audit Logs + Eval Suite।

#### 🚀 Capstone 2: **Enterprise Multi-Agent Workflow Platform**
- **স্ট্যাক:** LangGraph.js + Custom MCP Servers + Ollama/Gemini + Langfuse।
- **ফিচার:** Supervisor-Worker প্যাটার্নে `Planner`, `Compliance`, `Audit`, `HR`, `Billing` এজেন্টদের কোলাবোরেশন, Checkpointing এবং Automated Evals।

---

## 🎯 ৪. ERP ও SaaS প্রোডাক্টের প্রায়োরিটি ম্যাট্রিক্স

যদি বাস্তব প্রোডাক্টে AI বসাতে চান, তবে এই অর্ডারে ইমপ্লিমেন্ট করুন:

1. **🔴 TOP PRIORITY:** Function Calling, RAG (`pgvector`), Multi-tenant Isolation, AI Permissions (RBAC), AI Workflows, AI Audit Logs।
2. **🟡 SECOND PRIORITY:** Multi-Agent Systems (LangGraph), Semantic Search, OCR, AI Copilot UI (SSE/WebSocket Streaming)।
3. **🟢 THIRD PRIORITY:** Fine-tuning, Custom Models, Advanced vLLM / GPU Infrastructure।

---

## 📚 ৫. নির্ভরযোগ্য ফ্রি রিসোর্স

- **Docs:** [OpenAI Docs](https://platform.openai.com/docs) | [Anthropic Docs](https://docs.anthropic.com) | [LangChain JS](https://js.langchain.com/docs/introduction/) | [LangGraph JS](https://langchain-ai.github.io/langgraphjs/) | [MCP Docs](https://modelcontextprotocol.io) | [Cloudflare MCP](https://developers.cloudflare.com/labs/mcp/) | [Ollama](https://ollama.com) | [pgvector](https://github.com/pgvector/pgvector) | [Langfuse](https://langfuse.com)
- **YouTube:** Fireship, CodeWithAntonio, NetworkChuck, freeCodeCamp

---

## ✅ ৬. ফাইনাল জব-রেডি চেকলিস্ট

- [ ] Official SDK (OpenAI/Gemini), Zod ও SSE/WebSocket দিয়ে Streaming এবং Structured JSON অ্যাপ বানাতে পারি।
- [ ] `pgvector` দিয়ে Multi-tenant, Hybrid Search ও Re-ranking সহ Production RAG বানাতে পারি।
- [ ] LangGraph.js দিয়ে Stateful, Tool-calling এবং Human-in-the-loop Multi-Agent সিস্টেম বানাতে পারি।
- [ ] TypeScript-এ Custom MCP Server তৈরি করে এজেন্টের সাথে কানেক্ট করতে পারি।
- [ ] Automated Eval (LLM-as-a-Judge), Prompt Injection Guardrails, Redis Semantic Caching ও Langfuse Tracing ইমপ্লিমেন্ট করতে পারি।
- [ ] GitHub-এ অন্তত ২টি লাইভ ডিপ্লয় করা End-to-End AI প্রজেক্ট আছে।
