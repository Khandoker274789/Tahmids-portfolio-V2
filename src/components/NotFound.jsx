export default function NotFound() {
  return (
    <div className="nf">
      <div>
        <h1 className="grad">404</h1>
        <svg width="220" height="180" viewBox="0 0 220 180" aria-hidden="true">
          <ellipse cx="110" cy="166" rx="70" ry="8" fill="rgba(0,0,0,.25)" />
          <rect x="80" y="80" width="60" height="72" rx="22" fill="#f5c26b" />
          <circle cx="110" cy="58" r="30" fill="#ffd9a0" />
          <circle cx="99" cy="55" r="4" fill="#222" />
          <circle cx="121" cy="55" r="4" fill="#222" />
          <path d="M100 72q10 8 20 0" stroke="#222" fill="none" strokeWidth="3" strokeLinecap="round" />
          <text x="150" y="40" fontSize="34" fill="#8b5cf6">?</text>
          <text x="48" y="52" fontSize="28" fill="#22d3ee">?</text>
        </svg>
        <h3>Looks like you're lost</h3>
        <p className="muted">The page you are looking for is not available.</p>
        <a className="btn" href="/">Go to Home</a>
      </div>
    </div>
  );
}
