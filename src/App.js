import Navbar from './components/Navbar';
import Hero, { Socials } from './components/Hero';
import Projects from './components/Projects';
import { profile, experience, skills, leadership } from './data/profile';
import './App.css';

function Section({ id, title, children }) {
  return <section id={id} className="wrap split">
    <h2>{title}</h2>
    <div>{children}</div>
  </section>;
}

function Timeline({ roles }) {
  return roles.map(([role, organization, period, description]) => (
    <article key={role} className="row">
      <div className="line"><h3>{role}</h3><small>{period}</small></div>
      {organization && <strong>{organization}</strong>}
      <p>{description}</p>
    </article>
  ));
}

export default function App() {
  return <>
    <a className="skip" href="#home">Skip to content</a>
    <Navbar />
    <main>
      <Hero />
      <Section id="about" title="About me">
        <p>I work across software development and data analytics. My projects range from a Unix-like shell in C++ to JavaScript web applications and Python pipelines for exploring customer behavior.</p>
        <p>Outside the classroom, I helped lead the IEEE Bahria Chapter and coordinated campus events. I enjoy bringing people together for technical workshops and community projects.</p>
      </Section>
      <Section id="education" title="Education">
        <div className="line"><h3>Bachelor of Computer Science</h3><small>2023 – {profile.graduation} (expected)</small></div>
        <strong>{profile.university}</strong>
        <p>CGPA {profile.cgpa}</p>
        <p className="earlier">FSc Pre-Medical · Linz School and College · 91.7% · Head Boy<br />
          Matric Science · Al Abbas School and College · 95.6% · 16th position in board</p>
      </Section>
      <Section id="experience" title="Experience"><Timeline roles={experience} /></Section>
      <Projects />
      <Section id="skills" title="Technical skills">
        {Object.entries(skills).map(([name, items]) => <div className="row" key={name}><h3>{name}</h3>{items}</div>)}
      </Section>
      <Section id="leadership" title="Leadership & community"><Timeline roles={leadership} /></Section>
      <div className="band">
        <Section id="contact" title="Contact">
          <a className="email" href={'mailto:' + profile.email}>{profile.email} ↗</a>
          <p><a href={'tel:' + profile.phone.replaceAll(' ', '')}>{profile.phone}</a> · {profile.location}</p>
          <Socials />
        </Section>
      </div>
    </main>
    <footer className="wrap line">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <Socials /><a href="#home">Back to top ↑</a>
    </footer>
  </>;
}
