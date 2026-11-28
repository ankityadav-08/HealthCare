# Home to Home

Home healthcare booking platform. React + Vite, Tailwind, Supabase, Vercel.

## Run locally
```bash
npm install
cp .env.example .env   # fill in values
npm run dev
```

## Deploy (Vercel)
1. Push to GitHub, import the repo in Vercel (framework: Vite).
2. Add the env vars from `.env.example` in Project Settings.
3. `vercel.json` already handles SPA routing.

## Security rule
Only the Supabase **anon** key ever goes in `VITE_*` vars. Never the service-role key.
