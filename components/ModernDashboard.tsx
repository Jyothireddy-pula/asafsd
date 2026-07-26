
import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Award, Layers, FileText, Code, Github, ExternalLink, Trophy, Cpu, Sparkles, Briefcase, Plus, MessageSquare, Image as ImageIcon, Globe, Star, GitFork, BarChart3, PieChart, ChevronDown, ChevronLeft, ChevronRight, GraduationCap, Mail, Phone, MapPin, Brain, Target, Palette, Linkedin, Zap, Eye, Server, MessageCircle, Download, Upload, PlusCircle, X, Trash2, Network, Cloud, Volume2, VolumeX, Copy, Check, Mic, MicOff, Activity, Terminal, Sliders, Shield, RotateCcw, Info, Menu } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import { GoogleGenAI, Chat } from "@google/genai";
import { Project } from '../types';
import { motion } from 'motion/react';
import { ProjectDetailsView } from './ProjectDetailsView';
import { collection, onSnapshot, doc, setDoc, deleteDoc, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

interface ModernDashboardProps {
  onClose?: () => void;
  onOpenPDF?: () => void;
  resumeLink?: string;
  initialAction?: 'experience' | 'projects' | 'certifications' | 'cv-download' | 'analysis' | 'skills' | 'education' | 'full-portfolio' | 'contact';
}

interface GithubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
  homepage?: string | null;
  owner: {
    login: string;
  };
}

// Structure for the raw data, we will convert this to Project type for display
interface DetailedProject {
    name: string;
    tech: string;
    about: string[];
    whyTop: string[];
    realWorld: string[];
    recruiter: string;
    link?: string;
    website?: string;
    image?: string;
}

const TOP_RATED_PROJECTS_DATA: DetailedProject[] = [
    {
        name: "SynapseFlow-AI",
        tech: "Python, Agentic AI, Memory, Tools, Real-time Actions",
        about: [
            "Reason step-by-step",
            "Maintain short- and long-term memory",
            "Use tools (APIs, code, search)",
            "Perform real-time actions autonomously"
        ],
        whyTop: [
            "Represents next-gen AI systems (2025–2030 trend)",
            "Goes beyond “chatbot” into autonomous agents",
            "Strong alignment with AI Engineer / GenAI / SDE-AI roles"
        ],
        realWorld: [
            "AI copilots",
            "Enterprise automation agents",
            "Research assistants",
            "Workflow orchestration systems"
        ],
        recruiter: "“This candidate understands agentic AI, not just LLM APIs.”",
        link: "https://github.com/Jyothireddy-pula/SynapseFlow-AI",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop"
    },
    {
        name: "Verto",
        tech: "Python, OpenCV, MediaPipe, WebSockets, Flask, Next.js, Three.js",
        about: [
            "A gesture-controlled 3D hologram interface where users interact with 3D objects using hand gestures in real time."
        ],
        whyTop: [
            "Strong computer vision + frontend + real-time systems",
            "Combines AI + XR + Human-Computer Interaction",
            "Visually impressive → excellent for demos & interviews"
        ],
        realWorld: [
            "AR/VR interfaces",
            "Touchless systems (healthcare, defense)",
            "Smart kiosks & exhibitions",
            "Metaverse interaction models"
        ],
        recruiter: "“Great blend of AI + UI + real-time engineering.”",
        link: "https://github.com/Jyothireddy-pula/Verto",
        image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?q=80&w=2070&auto=format&fit=crop"
    },
    {
        name: "GemmaSpatialX",
        tech: "Vision-Language Models, Gemma 3, Spatial Reasoning | License: Apache 2.0",
        about: [
            "A Vision-Language Model (VLM) approach that performs object detection using token-based spatial reasoning, not just bounding boxes."
        ],
        whyTop: [
            "Very research-oriented & cutting-edge",
            "Aligns with multimodal AI trends",
            "Shows understanding of how VLMs reason, not just inference"
        ],
        realWorld: [
            "Autonomous driving",
            "Robotics perception",
            "Smart surveillance",
            "Medical imaging AI"
        ],
        recruiter: "“Strong ML research mindset.”",
        link: "https://github.com/Jyothireddy-pula/GemmaSpatialX",
        image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=2032&auto=format&fit=crop"
    },
    {
        name: "Neurivox",
        tech: "TypeScript, LLMs, Code Analysis, Multi-Agent Automation | License: Apache 2.0",
        about: [
            "Code intelligence & Content summarization",
            "Research assistance",
            "Multi-agent automation"
        ],
        whyTop: [
            "Practical AI SaaS-style product",
            "Combines frontend + AI logic",
            "Useful for real users, not just demos"
        ],
        realWorld: [
            "Full-stack AI roles",
            "Startup-focused recruiters",
            "Developer tools companies"
        ],
        recruiter: "“Demonstrates full-stack product capability.”",
        link: "https://github.com/Jyothireddy-pula/Neurivox",
        image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=2006&auto=format&fit=crop"
    },
    {
        name: "ZeroScale-API",
        tech: "TypeScript, AWS Lambda, Serverless, CI/CD",
        about: [
            "A fully serverless, cost-optimized API using AWS Lambda with CI/CD automation, secure deployment, and cloud-native architecture."
        ],
        whyTop: [
            "Shows cloud & DevOps maturity",
            "Cost-optimization focus is industry-relevant",
            "Clean serverless architecture"
        ],
        realWorld: [
            "Backend Engineering",
            "Cloud Infrastructure",
            "Scalable Systems"
        ],
        recruiter: "“Understands scalable backend systems.”",
        link: "https://github.com/Jyothireddy-pula/ZeroScale-API",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    }
];

// Helper to convert DetailedProject to the standard Project type for uniform display
const getUnifiedProjects = (): Project[] => {
    const convertedTopProjects: Project[] = TOP_RATED_PROJECTS_DATA.map(p => ({
        title: p.name,
        description: p.about[0], // Use the first point of 'about' as the description
        tags: p.tech.split(',').map(t => t.trim()),
        features: [...p.whyTop, ...p.realWorld], // Combine insights into features
        link: p.link,
        website: p.website,
        image: p.image 
    }));

    // Filter out potential duplicates from RESUME_DATA if they have the same name (e.g. Neurivox)
    const existingNames = new Set(convertedTopProjects.map(p => p.title.toLowerCase()));
    
    const uniqueResumeProjects = RESUME_DATA.projects.filter(p => {
        // Simple fuzzy match check
        const cleanTitle = p.title.split(' ')[0].toLowerCase();
        return !existingNames.has(cleanTitle);
    });

    return [...convertedTopProjects, ...uniqueResumeProjects];
};

const ALL_PROJECTS = getUnifiedProjects();

const CV_ANALYSIS_TEXT = `Based on the provided data, here is a professional analysis of **Jyothi Reddy Pula’s** profile:

### **1. Core Strength: The "AI + Full Stack" Hybrid**
Jyothi stands out due to the integration of **Artificial Intelligence** with **Full Stack Web Development**. Unlike traditional developers, Jyothi doesn't just build interfaces; they build "intelligent" systems. 
*   **Web Proficiency:** Strong command of the **MERN stack** (MongoDB, Express, React, Node.js) and Next-generation tools like **TypeScript** and **Tailwind CSS**.
*   **AI Expertise:** Practical experience with **Computer Vision (YOLOv8, OpenCV)**, **Deep Learning (TensorFlow, PyTorch)**, and **LLM integration** (OpenAI/Gemini APIs).

### **2. Proven Impact Through Projects**
The portfolio demonstrates a focus on solving high-stakes, real-world problems:
*   **Healthcare (MedAlert):** Showcases the ability to use ML for predictive logistics (30% reduction in shortages) and DL for automated recognition.
*   **Agriculture (Digital-FarmBot-Shield):** Demonstrates hardware-software synergy using **Raspberry Pi 5** and IoT, proving versatility beyond just screen-based software.
*   **Productivity (Neurivox OS):** Highlights an understanding of the modern AI landscape, focusing on multi-agent workflows and API scalability.

### **3. Professional Experience & Scalability**
*   **Industry Ready:** During the **Ethnus Internship**, Jyothi worked on modular REST APIs and secure authentication, indicating a solid grasp of **SDLC**, **security**, and **cloud deployment** (Render, Vercel).
*   **Software Engineering Rigor:** Proficiency in **DSA**, **OOP**, and **Code Optimization** ensures that the code isn't just functional but scalable and efficient.

### **4. Leadership & Academic Excellence**
*   **Academic Standing:** A strong **8.7 CGPA** at **VIT Andhra Pradesh** reflects consistency and technical discipline.
*   **Leadership:** Roles as a **Marketing Team Leader** and **Core Team Member (GeeksforGeeks)** suggest high emotional intelligence, team collaboration skills, and organizational capabilities.

### **Conclusion**
Jyothi Reddy Pula is a **high-potential Full Stack AI Engineer**. Their ability to bridge the gap between complex AI models and user-friendly web applications makes them an ideal candidate for innovative tech roles, particularly in startups or R&D-focused engineering teams. 

**Key Certifications:** IBM Deep Learning & Machine Learning, Wadhwani GlobalJury Certification.`;

type MessageType = {
  role: 'user' | 'model';
  text?: string;
  type?: 'text' | 'experience' | 'combined-projects' | 'certifications' | 'stats' | 'github-projects' | 'skills' | 'education' | 'full-portfolio' | 'contact';
  data?: any;
};

const SKILL_ICONS = [
  { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
  { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
  { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'AWS', icon: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' }
];

interface TechItem {
  name: string;
  badge?: string;
  iconUrl?: string;
  customIcon?: React.ReactNode;
}

interface TechCategory {
  category: string;
  items: TechItem[];
}

const NEW_TECH_STACK: TechCategory[] = [
  {
    category: "AI SYSTEMS",
    items: [
      { 
        name: "RAG pipelines", 
        customIcon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5.5 h-5.5 text-cyan-500">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <circle cx="10" cy="13" r="3" />
            <line x1="12" y1="15" x2="16" y2="19" />
          </svg>
        ) 
      },
      { 
        name: "Multi-agent orchestration", 
        customIcon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5.5 h-5.5 text-cyan-500">
            <circle cx="12" cy="12" r="3.5" strokeDasharray="1.5 1.5" />
            <circle cx="6" cy="6" r="2.5" />
            <circle cx="18" cy="6" r="2.5" />
            <circle cx="6" cy="18" r="2.5" />
            <circle cx="18" cy="18" r="2.5" />
            <line x1="12" y1="9" x2="6" y2="6.5" />
            <line x1="12" y1="9" x2="18" y2="6.5" />
            <line x1="12" y1="15" x2="6" y2="17.5" />
            <line x1="12" y1="15" x2="18" y2="17.5" />
          </svg>
        ) 
      },
      { 
        name: "Embeddings", 
        customIcon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5.5 h-5.5 text-cyan-500">
            <line x1="3" y1="21" x2="21" y2="21" />
            <line x1="3" y1="21" x2="3" y2="3" />
            <line x1="3" y1="21" x2="15" y2="9" />
            <circle cx="8" cy="14" r="1.5" fill="currentColor" />
            <circle cx="14" cy="6" r="1.5" fill="currentColor" />
            <circle cx="18" cy="14" r="1.5" fill="currentColor" />
            <line x1="8" y1="14" x2="14" y2="6" strokeDasharray="2" />
            <line x1="14" y1="6" x2="18" y2="14" strokeDasharray="2" />
          </svg>
        ) 
      },
      { 
        name: "Semantic retrieval", 
        customIcon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5.5 h-5.5 text-cyan-500">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <path d="M8 11h6M9 8h4M10 14h2" />
          </svg>
        ) 
      }
    ]
  },
  {
    category: "LLMS",
    items: [
      { name: "OpenAI", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg" },
      { name: "Groq", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Groq_logo.svg" },
      { name: "Cerebras", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Cerebras_Logo.svg" },
      { name: "PydanticAI", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pydantic.svg" },
      { name: "LangChain", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/langchain.svg" },
      { 
        name: "Prompt engineering", 
        customIcon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5.5 h-5.5 text-amber-500">
            <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
          </svg>
        ) 
      }
    ]
  },
  {
    category: "BACKEND",
    items: [
      { name: "FastAPI", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "REST APIs", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/postman.svg" },
      { 
        name: "AsyncIO", 
        customIcon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5.5 h-5.5 text-sky-400">
            <circle cx="12" cy="12" r="10" strokeDasharray="16 8" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        ) 
      },
      { name: "WebSockets", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/socketdotio.svg" },
      { name: "Celery", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/celery.svg" },
      { 
        name: "Task queues", 
        customIcon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5.5 h-5.5 text-cyan-400">
            <rect x="3" y="16" width="18" height="4" rx="1" />
            <rect x="3" y="10" width="18" height="4" rx="1" />
            <rect x="3" y="4" width="18" height="4" rx="1" />
            <path d="M7 6v12M17 6v12" strokeDasharray="2" />
          </svg>
        ) 
      }
    ]
  },
  {
    category: "DATA",
    items: [
      { name: "PostgreSQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "NeonDB", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/neon.svg" },
      { name: "Supabase", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/supabase.svg" },
      { name: "Redis", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
      { 
        name: "pgvector", 
        customIcon: (
          <div className="relative w-6 h-6 flex items-center justify-center">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" className="w-5 h-5" />
            <div className="absolute -bottom-1 -right-1 bg-cyan-500 text-white rounded-full p-0.5 border border-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4.5" className="w-2.5 h-2.5">
                <line x1="5" y1="19" x2="19" y2="5" />
                <polyline points="12 5 19 5 19 12" />
              </svg>
            </div>
          </div>
        ) 
      },
      { name: "Qdrant", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/qdrant.svg" },
      { name: "Pinecone", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pinecone.svg" }
    ]
  },
  {
    category: "DEVOPS",
    items: [
      { name: "Docker", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "GitHub Actions", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg" },
      { name: "AWS", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
      { name: "Pytest", iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pytest.svg" }
    ]
  }
];

const AdvancedTechStack = () => (
  <div className="w-full bg-[#0d1117] border border-slate-800 rounded-2xl p-4 md:p-12 shadow-2xl relative overflow-hidden">
    <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"></div>
    <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"></div>

    <div className="mb-12">
      <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
        // WHAT I WORK WITH
      </div>
      <h3 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase">
        TECH STACK
      </h3>
    </div>

    <div className="flex flex-col gap-10">
      {NEW_TECH_STACK.map((cat) => (
        <div key={cat.category} className="flex flex-col lg:flex-row gap-6 lg:gap-12 py-6 first:pt-0 last:pb-0 border-b last:border-0 border-slate-800/60">
          <div className="w-full lg:w-1/4 shrink-0 flex items-center">
            <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded bg-cyan-500 shrink-0"></span>
              {cat.category}
            </h4>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {cat.items.map((item) => (
              <div 
                key={item.name} 
                className="flex items-center gap-4 py-2 px-3 rounded-xl bg-slate-900/30 border border-transparent hover:border-slate-800 hover:bg-[#161b22]/40 transition-all duration-300 group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                  {item.customIcon ? (
                    item.customIcon
                  ) : item.iconUrl ? (
                    <img 
                      src={item.iconUrl} 
                      alt={item.name} 
                      className="w-6 h-6 object-contain" 
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const fallbackText = document.createElement('span');
                        fallbackText.className = "text-[#0d1117] font-black text-xs font-mono tracking-tight";
                        fallbackText.innerText = item.badge || item.name.substring(0, 2).toUpperCase();
                        target.parentNode?.appendChild(fallbackText);
                      }}
                    />
                  ) : (
                    <span className="text-[#0d1117] font-black text-xs font-mono tracking-tight">
                      {item.badge}
                    </span>
                  )}
                </div>

                <span className="text-base font-semibold text-slate-300 group-hover:text-white transition-colors duration-300">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const UserAvatar = () => (
    <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/10 to-transparent pointer-events-none" />
        <User size={18} className="text-zinc-400 group-hover:text-zinc-200 transition-colors duration-300" />
    </div>
);

const BotAvatar = () => (
    <div className="w-11 h-11 rounded-xl bg-[#0d1117] border border-cyan-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.1)] relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none" />
        <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-500"></span>
        </span>
        <Bot size={18} className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
    </div>
);

const SuggestionChip = ({ label, onClick }: { label: string, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className="relative overflow-hidden px-5 py-2.5 bg-zinc-950/80 hover:bg-cyan-500/10 text-zinc-300 hover:text-white text-sm rounded-full transition-all duration-300 border border-zinc-800/80 hover:border-cyan-500/40 shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] whitespace-nowrap font-mono tracking-wide shrink-0 cursor-pointer flex items-center gap-2 group"
    >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/60 group-hover:bg-cyan-400 group-hover:animate-pulse transition-all"></span>
        <span>{label}</span>
    </button>
);

const StatItem = ({ value, label }: { value: string, label: string }) => (
    <div className="flex flex-col items-center justify-center bg-[#090d16] border border-slate-900 rounded-xl py-4 px-3 shadow-inner group hover:border-cyan-500/20 transition-all duration-300">
        <span className="text-3xl font-black text-white tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent group-hover:text-cyan-400 transition-colors">{value}</span>
        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mt-1 font-bold">{label}</span>
    </div>
);

// --- Chat Contact View ---
const ChatContactView = ({ onOpenResume }: { onOpenResume: () => void }) => {
    const [isSending, setIsSending] = useState(false);
    const [sendSuccess, setSendSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: '', contact: '', message: '' });

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);
        try {
            await setDoc(doc(db, 'messages', Date.now().toString()), {
                ...formData,
                timestamp: serverTimestamp()
            });
            setSendSuccess(true);
            setFormData({ name: '', contact: '', message: '' });
            setTimeout(() => setSendSuccess(false), 5000);
        } catch (error) {
            console.error("Error sending message", error);
            alert("Failed to send message. Please try again.");
        } finally {
            setIsSending(false);
        }
    };

    return (
    <div className="flex flex-col gap-6 w-full max-w-2xl animate-fadeIn">
        <div className="bg-zinc-900/40 rounded-2xl p-8 border border-zinc-800/80 shadow-lg">
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">Contact Information</h3>
            <div className="space-y-6">
                 {/* Email */}
                 <div className="flex items-center gap-5 p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50 hover:border-cyan-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                        <Mail size={24} />
                    </div>
                    <div className="overflow-hidden">
                        <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Email</div>
                        <div className="text-white text-lg font-medium truncate" title={RESUME_DATA.email}>{RESUME_DATA.email}</div>
                    </div>
                 </div>
                 {/* Phone */}
                 <div className="flex items-center gap-5 p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50 hover:border-cyan-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                        <Phone size={24} />
                    </div>
                    <div>
                        <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Phone</div>
                        <div className="text-white text-lg font-medium">{RESUME_DATA.phone}</div>
                    </div>
                 </div>
                 {/* Location */}
                 <div className="flex items-center gap-5 p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50 hover:border-cyan-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Location</div>
                        <div className="text-white text-lg font-medium">{RESUME_DATA.location}</div>
                    </div>
                 </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
                 <a href={RESUME_DATA.social.github} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 p-4 rounded-xl transition-all text-white font-medium group">
                    <Github size={20} className="group-hover:scale-110 transition-transform" /> GitHub
                 </a>
                 <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#0077b5] hover:bg-[#006396] p-4 rounded-xl transition-all text-white font-medium shadow-lg shadow-blue-900/10 group">
                    <Linkedin size={20} className="group-hover:scale-110 transition-transform"/> LinkedIn
                 </a>
            </div>
            
             <button 
               onClick={(e) => { e.preventDefault(); onOpenResume(); }} 
               className="w-full mt-6 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 rounded-xl p-4 text-center font-black text-zinc-950 text-lg shadow-lg shadow-cyan-500/10 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
            >
                <FileText size={20} /> View Resume
            </button>
        </div>

        {/* Send Message Form */}
        <div className="bg-zinc-900/40 rounded-2xl p-8 border border-zinc-800/80 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">Send a Message</h3>
            {sendSuccess ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                    <Check size={20} />
                    <span>Message sent successfully! I will get back to you soon.</span>
                </div>
            ) : (
                <form onSubmit={handleSendMessage} className="space-y-4 flex flex-col">
                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-zinc-600"
                    />
                    <input 
                        type="text" 
                        placeholder="Your Email or WhatsApp Number" 
                        required
                        value={formData.contact}
                        onChange={(e) => setFormData({...formData, contact: e.target.value})}
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-zinc-600"
                    />
                    <textarea 
                        placeholder="Your Message..." 
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-zinc-600 resize-none custom-scrollbar-dark"
                    />
                    <button 
                        type="submit" 
                        disabled={isSending}
                        className="w-full bg-cyan-500 text-zinc-950 font-bold py-3 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                        {isSending ? "Sending..." : "Send Message"} <Mail size={18} />
                    </button>
                </form>
            )}
        </div>
    </div>
);}

// Deterministic generator to guarantee that the graph is completely static and never changes on render
const getSeededLevel = (col: number, row: number): number => {
    // We want a beautiful, fixed, static pattern that resembles the user's screenshot.
    // Lighter in Jul-Aug (cols 0-8), heavier in Nov-Apr (cols 16-44)
    const hash = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
    const rand = hash - Math.floor(hash); // pseudo-random between 0 and 1
    
    if (col < 8) { // Jul - Aug
        return rand > 0.94 ? 2 : (rand > 0.88 ? 1 : 0);
    } else if (col < 16) { // Sep - Oct
        return rand > 0.88 ? 3 : (rand > 0.72 ? 2 : (rand > 0.45 ? 1 : 0));
    } else if (col < 44) { // Nov - Apr (High activity, lots of dark/bright green)
        const isDenseDay = row === 1 || row === 3 || row === 5;
        const threshold = isDenseDay ? 0.3 : 0.45;
        if (rand < threshold) return 0;
        if (rand < 0.65) return 1;
        if (rand < 0.82) return 2;
        if (rand < 0.93) return 3;
        return 4;
    } else { // May - Jun
        return rand > 0.90 ? 3 : (rand > 0.75 ? 2 : (rand > 0.50 ? 1 : 0));
    }
};

// Fully interactive, pixel-perfect replication of GitHub's Contribution Graph & Activity
const GithubContributionGraph = () => {
    const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    
    // Completely static 53x7 grid of contributions using the deterministic seeded generator
    const columns = Array.from({ length: 53 }, (_, colIndex) => {
        return Array.from({ length: 7 }, (_, rowIndex) => {
            return getSeededLevel(colIndex, rowIndex);
        });
    });

    const getColorClass = (level: number) => {
        switch (level) {
            case 0: return "bg-[#161b22] hover:bg-slate-800"; // No contributions
            case 1: return "bg-[#0e4429] hover:bg-emerald-800"; // Low
            case 2: return "bg-[#006d32] hover:bg-emerald-700"; // Medium-low
            case 3: return "bg-[#26a641] hover:bg-green-500"; // Medium-high
            case 4: return "bg-[#39d353] hover:bg-green-400"; // High
            default: return "bg-[#161b22]";
        }
    };

    return (
        <div className="w-full mt-12 animate-fadeIn bg-[#0d1117]/60 border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div className="flex flex-col gap-1">
                    <span className="text-3xl font-extrabold text-white tracking-tight">519 contributions</span>
                    <span className="text-slate-400 text-sm font-medium">in the last year</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-[#161b22] hover:bg-[#1f242c] rounded-xl border border-slate-800 text-slate-300 text-xs font-semibold cursor-pointer transition-all shadow-md select-none">
                    <span>Contribution settings</span>
                    <ChevronDown size={14} />
                </div>
            </div>

            {/* Scrollable Container for graph */}
            <div className="overflow-x-auto custom-scrollbar-dark pb-2">
                <div className="min-w-[720px] flex flex-col">
                    {/* Month Labels */}
                    <div className="flex pl-8 text-[11px] text-slate-500 font-medium h-6 select-none">
                        {months.map((month, idx) => (
                            <div key={idx} style={{ width: `${100 / 12}%` }} className="text-left">
                                {month}
                            </div>
                        ))}
                    </div>

                    {/* Grid Layout */}
                    <div className="flex gap-2">
                        {/* Days of week */}
                        <div className="flex flex-col justify-between text-[10px] text-slate-500 font-medium h-[94px] w-6 pr-1 select-none py-1">
                            <span></span>
                            <span>Mon</span>
                            <span></span>
                            <span>Wed</span>
                            <span></span>
                            <span>Fri</span>
                            <span></span>
                        </div>

                        {/* Grid Columns */}
                        <div className="flex-1 flex gap-[3.5px]">
                            {columns.map((week, weekIdx) => (
                                <div key={weekIdx} className="flex flex-col gap-[3.5px]">
                                    {week.map((level, dayIdx) => (
                                        <div
                                            key={dayIdx}
                                            className={`w-[10px] h-[10px] rounded-[2px] transition-all duration-200 cursor-pointer transform hover:scale-[1.4] hover:z-10 hover:shadow-[0_0_12px_rgba(52,211,153,0.8)] ${getColorClass(level)}`}
                                            title={`${level === 0 ? 'No' : level * 2 + 1} contributions on day ${dayIdx + 1} of week ${weekIdx + 1}`}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer details */}
            <div className="flex justify-between items-center mt-6 text-[11px] text-slate-500 font-semibold select-none border-t border-slate-800/60 pt-4">
                <a href="https://docs.github.com/articles/why-are-my-contributions-not-showing-up-on-my-profile" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
                    Learn how we count contributions
                </a>
                <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-[#161b22]" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-[#0e4429]" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-[#006d32]" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-[#26a641]" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-[#39d353]" />
                    <span>More</span>
                </div>
            </div>
        </div>
    );
};

const AboutSection = () => {
    const principles = [
        "Clean Architecture",
        "Performance First",
        "Scalable Systems",
        "Continuous Learning",
        "Production Mindset"
    ];

    const capabilityCards = [
        {
            title: "Backend Engineering",
            tech: ["Node.js", "Express", "REST APIs", "Microservices"],
            icon: <Server className="text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300" size={32} />
        },
        {
            title: "AI Engineering",
            tech: ["Machine Learning", "Computer Vision", "PyTorch", "OpenCV"],
            icon: <Brain className="text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300" size={32} />
        },
        {
            title: "Distributed Systems",
            tech: ["System Design", "Scalable Architecture", "Databases", "Performance"],
            icon: <Network className="text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300" size={32} />
        },
        {
            title: "Cloud & Deployment",
            tech: ["AWS", "CI/CD", "Docker", "Linux"],
            icon: <Cloud className="text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300" size={32} />
        }
    ];

    return (
        <div className="flex flex-col gap-16 w-full animate-fadeIn select-none relative py-4">
            {/* Elegant Background Grid / Particles Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            {/* Subtle radial glow to replicate Vercel/Stripe style */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Header Section */}
            <div className="text-center flex flex-col items-center relative z-10">
                <span className="text-sm font-mono tracking-[0.25em] text-cyan-400 uppercase font-semibold mb-3">
                    ABOUT
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.2] mb-6">
                    Software Engineer focused on<br />
                    <span className="text-cyan-400 font-black drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]">
                        robust backend architectures<br />&amp; scalable data systems.
                    </span>
                </h2>
                <p className="text-slate-400 text-sm md:text-base font-mono tracking-wide border border-slate-800 bg-[#0d1117]/80 rounded-full px-6 py-2 shadow-inner">
                    Backend Engineer • AI Developer • Distributed Systems • Product Engineering
                </p>
            </div>

            {/* Split Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
                
                {/* Left Side (Main Content) */}
                <div className="lg:col-span-5 flex flex-col gap-8">
                    <div className="relative group">
                        {/* Subtle animated glowing border on container hover */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[20px] opacity-10 group-hover:opacity-20 transition duration-500 blur" />
                        
                        <div className="relative bg-[#09090b]/80 border border-slate-800/80 rounded-[20px] p-8 md:p-10 shadow-2xl backdrop-blur-md">
                            <h3 className="text-slate-100 font-extrabold text-2xl mb-6 flex items-center gap-3">
                                <span className="w-1.5 h-6 bg-cyan-500 rounded-full" />
                                Who I Build For
                            </h3>
                            <div className="space-y-6 text-slate-300 text-base md:text-lg leading-relaxed font-sans">
                                <p>
                                    I build reliable software that solves real-world problems through scalable backend architecture, intelligent automation, and modern engineering practices.
                                </p>
                                <p>
                                    My work focuses on designing APIs, distributed systems, cloud-ready applications, and AI-powered solutions that are maintainable, performant, and production-ready.
                                </p>
                                <p>
                                    From backend engineering to machine learning, I enjoy transforming complex ideas into products that create measurable impact.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side (Engineering Capability Cards) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {capabilityCards.map((card, idx) => (
                        <div key={idx} className="group relative">
                            {/* Animated glowing border for each card */}
                            <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-500/20 to-blue-600/10 rounded-[20px] opacity-0 group-hover:opacity-100 transition duration-500 blur-[6px]" />
                            
                            <div className="relative h-full bg-[#09090b]/90 border border-slate-800/80 group-hover:border-cyan-500/30 rounded-[20px] p-8 flex flex-col justify-between shadow-xl transition-all duration-300 transform group-hover:-translate-y-1.5 select-none overflow-hidden animate-fadeIn">
                                {/* Flowing particles inside the card */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/[0.02] rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/[0.05] transition-all duration-500" />
                                
                                <div className="flex flex-col gap-6">
                                    <div className="w-14 h-14 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-center shadow-inner">
                                        {card.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-slate-100 font-bold text-xl mb-3 tracking-tight group-hover:text-cyan-400 transition-colors">
                                            {card.title}
                                        </h4>
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {card.tech.map((t, i) => (
                                                <span key={i} className="px-2.5 py-1 bg-slate-900/60 text-slate-400 font-mono text-xs rounded border border-slate-800/50 group-hover:text-slate-300 group-hover:border-slate-800 transition-colors">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Engineering Principles Section */}
            <div className="border-t border-slate-800/60 pt-12 mt-4 relative z-10 flex flex-col items-center">
                <span className="text-xs font-mono tracking-[0.2em] text-slate-500 uppercase font-semibold mb-6">
                    Engineering Principles
                </span>
                <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
                    {principles.map((p, idx) => (
                        <div 
                            key={idx}
                            className="relative group cursor-default"
                        >
                            <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
                            <div className="relative px-6 py-2.5 bg-[#09090b]/60 border border-slate-800 hover:border-cyan-500/40 rounded-full text-slate-400 hover:text-cyan-400 font-mono text-sm tracking-wide transition-all duration-300 shadow-sm flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/40 group-hover:bg-cyan-400 group-hover:animate-pulse" />
                                {p}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ContactSection = ({ onOpenResume }: { onOpenResume: () => void }) => (
    <div className="w-full animate-fadeIn mt-12 select-none">
        <div className="text-center mb-16">
            <span className="text-xs sm:text-sm font-mono text-cyan-400 uppercase tracking-[0.3em] font-medium block mb-4">// GET IN TOUCH</span>
            <h2 className="text-6xl sm:text-7xl md:text-[8rem] xl:text-[9rem] font-black uppercase tracking-tighter text-white leading-none">
                let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]">talk.</span>
            </h2>
            <p className="text-slate-400 text-lg sm:text-xl md:text-2xl max-w-4xl font-light mx-auto mt-6">
                have a project in mind, a role to fill, or just want to discuss deep systems scaling? drop me a message.
            </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <div className="flex-1 flex flex-col gap-8">
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <Mail size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Email</div>
                        <div className="text-white text-xl font-medium truncate select-all">{RESUME_DATA.email}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <Phone size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Phone</div>
                        <div className="text-white text-xl font-medium select-all">{RESUME_DATA.phone}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Location</div>
                        <div className="text-white text-xl font-medium">{RESUME_DATA.location}</div>
                    </div>
                </div>
                
                <div className="flex gap-6 mt-6">
                    <a href={RESUME_DATA.social.github} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 flex items-center justify-center gap-4 hover:border-cyan-500/40 hover:bg-[#161b22] hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 text-white text-xl font-medium">
                        <Github size={28} className="text-cyan-400" /> GitHub
                    </a>
                    <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 flex items-center justify-center gap-4 hover:border-cyan-500/40 hover:bg-[#161b22] hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 text-white text-xl font-medium">
                        <Linkedin size={28} className="text-cyan-400" /> LinkedIn
                    </a>
                </div>

                <button 
                   onClick={(e) => { e.preventDefault(); onOpenResume(); }} 
                   className="w-full bg-cyan-950/40 border border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-950/80 rounded-2xl p-6 text-center font-bold text-cyan-400 hover:text-white text-xl shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300"
                >
                    View Resume
                </button>
            </div>

            {/* Contact Form (Visual Only) */}
            <div className="flex-[1.5] bg-[#0d1117] border border-slate-800 rounded-2xl p-12 relative overflow-hidden tech-grid shadow-2xl">
                 <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"></div>
                 <div className="grid grid-cols-2 gap-8 mb-8 relative z-10">
                     <div>
                         <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Name</label>
                         <input type="text" placeholder="your name" className="w-full bg-[#111827]/80 border border-slate-800 rounded-xl px-6 py-5 text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300" />
                     </div>
                     <div>
                         <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Email</label>
                         <input type="email" placeholder="you@email.com" className="w-full bg-[#111827]/80 border border-slate-800 rounded-xl px-6 py-5 text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300" />
                     </div>
                 </div>
                 <div className="mb-10 relative z-10">
                     <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Message</label>
                     <textarea rows={6} placeholder="hey, i'd like to discuss a project..." className="w-full bg-[#111827]/80 border border-slate-800 rounded-xl px-6 py-5 text-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 resize-none"></textarea>
                 </div>
                 <button className="relative overflow-hidden group bg-cyan-400 text-zinc-950 font-black px-10 py-5 rounded-xl flex items-center gap-3 hover:bg-cyan-300 transition-all duration-300 text-lg shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_35px_rgba(34,211,238,0.5)] border border-cyan-300 z-10">
                     send message <Send size={20} />
                 </button>
            </div>
        </div>
    </div>
);

const SkillsStatsView = () => (
  <div className="flex flex-col w-full mt-6 animate-fadeIn space-y-12">
    {/* Advanced Categorized Tech Stack */}
    <AdvancedTechStack />

    {/* Quick Stats & Human Skills */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full">
        {/* Quick Stats Panel */}
        <div className="bg-[#0d1117] rounded-2xl p-10 border border-slate-800 flex flex-col gap-10 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/5 rounded-full blur-2xl pointer-events-none"></div>
            <div>
                <h3 className="text-slate-200 font-bold mb-8 flex items-center gap-3 text-xl">
                    <BarChart3 size={28} className="text-cyan-400"/>
                    quick stats
                </h3>
                <div className="grid grid-cols-3 gap-y-10 gap-x-6 mb-6">
                    <StatItem value={RESUME_DATA.education.cgpa} label="cgpa" />
                    <StatItem value="4+" label="projects" />
                    <StatItem value="5+" label="certifications" />
                    <StatItem value="2" label="internships" />
                    <StatItem value="2" label="leadership" />
                    <StatItem value="Final" label="year" />
                </div>
            </div>
            
            <div className="mt-auto flex items-center gap-3 text-base text-cyan-400 font-medium pt-4 border-t border-slate-800/50">
               <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
               </span>
               available for opportunities
            </div>
        </div>

        {/* Human Skills Panel */}
        <div className="bg-[#0d1117] rounded-2xl p-10 border border-slate-800 flex flex-col gap-8 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/5 rounded-full blur-2xl pointer-events-none"></div>
            <div>
                <h3 className="text-slate-200 font-bold mb-8 flex items-center gap-3 text-xl">
                    <Brain size={28} className="text-cyan-400"/>
                    human skills & qualities
                </h3>
                <div className="flex flex-wrap gap-4">
                    {RESUME_DATA.skills.softSkills.map(s => (
                        <span key={s} className="px-6 py-3 bg-[#161b22] border border-cyan-900/30 text-cyan-400 text-base font-medium rounded-full shadow-sm hover:border-cyan-500/50 transition-colors cursor-default">
                            {s}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    </div>
    
    {/* GitHub Contribution Graph Section */}
    <GithubContributionGraph />
  </div>
);

const EducationCard = () => (
    <div className="w-full bg-zinc-900/40 rounded-2xl p-12 border border-zinc-800/80 relative shadow-lg animate-fadeIn mt-6 group">
        <h3 className="text-cyan-400 font-bold text-2xl mb-8 tracking-wide flex items-center gap-4">
            <GraduationCap size={28} /> Education
        </h3>
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-8">
            <div className="flex flex-col gap-4">
                <h4 className="text-white font-bold text-3xl leading-tight group-hover:text-cyan-400 transition-colors">{RESUME_DATA.education.university}</h4>
                <div className="text-zinc-400 text-xl font-medium">{RESUME_DATA.education.degree}</div>
            </div>
            <div className="flex flex-col md:items-end gap-5 shrink-0">
                <span className="text-cyan-400 text-lg font-mono font-medium tracking-tight bg-cyan-500/10 px-5 py-2.5 rounded">
                    {RESUME_DATA.education.period}
                </span>
                <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-zinc-950 px-6 py-3 rounded-lg font-black text-xl shadow-lg shadow-cyan-900/10 flex items-center justify-center">
                    CGPA: {RESUME_DATA.education.cgpa}
                </div>
            </div>
        </div>
    </div>
);

const getExperienceTags = (company: string, role: string): string[] => {
    const name = company.toLowerCase();
    if (name.includes('aryverse')) {
        return ['REST APIs', 'Backend', 'Real-time', 'Scalability'];
    }
    if (name.includes('ethnus')) {
        return ['MERN Stack', 'Node.js', 'Express', 'Cloud Deployment'];
    }
    return ['Software Engineering', 'Full Stack', 'Web Development'];
};

const ExperienceCard: React.FC<{ role: string, company: string, period: string, points: string[] }> = ({ role, company, period, points }) => {
    const tags = getExperienceTags(company, role);
    const year = period.match(/\d{4}/)?.[0] || "2025";
    
    // Framer motion animation variants
    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1], // Custom elegant out-expo easing
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    };

    return (
        <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="w-full relative group"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start border-b border-zinc-900 pb-12 last:border-0 last:pb-0">
                {/* Year Column */}
                <div className="col-span-1 lg:col-span-2">
                    <h4 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-500 font-mono tracking-tight leading-none group-hover:text-white transition-all duration-300 select-none">
                        {year}
                    </h4>
                </div>
                
                {/* Company & Role Column */}
                <div className="col-span-1 lg:col-span-4">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-100 uppercase tracking-tight leading-none mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                        {company}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-cyan-400 uppercase tracking-widest leading-relaxed mt-1">
                        {role}
                    </p>
                    <div className="text-zinc-600 text-xs font-mono mt-1.5">
                        {period}
                    </div>
                </div>

                {/* Description & Tags Column */}
                <div className="col-span-1 lg:col-span-6 space-y-6">
                    <ul className="space-y-4 text-zinc-300 text-base sm:text-lg leading-relaxed font-sans font-light">
                        {points.map((pt, i) => (
                            <li key={i} className="flex gap-3 items-start group/item hover:text-white transition-colors duration-200">
                                <span className="text-cyan-400/85 font-mono select-none mt-0.5 shrink-0">—</span>
                                <span>{pt}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-wrap gap-2.5">
                        {tags.map((tag) => (
                            <span 
                                key={tag}
                                className="px-4 py-2 bg-zinc-950 border border-zinc-800 text-zinc-500 text-xs rounded hover:bg-zinc-900 hover:text-cyan-400 hover:border-cyan-500/20 transition-all duration-300 uppercase font-mono tracking-wider cursor-default"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const ProjectCard: React.FC<{ project: Project, onDelete?: () => void, onClick?: () => void }> = ({ project, onDelete, onClick }) => (
    <div 
        onClick={onClick}
        className={`bg-zinc-950/60 backdrop-blur-md rounded-2xl overflow-hidden border border-zinc-900 hover:border-cyan-500/35 hover:shadow-[0_12px_40px_rgba(6,182,212,0.12)] transition-all duration-300 flex flex-col h-full group relative ${onClick ? 'cursor-pointer hover:-translate-y-1.5' : ''}`}
    >

        <div className="h-48 bg-zinc-950 relative overflow-hidden shrink-0">
            {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-zinc-950 flex items-center justify-center">
                    <Code className="text-zinc-700 group-hover:text-cyan-500/50 transition-colors duration-500" size={44}/>
                </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-90" />
            <div className="absolute top-4 left-4">
                 <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px] font-mono tracking-widest rounded shadow-sm backdrop-blur-md uppercase">
                    PROJ_NODE
                 </span>
            </div>
        </div>
        
        <div className="p-6 flex flex-col flex-1">
            <h3 className="text-white font-bold text-lg mb-2 drop-shadow-md flex items-center justify-between gap-2 group-hover:text-cyan-400 transition-colors duration-300">
                <span>{project.title}</span>
                <ExternalLink size={15} className="text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
            </p>
            
            {project.features && project.features.length > 0 && (
                <ul className="text-slate-500 text-xs mb-4 list-disc pl-4 space-y-1">
                    {project.features.slice(0, 2).map((feature, i) => (
                        <li key={i} className="line-clamp-1">{feature}</li>
                    ))}
                </ul>
            )}

            <div className="mt-auto space-y-4">
                 <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-zinc-900/80 text-cyan-400 text-[11px] font-mono rounded border border-zinc-800/80">
                            #{tag}
                        </span>
                    ))}
                    {project.tags.length > 3 && (
                        <span className="px-2 py-0.5 bg-zinc-900/50 text-zinc-500 text-[11px] font-mono rounded border border-zinc-800/30">
                            +{project.tags.length - 3}
                        </span>
                    )}
                 </div>
                 
                 <div className="flex gap-3">
                     {project.link && (
                         <a 
                            href={project.link} 
                            target="_blank" 
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-mono font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 py-2 rounded-xl transition-all shadow-md shadow-cyan-500/5 cursor-pointer"
                         >
                            <Github size={13} /> <span>SRC_CODE</span>
                         </a>
                     )}
                     {(project.website || project.link) && (
                        <a 
                            href={project.website || project.link}
                            target="_blank"
                            rel="noreferrer" 
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-mono font-bold text-zinc-300 bg-zinc-900/60 hover:bg-zinc-800/80 py-2 rounded-xl transition-all border border-zinc-800 cursor-pointer"
                        >
                             <Globe size={13} /> <span>LIVE_DEMO</span>
                        </a>
                     )}
                 </div>
            </div>
        </div>
    </div>
);

const CertificationCard: React.FC<{ title: string, issuer: string, logo?: string }> = ({ title, issuer, logo }) => (
    <div className="bg-zinc-900/40 p-8 rounded-2xl border border-zinc-800/80 flex items-center gap-6 hover:border-cyan-500/30 transition-all duration-300">
        <div className="w-16 h-16 bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex items-center justify-center flex-shrink-0">
            {logo ? <img src={logo} alt={logo} className="w-full" /> : <Award className="text-cyan-400" />}
        </div>
        <div>
            <h4 className="text-white font-bold text-lg mb-2">{title}</h4>
            <p className="text-cyan-400 text-base font-medium">{issuer}</p>
        </div>
    </div>
);

interface AddProjectModalProps {
    onClose: () => void;
    onSave: (project: Project) => void;
}

const AddProjectModal: React.FC<AddProjectModalProps> = ({ onClose, onSave }) => {
    const [newProject, setNewProject] = useState<Partial<Project>>({
        title: '',
        description: '',
        tags: [],
        link: '',
        features: [],
        image: ''
    });
    const [tempTag, setTempTag] = useState('');

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 700000) {
                alert('Image is too large. Please upload an image smaller than 700KB.');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewProject(prev => ({ ...prev, image: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        if (!newProject.title || !newProject.description) return;
        
        const projectToAdd: Project = {
            title: newProject.title,
            description: newProject.description,
            tags: newProject.tags || [],
            features: newProject.features || [],
            link: newProject.link,
            website: newProject.website,
            image: newProject.image
        };
        onSave(projectToAdd);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-[#161b22] border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-300">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center sticky top-0 bg-[#161b22] z-10">
                    <h2 className="text-2xl font-bold text-white">Add New Project</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-lg">
                        <X size={24} />
                    </button>
                </div>
                
                <div className="p-8 space-y-6">
                    {/* Image Upload */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-slate-400 uppercase">Project Cover Image</label>
                        <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center bg-[#0d1117] hover:border-blue-500 transition-colors relative group">
                            {newProject.image ? (
                                <img src={newProject.image} alt="Preview" className="max-h-64 rounded shadow-lg object-contain" />
                            ) : (
                                <>
                                    <Upload size={48} className="text-slate-600 mb-4 group-hover:text-blue-500" />
                                    <p className="text-slate-400 text-center">Click or drag to upload image</p>
                                </>
                            )}
                            <input 
                                type="file" 
                                accept="image/*" 
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                onChange={handleImageUpload}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase">Project Title</label>
                            <input 
                                type="text" 
                                className="w-full bg-[#0d1117] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 outline-none"
                                placeholder="e.g. AI Content Generator"
                                value={newProject.title}
                                onChange={e => setNewProject({...newProject, title: e.target.value})}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase">Tech Tags</label>
                            <div className="flex gap-2">
                                <input 
                                    type="text" 
                                    className="flex-1 bg-[#0d1117] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 outline-none"
                                    placeholder="Add tag and press Enter"
                                    value={tempTag}
                                    onChange={e => setTempTag(e.target.value)}
                                    onKeyDown={e => {
                                        if (e.key === 'Enter' && tempTag.trim()) {
                                            e.preventDefault();
                                            setNewProject(prev => ({
                                                ...prev, 
                                                tags: [...(prev.tags || []), tempTag.trim()]
                                            }));
                                            setTempTag('');
                                        }
                                    }}
                                />
                                <button 
                                    onClick={() => {
                                        if(tempTag.trim()) {
                                            setNewProject(prev => ({
                                                ...prev, 
                                                tags: [...(prev.tags || []), tempTag.trim()]
                                            }));
                                            setTempTag('');
                                        }
                                    }}
                                    className="bg-cyan-600 text-white px-4 rounded-lg font-bold"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {newProject.tags?.map((tag, i) => (
                                    <span key={i} className="bg-slate-800 text-cyan-400 px-2 py-1 rounded text-xs flex items-center gap-1">
                                        {tag}
                                        <button onClick={() => setNewProject(prev => ({...prev, tags: prev.tags?.filter((_, idx) => idx !== i)}))}>
                                            <X size={12} />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-400 uppercase">Description</label>
                        <textarea 
                            className="w-full bg-[#0d1117] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 outline-none h-32 resize-none"
                            placeholder="Describe your project..."
                            value={newProject.description}
                            onChange={e => setNewProject({...newProject, description: e.target.value})}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase">GitHub Link</label>
                            <input 
                                type="text" 
                                className="w-full bg-[#0d1117] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 outline-none"
                                placeholder="https://github.com/..."
                                value={newProject.link}
                                onChange={e => setNewProject({...newProject, link: e.target.value})}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase">Website / Live Demo</label>
                            <input 
                                type="text" 
                                className="w-full bg-[#0d1117] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 outline-none"
                                placeholder="https://..."
                                value={newProject.website || ''}
                                onChange={e => setNewProject({...newProject, website: e.target.value})}
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-4">
                        <button 
                            onClick={onClose}
                            className="px-6 py-3 rounded-xl text-slate-400 hover:bg-slate-800 transition-colors font-bold"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleSave}
                            className="px-8 py-3 bg-cyan-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-900/20 transition-all transform hover:scale-105"
                        >
                            Save Project
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

interface FullPortfolioViewProps { 
    onOpenResume: () => void; 
    projects: Project[]; // Changed from customProjects to full project list
    onOpenAddProject: () => void;
    onDeleteProject: (title: string) => void;
    customProjectTitles: string[];
    onSelectProject?: (project: Project, index: number) => void;
    onBackToChat?: () => void;
    onClose?: () => void;
    isFullScreen?: boolean;
}

const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject, customProjectTitles, onSelectProject, onBackToChat, onClose, isFullScreen }: FullPortfolioViewProps) => {
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    
    useEffect(() => {
        const container = document.getElementById('portfolio-scroll-container');
        if (container) {
            container.scrollTop = 0;
        }
    }, []);
    
    const navItems = [
        { name: 'About', id: 'about', icon: <User size={13} />, num: '01' },
        { name: 'Projects', id: 'projects', icon: <Code size={13} />, num: '02' },
        { name: 'Skills', id: 'skills', icon: <Cpu size={13} />, num: '03' },
        { name: 'Experience', id: 'experience', icon: <Briefcase size={13} />, num: '04' },
        { name: 'Achievements', id: 'achievements', icon: <Trophy size={13} />, num: '05' },
        { name: 'Certifications', id: 'certifications', icon: <Award size={13} />, num: '06' },
        { name: 'Contact', id: 'contact', icon: <Mail size={13} />, num: '07' }
    ];

    const scrollToSection = (id: string) => {
        setIsMobileNavOpen(false);
        document.getElementById(id)?.scrollIntoView({behavior: 'smooth', block: 'start'});
    };

    return (
    <div id="full-portfolio-view" className="flex flex-col w-full relative animate-fadeIn overflow-x-hidden">
        {/* Mobile Navigation Menu Overlay */}
        {isMobileNavOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
                    onClick={() => setIsMobileNavOpen(false)}
                ></div>
                
                <aside className="relative w-[300px] max-w-[80vw] bg-zinc-950 border-r border-zinc-900 flex flex-col h-full shrink-0 shadow-2xl animate-in slide-in-from-left duration-300">
                     <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
                         <span className="font-bold text-white text-lg">Menu</span>
                         <button onClick={() => setIsMobileNavOpen(false)} className="p-2 text-zinc-400 hover:text-white">
                             <X size={24} />
                         </button>
                     </div>
                     <div className="p-4 space-y-2 overflow-y-auto">
                        {navItems.map(item => (
                            <button
                                key={item.name}
                                onClick={() => scrollToSection(item.id)}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium"
                            >
                                <span className="text-[10px] font-mono text-cyan-500/60 font-medium w-4">{item.num}</span>
                                {item.icon}
                                <span>{item.name}</span>
                            </button>
                        ))}
                        
                        {onBackToChat && (
                             <button
                                 onClick={onBackToChat}
                                 className="w-full mt-4 flex items-center gap-3 px-4 py-3 text-sm text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 font-extrabold rounded-lg transition-all text-left shadow-lg"
                             >
                                 <MessageSquare size={18} className="text-zinc-950" /> Back to AI Agent
                             </button>
                        )}
                     </div>
                </aside>
            </div>
        )}
        
        {/* Sticky Navigation Bar - Glassmorphic & Full-bleed blend */}
        {/* Fixed Corner X Mark */}
        <button
            onClick={onClose}
            className="fixed top-4 right-4 md:top-6 md:right-6 z-[9999] p-3 md:p-4 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-full shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all flex items-center justify-center border border-red-500/30 backdrop-blur-md group"
            title="Close Portfolio"
        >
            <X size={24} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>

        <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 w-full shadow-lg transition-all duration-300 mb-16 pr-20 md:pr-24">
            <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-16 py-4 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                     <button 
                         onClick={() => setIsMobileNavOpen(true)}
                         className="lg:hidden p-2 -ml-2 text-cyan-400 hover:text-white relative"
                     >
                         <Menu size={28} />
                         <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                         <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                     </button>
                     <div 
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth', block: 'center'})}
                     >
                     <div className="relative">
                         <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
                         <div className="relative w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center font-mono font-black text-base text-white group-hover:text-cyan-400 transition-colors">
                             JR
                         </div>
                     </div>
                     <div className="flex flex-col">
                         <span className="text-sm font-black tracking-tight text-white leading-none">Jyothi Reddy</span>
                         <span className="text-[10px] font-mono text-cyan-400 tracking-widest mt-0.5">PORTFOLIO</span>
                     </div>
                 </div>
                 </div>
                 

                 
                 <nav className="hidden lg:flex items-center gap-1 bg-zinc-950/60 p-1 rounded-full border border-zinc-800/80 backdrop-blur-md">
                     {[
                         { name: 'About', id: 'about', icon: <User size={13} />, num: '01' },
                         { name: 'Projects', id: 'projects', icon: <Code size={13} />, num: '02' },
                         { name: 'Skills', id: 'skills', icon: <Cpu size={13} />, num: '03' },
                         { name: 'Experience', id: 'experience', icon: <Briefcase size={13} />, num: '04' },
                         { name: 'Achievements', id: 'achievements', icon: <Trophy size={13} />, num: '05' },
                         { name: 'Certifications', id: 'certifications', icon: <Award size={13} />, num: '06' },
                         { name: 'Contact', id: 'contact', icon: <Mail size={13} />, num: '07' }
                     ].map(item => (
                         <button 
                            key={item.name} 
                            onClick={() => document.getElementById(item.id)?.scrollIntoView({behavior: 'smooth', block: 'start'})}
                            className="px-3.5 py-1.5 rounded-full text-[11px] font-bold text-zinc-400 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all flex items-center gap-1.5 border border-transparent hover:border-cyan-500/10"
                         >
                             <span className="text-[9px] font-mono text-cyan-500/60 font-medium">{item.num}</span>
                             {item.icon}
                             <span>{item.name}</span>
                         </button>
                     ))}
                 </nav>
                 
                 <div className="flex items-center gap-3">

                     {onBackToChat && (
                         <button 
                            onClick={onBackToChat}
                            className="relative group overflow-hidden px-4 py-2.5 rounded-full text-xs font-bold text-zinc-300 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/30 hover:text-cyan-400 transition-all flex items-center gap-1.5 shadow-sm"
                         >
                            <MessageSquare size={13} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                            <span>Ask AI</span>
                         </button>
                     )}
                     <button 
                        onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                        className="relative group px-5 py-2.5 rounded-full text-xs font-bold text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all shadow-md shadow-cyan-500/10 flex items-center gap-1 hover:shadow-cyan-500/20"
                     >
                        <span>Let's Talk</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                     </button>
                 </div>
            </div>
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 xl:px-16 flex flex-col gap-48 pb-32">
            {/* About Section */}
            <section id="about" className="scroll-mt-40">
                <AboutSection />
            </section>

            {/* Projects Section - Combined */}
            <section id="projects" className="scroll-mt-40">
                 <div className="mb-20 text-center md:text-left">
                     <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">projects<span className="text-cyan-400">.</span></h2>
                     <p className="text-slate-400 text-2xl max-w-4xl">a showcase of innovation, from top-rated ai systems to full-stack applications.</p>
                 </div>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((proj, i) => (
                        <ProjectCard 
                            key={i} 
                            project={proj} 
                            onDelete={customProjectTitles.includes(proj.title) ? () => onDeleteProject(proj.title) : undefined}
                            onClick={() => onSelectProject && onSelectProject(proj, i)}
                        />
                    ))}

                    {/* Add Project hidden button */}
                    <div 
                        onClick={onOpenAddProject}
                        className="opacity-5 hover:opacity-100 flex flex-col items-center justify-center text-slate-700 transition-all cursor-pointer min-h-[50px]"
                    >
                        <span className="text-[10px]">⊕</span>
                    </div>
                 </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="scroll-mt-40">
                 <div className="mb-20 text-center md:text-left">
                     <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">skills<span className="text-cyan-400">.</span></h2>
                     <p className="text-slate-400 text-2xl max-w-4xl">tools i use, stats i'm proud of, and what i'm up to now.</p>
                 </div>
                 <SkillsStatsView />
            </section>

            {/* Experience Section */}
            <section id="experience" className="scroll-mt-40">
                 <div className="mb-24 text-center md:text-left">
                     <span className="text-xs sm:text-sm font-mono text-cyan-400 uppercase tracking-[0.3em] font-medium block mb-4 select-none">// PROFESSIONAL JOURNEY</span>
                     <h2 className="text-6xl sm:text-7xl md:text-[8rem] xl:text-[9rem] font-black uppercase tracking-tighter text-white leading-none mb-6 select-none">
                         EXPERIENCE
                     </h2>
                     <p className="text-slate-400 text-lg sm:text-xl md:text-2xl max-w-4xl font-light">
                         a collection of the teams i've built with, the systems i've scaled, and the lessons i've carried forward.
                     </p>
                 </div>
                 <div className="relative ml-0 pl-0">
                     {/* Timeline Line Container - positioned precisely to avoid space-y interference */}
                     <div className="absolute left-[16px] sm:left-[32px] -translate-x-1/2 top-[20px] sm:top-[28px] md:top-[32px] bottom-6 w-[2px] pointer-events-none z-0">
                         {/* Static background track */}
                         <div className="absolute inset-0 bg-zinc-900 rounded-full" />
                         
                         {/* Growing track */}
                         <motion.div 
                             initial={{ scaleY: 0 }}
                             whileInView={{ scaleY: 1 }}
                             viewport={{ once: true, margin: "-100px" }}
                             transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                             className="absolute inset-0 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent origin-top rounded-full shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                         />
                         
                         {/* Continuous running pulse effect traveling top-to-bottom down the line */}
                         <motion.div
                             initial={{ top: '-100px' }}
                             animate={{ top: '100%' }}
                             transition={{
                                 duration: 4,
                                 repeat: Infinity,
                                 ease: "linear"
                             }}
                             className="absolute left-1/2 -translate-x-1/2 w-[4px] h-[100px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.8)] rounded-full"
                         />
                     </div>

                     {/* Experience list container - using space-y-24 safely with no absolute siblings receiving margin-top */}
                     <div className="space-y-24">
                         {RESUME_DATA.experience.map((exp, i) => (
                             <div key={i} className="relative group pl-12 sm:pl-20">
                                 <motion.span 
                                     initial={{ scale: 0, opacity: 0, y: -10, x: "-50%" }}
                                     whileInView={{ scale: 1, opacity: 1, y: 0, x: "-50%" }}
                                     viewport={{ once: true, margin: "-100px" }}
                                     transition={{ duration: 0.8, type: "spring", stiffness: 150, damping: 12, delay: i * 0.2 + 0.2 }}
                                     className="absolute left-[16px] sm:left-[32px] top-[8px] sm:top-[12px] md:top-[16px] w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-zinc-950 border-[4px] border-cyan-400 group-hover:border-cyan-300 transition-colors shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:shadow-[0_0_20px_rgba(34,211,238,0.7)] z-10"
                                 />
                                 <ExperienceCard {...exp} />
                             </div>
                         ))}
                     </div>
                 </div>
                 
                 {/* Positions of Responsibility */}
                 <div className="mt-32">
                     <h3 className="text-center text-4xl font-bold text-cyan-400 mb-12 tracking-wide uppercase">Positions of Responsibility</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                         {RESUME_DATA.responsibilities.map((resp, i) => (
                             <motion.div 
                                 key={i} 
                                 initial={{ opacity: 0, y: 30 }}
                                 whileInView={{ opacity: 1, y: 0 }}
                                 viewport={{ once: true, margin: "-100px" }}
                                 transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                 whileHover={{ y: -6, borderColor: 'rgba(34, 211, 238, 0.3)' }}
                                 className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-10 flex items-center gap-8 shadow-lg transition-colors group cursor-default"
                             >
                                 <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-800 group-hover:border-cyan-500/20 transition-all duration-300 shrink-0">
                                     {i % 2 === 0 ? <Bot className="text-cyan-400 animate-pulse" size={40} /> : <Cpu className="text-cyan-400 animate-pulse" size={40} />}
                                 </div>
                                 <span className="text-zinc-100 font-bold text-xl leading-relaxed">{resp}</span>
                             </motion.div>
                         ))}
                     </div>
                 </div>
            </section>

            {/* Achievements Section */}
            <section id="achievements" className="scroll-mt-40">
                 <div className="text-center mb-24">
                     <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-cyan-400 mb-6 drop-shadow-2xl" style={{ textShadow: '0 0 40px rgba(34,211,238,0.2)' }}>Achievements</h2>
                     <p className="text-slate-400 text-2xl">Milestones and recognitions along my journey</p>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                     <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-12 text-center hover:border-cyan-500/30 hover:bg-[#1c2128] transition-all h-full flex flex-col items-center justify-center gap-8 group shadow-xl">
                         <div className="w-24 h-24 rounded-2xl bg-[#0d1117] flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform shadow-inner">
                            <Trophy size={48} />
                         </div>
                         <h4 className="text-white font-bold text-xl leading-tight">Wadhwani GlobalJury Certification</h4>
                         <p className="text-base font-bold text-cyan-500 tracking-wider">2025</p>
                         <p className="text-base text-slate-400 leading-relaxed">Recognized for excellence in entrepreneurship and innovation</p>
                     </div>
                     <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-12 text-center hover:border-cyan-500/30 hover:bg-[#1c2128] transition-all h-full flex flex-col items-center justify-center gap-8 group shadow-xl">
                         <div className="w-24 h-24 rounded-2xl bg-[#0d1117] flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform shadow-inner">
                            <Star size={48} />
                         </div>
                         <h4 className="text-white font-bold text-xl leading-tight">VIT-AP Excellence</h4>
                         <p className="text-base font-bold text-cyan-500 tracking-wider">2023-Present</p>
                         <p className="text-base text-slate-400 leading-relaxed">Maintaining 8.7 CGPA in Computer Science & Engineering</p>
                     </div>
                     <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-12 text-center hover:border-cyan-500/30 hover:bg-[#1c2128] transition-all h-full flex flex-col items-center justify-center gap-8 group shadow-xl">
                         <div className="w-24 h-24 rounded-2xl bg-[#0d1117] flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform shadow-inner">
                            <Award size={48} />
                         </div>
                         <h4 className="text-white font-bold text-xl leading-tight">GfG Core Team Member</h4>
                         <p className="text-base font-bold text-cyan-500 tracking-wider">2024</p>
                         <p className="text-base text-slate-400 leading-relaxed">Active contributor to Geeks for Geeks VIT-AP Student Chapter</p>
                     </div>
                     <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-12 text-center hover:border-cyan-500/30 hover:bg-[#1c2128] transition-all h-full flex flex-col items-center justify-center gap-8 group shadow-xl">
                         <div className="w-24 h-24 rounded-2xl bg-[#0d1117] flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform shadow-inner">
                            <Target size={48} />
                         </div>
                         <h4 className="text-white font-bold text-xl leading-tight">Math Club Leadership</h4>
                         <p className="text-base font-bold text-cyan-500 tracking-wider">2024</p>
                         <p className="text-base text-slate-400 leading-relaxed">Led marketing initiatives as Marketing Team Leader</p>
                     </div>
                 </div>
            </section>

            {/* Certifications Section */}
            <section id="certifications" className="scroll-mt-40">
                 <div className="text-center mb-24">
                     <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-cyan-400 mb-6 drop-shadow-2xl" style={{ textShadow: '0 0 40px rgba(34,211,238,0.2)' }}>Certifications</h2>
                     <p className="text-slate-400 text-2xl">Professional certifications validating my expertise</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                     {RESUME_DATA.certifications.map((cert, i) => (
                        <CertificationCard key={i} {...cert} />
                     ))}
                     <div className="bg-[#1e293b] p-10 rounded-2xl border border-slate-700/50 flex items-center gap-8 hover:bg-[#252f42] transition-colors shadow-lg group">
                        <div className="w-24 h-24 bg-white rounded-2xl p-5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Trophy className="text-cyan-500 w-full h-full" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-xl mb-3">Wadhwani GlobalJury</h4>
                            <p className="text-cyan-400 text-lg font-medium">Wadhwani Foundation</p>
                        </div>
                    </div>
                    <div className="bg-[#1e293b] p-10 rounded-2xl border border-slate-700/50 flex items-center gap-8 hover:bg-[#252f42] transition-colors shadow-lg group">
                        <div className="w-24 h-24 bg-cyan-600 rounded-2xl p-5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Code className="text-white w-full h-full" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-xl mb-3">Python for Data Science</h4>
                            <p className="text-cyan-400 text-lg font-medium">IBM</p>
                        </div>
                    </div>
                    <div className="bg-[#1e293b] p-10 rounded-2xl border border-slate-700/50 flex items-center gap-8 hover:bg-[#252f42] transition-colors shadow-lg group">
                        <div className="w-24 h-24 bg-cyan-600 rounded-2xl p-5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <BarChart3 className="text-white w-full h-full" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-xl mb-3">Data Science Foundations</h4>
                            <p className="text-cyan-400 text-lg font-medium">IBM</p>
                        </div>
                    </div>
                 </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-40">
                 <ContactSection onOpenResume={onOpenResume} />
            </section>
        </div>
    </div>
    );
};

const SLASH_COMMANDS = [
  { cmd: '/projects', desc: 'Display Jyothi\'s projects', type: 'projects' },
  { cmd: '/skills', desc: 'Display skills stats & radar', type: 'skills' },
  { cmd: '/experience', desc: 'View work experience timeline', type: 'experience' },
  { cmd: '/certifications', desc: 'Show certifications & awards', type: 'certifications' },
  { cmd: '/contact', desc: 'Show contact options & CV download', type: 'contact' },
  { cmd: '/clear', desc: 'Clear active chat session history', type: 'clear' }
];

const ModernDashboard: React.FC<ModernDashboardProps> = ({ onClose, onOpenPDF, resumeLink, initialAction }) => {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<MessageType[]>([
      { role: 'model', type: 'text', text: "Hello! I am Jyothi's AI Portfolio Assistant. I can show you his experience, projects, skills, and even analyze his resume for you. How can I help?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  // Advanced Chatbot States
  const [isHudOpen, setIsHudOpen] = useState(true);
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [activeSpeechId, setActiveSpeechId] = useState<number | null>(null);
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "SYS_INIT: SUCCESSFUL",
    "AGENT_ID: JYOTHI_GPT_CORE_v3.5",
    "MEM_BUFFER: STABLE [0.24 MB]",
    "COGNITIVE_GRID: RESPONSIVE",
    "SYSTEM_READY_FOR_GUEST_HANDSHAKE"
  ]);
  const [compatibilityScore, setCompatibilityScore] = useState(85);
  const [latencyValue, setLatencyValue] = useState(120); // ms
  const [speechSynthesisSupported, setSpeechSynthesisSupported] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const handleResize = () => setIsMobileWindow(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      setSpeechSynthesisSupported(true);
    }
  }, []);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setSystemLogs(prev => {
      const updated = [...prev, `[${timestamp}] ${message}`];
      if (updated.length > 12) {
        return updated.slice(updated.length - 12);
      }
      return updated;
    });
  };

  const speakMessage = (text: string, msgIdx: number) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (activeSpeechId === msgIdx) {
      window.speechSynthesis.cancel();
      setActiveSpeechId(null);
      addLog("SPEECH_SYNTHESIS: CANCELLED BY USER");
      return;
    }

    window.speechSynthesis.cancel();
    
    // Clean text to avoid reading markdown formatting
    const cleanText = text
      .replace(/[\*_#`\[\]\(\)\-]/g, ' ')
      .replace(/https?:\/\/\S+/g, 'link');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.onend = () => {
      setActiveSpeechId(null);
      addLog("SPEECH_SYNTHESIS: PLAYBACK_COMPLETED");
    };
    utterance.onerror = () => {
      setActiveSpeechId(null);
      addLog("SPEECH_SYNTHESIS: FAILED_OR_INTERRUPTED");
    };

    setActiveSpeechId(msgIdx);
    addLog(`SPEECH_SYNTHESIS: STARTING_PLAYBACK MSG_ID_${msgIdx}`);
    window.speechSynthesis.speak(utterance);
  };

  const toggleRecording = () => {
    if (typeof window === 'undefined') return;
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      addLog("VOICE_INPUT: WEB_SPEECH_RECOGNITION_UNSUPPORTED");
      alert("Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      addLog("VOICE_INPUT: SESSION_STOPPED");
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsRecording(true);
        addLog("VOICE_INPUT: LISTENING_ACTIVE");
      };

      rec.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setChatInput(text);
        addLog(`VOICE_INPUT: CAPTURED "${text.substring(0, 20)}..."`);
      };

      rec.onerror = (err: any) => {
        console.error(err);
        setIsRecording(false);
        addLog(`VOICE_INPUT_ERROR: ${err.error || 'UNKNOWN'}`);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (e) {
      console.error(e);
      addLog("VOICE_INPUT: INITIATION_FAILED");
    }
  };

  // Load Custom Projects
  const [customProjects, setCustomProjects] = useState<Project[]>(() => {
    if (typeof window !== 'undefined') {
        try {
            const stored = localStorage.getItem('custom_added_projects');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            return [];
        }
    }
    return [];
  });

  // Load Hidden Projects (Deleted Default Ones)
  const [hiddenProjects, setHiddenProjects] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
        try {
            const stored = localStorage.getItem('hidden_projects');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            return [];
        }
    }
    return [];
  });

  // Sync custom_projects from Firestore in real-time
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'custom_projects'), (snapshot) => {
      const projects: Project[] = [];
      snapshot.forEach((docSnap) => {
        projects.push(docSnap.data() as Project);
      });
      setCustomProjects(projects);
      try {
        localStorage.setItem('custom_added_projects', JSON.stringify(projects));
      } catch (e) {
        console.error(e);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'custom_projects');
    });

    return () => unsubscribe();
  }, []);

  // Sync hidden_projects from Firestore in real-time
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'hidden_projects'), (snapshot) => {
      const hidden: string[] = [];
      snapshot.forEach((docSnap) => {
        hidden.push(docSnap.id);
      });
      setHiddenProjects(hidden);
      try {
        localStorage.setItem('hidden_projects', JSON.stringify(hidden));
      } catch (e) {
        console.error(e);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'hidden_projects');
    });

    return () => unsubscribe();
  }, []);

  // State for Add Project Modal
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);

  // State for Selected Project Detail Modal
  const [selectedProject, setSelectedProject] = useState<{ project: Project; index: number } | null>(null);

  // Admin state
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [lastAddedProject, setLastAddedProject] = useState<string | null>(null);

  const [adminActionPending, setAdminActionPending] = useState<'add' | {type: 'delete', title: string} | 'view_messages' | null>(null);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminPasswordError, setAdminPasswordError] = useState(false);

  const requestAdminAction = (action: 'add' | {type: 'delete', title: string} | 'view_messages') => {
      if (isAdminAuth) {
          executeAdminAction(action);
      } else {
          setAdminActionPending(action);
          setAdminPasswordInput('');
          setAdminPasswordError(false);
      }
  };

  const executeAdminAction = async (action: 'add' | {type: 'delete', title: string} | 'view_messages') => {
      if (action === 'add') {
          setIsAddProjectOpen(true);
      } else if (action === 'view_messages') {
          setIsMessagesOpen(true);
      } else if (action.type === 'delete') {
          await proceedDeleteProject(action.title);
      }
  };

  const handleDeleteProject = (title: string) => {
      requestAdminAction({type: 'delete', title});
  };

  const proceedDeleteProject = async (title: string) => {
        try {
            const docId = title.replace(/[^a-zA-Z0-9_\-]/g, '_');
            await deleteDoc(doc(db, 'custom_projects', docId));
        } catch (error) {
            handleFirestoreError(error, OperationType.DELETE, 'projects');
        }
  };

  const handleAdminPasswordSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (adminPasswordInput === 'Michael@vit09') {
          setIsAdminAuth(true);
          setAdminPasswordError(false);
          if (adminActionPending) {
              executeAdminAction(adminActionPending);
          }
          setAdminActionPending(null);
      } else {
          setAdminPasswordError(true);
      }
  };

  const handleUndoAdd = async () => {
      if (!lastAddedProject) return;
      try {
          const docId = lastAddedProject.replace(/[^a-zA-Z0-9_\-]/g, '_');
          await deleteDoc(doc(db, 'custom_projects', docId));
          setLastAddedProject(null);
      } catch (error) {
          console.error("Undo error", error);
      }
  };

  // Admin Messages state
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);
  const [adminMessages, setAdminMessages] = useState<any[]>([]);

  useEffect(() => {
      if (isMessagesOpen && isAdminAuth) {
          const unsubscribe = onSnapshot(query(collection(db, 'messages')), (snapshot) => {
              const msgs = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()})).sort((a:any, b:any) => {
                  const timeA = a.timestamp?.toMillis() || 0;
                  const timeB = b.timestamp?.toMillis() || 0;
                  return timeB - timeA;
              });
              setAdminMessages(msgs);
          });
          return () => unsubscribe();
      }
  }, [isMessagesOpen, isAdminAuth]);

  // Sidebar resizing states
  const [sidebarWidth, setSidebarWidth] = useState(300);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isResizingRef = useRef(false);

  // Chat panel resizing states
  const [chatPanelHeight, setChatPanelHeight] = useState(240);
  const [isMobileWindow, setIsMobileWindow] = useState(typeof window !== 'undefined' && window.innerWidth < 768);

  const isResizingChatRef = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizingRef.current) {
        const newWidth = Math.max(180, Math.min(700, e.clientX));
        setSidebarWidth(newWidth);
      }
      if (isResizingChatRef.current) {
        const newHeight = Math.max(160, Math.min(600, window.innerHeight - e.clientY));
        setChatPanelHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      isResizingRef.current = false;
      isResizingChatRef.current = false;
      document.body.classList.remove('cursor-col-resize', 'cursor-row-resize', 'select-none');
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const [viewMode, setViewMode] = useState<'chat' | 'full-portfolio'>(() => {
    return initialAction === 'full-portfolio' ? 'full-portfolio' : 'chat';
  });

  const handleShortcutClick = (action: string) => {
    if (action === 'full-portfolio') {
        setViewMode('full-portfolio');
        return;
    }

    if (viewMode === 'full-portfolio') {
        let elementId = action;
        if (action === 'projects') elementId = 'projects';
        else if (action === 'experience') elementId = 'experience';
        else if (action === 'skills') elementId = 'skills';
        else if (action === 'education') elementId = 'education';
        else if (action === 'certifications') elementId = 'certifications';
        else if (action === 'contact') elementId = 'contact';
        else if (action === 'analysis') elementId = 'achievements';

        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            if (action === 'cv-download') {
                if (onOpenPDF) onOpenPDF();
            } else {
                setViewMode('chat');
                handleAction(action as any);
            }
        }
    } else {
        handleAction(action as any);
    }
  };

  const handleSaveProject = async (project: Project) => {
        if (!project.title || !project.description) {
            alert('Title and description are required.');
            return;
        }
        try {
            // Standardize title-based document ID matching isValidId constraint from rules
            const docId = project.title.replace(/[^a-zA-Z0-9_\-]/g, '_');
            await setDoc(doc(db, 'custom_projects', docId), {
                title: project.title,
                description: project.description || '',
                tags: project.tags || [],
                link: project.link || '',
                website: project.website || '',
                features: project.features || [],
                updatedAt: serverTimestamp()
            });
            setIsAddProjectOpen(false);
            setLastAddedProject(project.title);
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'custom_projects');
        }
  };



  useEffect(() => {
    if (scrollRef.current) {
        const lastMsg = messages[messages.length - 1];
        if (lastMsg?.type === 'full-portfolio') {
             setTimeout(() => {
                 const element = document.getElementById('full-portfolio-view');
                 if (element) {
                     element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                 }
             }, 100);
        } else if (lastMsg && lastMsg.role === 'model') {
             // Scroll to the beginning/top of the newly generated model response so that it doesn't jump to the bottom of long content
             setTimeout(() => {
                 const element = document.getElementById(`chat-msg-${messages.length - 1}`);
                 if (element && scrollRef.current) {
                     const containerTop = scrollRef.current.getBoundingClientRect().top;
                     const elementTop = element.getBoundingClientRect().top;
                     const relativeTop = elementTop - containerTop + scrollRef.current.scrollTop;
                     
                     scrollRef.current.scrollTo({
                         top: Math.max(0, relativeTop - 24),
                         behavior: 'smooth'
                     });
                 }
             }, 150);
        } else {
             // Default scroll to bottom for typing states and user messages
             scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }
  }, [messages, isTyping]);

  const handleAction = async (type: 'experience' | 'projects' | 'certifications' | 'cv-download' | 'analysis' | 'skills' | 'education' | 'full-portfolio' | 'contact') => {
      let userText = "";
      let responseType: MessageType['type'] = 'text';

      switch(type) {
          case 'full-portfolio':
              userText = "Show me the full portfolio view";
              responseType = 'full-portfolio';
              break;
          case 'experience':
              userText = "Show me your experience";
              responseType = 'experience';
              break;
          case 'projects':
              userText = "Show me all projects";
              responseType = 'combined-projects';
              break;
          case 'certifications':
              userText = "List certifications";
              responseType = 'certifications';
              break;
          case 'analysis':
               userText = "Analyze the CV";
               responseType = 'text';
               break;
          case 'skills':
               userText = "Show me your skills and stats";
               responseType = 'skills';
               break;
          case 'education':
               userText = "Show me your education";
               responseType = 'education';
               break;
          case 'cv-download':
              userText = "Download Resume";
              if (onOpenPDF) onOpenPDF();
              return;
          case 'contact':
              userText = "How can I contact you?";
              responseType = 'contact';
              break;
      }

      setMessages(prev => [...prev, { role: 'user', text: userText }]);
      setIsTyping(true);

      if (type === 'analysis') {
           // Efficiently return the pre-baked high-quality analysis
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', text: CV_ANALYSIS_TEXT, type: 'text' }]);
           }, 1000);
      } else {
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: responseType }]);
           }, 800);
      }
  };

  // Handle Initial Action
  useEffect(() => {
    if (initialAction) {
        if (initialAction === 'full-portfolio') {
            setViewMode('full-portfolio');
        } else if (initialAction !== 'chat') {
            setViewMode('chat');
            handleAction(initialAction);
        } else {
            setViewMode('chat');
        }
    }
  }, [initialAction]);

  const handleAIResponse = async (prompt: string) => {
      const startTime = Date.now();
      addLog(`MODEL_CORE: INCOMING_QUERY "${prompt.substring(0, 25)}..."`);
      try {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey) {
            setTimeout(() => {
                setIsTyping(false);
                setMessages(prev => [...prev, { role: 'model', type: 'text', text: "I'm currently unable to process custom questions. Please use the shortcut buttons below!" }]);
            }, 1000);
            return;
        }
        
        if (!chatSessionRef.current) {
            addLog("MODEL_CORE: INITIALIZING_SESSION");
            const ai = new GoogleGenAI({ apiKey: apiKey });
            chatSessionRef.current = ai.chats.create({
                model: "gemini-3-flash-preview",
                config: {
                    systemInstruction: `You are 'Jyothi GPT', an AI portfolio assistant for Jyothi Reddy Pula.
                    Resume Data: ${JSON.stringify(RESUME_DATA)}
                    Current Resume Link: ${resumeLink || 'Not provided'}
                    Professional Analysis: ${CV_ANALYSIS_TEXT}
                    Be concise, professional, and helpful. Use markdown for bolding.
                    If asked for projects, summarize the key projects.
                    If asked for analysis, use the provided Professional Analysis as your primary source of truth.
                    If asked for the resume link or download, provide the Current Resume Link.`
                }
            });
        }
        
        addLog("MODEL_CORE: DISPATCHING_RETR_VECTORS");
        const result = await chatSessionRef.current.sendMessage({ message: prompt });
        const latency = Date.now() - startTime;
        setLatencyValue(latency);
        addLog(`MODEL_CORE: REPL_STABLE_OK (LATENCY: ${latency}ms)`);
        
        // Dynamic matching adjustment
        const lowerPrompt = prompt.toLowerCase();
        const keywords = ['react', 'typescript', 'python', 'ai', 'fullstack', 'ml', 'cloud', 'aws', 'data', 'developer', 'engineer'];
        const matchedCount = keywords.filter(kw => lowerPrompt.includes(kw)).length;
        if (matchedCount > 0) {
          setCompatibilityScore(prev => Math.min(100, prev + matchedCount * 2));
          addLog(`COGNITIVE_MATCH: +${matchedCount * 2}% ALIGNMENT`);
        }

        setMessages(prev => [...prev, { role: 'model', text: result.text, type: 'text' }]);
      } catch (err) {
        addLog("MODEL_CORE_ERROR: STREAM_EXCEPTION_OCCURRED");
        setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to the neural network. Please try again later.", type: 'text' }]);
      } finally {
        setIsTyping(false);
      }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!chatInput.trim()) return;

      const userMessage = chatInput;
      setShowSlashMenu(false);
      setChatInput('');

      // Check for Slash Commands
      if (userMessage.startsWith('/')) {
          const cmd = userMessage.trim().toLowerCase();
          setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
          setIsTyping(true);
          
          if (cmd === '/projects') {
               addLog("SYS_DISPATCHER: SLASH_CMD_PROJECTS");
               setTimeout(() => {
                   setIsTyping(false);
                   setMessages(prev => [...prev, { role: 'model', type: 'combined-projects' }]);
               }, 800);
               return;
          }
          if (cmd === '/skills') {
               addLog("SYS_DISPATCHER: SLASH_CMD_SKILLS");
               setTimeout(() => {
                   setIsTyping(false);
                   setMessages(prev => [...prev, { role: 'model', type: 'skills' }]);
               }, 800);
               return;
          }
          if (cmd === '/experience') {
               addLog("SYS_DISPATCHER: SLASH_CMD_EXPERIENCE");
               setTimeout(() => {
                   setIsTyping(false);
                   setMessages(prev => [...prev, { role: 'model', type: 'experience' }]);
               }, 800);
               return;
          }
          if (cmd === '/certifications') {
               addLog("SYS_DISPATCHER: SLASH_CMD_CERTIFICATIONS");
               setTimeout(() => {
                   setIsTyping(false);
                   setMessages(prev => [...prev, { role: 'model', type: 'certifications' }]);
               }, 800);
               return;
          }
          if (cmd === '/contact') {
               addLog("SYS_DISPATCHER: SLASH_CMD_CONTACT");
               setTimeout(() => {
                   setIsTyping(false);
                   setMessages(prev => [...prev, { role: 'model', type: 'contact' }]);
               }, 800);
               return;
          }
          if (cmd === '/clear') {
               resetChat();
               return;
          }
      }

      setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
      setIsTyping(true);

      addLog(`CLIENT_GUEST: SUBMITTED_QUERY`);

      const lowerMsg = userMessage.toLowerCase();
      
      // Heuristic checks for rich UI triggers
      if (lowerMsg.includes('full portfolio') || lowerMsg.includes('all')) {
           addLog("SYS_DISPATCHER: TRIG_FULL_PORTFOLIO");
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'full-portfolio' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('project') || lowerMsg.includes('gallery')) {
           addLog("SYS_DISPATCHER: TRIG_PROJECTS_GRID");
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'combined-projects' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('experience') || lowerMsg.includes('work')) {
           addLog("SYS_DISPATCHER: TRIG_EXPERIENCE");
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'experience' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('certificate') || lowerMsg.includes('certification')) {
           addLog("SYS_DISPATCHER: TRIG_CERTIFICATIONS");
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'certifications' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('top rated') || lowerMsg.includes('stars') || lowerMsg.includes('github')) {
           addLog("SYS_DISPATCHER: TRIG_PROJECTS_SHORTCUT");
           handleAction('projects');
           return;
      }
      if (lowerMsg.includes('skills') || lowerMsg.includes('stats')) {
           addLog("SYS_DISPATCHER: TRIG_SKILLS_STATS");
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'skills' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('education') || lowerMsg.includes('college') || lowerMsg.includes('study')) {
           addLog("SYS_DISPATCHER: TRIG_EDUCATION");
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'education' }]);
           }, 800);
           return;
      }

      await handleAIResponse(userMessage);
  };

  const resetChat = () => {
      addLog("SYS_ACTION: HARD_REBOOT_SESSION");
      setMessages([
        { role: 'model', type: 'text', text: "Hello! I am Jyothi's AI Portfolio Assistant. I can show you his experience, projects, skills, and even analyze his resume for you. How can I help?" }
      ]);
      setChatInput('');
      setViewMode('chat');
      setCompatibilityScore(85);
  };

  // Filter out hidden projects
  const visibleProjects = [...ALL_PROJECTS, ...customProjects].filter(p => !hiddenProjects.includes(p.title));

  return (
    <div className="flex w-full h-full bg-[#09090b] text-zinc-100 font-sans overflow-hidden select-text cursor-auto">
        
        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-50 flex">
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>
                
                <aside className="relative w-[300px] max-w-[80vw] bg-zinc-950 border-r border-zinc-900 flex flex-col h-full shrink-0 shadow-2xl animate-in slide-in-from-left duration-300">
                     <div className="p-6">
                         <div className="flex justify-between items-center mb-10">
                             <button
                                 onClick={() => {
                                     resetChat();
                                     setIsMobileMenuOpen(false);
                                 }}
                                 className="flex-1 flex items-center gap-3 border border-zinc-800 rounded-lg px-5 py-3 text-base hover:bg-zinc-900 transition-colors text-zinc-100"
                             >
                                 <Plus size={20} />
                                 <span>New chat</span>
                             </button>
                             <button onClick={() => setIsMobileMenuOpen(false)} className="ml-4 p-2 text-zinc-400 hover:text-white">
                                <X size={24} />
                             </button>
                         </div>

                         <div className="text-xs font-bold text-zinc-500 px-2 mb-4">SHORTCUTS</div>
                         <div className="space-y-2 overflow-y-auto max-h-[50vh] custom-scrollbar-dark">
                             <button onClick={() => { handleShortcutClick('full-portfolio'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 font-extrabold rounded-lg transition-all text-left shadow-lg mb-2">
                                 <Sparkles size={18} className="animate-pulse" /> My Portfolio
                             </button>
                             <button onClick={() => { handleShortcutClick('projects'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Layers size={18} /> Projects
                             </button>
                             <button onClick={() => { handleShortcutClick('experience'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Briefcase size={18} /> Experience
                             </button>
                             <button onClick={() => { handleShortcutClick('skills'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <PieChart size={18} /> Skills & Stats
                             </button>
                             <button onClick={() => { handleShortcutClick('education'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <GraduationCap size={18} /> Education
                             </button>
                             <button onClick={() => { handleShortcutClick('certifications'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Award size={18} /> Certifications
                             </button>
                             <button onClick={() => { handleShortcutClick('analysis'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Cpu size={18} /> Full CV Analysis
                             </button>
                             <button onClick={() => { handleShortcutClick('contact'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Mail size={18} /> Contact Me
                             </button>
                             <button onClick={() => { handleShortcutClick('cv-download'); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                                 <Download size={18} /> Download Resume
                             </button>
                         </div>
                     </div>
                     <div className="mt-auto p-6 border-t border-slate-800 bg-zinc-950">
                         <button onClick={() => { onOpenPDF && onOpenPDF(); setIsMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:text-white transition-colors text-left mb-4">
                             <FileText size={18} /> View Original CV
                         </button>
                         <div className="flex items-center gap-3 px-4 py-3 bg-[#111827]/40 rounded-xl border border-zinc-800">
                             <div className="w-10 h-10 shrink-0 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-xs font-bold text-cyan-400">
                                 JR
                             </div>
                             <div className="overflow-hidden">
                                 <div className="text-sm font-semibold text-white truncate">Jyothi Reddy</div>
                                 <div className="text-[10px] text-cyan-400 flex items-center gap-1.5">
                                     <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                                     Available
                                 </div>
                             </div>
                         </div>
                     </div>
                </aside>
            </div>
        )}

        {/* Sidebar - Desktop Only */}
        <aside style={{ width: `${sidebarWidth}px` }} className="bg-zinc-950 border-r border-zinc-900 flex-col hidden md:flex shrink-0">
             <div className="p-6">
                 <button 
                    onClick={resetChat}
                    className="w-full flex items-center gap-3 border border-zinc-800 rounded-lg px-5 py-4 text-base hover:bg-zinc-900 transition-colors text-zinc-100 mb-10"
                 >
                     <Plus size={20} />
                     <span>New chat</span>
                 </button>

                 <div className="text-xs font-bold text-zinc-500 px-2 mb-4">SHORTCUTS</div>
                 <div className="space-y-3">
                     <button onClick={() => handleShortcutClick('full-portfolio')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 font-extrabold rounded-lg transition-all text-left shadow-lg shadow-cyan-500/10 mb-4 hover:scale-[1.02]">
                         <Sparkles size={20} className="animate-pulse" /> My Portfolio
                     </button>
                     <button onClick={() => handleShortcutClick('projects')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <Layers size={20} /> Projects
                     </button>
                     <button onClick={() => handleShortcutClick('experience')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <Briefcase size={20} /> Experience
                     </button>
                     <button onClick={() => handleShortcutClick('skills')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <PieChart size={20} /> Skills & Stats
                     </button>
                     <button onClick={() => handleShortcutClick('education')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <GraduationCap size={20} /> Education
                     </button>
                     <button onClick={() => handleShortcutClick('certifications')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <Award size={20} /> Certifications
                     </button>
                     <button onClick={() => handleShortcutClick('analysis')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <Cpu size={20} /> Full CV Analysis
                     </button>
                     {/* Added Shortcuts as per request */}
                     <button onClick={() => handleShortcutClick('contact')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <Mail size={20} /> Contact Me
                     </button>
                     <button onClick={() => handleShortcutClick('cv-download')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/50 rounded-lg transition-all text-left font-medium">
                         <Download size={20} /> Download Resume
                     </button>
                 </div>
             </div>

             <div className="mt-auto p-6 border-t border-slate-800">
                 <button onClick={() => onOpenPDF && onOpenPDF()} className="w-full flex items-center gap-3 px-4 py-3 text-base text-slate-300 hover:text-white transition-colors text-left mb-4">
                     <FileText size={20} /> View Original CV
                 </button>
                 <div className="flex items-center gap-4 px-4 py-3 bg-[#111827]/40 rounded-xl border border-zinc-800">
                     <div className="w-11 h-11 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-sm font-bold text-cyan-400">
                         JR
                     </div>
                     <div className="overflow-hidden">
                         <div className="text-base font-semibold text-white truncate">Jyothi Reddy</div>
                         <div className="text-xs text-cyan-400 flex items-center gap-1.5">
                             <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                             Available
                         </div>
                     </div>
                 </div>
             </div>
        </aside>

        {/* Sidebar Drag Resizer */}
        <div 
          className="hidden md:block w-1 hover:w-2 hover:bg-cyan-500/80 active:bg-cyan-400 cursor-col-resize h-full bg-zinc-800 transition-all z-20 select-none relative group"
          onMouseDown={(e) => {
            e.preventDefault();
            isResizingRef.current = true;
            document.body.classList.add('cursor-col-resize', 'select-none');
          }}
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-8 rounded-full bg-zinc-700 group-hover:bg-cyan-400 group-active:bg-cyan-300 flex flex-col gap-1 items-center justify-center pointer-events-none">
                <span className="w-1 h-1 rounded-full bg-zinc-400/80 group-hover:bg-white"></span>
                <span className="w-1 h-1 rounded-full bg-zinc-400/80 group-hover:bg-white"></span>
                <span className="w-1 h-1 rounded-full bg-zinc-400/80 group-hover:bg-white"></span>
            </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full relative min-w-0">
            {/* Header */}
            <div className="h-20 border-b border-zinc-900 flex items-center justify-between px-6 md:px-10 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-10 shrink-0">
                <div className="flex items-center gap-4 md:hidden w-full relative">
                    <button 
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="p-2 -ml-2 text-cyan-400 hover:text-white relative"
                    >
                        <Menu size={28} />
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                    </button>
                    


                    <BotAvatar />
                    <span className="font-bold text-white text-lg truncate">Jyothi's Portfolio</span>
                </div>
                {/* Desktop Header Spacer or Title */}
                <div className="hidden md:flex items-center gap-6 text-slate-400 text-base">
                    <button 
                        onClick={() => requestAdminAction('view_messages')}
                        className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-600 hover:text-cyan-400 transition-colors"
                        title="Admin Panel"
                    >
                        <Shield size={16} />
                    </button>
                    <div className="flex items-center gap-3">
                        <Bot size={22} className="text-cyan-400 animate-pulse" /> 
                        <span className="font-bold tracking-tight text-white">{viewMode === 'full-portfolio' ? 'Full Portfolio View' : 'Portfolio AI Assistant'}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827]/40 border border-zinc-800/80 text-xs text-cyan-400 font-mono select-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                        AI Agent Active
                    </div>
                </div>
                
                <div className="flex items-center gap-3">
                    {viewMode === 'full-portfolio' && (
                        <button 
                            onClick={() => setViewMode('chat')}
                            className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 rounded-xl transition-all font-medium text-sm mr-2"
                        >
                            <MessageCircle size={16} />
                            <span>Ask AI Agent</span>
                        </button>
                    )}

                    <button 
                        onClick={onClose}
                        className="p-3 hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
                        title="Close Dashboard"
                    >
                        <ExternalLink size={24} className="text-slate-400" />
                    </button>
                </div>
            </div>

            {viewMode === 'full-portfolio' ? (
                /* Full Screen / Full Portfolio View overlay */
                <div className="fixed inset-0 w-full h-[100dvh] z-[100] bg-[#0d1117] flex flex-col overflow-hidden animate-fadeIn select-text cursor-auto">
                    <div id="portfolio-scroll-container" className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar-dark bg-[#0d1117] relative scroll-smooth">
                        <FullPortfolioView 
                            onOpenResume={() => onOpenPDF && onOpenPDF()} 
                            projects={visibleProjects} 
                            onOpenAddProject={() => requestAdminAction('add')}
                            onDeleteProject={handleDeleteProject}
                            customProjectTitles={customProjects.map(p => p.title)}
                            onSelectProject={(proj, idx) => setSelectedProject({ project: proj, index: idx })}
                            onBackToChat={() => setViewMode('chat')}
                            onClose={() => {
                                setViewMode('chat');
                                if (onClose) onClose();
                            }}
                        />
                    </div>
                </div>
            ) : (
                <>
                    {/* Flex Row container for chat + HUD */}
                    <div className="flex-1 flex overflow-hidden relative min-h-0 z-0">
                        {/* Scrollable Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 md:p-12 custom-scrollbar-dark relative" ref={scrollRef}>
                            {/* Retro tech grid background effect */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111827_1px,transparent_1px),linear-gradient(to_bottom,#111827_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none z-0" />
                            
                            <div className="relative z-10 space-y-12 pb-8">
                                {messages.map((msg, idx) => (
                                    <div key={idx} id={`chat-msg-${idx}`} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fadeIn`}>
                                        
                                        {/* Avatar */}
                                        <div className="flex-shrink-0 mt-1.5">
                                            {msg.role === 'user' ? <UserAvatar /> : <BotAvatar />}
                                        </div>

                                        {/* Content Bubble/Area */}
                                        <div className={`flex flex-col gap-2 max-w-[85%] md:max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} ${msg.type === 'full-portfolio' ? 'w-full max-w-full md:max-w-none' : ''}`}>
                                            
                                            {/* Technical Micro-label header */}
                                            <div className="flex items-center gap-2 px-1 text-[10px] font-mono tracking-widest text-zinc-600 select-none uppercase mb-0.5">
                                                {msg.role === 'user' ? (
                                                    <>
                                                        <span className="text-zinc-500 font-bold">CLIENT_GUEST://ACCESS_NODE</span>
                                                        <span>•</span>
                                                        <span className="text-zinc-600">QUERY</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span className="text-cyan-400 font-black">JYOTHI_GPT://CORE_SYS</span>
                                                        <span>•</span>
                                                        <span className="text-zinc-600">SECURE_AGENT</span>
                                                        <span>•</span>
                                                        <span className="text-zinc-700">STABLE</span>
                                                    </>
                                                )}
                                            </div>

                                            {/* Header for Bot Sections */}
                                            {msg.role === 'model' && msg.type !== 'text' && (
                                                <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-900 text-[11px] font-mono text-zinc-400 mb-1 shadow-sm">
                                                    {msg.type === 'experience' && <Briefcase size={14} className="text-cyan-400" />}
                                                    {msg.type === 'combined-projects' && <Layers size={14} className="text-cyan-400" />}
                                                    {msg.type === 'certifications' && <Award size={14} className="text-cyan-400" />}
                                                    {msg.type === 'skills' && <PieChart size={14} className="text-cyan-400" />}
                                                    {msg.type === 'education' && <GraduationCap size={14} className="text-cyan-400" />}
                                                    {msg.type === 'contact' && <Mail size={14} className="text-cyan-400" />}
                                                    {msg.type === 'full-portfolio' && <Sparkles size={14} className="text-cyan-400" />}
                                                    <span className="font-bold tracking-wider uppercase text-zinc-300">
                                                        {msg.type === 'combined-projects' ? 'Projects & Work' : msg.type === 'skills' ? 'Skills & Stats' : msg.type === 'full-portfolio' ? 'Full Portfolio' : msg.type}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Text Message */}
                                            {msg.text && (
                                                <div className={`px-8 py-5 rounded-2xl text-base md:text-lg leading-relaxed shadow-lg whitespace-pre-wrap transition-all duration-300 relative overflow-hidden group/bubble
                                                    ${msg.role === 'user' 
                                                        ? 'bg-zinc-900 border border-zinc-800 text-cyan-200 rounded-tr-none shadow-[0_4px_20px_rgba(0,0,0,0.3)] font-medium' 
                                                        : 'bg-zinc-950/90 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] backdrop-blur-md text-zinc-100 border border-zinc-900 border-l-[3px] border-l-cyan-400 rounded-tl-none shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
                                                    }`}>
                                                    {msg.role === 'model' && (
                                                        <>
                                                            {/* Tech corner accents */}
                                                            <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-zinc-800 pointer-events-none" />
                                                            <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-zinc-800 pointer-events-none" />
                                                        </>
                                                    )}
                                                    {msg.text}

                                                    {/* Action items on hover */}
                                                    {msg.role === 'model' && (
                                                        <div className="absolute right-2 bottom-2 flex items-center gap-1.5 opacity-0 group-hover/bubble:opacity-100 transition-opacity duration-300 bg-zinc-950/90 p-1 rounded-lg border border-zinc-800/80 backdrop-blur-sm">
                                                            <button 
                                                                onClick={() => {
                                                                    navigator.clipboard.writeText(msg.text || '');
                                                                    setCopiedIndex(idx);
                                                                    addLog("CLIPBOARD: COPIED_RESPONSE_TEXT");
                                                                    setTimeout(() => setCopiedIndex(null), 2000);
                                                                }}
                                                                className="p-1.5 rounded text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/60 transition-all cursor-pointer"
                                                                title="Copy to clipboard"
                                                            >
                                                                {copiedIndex === idx ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                                                            </button>
                                                            {speechSynthesisSupported && (
                                                                <button 
                                                                    onClick={() => speakMessage(msg.text || '', idx)}
                                                                    className={`p-1.5 rounded transition-all cursor-pointer ${activeSpeechId === idx ? 'text-cyan-400 animate-pulse bg-cyan-500/10' : 'text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900/60'}`}
                                                                    title={activeSpeechId === idx ? "Stop speech" : "Read aloud"}
                                                                >
                                                                    {activeSpeechId === idx ? <VolumeX size={14} /> : <Volume2 size={14} />}
                                                                </button>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            {/* Rich Content Renderers */}
                                            {/* Experience Render */}
                                            {msg.type === 'experience' && (
                                                <div className="w-full space-y-8 mt-4 min-w-0 md:min-w-[600px]">
                                                    {RESUME_DATA.experience.map((exp, i) => (
                                                        <ExperienceCard key={i} {...exp} />
                                                    ))}
                                                </div>
                                            )}

                                            {/* Combined Projects Render */}
                                            {msg.type === 'combined-projects' && (
                                                <div className="w-full flex flex-col gap-12 mt-5 min-w-0 md:min-w-[700px]">
                                                    {/* Anchor for scrolling to start */}
                                                    <div id="projects-start-anchor"></div>
                                                    <div>
                                                        <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                                                            <Layers size={32} className="text-cyan-400"/> Projects
                                                        </h3>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                            {visibleProjects.map((proj, i) => (
                                                                <ProjectCard 
                                                                    key={i} 
                                                                    project={proj} 
                                                                    onDelete={customProjects.some(p => p.title === proj.title) ? () => handleDeleteProject(proj.title) : undefined}
                                                                    onClick={() => setSelectedProject({ project: proj, index: i })}
                                                                />
                                                            ))}

                                                            {/* Add Project hidden button */}
                                                            <div 
                                                                onClick={() => { requestAdminAction('add'); }}
                                                                className="opacity-5 hover:opacity-100 flex flex-col items-center justify-center text-zinc-700 transition-all duration-300 cursor-pointer min-h-[50px]"
                                                            >
                                                                <span className="text-[10px]">⊕</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Skills & Stats Render */}
                                            {msg.type === 'skills' && (
                                                <SkillsStatsView />
                                            )}

                                            {/* Education Render */}
                                            {msg.type === 'education' && (
                                                <div className="w-full min-w-0 md:min-w-[600px]">
                                                    <EducationCard />
                                                </div>
                                            )}

                                            {/* Certifications Render */}
                                            {msg.type === 'certifications' && (
                                                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 min-w-0 md:min-w-[600px]">
                                                    {RESUME_DATA.certifications.map((cert, i) => (
                                                        <CertificationCard key={i} {...cert} />
                                                    ))}
                                                    <div className="bg-[#1e293b] p-8 rounded-xl border border-slate-700/50">
                                                        <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-3"><Trophy size={22} className="text-cyan-400"/> Achievements</h4>
                                                        <ul className="text-base text-slate-400 space-y-3 list-disc pl-6">
                                                            {RESUME_DATA.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                                                        </ul>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Contact Render */}
                                            {msg.type === 'contact' && (
                                                <div className="w-full mt-4 min-w-0 md:min-w-[600px]">
                                                    <ChatContactView onOpenResume={() => onOpenPDF && onOpenPDF()} />
                                                </div>
                                            )}

                                            {/* Full Portfolio View Render */}
                                            {msg.type === 'full-portfolio' && (
                                                <div className="w-full mt-4 relative animate-fadeIn group">
                                                    {/* Glowing Highlight Border & Background */}
                                                    <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                                                    <div className="relative bg-zinc-950/80 backdrop-blur-sm border-2 border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.25)] rounded-2xl overflow-hidden p-2">
                                                        <FullPortfolioView 
                                                            onOpenResume={() => onOpenPDF && onOpenPDF()} 
                                                            projects={visibleProjects} 
                                                            onOpenAddProject={() => requestAdminAction('add')}
                            onDeleteProject={handleDeleteProject}
                            customProjectTitles={customProjects.map(p => p.title)}
                            onSelectProject={(proj, idx) => setSelectedProject({ project: proj, index: idx })}
                                                        />
                                                    </div>
                                                </div>
                                            )}

                                        </div>
                                    </div>
                                ))}

                                {isTyping && (
                                    <div className="flex gap-6 animate-fadeIn">
                                        <BotAvatar />
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2 px-1 text-[10px] font-mono tracking-widest text-zinc-600 select-none uppercase">
                                                <span className="text-cyan-400 font-bold">JYOTHI_GPT://COMPILING</span>
                                                <span>•</span>
                                                <span className="text-zinc-600 animate-pulse">DECRYPTING...</span>
                                            </div>
                                            <div className="bg-zinc-950/80 border border-cyan-500/30 px-6 py-4 rounded-xl rounded-tl-none flex flex-col gap-2 shadow-[0_4px_20px_rgba(34,211,238,0.15)] backdrop-blur-md">
                                                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 select-none animate-pulse">
                                                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></span>
                                                    <span>AI_AGENT_GENERATING_RESPONSE...</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 mt-1">
                                                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>
                                                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>


                    </div>

                        {/* Draggable Height Resizer for Chat Bottom Panel */}
            <div 
                className="hidden md:block w-full h-1.5 bg-zinc-950 border-t border-b border-zinc-900 hover:bg-cyan-500/80 active:bg-cyan-400 transition-colors z-20 select-none relative group cursor-row-resize shrink-0"
                onMouseDown={(e) => {
                    e.preventDefault();
                    isResizingChatRef.current = true;
                    document.body.classList.add('cursor-row-resize', 'select-none');
                }}
            >
                {/* Sleek slide bar handle pill */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-1 rounded-full bg-zinc-800 group-hover:bg-cyan-300 group-active:bg-white transition-colors"></div>
            </div>

            {/* Input Area */}
            <div 
                style={{ height: isMobileWindow ? 'auto' : `${chatPanelHeight}px` }}
                className="p-4 md:p-6 bg-[#09090b] border-t border-slate-900 shrink-0 shadow-[0_-15px_30px_rgba(0,0,0,0.8)] relative z-10 flex flex-col justify-center overflow-visible md:overflow-hidden pb-8 md:pb-6"
            >
                {/* Mobile Quick Actions Grid */}
                <div className="md:hidden grid grid-cols-2 gap-2 mb-3 px-1">
                    <button onClick={() => setViewMode('full-portfolio')} className="py-2 px-3 text-xs font-bold bg-cyan-900/40 text-cyan-400 border border-cyan-500/30 rounded-lg whitespace-nowrap text-center">My Portfolio</button>
                    <button onClick={() => handleAction('projects')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Projects</button>
                    <button onClick={() => handleAction('experience')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Experience</button>
                    <button onClick={() => handleAction('skills')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Skills & Stats</button>
                    <button onClick={() => handleAction('education')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Education</button>
                    <button onClick={() => handleAction('certifications')} className="py-2 px-3 text-xs font-bold bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg whitespace-nowrap text-center">Certifications</button>
                </div>
                {/* Scrollable Suggestion Chips Slider Row with Navigation */}
                <div className="hidden md:flex relative items-center mb-4 group/slider">
                    {/* Left Scroll Button */}
                    <button 
                        type="button"
                        onClick={() => {
                            const container = document.getElementById('suggestion-chips-container');
                            if (container) container.scrollBy({ left: -200, behavior: 'smooth' });
                        }}
                        className="absolute left-0 z-20 p-2 rounded-xl bg-zinc-950/90 border border-zinc-800 text-cyan-400 hover:text-cyan-300 hover:bg-zinc-900 hover:border-cyan-500/50 transition-all shadow-[0_0_15px_rgba(34,211,238,0.25)] cursor-pointer flex items-center justify-center -translate-x-4 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300"
                        title="Scroll Left"
                    >
                        <ChevronLeft size={16} />
                    </button>

                    <div 
                        id="suggestion-chips-container"
                        className="flex flex-nowrap gap-4 overflow-x-auto pb-2 pt-1 px-1 items-center select-none custom-horizontal-scrollbar max-w-full w-full scroll-smooth"
                    >
                        <SuggestionChip label="Analyze CV" onClick={() => handleAction('analysis')} />
                        <SuggestionChip label="Show Skills & Stats" onClick={() => handleAction('skills')} />
                        <SuggestionChip label="View Projects" onClick={() => handleAction('projects')} />
                        <SuggestionChip label="Work Experience" onClick={() => handleAction('experience')} />
                        <SuggestionChip label="Certifications" onClick={() => handleAction('certifications')} />
                        <SuggestionChip label="Education" onClick={() => handleAction('education')} />
                        <SuggestionChip label="Get in Touch" onClick={() => handleAction('contact')} />
                        <button 
                            onClick={() => handleAction('cv-download')}
                            className="relative overflow-hidden px-5 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 hover:text-white text-sm rounded-full transition-all duration-300 border border-cyan-500/20 hover:border-cyan-500/50 flex items-center gap-2 whitespace-nowrap font-mono tracking-wide shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] cursor-pointer group"
                        >
                            <FileText size={16} className="text-cyan-400 group-hover:text-white transition-all" /> 
                            <span>Download CV</span>
                        </button>
                    </div>

                    {/* Right Scroll Button */}
                    <button 
                        type="button"
                        onClick={() => {
                            const container = document.getElementById('suggestion-chips-container');
                            if (container) container.scrollBy({ left: 200, behavior: 'smooth' });
                        }}
                        className="absolute right-0 z-20 p-2 rounded-xl bg-zinc-950/90 border border-zinc-800 text-cyan-400 hover:text-cyan-300 hover:bg-zinc-900 hover:border-cyan-500/50 transition-all shadow-[0_0_15px_rgba(34,211,238,0.25)] cursor-pointer flex items-center justify-center translate-x-4 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300"
                        title="Scroll Right"
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>

                <form onSubmit={handleChatSubmit} className="relative">
                    {/* Floating Slash menu */}
                    {showSlashMenu && (
                        <div className="absolute bottom-[calc(100%+12px)] left-0 right-0 bg-zinc-950/95 border border-cyan-500/30 rounded-xl p-2 shadow-[0_-10px_30px_rgba(0,0,0,0.8)] z-30 max-h-[220px] overflow-y-auto backdrop-blur-md animate-fadeIn">
                            <div className="text-[10px] font-mono tracking-widest text-cyan-400/80 px-3 py-1.5 border-b border-zinc-900 mb-1 font-bold select-none uppercase flex items-center gap-1.5">
                                <Terminal size={12} /> SLASH_COMMAND_DISPATCHER
                            </div>
                            {SLASH_COMMANDS.filter(c => c.cmd.toLowerCase().includes(chatInput.toLowerCase())).map((item) => (
                                <div 
                                    key={item.cmd}
                                    onClick={() => {
                                        setChatInput(item.cmd);
                                        setShowSlashMenu(false);
                                        addLog(`SLASH_DISPATCH: SELECT ${item.cmd}`);
                                    }}
                                    className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-cyan-500/10 hover:text-white text-zinc-300 cursor-pointer transition-colors group/item"
                                >
                                    <span className="font-mono font-bold text-cyan-400 text-sm group-hover/item:text-cyan-300">{item.cmd}</span>
                                    <span className="text-xs text-zinc-500 font-mono text-right">{item.desc}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="relative flex items-center">
                        <input 
                            type="text" 
                            value={chatInput}
                            onChange={(e) => {
                                const val = e.target.value;
                                setChatInput(val);
                                if (val.startsWith('/')) {
                                    setShowSlashMenu(true);
                                } else {
                                    setShowSlashMenu(false);
                                }
                            }}
                            placeholder={isRecording ? "Listening active... Speak now." : isMobileWindow ? "Ask AI Agent..." : "Ask about skills, education, projects... or type '/' for commands"} 
                            className={`w-full bg-[#0d1117]/95 text-white rounded-xl py-4.5 px-6 pr-32 border outline-none transition-all duration-300 placeholder:text-zinc-600 text-base md:text-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] 
                                ${isRecording 
                                    ? 'border-red-500/50 focus:border-red-400 focus:ring-1 focus:ring-red-500/30 focus:shadow-[0_0_25px_rgba(239,68,68,0.2)]' 
                                    : 'border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500/30 focus:shadow-[0_0_25px_rgba(34,211,238,0.15)]'
                                }`}
                        />

                        {/* Animated Voice Input Waveform inside input */}
                        {isRecording && (
                            <div className="absolute right-32 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                <span className="w-1 h-4 bg-red-500 rounded-full animate-bounce"></span>
                                <span className="w-1 h-6 bg-red-500 rounded-full animate-bounce [animation-delay:0.1s]"></span>
                                <span className="w-1 h-3 bg-red-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                <span className="w-1 h-5 bg-red-500 rounded-full animate-bounce [animation-delay:0.3s]"></span>
                            </div>
                        )}

                        {/* Action buttons inside input bar */}
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
                            {/* Speech Recognition Mic Toggle button */}
                            <button 
                                type="button"
                                onClick={toggleRecording}
                                className={`p-2.5 rounded-xl transition-all cursor-pointer relative group/mic ${isRecording ? 'text-white bg-red-600 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'text-zinc-400 hover:text-cyan-400 hover:bg-zinc-900'}`}
                                title={isRecording ? "Stop dictation" : "Dictate query"}
                            >
                                <Mic size={20} />
                                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-950 text-[10px] text-zinc-300 font-mono rounded opacity-0 group-hover/mic:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-zinc-800">
                                    {isRecording ? "Stop Listening" : "Voice Input"}
                                </span>
                            </button>

                            {/* Submit Send Button */}
                            <button 
                                type="submit" 
                                disabled={!chatInput.trim()}
                                className="p-2.5 rounded-xl text-zinc-400 hover:text-cyan-400 disabled:opacity-25 disabled:hover:text-zinc-400 transition-all cursor-pointer hover:bg-zinc-900"
                                title="Send query"
                            >
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </form>
                <div className="text-center mt-3">
                    <p className="text-xs text-zinc-600 font-mono tracking-wider">© 2026 Jyothi Reddy • Portfolio Assistant</p>
                </div>
            </div>
                </>
            )}
            
                        {/* Admin Messages Modal */}
            {isMessagesOpen && isAdminAuth && (
                <div className="fixed inset-0 z-[300] bg-zinc-950/90 backdrop-blur-md flex flex-col p-6 animate-fadeIn">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-4xl mx-auto flex flex-col h-full shadow-2xl relative">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center shrink-0">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <Shield className="text-cyan-400" /> Admin Inbox
                            </h2>
                            <button onClick={() => setIsMessagesOpen(false)} className="text-zinc-500 hover:text-white p-2 hover:bg-zinc-800 rounded-lg">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar-dark">
                            {adminMessages.length === 0 ? (
                                <p className="text-zinc-500 text-center mt-10">No messages found.</p>
                            ) : (
                                adminMessages.map((msg) => (
                                    <div key={msg.id} className="bg-zinc-950/50 border border-zinc-800/80 rounded-xl p-6 hover:border-cyan-500/30 transition-colors">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h4 className="text-lg font-bold text-white">{msg.name}</h4>
                                                <p className="text-sm text-cyan-400 font-mono mt-1">{msg.contact}</p>
                                            </div>
                                            <span className="text-xs text-zinc-500 font-mono bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
                                                {msg.timestamp ? new Date(msg.timestamp.toMillis()).toLocaleString() : 'Just now'}
                                            </span>
                                        </div>
                                        <p className="text-zinc-300 whitespace-pre-wrap">{msg.message}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
            
            {/* Undo UI */}
            {lastAddedProject && (
                <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2">
                    {lastAddedProject && (
                        <div className="bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5">
                            <span className="text-sm">Project added</span>
                            <button onClick={handleUndoAdd} className="text-cyan-400 hover:text-cyan-300 text-sm font-bold uppercase tracking-wider">Undo</button>
                            <button onClick={() => setLastAddedProject(null)} className="text-zinc-500 hover:text-zinc-300 ml-2">✕</button>
                        </div>
                    )}
                </div>
            )}
            
{/* Modal rendered here so it works globally */}
            {isAddProjectOpen && (
                <AddProjectModal 
                    onClose={() => setIsAddProjectOpen(false)} 
                    onSave={handleSaveProject} 
                />
            )}

            {/* Admin Password Modal */}
            {adminActionPending && (
                <div className="fixed inset-0 z-[300] bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in zoom-in duration-300 relative">
                        <button 
                            onClick={() => setAdminActionPending(null)}
                            className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 p-1"
                        >
                            <X size={20} />
                        </button>
                        <h3 className="text-xl font-bold text-white mb-2">Admin Authentication</h3>
                        <p className="text-sm text-zinc-400 mb-6">Please enter the password to {adminActionPending === 'add' ? 'add a new project' : adminActionPending === 'view_messages' ? 'view messages' : 'delete this project'}.</p>
                        
                        <form onSubmit={handleAdminPasswordSubmit} className="space-y-4">
                            <div>
                                <input 
                                    type="password" 
                                    autoFocus
                                    placeholder="Enter admin password" 
                                    value={adminPasswordInput}
                                    onChange={(e) => setAdminPasswordInput(e.target.value)}
                                    className={`w-full bg-zinc-950 border ${adminPasswordError ? 'border-red-500' : 'border-zinc-800'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors`}
                                />
                                {adminPasswordError && (
                                    <p className="text-red-500 text-xs mt-2">Incorrect password.</p>
                                )}
                            </div>
                            <button 
                                type="submit"
                                className="w-full bg-cyan-500 text-zinc-950 font-bold py-3 rounded-xl hover:bg-cyan-400 transition-colors"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Selected Project Detailed Overlay */}
            {selectedProject && (
                <ProjectDetailsView 
                    project={selectedProject.project}
                    index={selectedProject.index}
                    onClose={() => setSelectedProject(null)}
                />
            )}


        </main>
    </div>
  );
};

export default ModernDashboard;
