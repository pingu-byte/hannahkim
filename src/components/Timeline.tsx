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
              <ul>
                <li>Enhanced diffusion-based inpainting model with Low-Rank Adaptor (LoRA) integration, reducing backpropagation errors by 6%.</li>
                <li>Optimized model performance through strategic multi-view input curation from 2K videos.</li>
              </ul>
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
              <p>Advanced coursework in machine learning, computer vision, and NLP. Led AI projects using cloud platforms, machine learning, statistical modeling, and etc. to solve real-world data challenges.</p>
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
              <ul>
                <li>Supported software and hardware issues for more than 600 people, maintaining a 98% of Net Promotor Score (NPS) and resolved 95% of support tickets within Service Level Agreement (SLA) target of 8 hours.</li> 
                <li>Repeatedly presented user support and system issues trends to key stakeholders, translating data into digestible content using Microsoft Excel and Power BI.</li>
              </ul>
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
              <p>Strong foundation in software engineering principles, algorithms, and system design. Hands-on experience with programming languages (Java, C) and database management.</p>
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
              <ul>
                <li>Implemented Java and Android-Studio based healthcare applications with focus on patient data management systems.</li>
                <li>Engineered users' credential information update code using Java Spring Boot and decreased retrieval speed from 300ms to 270ms; derived this result from A/B testing tool.</li>
                <li>Decreased critical user access issues for Indonesian branch website by overhauling the backend logic.</li>
              </ul>
            </div>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;