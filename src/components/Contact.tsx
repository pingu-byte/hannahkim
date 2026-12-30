import { me } from '../content'

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <h2>Contact</h2>
      <a className="email" href={'mailto:' + me.email}>{me.email}</a>
      <p className="links">
        <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={me.resume} target="_blank" rel="noreferrer">Resume</a>
      </p>
      <p className="copyright">© 2026 Hannah Kim. All rights reserved.</p>
    </footer>
  )
}
