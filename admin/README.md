# Viraj Jewellers — Admin Panel

Manage website enquiries, content, business details and gold rates.

## Run locally

```bash
cd admin
npm install
cp .env.local.example .env.local   # then fill in the values
npm run dev                        # http://localhost:3001
```

The website (repo root) must have the **same `MONGODB_URI`** in its own
`.env.local`, otherwise it keeps showing the built-in content.

## How changes reach the website

- Saved content is stored in the `sitecontents` collection and picked up by the
  website within about a minute (gold rates: up to 5 minutes).
- Until something is saved, and if the database is unreachable, the website shows
  the defaults in `../shared/content.ts`.
- "Restore original" deletes the saved copy.

## Deploy (Vercel)

Create a second project from the same repository with **Root Directory** set to
`admin` (keep "include files outside the root directory" on), and add the
variables from `.env.local.example`.
