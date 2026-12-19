import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { profile } from './data.js';
import useReveal from './hooks/useReveal.js';
import Navbar from './components/Navbar.jsx';
import ThemeSwitch from './components/ThemeSwitch.jsx';
import BookHero from './components/BookHero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Progress from './components/Progress.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');

  // Save + apply the night/bright mode
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }, [theme]);

  // Buttery smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });
    window.lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  useReveal();

  return (
    <>
      <div className="orbs"><i /><i /><i /></div>
      <Progress />
      <ThemeSwitch theme={theme} toggle={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
      <Navbar />
      <main>
        <BookHero />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
