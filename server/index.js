// Telegram contact server: receives the form, sends it to your Telegram.
import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const { TELEGRAM_BOT_TOKEN: TOKEN, TELEGRAM_CHAT_ID: CHAT_ID, PORT = 5000 } = process.env;
const app = express();
app.use(express.json({ limit: '10kb' }));

// Simple spam guard: max 3 messages per minute per visitor
const hits = new Map();
const tooMany = (ip) => {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 3;
};
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

app.post('/api/contact', async (req, res) => {
  const { name = '', email = '', message = '', website = '' } = req.body || {};
  if (website) return res.json({ ok: true }); // hidden field: only bots fill it
  if (tooMany(req.ip)) return res.status(429).json({ ok: false, error: 'Too many messages. Please wait a minute.' });

  const n = String(name).trim(), e = String(email).trim(), m = String(message).trim();
  if (n.length < 2 || n.length > 80) return res.status(400).json({ ok: false, error: 'Please enter your name.' });
  if (!/^\S+@\S+\.\S+$/.test(e)) return res.status(400).json({ ok: false, error: 'Please enter a valid email.' });
  if (m.length < 5 || m.length > 2000) return res.status(400).json({ ok: false, error: 'Message must be 5–2000 characters.' });
  if (!TOKEN || !CHAT_ID) return res.status(500).json({ ok: false, error: 'Server is not set up yet.' });

  try {
    const r = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        parse_mode: 'HTML',
        text: `📩 <b>New portfolio message</b>\n\n<b>Name:</b> ${esc(n)}\n<b>Email:</b> ${esc(e)}\n\n${esc(m)}`,
      }),
    });
    if (!r.ok) throw new Error(await r.text());
    res.json({ ok: true });
  } catch (err) {
    console.error('Telegram error:', err.message);
    res.status(502).json({ ok: false, error: 'Could not send. Please try again.' });
  }
});

// After "npm run build", this same server also shows the website
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../dist');
app.use(express.static(dist));
app.get('*', (_, res) => res.sendFile(path.join(dist, 'index.html')));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
