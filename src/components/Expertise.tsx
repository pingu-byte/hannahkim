import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChain, faMicrochip, faBrain, faLanguage, faDisplay, faMoneyBillTrendUp } from '@fortawesome/free-solid-svg-icons';
import { faReact, faDocker, faPython, faAndroid  } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

// const labelsFirst = [
//     "React",
//     "TypeScript",
//     "JavaScript",
//     "HTML5",
//     "CSS3",
//     "SASS",
//     "Flask",
//     "Python",
//     "SQL",
//     "PostgreSQL",
//     "Postman"
// ];

const labelsFirst = [
    "Python",
    "SQL",
    "R",
    "Java",
    "C"
];

const labelsSecond = [
    "Git",
    "GitHub Actions",
    "Docker",
    "AWS",
    "Azure",
    "Linux",
    "MLFlow",
    "Selenium",
];

const labelsThird = [
    "OpenAI",
    "LangChain",
    "Hugging Face",
    "Retrieval-Augmented Generation",
    "Streamlit",
];

const labelsForth = [
    "React.js",
    "Javascript",
    "Typescript",
];

const labelsFifth = [
    "Tableau",
    "Power BI",
    "Looker",
    "Databricks",
];

const labelsSixth = [
    "English",
    "Korean",
    "Japanese",
    
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    
                    <h3>Programming</h3>
                    <div className="flex-chips">
                        
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>DevOps & Automation</h3>
                    <div className="flex-chips">
                        
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faBrain} size="3x"/>
                    <h3>GenAI & LLM</h3>
                    
                    <div className="flex-chips">
                        
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faAndroid} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    
                    <div className="flex-chips">
                        
                        {labelsForth.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDisplay} size="3x"/>
                    <h3>Visualization</h3>
                    
                    <div className="flex-chips">
                        
                        {labelsFifth.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faLanguage} size="3x"/>
                    <h3>Language</h3>
                    
                    <div className="flex-chips">
                        
                        {labelsSixth.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;