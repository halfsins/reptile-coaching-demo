# AI Support Chatbot (RAG)

A retrieval-augmented (RAG) support assistant that answers questions using *only* a defined set of source documents, and honestly says "I don't have that information" when a question falls outside its knowledge base.

**Live demo:** [reptile-coaching-demo-one.vercel.app](https://reptile-coaching-demo-one.vercel.app/)

**Video walkthrough:** [Watch the 60-second demo](https://youtu.be/O61BAD5ng0k)

[![Watch the demo](https://img.youtube.com/vi/O61BAD5ng0k/maxresdefault.jpg)](https://youtu.be/O61BAD5ng0k)

## The problem it solves

Generic chatbots hallucinate. For customer-facing support, that's a liability: a bot that invents a policy or makes up details creates real business risk. This project demonstrates a grounded approach. The assistant retrieves relevant passages from a controlled set of documents and answers strictly from them, refusing to speculate when the answer isn't there, and routing the user to the right place instead.

## How it works

1. **Document ingestion:** Source docs are split into semantically coherent chunks.
2. **Embedding:** Each chunk is converted into a vector using OpenAI's `text-embedding-3-small` model, capturing its meaning numerically.
3. **Retrieval:** When a user asks a question, it's embedded with the same model and compared against every chunk using cosine similarity. The most relevant chunks are selected.
4. **Grounding guardrail:** A similarity threshold filters out irrelevant matches. If nothing clears the bar, the bot declines rather than guessing. The retrieved context is injected into the system prompt with instructions to answer only from it.
5. **Generation:** The model composes a natural-language answer from the retrieved context and streams it to the user.

This means the bot understands *intent*, not just keywords. In the coaching demo, asking "can you help me with my Vayne mechanics?" correctly matches the Champion Mastery service description, even when the question is worded nothing like the source text.

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Vercel AI SDK** for embeddings and streaming
- **OpenAI**: `text-embedding-3-small` (retrieval), GPT-class model (generation)
- **Tailwind CSS** for the interface
- Deployed on **Vercel**

## Running locally

```bash
npm install
# Add your OpenAI API key to .env.local:
# OPENAI_API_KEY=your_key_here
npx tsx scripts/embed-docs.ts   # generate embeddings
npm run dev
```