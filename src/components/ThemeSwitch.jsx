import { useState } from 'react';

// Night / bright switch with a little pixel burst when you click it.
export default function ThemeSwitch({ theme, toggle }) {
  const [burst, setBurst] = useState(0);
  const click = () => { toggle(); setBurst((b) => b + 1); };

  return (
    <button className="switch" onClick={click} aria-label="Switch night and bright mode">
      <span className="knob">
        {theme === 'dark' ? '🌙' : '☀️'}
        {burst > 0 && (
          <span className="burst" key={burst}>
            {Array.from({ length: 16 }, (_, i) => <i key={i} style={{ '--a': i * 22.5 + 'deg' }} />)}
          </span>
        )}
      </span>
    </button>
  );
}
