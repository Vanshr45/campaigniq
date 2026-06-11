# CampaignIQ 🚀

> AI-powered crowdfunding advisor for the Indian market

CampaignIQ is an intelligent chatbot that helps campaign creators on Indian crowdfunding platforms (Ketto, Milaap, Wishberry) analyse, optimise, and launch successful campaigns using LLM-powered insights.

**Live Demo → [aichat-six-gamma.vercel.app](https://aichat-six-gamma.vercel.app)**

## Features

- 🤖 **AI Campaign Advisor** — Multi-turn conversation with context memory
- 👁️ **Vision Pipeline** — Upload campaign images for visual analysis (LLaMA 4 Scout)
- 📁 **File Attachments** — Attach CSVs, JSONs, or text files for data-driven insights
- 🔐 **Authentication** — Secure signup/login with bcrypt password hashing
- 💾 **Session Persistence** — All conversations saved to PostgreSQL, resumable anytime
- 📱 **Responsive UI** — Works on mobile, tablet, and desktop

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Model | Groq API — LLaMA 3.1 8B + LLaMA 4 Scout 17B (vision) |
| Database | PostgreSQL (prod) / SQLite (dev) |
| ORM | Prisma 5 |
| Auth | bcryptjs |
| Deployment | Vercel |

## Getting Started

Clone the repo and install dependencies:

    git clone https://github.com/Vanshr45/campaigniq.git
    cd campaigniq
    npm install

Add environment variables to .env:

    GROQ_API_KEY=your_key_here
    DATABASE_URL=your_postgres_url

Run database migrations and start dev server:

    npx prisma migrate dev
    npm run dev

Open http://localhost:3000

## Author

**Vansh Rana** — B.Tech CSE, Lovely Professional University
GitHub: https://github.com/vanshr45
LinkedIn: https://www.linkedin.com/in/vansh-rana0429

Built as part of a Data Science and AI portfolio. Targeting DS/SWE internships 2026.
