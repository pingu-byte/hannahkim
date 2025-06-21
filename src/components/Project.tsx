import React, { useRef, useState, useEffect } from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock04 from '../assets/images/mock04.png';
import mock05 from '../assets/images/mock05.png';
import mock06 from '../assets/images/mock06.png';
import mock07 from '../assets/images/mock07.png';
import mock08 from '../assets/images/mock08.png';
import '../assets/styles/Project.scss';

const projects = [
  {
    title: "Intelligent Outfit Matching",
    subtitle: "A Retrieval-Augmented Generation AI Stylist that Understands Your Wardrobe.",
    img: mock01,
    url: "https://hannah-hana-kim.github.io/CASUAL.AI/",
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
    title: "Travel Plans on Linked Paths",
    subtitle: "Exploring customer itineraries through nested list structures.",
    img: mock08,
    url: "https://hannahkim.georgetown.domains/DSAN-5500/_site/",
  },
  {
    title: "Emissions and Vanishing Wild",
    subtitle: "A Dashboard on Wildlife Threats and Pollution.",
    img: mock06,
    url: "https://hannahkim.georgetown.domains/5000-website/_site/introduction.html",
  },
  {
    title: "New Face: Chat Smarter, Connect Students",
    subtitle: "A Smart Chat Application for Freshmen.",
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
