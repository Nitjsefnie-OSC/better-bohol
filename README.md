# Better Bohol

A small starter for a public information website: React and Vite for the pages,
Express for the API, PostgreSQL for the data, and Vercel for hosting.

## Start

You need Node.js 24.

```
npm install
npm run dev
```

Open http://localhost:3000. The site works without a database; news stays
unavailable until you connect one.

## Connect a database

1. Copy `.env.example` to `.env` and fill in `DATABASE_URL`.
   For Supabase, also add its certificate as `DATABASE_SSL_CA`.
2. Run `npm run db:migrate`.

To change the database later, add a new numbered file to
`database/migrations` and run the command again. Never edit a file that has
already been applied.

There is no admin screen yet, so articles are added directly in the database.
An article is public once `published_at` is set and has passed.

## Where things are

| Path | What it holds |
|---|---|
| `src/site.js` | Site name, tagline, email and menu |
| `src/data/services.js` | Sample services to replace |
| `src/pages` | One file per page |
| `src/components` | Shared parts such as the header and cards |
| `src/index.css` | Colours and styles |
| `server/app.js` | API routes |
| `server/database.js` | Database connection |
| `database/migrations` | Database changes, in order |

To add a page, create it in `src/pages`, add its route in `src/App.jsx`, and
add it to the menu in `src/site.js`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site while you work |
| `npm run build` | Builds the pages for release |
| `npm start` | Runs the built site |
| `npm run lint` | Checks the code for mistakes |
| `npm run db:migrate` | Applies new database changes |

## Deploy to Vercel

Import the repository in Vercel, add `DATABASE_URL` and `DATABASE_SSL_CA` as
environment variables, and deploy. On Vercel, use your database's pooled
connection string.

## Before going public

- Replace the sample services and fill in the contact email.
- Add sign-in before building any admin screen.
- Say clearly on the site who runs it.
