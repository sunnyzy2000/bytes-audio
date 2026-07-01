# Bytes Audio

Bytes Audio is a premium AI voice agent platform for building receptionist and companion experiences with real-time voice pipelines, telephony integrations, and a polished dashboard experience.

## Local-first setup

This project is designed to work locally first, without requiring paid services up front.

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Copy the example env file and adjust values as needed:

```bash
cp .env.example .env.local
```

The default configuration uses a local SQLite database:

```env
DATABASE_URL="file:./dev.db"
```

### 3. Initialize the local database

```bash
npm run db:generate
npm run db:migrate
```

### 4. Start the app

```bash
npm run dev
```

Then open http://localhost:3001.

### 5. Optional verification

```bash
npm run test
npm run build
```

## What is included

- Marketing homepage with a premium dark UI
- Dashboard shell with agent and call management views
- Agent builder flow scaffold
- Local-only authentication for a signed-in workspace experience
- Local persistence with Prisma + SQLite
- API route scaffolding for agents, calls, numbers, analytics, and webhooks

## Free-first architecture notes

- Authentication is currently browser-local and does not depend on a hosted provider.
- Data is stored in a local SQLite database by default.
- Paid integrations such as Twilio, Deepgram, or ElevenLabs can be added later without changing the core app flow.

## Next steps

- Connect real voice providers when you are ready.
- Add richer call workflows and analytics.
- Expand the local dashboard into a fuller production-ready control center.
