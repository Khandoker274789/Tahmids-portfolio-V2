# Tahmid Khandoker — Portfolio

## Live website
https://khandoker274789.github.io/Tahmids-portfolio-V2/

## Start (3 steps)
1. Install Node.js (version 18 or newer) from nodejs.org
2. In this folder run:  `npm install`
3. Then run:  `npm run dev`   → open http://localhost:5173

## Where is everything?
- `src/data.js`          → ALL your text (name, intro, skills). Edit here first.
- `src/styles.css`       → colors and animations
- `src/components/`      → one small file per section (Navbar, BookHero, About, Skills, Contact…)
- `server/index.js`      → sends the contact form to Telegram
- `.env`                 → secret bot token + chat ID (never share this file)

## Telegram
Open your bot in Telegram and press START once, otherwise it cannot message you.
If you change `.env`, stop the server (Ctrl+C) and run `npm run dev` again.

## Deploy the contact API
GitHub Pages hosts only the static website. Deploy the Express API separately using
[Render](https://render.com/) and the `render.yaml` Blueprint in this repository.
Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as private environment variables
when Render prompts for them; do not commit them to the repository.

After the Render service is live, copy its service URL and add a repository variable
named `CONTACT_API_URL` under **Settings → Secrets and variables → Actions → Variables**.
Use only the service origin (for example, `https://your-service.onrender.com`), without
`/api/contact`. The Pages workflow will use it on its next run. Until this variable is
set and Pages redeploys, the hosted contact form cannot send messages.

## Publish
`npm run build` then `npm start` (server + website on one address).
