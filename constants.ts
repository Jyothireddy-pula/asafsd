
import { Project, Experience, Certification } from './types';

export const RESUME_DRIVE_LINK = "https://drive.google.com/file/d/1s9t7840YteXAdtLCNSD-3kbJly5Ugd_t/view?usp=drive_link";

export const RESUME_DATA = {
  name: "Jyothi Reddy Pula",
  role: "CS Student & Full Stack AI Engineer",
  email: "jyothireddypula@gmail.com",
  phone: "+91-7013565588",
  location: "Vijayawada, Tirupati",
  about: "I am a 3rd-year Computer Science Engineering student with a deep interest in exploring the world of Artificial Intelligence (AI) and Python (ML, DL). I am also passionate about full-stack web development. I love using technology to solve real-world problems—whether it’s creating smooth and intuitive web interfaces, building intelligent AI models, or improving system performance with advanced algorithms.",
  social: {
    github: "https://github.com/Jyothireddy-pula",
    linkedin: "https://www.linkedin.com/in/jyothireddy-pula-5b3a01337/?skipRedirect=true"
  },
  education: {
    university: "Vellore Institute of Technology, Andhra Pradesh",
    degree: "B. Tech in Computer Science & Engineering Specialization in Core",
    period: "August 2023 - May 2027",
    cgpa: "8.6"
  },
  skills: {
    programming: ["Java", "Python", "JavaScript", "Data Structures & Algorithms", "OOP"],
    web: ["HTML", "CSS", "React.js", "Node.js"],
    backend: ["REST APIs", "MySQL", "MongoDB"],
    tools: ["Git/GitHub", "AWS (Basics)", "Docker (Basics)"],
    softwareEng: ["SDLC", "Debugging", "Code Optimization", "Agile (Scrum)"],
    softSkills: ["Problem-Solving", "Analytical Thinking", "Team Collaboration", "Communication", "Adaptability"],
    languages: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
    frontend: ["React.js", "Tailwind CSS", "HTML5", "CSS3"],
    ai: ["TensorFlow", "PyTorch", "OpenCV", "YOLOv8", "Gemini API", "OpenAI API"]
  },
  experience: [
    {
      role: "MERN FULL STACK INTERN",
      company: "ETHNUS",
      period: "May 2025 – July 2025",
      points: [
        "Designed modular REST APIs using Node.js and Express with a layered, scalable architecture.",
        "Built end-to-end backend workflows connecting data models, business logic, and frontend integrations.",
        "Implemented secure authentication and authorization with custom middleware for request validation and centralized error handling.",
        "Debugged and optimized API performance, resolving runtime and integration issues across testing and deployment cycles.",
        "Collaborated using Git-based workflows and deployed applications on Render, Vercel, and Netlify for production access."
      ]
    }
  ] as Experience[],
  projects: [
    {
      title: "MedAlert",
      description: "AI-Driven Medicine Availability & Expiry System",
      tags: ["React", "Node.js", "MongoDB", "Google Maps API", "Python (ML/DL)"],
      features: [
        "Built a real-time platform with ML forecasting to optimize pharmacy inventory and reduce shortages by 30%",
        "Integrated deep learning for automated medicine image recognition and expiry detection, reducing errors by 40%",
        "Implemented anomaly detection for inventory irregularities, improving accuracy.",
        "Delivered AI-powered recommendations and personalized alerts, enhancing user experience.",
        "Developed scalable AI microservices with Flask, seamlessly integrated via REST APIs."
      ],
      link: "https://github.com/Jyothireddy-pula/MedAlert-",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Neurivox OS",
      description: "Unified AI Platform integrating research, coding, and social media tools",
      tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "OpenAI/Gemini APIs", "Multi-Agent"],
      features: [
        "Built a web-based AI platform integrating research, writing, coding, and social media tools.",
        "Provides instant AI assistance for summarization, paraphrasing, translation, content generation, and code intelligence.",
        "Supports multi-agent workflows, browser interactions, and dynamic AI model selection for efficient productivity.",
        "Ensures privacy, security, cross-platform accessibility, and scalability."
      ],
      link: "https://github.com/Jyothireddy-pula/Neurivox",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Digital-FarmBot-Shield",
      description: "Integrated IoT and AI-Based Farming System",
      tags: ["Raspberry Pi 5", "Python", "YOLOv8", "OpenCV", "Blynk IoT", "Twilio API"],
      features: [
        "Developed a smart farming solution leveraging Raspberry Pi 5 and YOLOv8 for real-time detection of crop-damaging animals.",
        "Automated crop protection using repellent sound triggers and instant alerts via Blynk IoT.",
        "Enabled remote farm management with real-time logging, detection history, and SMS notifications through Twilio API.",
        "Delivered AI-powered recommendations and personalized alerts."
      ],
      link: "https://github.com/Jyothireddy-pula/-Digital-FarmBot-Shield",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "GuidanceHub",
      description: "Alumni-Student Mentorship Portal",
      tags: ["React.js", "JavaScript", "Tailwind CSS", "WebRTC", "Firebase"],
      features: [
        "Developed a React-based platform enabling students to connect with alumni via secure messaging, connection requests, and Q&A.",
        "Implemented advanced search and filter features and 1:1 video call scheduling for personalized career guidance.",
        "Enabled real-time notifications and resource sharing to enhance user engagement."
      ],
      link: "https://github.com/Jyothireddy-pula/GuidanceHub",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2084&auto=format&fit=crop"
    }
  ] as Project[],
  responsibilities: [
    "Marketing Team Leader (Math Club)",
    "Core Team member (Geeks for Geeks VIT AP STUDENT CHAPTER )"
  ],
  achievements: [
    "Wadhwani GlobalJury Certification 2025"
  ],
  certifications: [
    {
        title: "Deep Learning Fundamentals",
        issuer: "IBM",
        logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
    },
    {
        title: "Machine Learning with Python",
        issuer: "IBM",
        logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
    }
  ] as Certification[]
};

export const INITIAL_WINDOWS = [
  {
    id: 'portfolio',
    title: 'Jyothi_Portfolio_Manager.exe',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    content: 'portfolio' as const
  },
  {
    id: 'terminal',
    title: 'Terminal - cmd.exe',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 11,
    content: 'terminal' as const
  },
  {
    id: 'explorer',
    title: 'My Computer',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 12,
    content: 'explorer' as const
  }
];

export const WALLPAPER_URL = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop";
