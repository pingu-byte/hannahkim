import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrochip, faBrain, faLanguage, faDisplay } from '@fortawesome/free-solid-svg-icons';
import { faDocker, faPython, faAndroid  } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "Python",
    "SQL",
    "NoSQL",
    "R",
    "STATA",
    "SAS",
    "Java",
    "C",
    "MATLAB",
    "A/B Testing",
];

const labelsSecond = [
    "Git",
    "GitHub Actions",
    "Linux",
    "Docker",
    "AWS",
    "Azure",
    "Spark",
    "MLFlow",
    "CI/CD",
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
    "Quarto",
    "React.js",
    "Javascript",
    "Typescript",
    "Flask",
    "Android Studio",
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
