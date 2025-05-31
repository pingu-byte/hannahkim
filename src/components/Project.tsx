// import React from "react";
// import mock01 from '../assets/images/mock01.png';
// import mock02 from '../assets/images/mock02.png';
// import mock03 from '../assets/images/mock03.png';
// import mock04 from '../assets/images/mock04.png';
// import mock05 from '../assets/images/mock05.png';
// import mock06 from '../assets/images/mock06.png';
// import mock07 from '../assets/images/mock07.png';
// import mock08 from '../assets/images/mock08.png';
// import mock09 from '../assets/images/mock09.png';
// import mock10 from '../assets/images/mock10.png';
// import '../assets/styles/Project.scss';

// function Project() {
//     return(
//     <div className="projects-container" id="projects">
//         <h1>Personal Projects</h1>
//         <div className="projects-grid">
//             <div className="project">
//                 <a href="https://keyvanip.github.io/CASUAL.AI/" target="_blank" rel="noreferrer"><img src={mock10} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://keyvanip.github.io/CASUAL.AI/" target="_blank" rel="noreferrer"><h2>Intelligent Outfit Matching</h2></a>
//                 <p>A Retrieval-Augmented AI Stylist that Understands Your Style, Weather, and Needs.</p>
//             </div>
//             <div className="project">
//                 <a href="https://hannahkim.georgetown.domains/tv-shows-analytics/docs/intro.html" target="_blank" rel="noreferrer"><img src={mock01} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://hannahkim.georgetown.domains/tv-shows-analytics/docs/intro.html" target="_blank" rel="noreferrer"><h2>The Data Behind the Stream</h2></a>
//                 <p>Designed, developed, and launched a 3D multiplayer racing game with C# and Unity. This is available on Itch.io for gamers worldwide to enjoy.</p>
//             </div>
//             <div className="project">
//                 <a href="https://drive.google.com/file/d/1dfBfXpufb0Nu8mjY_P9QyqmUz1CS6iuA/view" target="_blank" rel="noreferrer"><img src={mock09} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://drive.google.com/file/d/1dfBfXpufb0Nu8mjY_P9QyqmUz1CS6iuA/view" target="_blank" rel="noreferrer"><h2>Watts & Whys: Uncovering Energy Patterns</h2></a>
//                 <p>Developed and released a 2D shooting game with C# and Unity. This project is hosted on the Itch.io public marketplace.</p>
//             </div>
//             <div className="project">
//                 <a href="https://hannahkim.georgetown.domains/DSAN-2024-Scholarship/" target="_blank" rel="noreferrer"><img src={mock07} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://hannahkim.georgetown.domains/DSAN-2024-Scholarship/" target="_blank" rel="noreferrer"><h2>Climate Influence on Ecosystem Health</h2></a>
//                 <p>A Comprehensive Study on Utah’s National Parks.</p>
//             </div>
//             <div className="project">
//                 <a href="https://hannah-hana-kim.github.io/DSAN-5200-project-2/" target="_blank" rel="noreferrer"><img src={mock08} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://hannah-hana-kim.github.io/DSAN-5200-project-2/" target="_blank" rel="noreferrer"><h2>Beyond Calories and Borders</h2></a>
//                 <p>A Global Look at Food Insecurity, Health, and Inequality.</p>
//             </div>
//             <div className="project">
//                 <a href="https://hannahkim.georgetown.domains/5000-website/_site/introduction.html" target="_blank" rel="noreferrer"><img src={mock06} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://hannahkim.georgetown.domains/5000-website/_site/introduction.html" target="_blank" rel="noreferrer"><h2>Emissions and Vanishing Wild</h2></a>
//                 <p>This mobile application allows realtors in Japan to securely manage their property information and view future income predictions. This app is built with Ruby on Rails and JavaScript.</p>
//             </div>
//             <div className="project">
//                 <a href="https://drive.google.com/file/d/1McCboQoIev721VLnGkGDtlVFTEHWj3Ai/view?usp=sharing" target="_blank" rel="noreferrer"><img src={mock05} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://drive.google.com/file/d/1McCboQoIev721VLnGkGDtlVFTEHWj3Ai/view?usp=sharing" target="_blank" rel="noreferrer"><h2>New Face: Chat Smarter, Connect Students</h2></a>
//                 <p>Built official charts for COVID/vaccination tracking for an educational institution using JavaScript and the Google Sheets API v4. The dashboard served the university's leadership in their decision-making processes.</p>
//             </div>
//             {/* <div className="project">
//                 <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><img src={mock04} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><h2>Multiple Regression Property Analysis</h2></a>
//                 <p>Analyzed the real estate market in Japan and predicted property prices by implementing statistical methods such as OLS and multi-regression analysis. This project leveraged Python and various libraries such as Pandas, NumPy, Matplotlib, and Scikit-Learn.</p>
//             </div>
//             <div className="project">
//                 <a href="https://holokai.byuh.edu/programs-of-study" target="_blank" rel="noreferrer"><img src={mock03} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://holokai.byuh.edu/programs-of-study" target="_blank" rel="noreferrer"><h2>Programs of Study</h2></a>
//                 <p>Designed and developed a custom component for a CMS-based platform (e.g., 'Brightspot') using Java, Handlebars, and LESS. University students can find their majors of interest through this module.</p>
//             </div>
//             <div className="project">
//                 <a href="https://hookele.byuh.edu/transfer-evaluation-guidelines-and-matrix" target="_blank" rel="noreferrer"><img src={mock02} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://hookele.byuh.edu/transfer-evaluation-guidelines-and-matrix" target="_blank" rel="noreferrer"><h2>Transfer Evaluation Matrix</h2></a>
//                 <p>Created an interactive CSV table generator with Java, Handlebars, and LESS. This project helps transfer students to quickly identify eligible credits.</p>
//             </div>
//             <div className="project">
//                 <a href="https://github.com/yujisatojr/submeowrine" target="_blank" rel="noreferrer"><img src={mock01} className="zoom" alt="thumbnail" width="100%"/></a>
//                 <a href="https://github.com/yujisatojr/submeowrine" target="_blank" rel="noreferrer"><h2>Submeowrine</h2></a>
//                 <p>Developed and released an Android mobile application using Java and Android Studio that runs a 2D shooting game.</p>
//             </div> */}
//         </div>
//     </div>
//     );
// }

// export default Project;


// Project.tsx
// Project.tsx
import React, { useRef, useState, useEffect } from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock04 from '../assets/images/mock04.png';
import mock05 from '../assets/images/mock05.png';
import mock06 from '../assets/images/mock06.png';
import mock07 from '../assets/images/mock07.png';
import '../assets/styles/Project.scss';

const projects = [
  {
    title: "Intelligent Outfit Matching",
    subtitle: "A Retrieval-Augmented Generation AI Stylist that Understands Your Style, Weather, and Needs.",
    img: mock01,
    url: "https://keyvanip.github.io/CASUAL.AI/",
  },
  {
    title: "The Data Behind the Stream",
    subtitle: "TV Show Popularity and Viewer Behavior Analysis.",
    img: mock02,
    url: "https://hannahkim.georgetown.domains/tv-shows-analytics/docs/intro.html",
  },
  {
    title: "Watts & Whys",
    subtitle: "Uncovering U.S. Energy Consumption Trends.",
    img: mock03,
    url: "https://drive.google.com/file/d/1dfBfXpufb0Nu8mjY_P9QyqmUz1CS6iuA/view",
  },
  {
    title: "Climate Influence on Ecosystem Health",
    subtitle: "A Comprehensive Study on Utah’s National Parks.",
    img: mock04,
    url: "https://hannahkim.georgetown.domains/DSAN-2024-Scholarship/",
  },
  {
    title: "Beyond Calories and Borders",
    subtitle: "A Global Look at Food Insecurity, Health, and Inequality.",
    img: mock05,
    url: "https://hannah-hana-kim.github.io/DSAN-5200-project-2/",
  },
  {
    title: "Emissions and Vanishing Wild",
    subtitle: "A Dashboard on Wildlife Threats and Pollution.",
    img: mock06,
    url: "https://hannahkim.georgetown.domains/5000-website/_site/introduction.html",
  },
  {
    title: "New Face: Chat Smarter, Connect Students",
    subtitle: "A Smart Chat Application for students.",
    img: mock07,
    url: "https://drive.google.com/file/d/1McCboQoIev721VLnGkGDtlVFTEHWj3Ai/view?usp=sharing",
  }
];

function Project() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollAmount = 400;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const scrollRatio = scrollLeft / (scrollWidth - clientWidth);

    setCurrentPage(scrollRatio < 0.5 ? 0 : 1);
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
      <div id="projects" className="projects-section"> 
      <h1>Personal Projects</h1>
      <div className="project-scroll-wrapper">
        <button className="scroll-btn left" onClick={() => scroll("left")}>&#x276E;</button>
        <div className="project-card-container with-scrollbar" ref={scrollRef}>
          {projects.map((project, i) => (
            <a className="project-card" href={project.url} target="_blank" rel="noreferrer" key={i}>
              <img src={project.img} alt={project.title} />
              <div className="overlay">
                <h2>{project.title}</h2>
                <p>{project.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
        <button className="scroll-btn right" onClick={() => scroll("right")}>&#x276F;</button>
      </div>
      <div className="scroll-dots">
        {[0, 1].map((index) => (
          <div
            key={index}
            className={`dot ${currentPage === index ? "active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Project;
