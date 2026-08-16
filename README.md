# Websites by Hemanth

A Next.js 14 (App Router) website for **Websites by Hemanth** — "Building websites that build businesses."

Pages: Home, About, Templates (10 style previews), Pricing, Contact (with a working email form), and FAQ.

---

## 1. Run it locally (optional, but good to check first)

You need [Node.js](https://nodejs.org) 18.18+ installed.

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you should see the homepage.

The contact form will show an error until you set up Resend (step 4) — that's expected.

---

## 2. Put it on GitHub

```bash
cd websites-by-hemanth
git init
git add .
git commit -m "Initial site"
```

Then on [github.com](https://github.com), create a new **empty** repository (no README, no .gitignore — you already have those), and run the two commands it shows you, which look like:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## 3. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up / log in (you can sign in with your GitHub account — this is the easiest option).
2. Click **Add New → Project**.
3. Select the GitHub repo you just pushed. Vercel automatically detects it's a Next.js project — you don't need to change any build settings.
4. Before clicking Deploy, add the environment variable from step 4 below (you can also add it later in **Project Settings → Environment Variables** and redeploy).
5. Click **Deploy**. In about a minute you'll get a live URL like `websites-by-hemanth.vercel.app`.
6. To use your own domain later, go to **Project Settings → Domains** and follow Vercel's instructions to connect a domain bought from GoDaddy, Namecheap, etc.

---

## 4. Set up the contact form (Resend)

The contact form on `/contact` sends you an email using [Resend](https://resend.com), a service built for exactly this.

1. Create a free account at [resend.com](https://resend.com) (free tier covers small sites easily).
2. Go to **API Keys** and create a new key.
3. **Locally:** copy `.env.example` to a new file named `.env.local` and paste your key in:
   ```
   RESEND_API_KEY=re_your_real_key_here
   ```
4. **On Vercel:** go to your project → **Settings → Environment Variables** → add:
   - Name: `RESEND_API_KEY`
   - Value: your key
   - Then redeploy (Vercel → Deployments → click the latest one → Redeploy).

### About the "from" address

By default the form sends from `onboarding@resend.dev`, which Resend provides for testing — it works out of the box but can only be used for light usage and always lands in your inbox fine.

For a more professional look (e.g. sending from `contact@websitesbyhemanth.com`), verify your own domain in Resend under **Domains**, then update the `from` field in `app/api/contact/route.ts` to use it.

The form is currently set to deliver every message to **websitesbyhemanth@gmail.com** — change the `TO_EMAIL` constant near the top of `app/api/contact/route.ts` if that ever changes.

---

## Project structure

```
app/
  layout.tsx          Site-wide layout, fonts, nav, footer
  page.tsx             Home
  about/page.tsx        About
  templates/page.tsx     Templates gallery (10 styles)
  templates/[slug]/page.tsx  Individual template live preview
  pricing/page.tsx       Pricing tiers, domains, add-ons
  contact/page.tsx       Contact info + form
  faq/page.tsx          FAQ accordion
  api/contact/route.ts    Handles form submissions via Resend
  icon.svg             Favicon (coding-bracket mark)
components/            Reusable UI (Nav, Footer, Reveal, Accordion, etc.)
lib/templates.ts        Data for the 10 template styles
public/logo.png         Your logo
```

## Editing content

- **Pricing tiers / add-ons:** `app/pricing/page.tsx`
- **FAQ questions:** `app/faq/page.tsx`
- **Template styles:** `lib/templates.ts`
- **Bio / About copy:** `app/about/page.tsx`
- **Colors / fonts:** `tailwind.config.js` and `app/globals.css`

Built with Next.js 14, TypeScript, and Tailwind CSS.
