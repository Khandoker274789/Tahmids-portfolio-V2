import { profile } from '../data.js';

export default function About() {
  // The portrait tilts gently in 3D following your mouse
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  };
  const leave = (e) => { e.currentTarget.style.transform = ''; };

  return (
    <section id="about" className="sec about">
      <div className="reveal">
        <div className="pw">
          <div className="portrait" onMouseMove={move} onMouseLeave={leave}>
            <img src={profile.photo} alt={profile.name} />
            <div className="pbadge"><b>{profile.name}</b><span>{profile.role}</span></div>
          </div>
        </div>
      </div>
      <div className="copy reveal">
        <span className="eyebrow">About me</span>
        <h2 className="title">Code, markets &amp; <span className="grad">hardware</span></h2>
        {profile.about.map((p) => <p key={p}>{p}</p>)}
        <div className="stats">
          {profile.stats.map((s) => <div className="stat" key={s.big}><b className="grad">{s.big}</b><span>{s.small}</span></div>)}
        </div>
      </div>
    </section>
  );
}
