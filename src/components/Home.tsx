import { me } from '../content'
import Background from './Background'
import ThemeButton from './ThemeButton'

export default function Home() {
  return (
    <header className="home" id="home">
      <Background />
      <nav>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
        <ThemeButton />
      </nav>
      <div className="hello">
        <img src={me.photo} alt={me.name} />
        <div>
          <h1>{me.name}</h1>
          <p className="role">{me.role}</p>
          <p>{me.intro}</p>
          <p className="links">
            <a className="button" href={me.resume} target="_blank" rel="noreferrer">Resume</a>
            <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
      </div>
    </header>
  )
}
