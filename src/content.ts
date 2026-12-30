export const me = {
  name: 'Hannah Kim',
  role: 'Software Engineer | Data Scientist',
  intro: 'I build computer vision, language model and large-scale data systems, and the web applications that put them to use.',
  photo: './images/my_image.png',
  resume: './Hannah_Kim_Resume.pdf',
  email: 'hannahhanakim@gmail.com',
  github: 'https://github.com/pingu-byte',
  linkedin: 'https://www.linkedin.com/in/hannah-k-i-m/',
}

// This describes what every project must have. A "?" means optional.
export type Project = {
  title: string
  summary: string
  tools: string[]
  image?: string
  link?: string
}

export const projects: Project[] = [
  {
    title: 'Object Recognition with LoRA',
    summary: 'Taught a pretrained ResNet-50 to recognize 20 kinds of objects, from furniture to plush toys and robots, by training only 8K parameters. 60.4% accuracy, where guessing gets 5%.',
    tools: ['PyTorch', 'LoRA', 'SAM 2.1', 'YOLO'],
    image: './images/mock09.jpeg',
    link: 'https://pingu-byte.github.io/FaithFill/',
  },
  {
    title: 'CASUAL.AI',
    summary: 'A team project that recommends outfits from your own wardrobe and explains each choice in plain language.',
    tools: ['FastAPI', 'RAG', 'FAISS'],
    image: './images/mock01.png',
    link: 'https://wearwise-production-48342712.up.railway.app/',
  },
  {
    title: 'The Data Behind the Stream',
    summary: 'Processed 1TB of TV show and audience data, and measured sentiment in 1.8M+ social media posts.',
    tools: ['PySpark', 'AWS', 'SQL', 'NLP'],
    image: './images/mock02.png',
    link: 'https://thedatabehindthestreams.netlify.app/intro.html',
  },
  {
    title: 'Nookd',
    summary: 'A reading tracker with an activity heatmap, reading streaks and suggestions based on the books you liked.',
    tools: ['SQLite', 'TF-IDF', 'Open Library'],
    image: './images/mock11_2.jpg',
    link: 'https://nookd-read.streamlit.app/',
  },
  {
    title: 'The Facts Beneath the Crisis',
    summary: 'A crisis information site you can filter by source and disaster type. Automated releases cut deploy time by 40%.',
    tools: ['Docker', 'Flask', 'MLflow'],
    image: './images/mock10_3.jpg',
    link: 'https://pingu-byte.github.io/Facts_Beneath_the_Crisis/',
  },
  {
    title: 'Watts & Whys',
    summary: 'Uncovering U.S. energy consumption trends.',
    tools: ['Statistics, Data analysis'],
    image: './images/mock03.png',
    link: 'https://drive.google.com/file/d/1dfBfXpufb0Nu8mjY_P9QyqmUz1CS6iuA/view',
  },
  {
    title: 'Climate and Ecosystem Health',
    summary: 'A study of Utah’s national parks.',
    tools: ['Data analysis'],
    image: './images/mock04.png',
    link: 'https://pepperbutton.netlify.app/',
  },
  {
    title: 'Beyond Calories and Borders',
    summary: 'A global look at food insecurity, health and inequality.',
    tools: ['Data visualization'],
    image: './images/mock05.png',
    link: 'https://pingu-byte.github.io/BeyondCaloriesandBorders/',
  },
  {
    title: 'Emissions and Vanishing Wild',
    summary: 'A dashboard on wildlife threats and pollution.',
    tools: ['Data Science'],
    image: './images/mock06.png',
    link: 'https://emissionsandvanishingwild.netlify.app/',
  },
  {
    title: 'New Face',
    summary: 'A chat app that helps first-year students meet each other.',
    tools: ['Mobile app'],
    image: './images/mock07.png',
    link: 'https://drive.google.com/file/d/1McCboQoIev721VLnGkGDtlVFTEHWj3Ai/view?usp=sharing',
  },
  {
    title: 'Travel Plans on Linked Paths',
    summary: 'Exploring customer itineraries through nested lists.',
    tools: ['Data structures'],
    image: './images/mock08.png',
    link: 'https://dsan5500.netlify.app/introduction',
  },
]

export const experience = [
  {
    dates: 'Jan 2025 to Apr 2026',
    title: 'Data Scientist',
    place: 'Massive Data Institute, Georgetown University',
    number: '100K+',
    numberLabel: 'image data processed',
    points: [
      'Built a vision pipeline that finds and cuts out objects with YOLO and SAM\u00A02.1.',
      'Wrote LoRA from scratch in PyTorch, with a trained adapter of only 33 KB.',
    ],
  },
  {
    dates: 'Jun 2024 to Dec 2024',
    title: 'Graduate Teaching Assistant',
    place: 'Georgetown University',
    number: '150+',
    numberLabel: 'students taught',
    points: [
      'Taught Python, SQL, statistical modeling and A/B testing.',
      'Guided student machine learning projects on experimental design.',
    ],
  },
  {
    dates: 'Mar 2022 to Mar 2023',
    title: 'Technical Support Data Analyst',
    place: 'Medtronic',
    number: '7%',
    numberLabel: 'fewer product defects',
    points: [
      'Traced defects to their root causes and built KPI dashboards.',
      'Resolved 95% of SLA-tracked issues for 600+ users across APAC.',
    ],
  },
  {
    dates: 'May 2018 to Oct 2018',
    title: 'Java Software Engineer',
    place: 'HealthMax',
    number: '30%',
    numberLabel: 'higher user satisfaction',
    points: [
      'Delivered a Spring Boot credential system and a Java issue-reporting platform.',
      'Tested healthcare and IoT APIs with Postman.',
    ],
  },
]

export const education = [
  { degree: 'M.Sc. in Data Science and Analytics', school: 'Georgetown University', note: 'May 2025, GPA 4.0/4.0' },
  { degree: 'B.Eng. in Software Engineering', school: 'Gachon University', note: 'February 2021' },
]

export const skills = [
  { group: 'Machine learning', items: 'PyTorch, LoRA, YOLO, SAM 2, OpenCV, RAG, FAISS, NLP, MLflow' },
  { group: 'Programming', items: 'Python, SQL, R, Java, C++, SAS, Dart' },
  { group: 'Data and cloud', items: 'Spark, Databricks, Snowflake, AWS, Azure, Docker, Kubernetes' },
  { group: 'Apps and tools', items: 'FastAPI, Flask, Spring Boot, Flutter, React, GitHub Actions' },
  { group: 'Analytics', items: 'A/B testing, statistical analysis, Tableau, Power BI' },
]
