# CampaignIQ - AI Crowdfunding Advisor

Full-stack college project built with Next.js 14, Tailwind CSS, Prisma, SQLite, and the Groq API.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```bash
DATABASE_URL="postgresql://..."
GROQ_API_KEY="your_groq_api_key_here"
```

3. Create the local database:

```bash
npx prisma migrate dev
```

4. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Pages

- `/` - Landing page
- `/how-it-works` - Step-by-step campaign workflow
- `/chat` - AI campaign advisor chat
- `/about` - Project and founders page

## API

- `POST /api/chat` - Sends a message to Groq and stores the conversation
- `GET /api/sessions` - Lists chat sessions
- `POST /api/sessions` - Creates a chat session
- `GET /api/sessions/[id]` - Loads a session with messages

## Deployment Notes

- The app now uses Prisma for users, sessions, and messages.
- Vercel deployment requires a persistent hosted database. A local SQLite file is fine for development, but not for production chat/auth data.
- Set `DATABASE_URL` and `GROQ_API_KEY` in Vercel before deploying.
- The production build runs `prisma db push && next build`, so Prisma will sync the schema to the configured database during the build.
