export default function Header() {
  return (<>
<div className="scroll-progress" aria-hidden="true"></div>
<a className="skip" href="#work">Skip to selected work</a>
<svg className="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <symbol id="mark" viewBox="0 0 90 84"><g fill="none" stroke="currentColor" strokeWidth="7.2"><ellipse cx="45" cy="18" rx="20" ry="10.1" transform="rotate(-5 45 18)"/><ellipse cx="23" cy="49" rx="10" ry="20" transform="rotate(-34 23 49)"/><ellipse cx="65" cy="49" rx="10" ry="20" transform="rotate(36 65 49)"/></g><g fill="currentColor"><ellipse cx="45" cy="18" rx="3.2" ry="2.3"/><ellipse cx="23" cy="49" rx="2.5" ry="3.8" transform="rotate(-34 23 49)"/><ellipse cx="65" cy="49" rx="2.5" ry="3.8" transform="rotate(36 65 49)"/></g></symbol>
  <symbol id="play" viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z" fill="currentColor"/></symbol>
  <symbol id="pause" viewBox="0 0 24 24"><path d="M8 5v14m8-14v14" stroke="currentColor" strokeWidth="3.8"/></symbol>
  <symbol id="volume" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zm12-1c2 2 2 6 0 8m3-11c4 4 4 10 0 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></symbol>
  <symbol id="mute" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zm12 0 6 6m0-6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></symbol>
  <symbol id="expand" viewBox="0 0 24 24"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5" fill="none" stroke="currentColor" strokeWidth="1.8"/></symbol>
  <symbol id="cross" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6" fill="none" stroke="currentColor" strokeWidth="1.8"/></symbol>
  <symbol id="chevron" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></symbol>
  <symbol id="down" viewBox="0 0 24 24"><path d="M12 3v17m-7-7 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></symbol>
  <symbol id="menuicon" viewBox="0 0 24 24"><path d="M3 8h18M3 16h18" fill="none" stroke="currentColor" strokeWidth="1.5"/></symbol>
  <symbol id="envelope" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></g></symbol>
  <symbol id="instagram" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/></symbol>
  <symbol id="linkedin" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3"/></g><circle cx="8" cy="8" r="1" fill="currentColor"/></symbol>
  <symbol id="behance" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7.5h4.2a2.1 2.1 0 0 1 0 4.2H4zm0 4.2h4.6a2.3 2.3 0 0 1 0 4.6H4zM14.8 8.5h4M19.5 14a2.75 2.75 0 1 0-.7 1.85M14 14h5.5"/></g></symbol>
</svg>
<header className="mast" id="top">
  <a className="brand" href="#top" aria-label="Rahul Creative's, home"><svg aria-hidden="true"><use href="#mark"/></svg><span>Rahul Creative's</span></a>
  <nav className="desktop-nav" aria-label="Main navigation"><a href="#work">Work</a><a href="#films">Films</a><a href="#studio">Studio</a><a href="#contact">Contact</a></nav>
  <div className="mast-actions"><a className="pill watch" href="#films"><svg aria-hidden="true"><use href="#play"/></svg>Film queue</a><button className="circle menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-nav"><svg><use href="#menuicon"/></svg></button></div>
  <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" hidden><a href="#work">Work</a><a href="#films">Films</a><a href="#studio">Studio</a><a href="#contact">Contact</a></nav>
</header>
<section className="hero" aria-labelledby="hero-title">
  <div className="hero-art" aria-hidden="true"></div>
  <div className="page-header-bg" aria-hidden="true"></div>
  <div className="hero-content">
    <div className="hero-wordmark" aria-label="Rahul Creative's"><span aria-hidden="true" className="hero-name"><span className="hero-line"><span>Rahul</span></span><span className="hero-line"><span>Creative’s</span></span></span><svg aria-hidden="true"><use href="#mark"/></svg></div>
    <p className="tagline">Ideas. Production. Motion on repeat.</p>
    <h1 className="glass-title" id="hero-title">Portfolio<span className="dash">–</span>2026</h1>
  </div>
  <img className="chrome-cursor" src="/assets/icons/chrome-pointer.svg" alt="" width="86" height="90" />
  <div className="hero-foot"><a className="explore" href="#work"><span className="circle"><svg aria-hidden="true"><use href="#down"/></svg></span>Scroll to explore</a>
    <div className="loop-control"><span className="loop-tag">Motion loop</span><span aria-hidden="true" className="levels"><i></i><i></i><i></i><i></i></span><button className="circle" id="loop-toggle" aria-label="Pause background animation" aria-pressed="false"><svg><use href="#pause"/></svg></button></div>
  </div>
</section>

  </>);
}
