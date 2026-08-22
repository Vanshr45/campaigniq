# CampaignIQ

AI-powered advisor that helps crowdfunding campaign creators on Indian platforms (Ketto, Milaap, Wishberry) plan and improve their campaigns.

Live demo: https://aichat-six-gamma.vercel.app

## Problem

Crowdfunding creators in India get one shot at their pitch, with no easy way to get feedback on copy, images, or campaign structure before launching. CampaignIQ is a conversational advisor that reviews campaign material and gives specific, actionable suggestions.

## What it does

- Multi-turn conversation with memory, so the advisor keeps context across a full campaign review.
- Accepts campaign images for visual feedback (vision model) and CSVs/text files for data-backed suggestions.
- Saves every conversation so a creator can leave and resume later.
- Basic auth so review history is tied to an account, not a session.

## Decisions and tradeoffs

- Groq (LLaMA 3.1 / LLaMA 4 Scout) over OpenAI: needed fast, cheap inference for a side project with no revenue; traded some quality/ecosystem maturity for cost and speed.
- Next.js App Router + Prisma/PostgreSQL over a lighter no-DB approach: chosen so conversations could persist and be resumed, at the cost of more infra to manage (auth, migrations, hosting a database).
- SQLite for local dev, Postgres in prod: kept local setup dependency-free while still testing against a production-like schema.

## Tech stack

Next.js 14 (App Router), TypeScript, Tailwind CSS, Groq API (LLaMA 3.1 8B + LLaMA 4 Scout 17B vision), PostgreSQL / Prisma 5, bcryptjs, Vercel.

## Status

Working prototype with a live demo. Not load-tested and not intended as financial or legal guidance — treat outputs as a starting point, not a final answer.

## Setup

```
git clone https://github.com/Vanshr45/campaigniq.git
cd campaigniq
npm install
```

Add a `.env` file:

```
GROQ_API_KEY=your_key_here
DATABASE_URL=your_postgres_url
```

```
npx prisma migrate dev
npm run dev
```

## Author

Vansh Rana — github.com/vanshr45 · linkedin.com/in/vansh-rana0429
