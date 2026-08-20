# LoL Coaching Assistant (RAG Chatbot)

A retrieval-augmented (RAG) support assistant that answers questions about a coach's services using *only* their own information, and honestly says "I don't have that information" when a question falls outside its knowledge base, routing serious inquiries toward booking instead.

**Live demo:** [reptile-coaching-demo-one.vercel.app](https://reptile-coaching-demo-one.vercel.app/)

## The problem it solves

Coaches who take bookings through DMs answer the same questions over and over: rates, ranks they coach, availability, how sessions work. That repetition costs them time and loses leads when replies are slow. A generic chatbot can't be trusted for this because it hallucinates, inventing a price or policy is a real liability. This project demonstrates a grounded approach: the assistant retrieves relevant passages from the coach's own info and answers strictly from them, refusing to guess, and points serious inquiries to a booking link.

## How it works

1. **Document ingestion:** The coach's info is split into semantically coherent chunks on a deliberate separator (so sentences aren't cut mid-thought).
2. **Embedding:** Each chunk is converted into a vector using OpenAI's `text-embedding-3-small` model, capturing its meaning numerically.
3. **Retrieval:** When a user asks a question, it's embedded with the same model and compared against every chunk using cosine similarity. The most relevant chunks are selected.
4. **Grounding guardrail:** A similarity threshold filters out irrelevant matches. If nothing clears the bar, the bot declines rather than guessing. When chunks do clear it, they're injected into the system prompt with instructions to answer only from them.
5. **Generation:** The model composes a natural-language answer from the retrieved context and streams it to the user.

This means the bot understands *intent*, not just keywords. Asking "can you help me climb out of gold?" correctly matches the coaching and rank information, even when worded nothing like the source text.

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