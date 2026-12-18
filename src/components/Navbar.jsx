import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

const links = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const toggle = useRef(null);

  useEffect(() => {
    const sections = links.map(label => document.getElementById(label.toLowerCase()));
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index = sections.reduce((last, section, i) =>
        section.getBoundingClientRect().top <= 130 ? i : last, 0);
      setActive(bottom ? 'Contact' : links[index]);
    }
    update();
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    // WebKit can leave focus on the page when the menu is opened by touch.
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <nav className="wrap" aria-label="Main">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src="/mark.svg" width="36" height="36" alt="" />{profile.name}
        </a>
        <button className="menu" ref={toggle} aria-expanded={open} aria-controls="navigation"
          onClick={() => setOpen(!open)}>{open ? 'Close ×' : 'Menu ☰'}</button>
        <div id="navigation" className={open ? 'open' : ''}>
          {links.map(label => <a key={label} href={'#' + label.toLowerCase()}
            aria-current={active === label ? 'location' : undefined}
            onClick={() => setOpen(false)}>{label}</a>)}
        </div>
      </nav>
    </header>
  );
}
