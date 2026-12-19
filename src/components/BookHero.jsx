import { useEffect, useRef } from 'react';
import { profile } from '../data.js';

// As you scroll, the book cover opens. "--p" goes from 0 (closed) to 1 (open).
export default function BookHero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let raf;
    const update = () => {
      const r = el.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (-r.top / (r.height - window.innerHeight)) * 1.2));
      el.style.setProperty('--p', (t * t * (3 - 2 * t)).toFixed(4)); // smooth easing
      // Fit the book to the screen: phones open it top-to-bottom, tablets/PC open it side-to-side
      const phone = window.innerWidth < 800;
      const k = Math.min(1.25, window.innerWidth / (phone ? 324 : 704), (window.innerHeight - 140) / (phone ? 740 : 483));
      el.style.setProperty('--k', k.toFixed(3));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="home" className="book-hero" ref={ref}>
      <div className="stage">
        <div className="book">
          {/* Right page (visible when the book is open) */}
          <div className="page">
            <span className="eyebrow gold">Introduction</span>
            <h2>Engineering across <span className="grad">code, markets &amp; hardware</span></h2>
            <p>{profile.intro}</p>
            <button className="btn" onClick={() => window.lenis?.scrollTo('#skills')}>Explore my skills</button>
          </div>
          <div className="cover">
            {/* Front cover */}
            <div className="face front">
              <span className="eyebrow gold">{profile.greeting}</span>
              <h1>{profile.name}</h1>
              <p>{profile.role}</p>
              <small className="hint">Scroll to open ↓</small>
            </div>
            {/* Left page (inside of the cover) */}
            <div className="face back">
              <span className="eyebrow gold">Core focus</span>
              <div className="focus">
                {profile.focus.map((f) => (
                  <div key={f.n}><i>{f.n}</i><span><b>{f.title}</b><small>{f.text}</small></span></div>
                ))}
              </div>
              <div className="chips">{profile.chips.map((c) => <span key={c}>{c}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
