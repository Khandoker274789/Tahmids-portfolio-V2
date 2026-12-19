import { useState } from 'react';

const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL?.replace(/\/+$/, '');

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'sending', text: 'Sending…' });
    try {
      const res = await fetch(`${contactApiUrl || ''}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.headers.get('content-type')?.includes('application/json')) {
        throw new Error('The contact form is not connected on this hosted website yet.');
      }
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not send your message. Please try again.');
      setForm({ name: '', email: '', message: '', website: '' });
      setStatus({ type: 'ok', text: '✅ Message sent! I will reply soon.' });
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Something went wrong. Please try again.' });
    }
  };

  return (
    <section id="contact" className="sec contact">
      <div className="reveal center">
        <span className="eyebrow">Contact</span>
        <h2 className="title">Let's <span className="grad">talk</span></h2>
        <p className="muted">Fill the form. It reaches me instantly on Telegram.</p>
      </div>
      <form className="reveal" onSubmit={submit}>
        <input className="field" placeholder="Your name" value={form.name} onChange={set('name')} required />
        <input className="field" type="email" placeholder="Your email" value={form.email} onChange={set('email')} required />
        <textarea className="field" rows="5" placeholder="Your message" value={form.message} onChange={set('message')} required />
        <input className="hp" tabIndex="-1" autoComplete="off" placeholder="Leave empty" value={form.website} onChange={set('website')} />
        <button className="btn" disabled={status.type === 'sending'}>Send message</button>
        {status.text && <p className={'status ' + status.type}>{status.text}</p>}
      </form>
    </section>
  );
}
