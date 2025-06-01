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
              <p>• Improved Faithfill, a diffusion-based inpainting model that fills in missing parts of objects, using 1 image.</p>
              <p>• Applied LoRA to build an end-to-end pipeline, reducing backpropagation errors by 6%.</p>
              <p>• Restored 13,000+ damaged images by training a one-shot learning model using a single reference.</p>
              <p>• Curated data by extracting 50 frames from 2K videos (1K categories) to generate multi-view inputs.</p>
            </div>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="2023 - 2025"
            iconStyle={{ background: '#4356A2', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">Georgetown University</h3>
            <h4 className="vertical-timeline-element-subtitle">Master of Science in Data Science in Analytics</h4>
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
              <p>Analyzed technical requirements and implemented IT solutions for medical device operations. Collaborated with cross-functional teams to optimize system performance and ensure regulatory compliance.</p>
            </div>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="2016 - 2021"
            iconStyle={{ background: '#4356A2', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">Gachon University</h3>
            <h4 className="vertical-timeline-element-subtitle">Software Engineering</h4>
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