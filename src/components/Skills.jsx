import { useEffect, useRef, useState } from 'react';
import { skills } from '../data.js';

// 3D ring of cards. "i" keeps counting up so the ring spins smoothly.
export default function Skills() {
  const n = skills.length, step = 360 / n;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = ((i % n) + n) % n;
  const start = useRef(0);
  const moved = useRef(0);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => v + 1), 4000);
    return () => clearInterval(t);
  }, [paused]);

  const goTo = (k) => setI((v) => {
    const a = ((v % n) + n) % n;
    let d = k - a;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return v + d;
  });

  return (
    <section id="skills" className="sec">
      <div className="reveal center">
        <span className="eyebrow">What I do</span>
        <h2 className="title">My <span className="grad">Skills</span></h2>
      </div>
      <div className="carousel reveal"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onPointerDown={(e) => { start.current = e.clientX; moved.current = 0; }}
        onPointerUp={(e) => {
          const d = e.clientX - start.current;
          moved.current = Math.abs(d);
          if (Math.abs(d) > 40) setI((v) => v + (d < 0 ? 1 : -1)); // swipe left/right
        }}>
        <div className="ring" style={{ transform: `rotateY(${-i * step}deg)` }}>
          {skills.map((s, k) => {
            let d = (((k - active) % n) + n) % n;
            d = Math.min(d, n - d);
            return (
              <article key={s.title} className="card" onClick={() => moved.current < 10 && goTo(k)}
                style={{ transform: `rotateY(${k * step}deg) translateZ(var(--r))`, opacity: [1, 0.6, 0.3][d] ?? 0.12, '--h': k * 40, ...(s.image && { '--img': `url(${s.image})`, '--pos': s.pos || 'center' }) }}>
                <span className="tag">{s.tag}</span>
                <span className="num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            );
          })}
        </div>
      </div>
      <div className="ctrl">
        <button className="arrow" onClick={() => setI((v) => v - 1)} aria-label="Previous">‹</button>
        {skills.map((s, k) => <button key={s.title} className={'dot' + (k === active ? ' on' : '')} onClick={() => moved.current < 10 && goTo(k)} aria-label={s.title} />)}
        <button className="arrow" onClick={() => setI((v) => v + 1)} aria-label="Next">›</button>
      </div>
    </section>
  );
}
