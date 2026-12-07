# Setup & Deployment Guide

## 1. Local Development (Next.js App Router)

Ensure **Node.js 18+** is installed on your system:

```bash
cd C:\for-poonam
npm install
npm run dev
```

Open `http://localhost:3000`.

### Typecheck & Production Build Verification

```bash
npm run typecheck
npm run build
npm run start
```

---

## 2. Securing the Admin Studio & Connecting Supabase (Optional)

By default, edits made inside `/admin` save locally in `localStorage` and can be exported as `universe-config.json`.
To enable cloud persistence across devices and server-side passphrase protection:

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the Supabase **SQL Editor** and run the contents of [`supabase/schema.sql`](file:///C:/for-poonam/supabase/schema.sql).
3. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (keep strictly server-side!)
   - `ADMIN_PASSWORD_HASH` — generate a SHA-256 hex hash of your chosen secret passphrase:
     ```bash
     node -e "console.log(require('crypto').createHash('sha256').update('your-private-passphrase').digest('hex'))"
     ```
   - `ADMIN_SESSION_SECRET` — any random 32+ character string.

---

## 3. Deploying to Vercel (Recommended for Next.js)

1. Push the project folder (`app/`, `components/`, `data/`, `lib/`, `types/`, `supabase/`, `package.json`, etc.) to a private GitHub repository.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add the environment variables from `.env.local` in Vercel **Project Settings → Environment Variables**.
4. Click **Deploy**.

---

## 4. Zero-Build Static Deployment (Netlify Drop / GitHub Pages)

If you want to host the single-file browser edition without Node.js:
- Rename or upload `standalone.html` (or `index.html`) directly to **Netlify Drop**, **Cloudflare Pages**, or **GitHub Pages**.
- All animations, all 5 Arcade mini-games, all 6 Quizzes, Gallery, Map, Gift Reveal, Note, Easter Eggs, and Local Admin Studio work purely client-side.
