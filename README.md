# PL Predictions

Tracks a group's pre-season Premier League table predictions against the live
table, scored by how far each predicted position is from where the team
actually sits (lower is better, 0 is a perfect prediction). Public, read-only
— predictions are seeded once via a script rather than entered through the UI.

## Stack

- Next.js (App Router) + TypeScript + Tailwind, hosted on Vercel
- Postgres via the [Neon](https://vercel.com/marketplace/neon) Vercel
  integration, storing just two small tables: `friends` and `predictions`
- Live standings from [football-data.org](https://www.football-data.org/), fetched
  server-side and cached for 10 minutes

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env template and fill in the two values:

   ```bash
   cp .env.local.example .env.local
   ```

   - `FOOTBALL_DATA_API_KEY` — free key from
     [football-data.org/client/register](https://www.football-data.org/client/register)
   - `DATABASE_URL` — a Postgres connection string. Easiest path: create a
     free [Neon](https://neon.tech) project and copy its connection string,
     or add the Neon integration to your Vercel project (see below) and copy
     the value from the Vercel dashboard's `.env.local` tab.

3. See which exact team names to use for predictions (football-data.org's
   naming, e.g. `"Arsenal FC"`, doesn't always match common usage):

   ```bash
   npm run list-teams
   ```

4. Create `data/predictions.json` (gitignored) from the example, filling in
   each friend's full predicted 1–20 order using the team names from step 3:

   ```bash
   cp data/predictions.example.json data/predictions.json
   ```

5. Seed the database:

   ```bash
   npm run seed
   ```

   Re-run this any time predictions.json changes — it upserts friends and
   replaces their predictions.

6. Run the app:

   ```bash
   npm run dev
   ```

## Deploying to Vercel

1. Push this repo to GitHub and import it into Vercel.
2. In the Vercel project, go to **Storage** → add the **Neon** integration to
   provision a Postgres database. This sets `DATABASE_URL` automatically.
3. Add `FOOTBALL_DATA_API_KEY` under **Settings → Environment Variables**.
4. Seed the production database once, pointing at the same `DATABASE_URL`
   Vercel provisioned (pull it locally with `vercel env pull .env.local`,
   then `npm run seed`).
5. Deploy.

## Notes

- `data/predictions.json` is gitignored since it's just local seed input —
  the database is the source of truth once seeded.
- The standings fetch is revalidated every 60 seconds (`revalidate = 60` in
  `src/app/page.tsx`), well inside football-data.org's free-tier rate limit
  (10 req/min) since it's a shared cache, not a per-visitor fetch.
- Scoring lives in `src/lib/scoring.ts`: for each friend, sum of
  `|predicted position − actual position|` across all predicted teams.
