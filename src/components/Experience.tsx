import { education, experience, skills } from '../content'

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <h2>Professional experience</h2>

      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.title}>
            <div className="number">
              <strong>{job.number}</strong>
              <span>{job.numberLabel}</span>
            </div>
            <div className="job">
              <p className="dates">{job.dates}</p>
              <h3>{job.title}</h3>
              <p>{job.place}</p>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="two-columns">
        <div>
          <h2>Education</h2>
          {education.map((school) => (
            <div className="school" key={school.degree}>
              <h3>{school.degree}</h3>
              <p>{school.school}</p>
              <p>{school.note}</p>
            </div>
          ))}
        </div>
        <div>
          <h2>Skills</h2>
          {skills.map((skill) => (
            <p className="skill" key={skill.group}>
              <strong>{skill.group}</strong>
              <span>{skill.items}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
