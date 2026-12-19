import { useEffect, useState } from 'react';
import { nav } from '../data.js';

const icons = {
  home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  about: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  skills: 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM12 8v8M8 12h8',
  contact: 'M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-5.5A8 8 0 1 1 21 12z',
};

// Liquid bottom bar: a blob slides to the section you are reading.
export default function Navbar() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(nav.findIndex((n) => n.id === e.target.id))),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  const go = (id) =>
    window.lenis ? window.lenis.scrollTo('#' + id) : document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav className="dock" style={{ '--x': active, '--c': nav[active].color }}>
      <span className="blob" />
      {nav.map((n, i) => (
        <button key={n.id} className={i === active ? 'on' : ''} onClick={() => go(n.id)} aria-label={n.label} title={n.label}>
          <svg viewBox="0 0 24 24"><path d={icons[n.id]} /></svg>
        </button>
      ))}
    </nav>
  );
}
