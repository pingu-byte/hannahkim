import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="careers">
      <div className="items-container">
        <h1>Career History</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work work-entry"
            date="2025 - present"
            iconStyle={{ background: '#4356A2', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <div className="timeline-content-front">
              <h3 className="vertical-timeline-element-title">Research Scholar</h3>
              <h4 className="vertical-timeline-element-subtitle">Massive Data Institute</h4>
            </div>
            <div className="timeline-content-back">
              <p>Improved the Faithfill diffusion-based inpainting model by integrating a one-shot learning pipeline with LoRA, which reduced backpropagation errors by 6% and enabled restoration of over 13K damaged images using a single reference image. Enhanced model performance by curating multi-view inputs through the extraction of 50 representative frames from 2K videos across 1K categories.</p>
            </div>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="2023 - 2025"
            iconStyle={{ background: '#4356A2', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <div className="timeline-content-front">
              <h3 className="vertical-timeline-element-title">Georgetown University</h3>
              <h4 className="vertical-timeline-element-subtitle">Master of Science in Data Science and Analytics</h4>
            </div>
            <div className="timeline-content-back">
              <p>Pursued a Master’s in Data Science and Analytics, leading multiple AI and machine learning projects focused on computer vision, NLP, and recommender systems. Applied advanced statistical methods and cloud-based tools to solve real-world problems and presented findings to technical and non-technical audiences.</p>
            </div>

          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2022 - 2023"
            iconStyle={{ background: '#4356A2', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <div className="timeline-content-front">
              <h3 className="vertical-timeline-element-title">Technical IT Analyst</h3>
              <h4 className="vertical-timeline-element-subtitle">Medtronic</h4>
            </div>
            <div className="timeline-content-back">
              <p>Drove operational improvements by reducing onboarding setup time by 20 hours per week and cutting faulty product rates by 7% through vendor coordination. Delivered high-quality IT support to 600+ users with a 98% NPS, consistently exceeding SLA targets. Influenced decision-making by presenting actionable insights to stakeholders using data translated through Excel.</p>
            </div>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="2016 - 2021"
            iconStyle={{ background: '#4356A2', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <div className="timeline-content-front">
              <h3 className="vertical-timeline-element-title"> Gachon University</h3>
              <h4 className="vertical-timeline-element-subtitle">Bachelor of Engineering in Software Engineering</h4>
            </div>
            <div className="timeline-content-back">
              <p>Earned a Bachelor's degree in Software Engineering, building a strong foundation in computer science, programming, and system architecture. Gained hands-on experience through academic projects and coursework in algorithms, databases, and software development, laying the groundwork for advanced work in data science and AI.</p>
            </div>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2018 - 2018"
            iconStyle={{ background: '#4356A2', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <div className="timeline-content-front">
              <h3 className="vertical-timeline-element-title">Java Software Engineer</h3>
              <h4 className="vertical-timeline-element-subtitle">HealthMax</h4>
            </div>
            <div className="timeline-content-back">
              <p>Developed Java-based healthcare applications with focus on patient data management systems. Implemented secure coding practices and collaborated on agile development teams.</p>
            </div>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;