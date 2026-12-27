# Vocarow

A simple flashcard app for languages, interview prep, exams, or anything else you want to remember, on desktop and mobile.

![Vocarow home page with an interactive demo flashcard](docs/images/home.png)

## Why I built it

I wanted a simple flashcard app for language learning and other study, so I built one.

## Features

- **Books and words**: group words into books. Each word has a front, a back, and an optional memo.
- **Flashcards**: flip, shuffle, and mark the words you know, then review only the ones you are still learning.
- **Keyboard control**: press Space to flip a card and the arrow keys to move between cards.
- **Read aloud**: hear cards through the browser's speech synthesis, with separate settings for the front and the back.
- **Archive**: set aside words you no longer need to study.
- **Dark mode**: follows the device setting until you choose a theme.
- **Installable**: add it to your home screen as a PWA.

## Tech stack

- [Next.js](https://nextjs.org) (App Router, Server Actions), React, and TypeScript
- [Supabase](https://supabase.com) for authentication and PostgreSQL with Row Level Security
- Tailwind CSS, Radix UI, and Zod

## Engineering highlights

- **Data access is checked twice.** Server Actions verify the signed-in user and ownership, and [Row Level Security policies](docs/sql/v0.0.1.sql) enforce the same rule in the database.
- **Supabase is only called from the server.** Pages and Server Actions handle all reads and writes, and Zod validates form input before it reaches the database.
- **Marking a card feels instant.** [Flashcards](frontend/app/books/%5BbookId%5D/flashcards/components/flashcards.tsx) update optimistically and move on without waiting for the server.
- **Speech works around iOS Safari's limits.** [The speech module](frontend/lib/speech.ts) unlocks audio on the first gesture, spaces out restarts that iOS would drop, and picks a Japanese or English voice from the text.
- **Dark mode does not flash on load.** [A small script](frontend/lib/theme.ts) applies the theme before the first paint and keeps open tabs in sync.

## Getting started

You need Node.js 20.9 or later and a Supabase project.

### 1. Set up the database

In the Supabase SQL Editor, run every file in [docs/sql](docs/sql) in version order, starting with `v0.0.1.sql`.

### 2. Set the environment variables

```bash
cd frontend
cp .env.example .env.local
```

Fill in `.env.local` with the values from your Supabase project:

| Variable                               | Value                    |
| -------------------------------------- | ------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`             | Project URL              |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable (public) key |

### 3. Set up sign-up

In the Supabase Authentication settings, allow new users to sign up and turn off **Confirm email**. The app signs new users in right away and has no email confirmation step.

To turn sign-up off, disable it in the Supabase Authentication settings and set `IS_SIGN_UP_ENABLED` to `false` in [frontend/app/auth/const.ts](frontend/app/auth/const.ts).

### 4. Start the app

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Development

Run these in `frontend`:

| Command                | Description                  |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Start the development server |
| `npm run build`        | Build for production         |
| `npm run start`        | Serve the production build   |
| `npm run lint`         | Run ESLint                   |
| `npm run format`       | Check formatting             |
| `npm run format:write` | Fix formatting               |

After changing the database schema, regenerate the types:

```bash
npx supabase login
npx supabase gen types typescript --project-id <your-project-id> > ./types/database.ts
```

## Project structure

```text
docs/sql/      Database schema, one file per version
frontend/
  app/         Pages, Server Actions, and page components
  components/  Shared UI components
  lib/         Supabase clients, validation schemas, and helpers
  types/       Shared types
```

## Future work

- Email confirmation on sign-up
- Password reset by email
