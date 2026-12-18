import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

// A contour drawing inspired by the Margalla Hills.
const contours = Array.from({ length: 44 }, (_, i) => {
  const t = i / 43;
  return [
    'M0', 245 + t * 96,
    'C95', 252 - t * 120, 113, 77 + t * 320, 225, 150 + t * 123,
    'S365', 12 + t * 352, 446, 97 + t * 210,
    'Q500', 159 + t * 185, 552, 124 + t * 197
  ].join(' ');
});

function Downloads() {
  const [available, setAvailable] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    async function check(label) {
      const url = '/documents/' + label.toLowerCase() + '.pdf';
      try {
        const response = await fetch(url, { method: 'HEAD', signal: controller.signal });
        // Static hosts may return index.html with status 200 for missing files.
        if (response.ok && response.headers.get('content-type')?.includes('application/pdf')) {
          return { label, url };
        }
      } catch {
        // Leave unavailable documents out of the interface.
      }
    }
    Promise.all(['Resume', 'CV'].map(check)).then(results => {
      if (!controller.signal.aborted) setAvailable(results.filter(Boolean));
    });
    return () => controller.abort();
  }, []);
  return available.map(({ label, url }) => <a key={label} download={`Muhammad_Hassan_Raza_${label}.pdf`} href={url}>Download {label} ↓</a>);
}

export function Socials() {
  return <div className="links social">
    <a href={profile.github}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1a11 11 0 0 0-3.48 21.43c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.69.08-.68.08-.68 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.12a10.5 10.5 0 0 1 5.52 0c2.1-1.42 3.03-1.12 3.03-1.12.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.02c0 .29.2.64.76.53A11 11 0 0 0 12 1Z"/></svg>GitHub
    </a>
    <a href={profile.linkedin}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M2 2h20v20H2zM5 9h3v10H5zm1.5-5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 1 0 0-3.4zM10 9v10h3v-5c0-3 3.5-3 3.5 0v5h3v-6c0-5-5-5-6.5-3V9z"/></svg>LinkedIn
    </a>
  </div>;
}

export default function Hero() {
  return <section id="home" className="wrap hero">
    <div>
      <div className="meta kicker">{profile.title}</div>
      <h1>{profile.name}</h1>
      <p>I build full-stack web applications and explore data with Python. I’m studying at {profile.university} and expect to graduate in {profile.graduation}.</p>
      <div className="actions">
        <a className="primary" href="#projects">View Projects <span>↓</span></a>
        <Downloads />
        <a href="#contact">Contact Me</a>
      </div>
      <Socials />
    </div>
    <figure>
      <svg viewBox="0 0 552 360" aria-hidden="true">
        <defs>
          <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1" fill="#c1d2f7"/>
          </pattern>
          <linearGradient id="ink" x2="0" y2="1">
            <stop stopColor="#1d4ed8"/><stop offset="1" stopColor="#90b5ff"/>
          </linearGradient>
        </defs>
        <rect width="552" height="360" fill="url(#dots)"/>
        <circle cx="262" cy="99" r="74" fill="#dce9ff"/>
        <path d={contours[0] + ' V360 H0 Z'} fill="white"/>
        <path d={contours.join(' ')} stroke="url(#ink)" strokeWidth="1.5" fill="none"/>
      </svg>
      <figcaption><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/></svg>{profile.location}</figcaption>
    </figure>
  </section>;
}
