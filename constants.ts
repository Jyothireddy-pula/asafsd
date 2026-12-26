
import { Project, Experience, Certification } from './types';

export const RESUME_DRIVE_LINK = "https://drive.google.com/file/d/1Y6LM2h5suhaWBuD7n-F1bkkZSReWTb8b/view?usp=drive_link";

export const RESUME_DATA = {
  name: "Jyothi Reddy Pula",
  role: "CS Student & Full Stack AI Engineer",
  email: "jyothireddypula@gmail.com",
  phone: "+91-7013565588",
  location: "Vijayawada, Tirupati",
  about: "I am a final year Computer Science Engineering student with a deep interest in exploring the world of Artificial Intelligence (AI) and Python (ML, DL). I am also passionate about full-stack web development. I love using technology to solve real-world problems—whether it’s creating smooth and intuitive web interfaces, building intelligent AI models, or improving system performance with advanced algorithms.",
  social: {
    github: "https://github.com/Jyothireddy-pula",
    linkedin: "https://www.linkedin.com/in/jyothireddy-pula-5b3a01337/?skipRedirect=true"
  },
  education: {
    university: "Vellore Institute of Technology, Andhra Pradesh",
    degree: "B. Tech in Computer Science & Engineering Specialization in Core",
    period: "August 2023 - May 2027",
    cgpa: "8.7"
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
      role: "Web Backend Developer Intern",
      company: "AryVerse",
      period: "March 2026 - Present",
      points: [
        "Developed and optimized REST APIs for scalable real-time communication systems.",
        "Built backend services for continuous data processing and low-latency request handling.",
        "Worked with databases and asynchronous workflows to improve backend reliability and scalability.",
        "Debugged production-level systems and collaborated in agile development environments."
      ]
    },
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
      title: "MemoryWeave",
      subtitle: "HACKSRM'25 WINNER",
      date: "Feb. 2025",
      description: "AI-powered platform that captures meaningful interactions with real-time object detection and turns them into dynamic digital narratives.",
      problem: "Cameras capture everything and surface nothing. MemoryWeave (HackSRM'25 winner) watches a live feed, detects meaningful interactions in real time, and has a team of agents turn them into a narrative timeline — under hackathon latency constraints.",
      tags: ["YOLO", "GROQ", "MULTI-AGENT AI", "ASYNCIO", "LOCAL CACHING", "COMPUTER VISION"],
      features: [
        "Built a real-time interaction narrative platform that won HackSRM'25.",
        "Processes real-time video feeds at 30 FPS using local edge object detection.",
        "Combines asynchronous local caching and event filtering to isolate key moments.",
        "Utilizes multi-agent orchestration via Groq to construct natural language diaries."
      ],
      link: "https://github.com/Jyothireddy-pula/MemoryWeave",
      image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=2070&auto=format&fit=crop",
      outcomes: [
        "30 FPS object detection",
        "<100ms latency",
        "Curated AI-generated timelines",
        "HackSRM'25 Winner"
      ],
      architectureTitle: "DETECTION -> NARRATIVE PIPELINE",
      architectureDiagram: `  +---------+  frames   +-------------+
  | camera  |---------->| yolo detect | 30 fps
  +---------+           +-------------+
                               |
                               v events <100ms
                        +--------------+
                        | local cache+ |
                        | event filter |
                        +--------------+
                               |
                               v meaningful moments
                        +--------------+
                        | multi-agent  | (groq)
                        | storytellers |
                        +--------------+
                               |
                               v
                        +--------------+
                        |  narrative   |
                        | timeline ui  |
                        +--------------+`,
      systemFlow: [
        "YOLO runs over the live camera feed at 30 FPS, emitting detection events in under 100ms.",
        "An async event filter with local caching deduplicates raw detections into \"meaningful moments\".",
        "A multi-agent storytelling layer on Groq turns moment streams into curated narrative timelines."
      ],
      hardDecisions: [
        "Split perception from narration: detection stays real-time and local, storytelling is async — neither blocks the other.",
        "Local caching between the two stages so LLM calls happen per-moment, not per-frame.",
        "Groq for storytelling inference to keep generation latency compatible with a live demo."
      ],
      tradeoffs: [
        "Event filtering trades recall for signal — some moments are missed so the timeline stays curated rather than noisy.",
        "Hackathon scope: local single-node pipeline over a distributed one; the stage boundaries were designed so stages could be split later."
      ],
      whatIBuilt: [
        "The end-to-end pipeline: YOLO detection loop, async event filter and cache, and the multi-agent narration layer."
      ]
    },
    {
      title: "MedAlert",
      subtitle: "SMART INVENTORY SOLUTIONS",
      date: "July 2025",
      description: "AI-Driven Medicine Availability & Expiry System",
      problem: "Inefficient medicine inventory management and manual expiry tracking lead to high waste rates and life-threatening stock shortages in local pharmacies. MedAlert automates expiry logs with computer vision and uses lightweight ML to predict demand, connecting local pharmacies in real-time.",
      tags: ["React", "Node.js", "MongoDB", "Google Maps API", "Python (ML/DL)"],
      features: [
        "Built a real-time platform with ML forecasting to optimize pharmacy inventory and reduce shortages by 30%",
        "Integrated deep learning for automated medicine image recognition and expiry detection, reducing errors by 40%",
        "Implemented anomaly detection for inventory irregularities, improving accuracy.",
        "Delivered AI-powered recommendations and personalized alerts, enhancing user experience.",
        "Developed scalable AI microservices with Flask, seamlessly integrated via REST APIs."
      ],
      link: "https://github.com/Jyothireddy-pula/MedAlert-",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2070&auto=format&fit=crop",
      outcomes: [
        "30% Reduction in Stock Shortages",
        "40% Accuracy Improvement in Expiry Logging",
        "Real-time Google Maps Pharmacy Tracking"
      ],
      architectureTitle: "DEMAND FORECASTING & RECOGNITION FLOW",
      architectureDiagram: `  +------------------+  image   +-------------------+
  |  Medicine Photo  |--------->|  YOLOv8 Expiry    | -> Confidence Scores
  +------------------+          +-------------------+
                                          |
                                          v detection events
                                +-------------------+
                                | Anomaly Filter +  |
                                | Predictive Model  |
                                +-------------------+
                                          |
                                          v predicted stock & alerts
                                +-------------------+
                                | Google Maps API   |
                                | Pharmacy Tracker  |
                                +-------------------+
                                          |
                                          v
                                +-------------------+
                                |  Client Push &    |
                                | Inventory Alerts  |
                                +-------------------+`,
      systemFlow: [
        "The camera takes a photo of the medicine box, detecting barcode, text, and expiry date via OCR & computer vision.",
        "Flask microservice calculates predictive restock demand based on historical purchase data using a light ML model.",
        "Google Maps Platform routes and displays pharmacies nearby that have the required medication available."
      ],
      hardDecisions: [
        "Used a lightweight Flask API instead of a heavy framework to ensure lower model loading times on low-resource servers.",
        "Chose OCR on-device/local-first to minimize latency when processing medicine text in rural areas."
      ],
      tradeoffs: [
        "Focused on regional pharmacies rather than global chains to guarantee exact location accuracy over scale.",
        "Chose local database storage fallback for offline capability during network dropouts."
      ],
      whatIBuilt: [
        "Predictive inventory forecasting model, medicine expiry YOLO/OCR detection backend, and Google Maps real-time routing portal."
      ]
    },
    {
      title: "Neurivox OS",
      subtitle: "OFFLINE-FIRST AI SYSTEM",
      date: "April 2025",
      description: "Unified AI Platform integrating research, coding, and social media tools",
      problem: "Existing AI productivity ecosystems are heavily fragmented, requiring users to juggle multiple subscriptions, open tabs, and cloud services while sacrificing privacy. Neurivox OS provides a unified, offline-first multi-agent ecosystem integrating research, writing, coding, and social media tools inside a single responsive workplace.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "OpenAI/Gemini APIs", "Multi-Agent"],
      features: [
        "Built a web-based AI platform integrating research, writing, coding, and social media tools.",
        "Provides instant AI assistance for summarization, paraphrasing, translation, content generation, and code intelligence.",
        "Supports multi-agent workflows, browser interactions, and dynamic AI model selection for efficient productivity.",
        "Ensures privacy, security, cross-platform accessibility, and scalability."
      ],
      link: "https://github.com/Jyothireddy-pula/Neurivox",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
      outcomes: [
        "Instant Multi-Agent Execution",
        "99.9% Context Retention via Vector DB",
        "Cross-Platform Code Interpreter"
      ],
      architectureTitle: "MULTI-AGENT COORDINATION WORKFLOW",
      architectureDiagram: `  +------------------+  prompt  +-------------------+
  |    User Input    |--------->| Router Agent      | -> Dynamic Model Selection
  +------------------+          +-------------------+
                                          |
                                          v task routing
                                +-------------------+
                                | Research / Code   |
                                | Specialty Agents  |
                                +-------------------+
                                          |
                                          v agent insights
                                +-------------------+
                                | Semantic memory   |
                                | Vector Database   |
                                +-------------------+
                                          |
                                          v
                                +-------------------+
                                | Final Synthesized |
                                | Workspace UI      |
                                +-------------------+`,
      systemFlow: [
        "User prompt enters the router agent, which parses intent to choose between research, writing, or coding pipelines.",
        "Specialized agents spin up as parallel workers, querying relevant vector embeddings for deep semantic context.",
        "The client-side React UI updates in real-time, displaying a step-by-step stream of execution."
      ],
      hardDecisions: [
        "Implemented client-side stream parsing to allow low-latency, real-time typing effect during heavy backend generation.",
        "Enforced a strict sandboxed execution environment on the server for dynamic python script evaluation."
      ],
      tradeoffs: [
        "Limited multi-agent nesting depth to 3 levels to maintain rapid response times and avoid infinite loops.",
        "Sacrificed deep search capabilities on minor nodes to optimize the performance of core research agents."
      ],
      whatIBuilt: [
        "Dynamic router orchestrator, multi-agent specialty executor, semantic vector caching layer, and full-stack interactive workspaces."
      ]
    },
    {
      title: "Digital-FarmBot-Shield",
      subtitle: "IOT & EDGE INTEL SYSTEM",
      date: "October 2024",
      description: "Integrated IoT and AI-Based Farming System",
      problem: "Small-scale crop fields are constantly vulnerable to wildlife intrusions and pest infestation. Traditional motion detectors suffer from high false alarm rates. Digital-FarmBot-Shield runs YOLOv8 edge inference locally on Raspberry Pi 5 to accurately target pests, fire acoustic deterrents, and push remote alerts under tight hardware constraints.",
      tags: ["Raspberry Pi 5", "Python", "YOLOv8", "OpenCV", "Blynk IoT", "Twilio API"],
      features: [
        "Developed a smart farming solution leveraging Raspberry Pi 5 and YOLOv8 for real-time detection of crop-damaging animals.",
        "Automated crop protection using repellent sound triggers and instant alerts via Blynk IoT.",
        "Enabled remote farm management with real-time logging, detection history, and SMS notifications through Twilio API.",
        "Delivered AI-powered recommendations and personalized alerts."
      ],
      link: "https://github.com/Jyothireddy-pula/-Digital-FarmBot-Shield",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop",
      outcomes: [
        "YOLOv8 Edge Protection",
        "Zero False Alarms in Trial Runs",
        "Low-Latency SMS Twilio Alerts"
      ],
      architectureTitle: "EDGE PERCEPTION -> HARASSMENT DEFENSE",
      architectureDiagram: `  +------------------+  video   +-------------------+
  |  Pi 5 Camera     |--------->| Edge YOLOv8 Model | -> Real-time animal detection
  +------------------+          +-------------------+
                                          |
                                          v positive detection
                                +-------------------+
                                | Harassment Event  |
                                | Filter Engine     |
                                +-------------------+
                                          |
                                          v trigger signals
                                +-------------------+
                                | Blynk IoT Cloud   |
                                | Twilio SMS API    |
                                +-------------------+
                                          |
                                          v
                                +-------------------+
                                | Smart Deterrent   |
                                | Repellent Sound   |
                                +-------------------+`,
      systemFlow: [
        "Raspberry Pi 5 processes camera frames locally using YOLOv8, detecting target animals or pests in under 50ms.",
        "Harassment engine validates detections over multiple frames to avoid false triggers from wind or light shifts.",
        "The physical shield triggers custom frequencies via speakers and pushes data to the Blynk Dashboard and Twilio."
      ],
      hardDecisions: [
        "Decided to run YOLOv8 on-device at the edge to enable offline-ready deterring even when remote network signals drop.",
        "Utilized lightweight C++ bindings for the camera stream loop to squeeze maximum frame rate from the Raspberry Pi."
      ],
      tradeoffs: [
        "Sacrificed higher resolution model accuracy (YOLO-large) for a compressed YOLO-nano to run smoothly at 20+ FPS on edge HW.",
        "Limited SMS alerts to once per 5 minutes to prevent spamming and conserve SMS budget."
      ],
      whatIBuilt: [
        "Raspberry Pi YOLOv8 edge inference loop, Twilio/Blynk IoT integration service, and deterrent audio trigger controllers."
      ]
    },
    {
      title: "GuidanceHub",
      subtitle: "REAL-TIME COLLABORATIVE PORTAL",
      date: "May 2024",
      description: "Alumni-Student Mentorship Portal",
      problem: "Students often face immense difficulty accessing quality alumni mentorship due to mismatched backgrounds, timezone issues, and clunky scheduling tools. GuidanceHub provides a seamless real-time matchmaking portal with WebRTC audio/video and Firestore messaging to make mentor-student collaboration immediate and frictionless.",
      tags: ["React.js", "JavaScript", "Tailwind CSS", "WebRTC", "Firebase"],
      features: [
        "Developed a React-based platform enabling students to connect with alumni via secure messaging, connection requests, and Q&A.",
        "Implemented advanced search and filter features and 1:1 video call scheduling for personalized career guidance.",
        "Enabled real-time notifications and resource sharing to enhance user engagement."
      ],
      link: "https://github.com/Jyothireddy-pula/GuidanceHub",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2084&auto=format&fit=crop",
      outcomes: [
        "Low-Latency Video Calls",
        "Structured Matchmaking Algorithm",
        "Instant Chat System with Firebase"
      ],
      architectureTitle: "WEBRTC MENTORSHIP SYNC PIPELINE",
      architectureDiagram: `  +------------------+  request +-------------------+
  |  Student Request |--------->| Matchmaker Engine | -> Matching Alumni via Tags
  +------------------+          +-------------------+
                                          |
                                          v matched pairings
                                +-------------------+
                                | Firestore Chat    |
                                | Real-time Sync    |
                                +-------------------+
                                          |
                                          v call initialization
                                +-------------------+
                                | WebRTC Signaling  |
                                | Socket.io server  |
                                +-------------------+
                                          |
                                          v
                                +-------------------+
                                | Direct Peer-Peer  |
                                | Video Mentorship  |
                                +-------------------+`,
      systemFlow: [
        "Students submit structured match requests specifying career pathways, skills, and industry domains.",
        "The matching engine coordinates with alumni profiles, setting up live Firestore real-time discussion channels.",
        "Mentors and students start direct 1-to-1 audio/video sessions using secure WebRTC connection protocols."
      ],
      hardDecisions: [
        "Used Firestore's real-time listeners for messaging instead of custom web-sockets to reduce hosting complexity.",
        "Created an automated meeting scheduler system which manages calendar sync directly to avoid timezone conflicts."
      ],
      tradeoffs: [
        "Relied on peer-to-peer WebRTC connections, sacrificing multi-participant calling in favor of higher quality 1:1 sessions.",
        "Restricted media streaming quality on slow networks to maintain call stability and voice readability."
      ],
      whatIBuilt: [
        "WebRTC peer connection wrapper, Firestore real-time messaging interface, smart matchmaking algorithm, and scheduler dashboard."
      ]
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
