# VM Power Systems website

Next.js, React and TypeScript.

## Run locally (no accounts needed)
    npm install
    npm run dev
Open http://localhost:3000. Verification codes print in the terminal. Data is kept in `.data/`.
Admin: http://localhost:3000/admin with `admin@example.com`.

## Deploy on Vercel
1. Set Framework Preset to Next.js.
2. Storage: add a Postgres (Neon) database and a **private** Blob store with a read-write token.
3. Add `SESSION_SECRET`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_EMAILS` (see `.env.example`).
4. Redeploy. Tables are created automatically.

Not included: SMS verification of the mobile number, GST registry lookup, malware scanning of uploads.
