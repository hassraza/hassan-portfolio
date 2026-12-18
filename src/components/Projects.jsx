import { useState } from 'react';
import { projects } from '../data/projects';
import { profile } from '../data/profile';

const filters = ['All', ...new Set(projects.map(project => project.category))];

function ProjectCard({ project }) {
  const { title, category, date, description, repo, demo, tech } = project;
  return (
    <article className={project.featured ? 'project featured' : 'project'}>
      <div className="meta">{project.featured ? 'Final Year Project' : category}</div>
      <h3>{title}</h3>
      {date && <small>{date}</small>}
      <p>{description}</p>
      {tech && <div className="tech">{tech}</div>}
      {(repo || demo) && <div className="links">
        {repo && <a href={profile.github + '/' + repo} aria-label={title + ' on GitHub'}>GitHub ↗</a>}
        {demo && <a href={demo} aria-label={title + ' live demo'}>Live demo ↗</a>}
      </div>}
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const visible = projects.filter(p => filter === 'All' || p.category === filter);
  return (
    <section id="projects" className="band">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="filters" role="group" aria-label="Project categories">
          {filters.map(label => <button key={label} aria-pressed={filter === label}
            onClick={() => setFilter(label)}>{label}</button>)}
        </div>
        <p className="count" role="status">Showing {visible.length} of {projects.length} projects</p>
        <div className="grid">
          {visible.map(project => <ProjectCard key={project.title} project={project} />)}
        </div>
      </div>
    </section>
  );
}
