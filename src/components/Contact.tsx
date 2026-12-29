import { me } from '../content'

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <h2>Contact</h2>
      <a className="email" href={'mailto:' + me.email}>{me.email}</a>
      <p className="links">
        <a href={me.github}>GitHub</a>
        <a href={me.linkedin}>LinkedIn</a>
        <a href={me.resume}>Resume</a>
      </p>
    </footer>
  )
}
