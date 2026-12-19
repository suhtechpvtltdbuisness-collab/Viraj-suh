# Viraj Jewellers — Admin Panel

Manage website enquiries, content, business details and gold rates.

## Run locally

```bash
cd admin
npm install
cp .env.local.example .env.local   # then fill in the values
npm run dev                        # http://localhost:3001
```

Start `backend/` first: the admin and the website reach the database only through it.
`ADMIN_API_KEY` must match the one in `backend/.env`.

Without `ADMIN_API_KEY` the panel runs in demo mode: it opens without a login,
shows empty data and saves nothing. No backend is needed for that.

## How changes reach the website

- The backend saves content in the `sitecontents` collection and image URLs in
  `media` (the files go to the `VirajImages` folder on ImageKit). The website picks changes up within about a minute (gold rates: up to 5 minutes).
- Until something is saved, and if the backend is unreachable, the website shows
  the defaults in `../website/shared/content.ts` and the text written in its pages.
- "Website text and Photos" lists the text and pictures written in the website code
  (`../website/shared/page-text.json`). A new string in the code needs `<T>…</T>`
  around it and an entry in that file to become editable.
- `npm run seed-content` in `backend/` copies all website content into the database.
  It only adds what is missing, so admin edits are kept. Run it after adding new text.
- "Restore original" saves the built-in content again.

## Deploy (Vercel)

Create a second project from the same repository with **Root Directory** set to
`admin` (keep "include files outside the root directory" on), and add the
variables from `.env.local.example`.

Deploy `backend/` as its own project too (Root Directory `backend`, variables from
`backend/.env.example`). Then set `BACKEND_URL` to its address in the website and admin
projects. The website's Root Directory is `website`.
