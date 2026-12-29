import { useRef } from 'react'
import { projects } from '../content'

export default function Projects() {
  // A ref is a handle on a real element on the page, here the sliding row.
  const row = useRef<HTMLDivElement>(null)

  // Slide by one card: 1 goes right, -1 goes left.
  function slide(direction: number) {
    row.current?.scrollBy({ left: direction * 364, behavior: 'smooth' })
  }

  return (
    <section className="projects" id="projects">
      <div className="projects-top">
        <h2>Projects</h2>
        <div>
          <button onClick={() => slide(-1)} aria-label="Previous project">{'<'}</button>
<button onClick={() => slide(1)} aria-label="Next project">{'>'}</button>
        </div>
      </div>

      <div className="row" ref={row} tabIndex={0} aria-label="Projects, scroll sideways">
        {projects.map((project) => (
          <article className="card" key={project.title}>
            {project.image ? (
              <img src={project.image} alt="" />
            ) : (
              <div className="no-image">
                {project.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}
              </div>
            )}
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <p className="tools">{project.tools.join(', ')}</p>
            {project.link && <a href={project.link} target="_blank" rel="noreferrer">Visit project</a>}
          </article>
        ))}
      </div>
    </section>
  )
}
