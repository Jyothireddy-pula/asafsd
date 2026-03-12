
import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Award, Layers, FileText, Code, Github, ExternalLink, Trophy, Cpu, Sparkles, Briefcase, Plus, MessageSquare, Image as ImageIcon, Globe, Star, GitFork, BarChart3, PieChart, ChevronDown, GraduationCap, Mail, Phone, MapPin, Brain, Target, Palette, Linkedin, Zap, Eye, Server, MessageCircle, Download, Upload, PlusCircle, X, Trash2 } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import { GoogleGenAI, Chat } from "@google/genai";
import { Project } from '../types';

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
*   **Academic Standing:** A strong **8.6 CGPA** at **VIT Andhra Pradesh** reflects consistency and technical discipline.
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

const UserAvatar = () => (
    <div className="w-12 h-12 rounded-xl bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
        <User size={24} className="text-white" />
    </div>
);

const BotAvatar = () => (
    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
        <Bot size={24} className="text-white" />
    </div>
);

const SuggestionChip = ({ label, onClick }: { label: string, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className="px-6 py-3 bg-[#2d2d3f] hover:bg-[#3a3a4e] text-slate-200 text-base rounded-xl transition-colors border border-white/5 shadow-sm whitespace-nowrap font-medium"
    >
        {label}
    </button>
);

const StatItem = ({ value, label }: { value: string, label: string }) => (
    <div className="flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-white mb-1">{value}</span>
        <span className="text-sm text-slate-500 uppercase tracking-wider">{label}</span>
    </div>
);

// --- Chat Contact View ---
const ChatContactView = ({ onOpenResume }: { onOpenResume: () => void }) => (
    <div className="flex flex-col gap-6 w-full max-w-2xl animate-fadeIn">
        <div className="bg-[#1e293b] rounded-2xl p-8 border border-slate-700/50 shadow-lg">
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-slate-700 pb-4">Contact Information</h3>
            <div className="space-y-6">
                 {/* Email */}
                 <div className="flex items-center gap-5 p-4 bg-[#0f172a] rounded-xl border border-slate-800/50 hover:border-blue-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 shrink-0">
                        <Mail size={24} />
                    </div>
                    <div className="overflow-hidden">
                        <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Email</div>
                        <div className="text-white text-lg font-medium truncate" title={RESUME_DATA.email}>{RESUME_DATA.email}</div>
                    </div>
                 </div>
                 {/* Phone */}
                 <div className="flex items-center gap-5 p-4 bg-[#0f172a] rounded-xl border border-slate-800/50 hover:border-blue-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 shrink-0">
                        <Phone size={24} />
                    </div>
                    <div>
                        <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Phone</div>
                        <div className="text-white text-lg font-medium">{RESUME_DATA.phone}</div>
                    </div>
                 </div>
                 {/* Location */}
                 <div className="flex items-center gap-5 p-4 bg-[#0f172a] rounded-xl border border-slate-800/50 hover:border-blue-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 shrink-0">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Location</div>
                        <div className="text-white text-lg font-medium">{RESUME_DATA.location}</div>
                    </div>
                 </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
                 <a href={RESUME_DATA.social.github} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#0f172a] hover:bg-[#333] border border-slate-700 p-4 rounded-xl transition-all text-white font-medium group">
                    <Github size={20} className="group-hover:scale-110 transition-transform" /> GitHub
                 </a>
                 <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#0077b5] hover:bg-[#006396] p-4 rounded-xl transition-all text-white font-medium shadow-lg shadow-blue-900/20 group">
                    <Linkedin size={20} className="group-hover:scale-110 transition-transform"/> LinkedIn
                 </a>
            </div>
            
             <button 
               onClick={(e) => { e.preventDefault(); onOpenResume(); }} 
               className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-xl p-4 text-center font-bold text-white text-lg shadow-lg shadow-cyan-900/20 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
                <FileText size={20} /> View Resume
            </button>
        </div>
    </div>
);

// Replaced ContributionGraph with a static image as requested
const SkillsDisplayImage = () => {
    return (
        <div className="w-full mt-10 animate-fadeIn">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 px-1 gap-2">
                 <div className="text-xl font-normal text-white">Contribution History & Activity</div>
            </div>
            <div className="bg-[#0d1117] border border-slate-700/50 rounded-xl p-4 flex justify-center items-center shadow-sm overflow-hidden">
                <img 
                    src="image.png" 
                    alt="Skills Contribution" 
                    className="w-full h-auto max-w-4xl object-contain rounded-lg"
                    onError={(e) => {
                        // Fallback in case image.png is not found in the same directory
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop";
                    }}
                />
            </div>
        </div>
    );
};

const AboutSection = () => (
    <div className="flex flex-col gap-12 w-full animate-fadeIn">
        <div className="text-center">
            <h2 className="text-6xl font-bold text-white mb-4">About <span className="text-cyan-400">Me</span></h2>
            <p className="text-slate-400 text-xl max-w-4xl mx-auto">3rd-year CSE student passionate about AI, Full Stack Development & innovative solutions</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
            {/* Who I Am */}
            <div className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl p-10 shadow-lg">
                <h3 className="text-cyan-400 text-3xl font-bold mb-8">Who I Am</h3>
                <div className="space-y-8 text-slate-300 text-lg leading-relaxed">
                    <p>
                        I am a 3rd-year Computer Science Engineering student at VIT-AP University with a deep interest in exploring the world of Artificial Intelligence (AI) and Python (ML, DL). I am also passionate about full-stack web development.
                    </p>
                    <p>
                        I love using technology to solve real-world problems—whether it's creating smooth and intuitive web interfaces, building intelligent AI models, or improving system performance with advanced algorithms.
                    </p>
                    <p>
                        I am also proficient in graphic design, bringing a creative twist to technical implementations. My goal is to build innovative solutions and use my skills to make a positive impact on the world.
                    </p>
                </div>
            </div>

            {/* Feature Grid */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-6 hover:border-cyan-500/30 transition-colors shadow-lg group">
                    <Code className="text-cyan-400 group-hover:scale-110 transition-transform" size={56} />
                    <div>
                        <h4 className="text-white font-bold text-2xl mb-2">Full Stack</h4>
                        <p className="text-base text-slate-500">MERN & modern web development</p>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-6 hover:border-cyan-500/30 transition-colors shadow-lg group">
                    <Brain className="text-cyan-400 group-hover:scale-110 transition-transform" size={56} />
                    <div>
                        <h4 className="text-white font-bold text-2xl mb-2">AI/ML Enthusiast</h4>
                        <p className="text-base text-slate-500">TensorFlow, PyTorch, OpenCV</p>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-6 hover:border-cyan-500/30 transition-colors shadow-lg group">
                    <Target className="text-cyan-400 group-hover:scale-110 transition-transform" size={56} />
                    <div>
                        <h4 className="text-white font-bold text-2xl mb-2">Problem Solver</h4>
                        <p className="text-base text-slate-500">DSA & competitive coding</p>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-6 hover:border-cyan-500/30 transition-colors shadow-lg group">
                    <Palette className="text-cyan-400 group-hover:scale-110 transition-transform" size={56} />
                    <div>
                        <h4 className="text-white font-bold text-2xl mb-2">Creative</h4>
                        <p className="text-base text-slate-500">Graphic design & UI/UX</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ContactSection = ({ onOpenResume }: { onOpenResume: () => void }) => (
    <div className="w-full animate-fadeIn mt-12">
        <div className="text-center mb-12">
            <h2 className="text-6xl font-bold text-white">let's <span className="text-white">talk.</span></h2>
            <p className="text-slate-500 text-xl mt-4">have a project in mind or just want to chat? drop me a message.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <div className="flex-1 flex flex-col gap-8">
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-slate-700 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400">
                        <Mail size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Email</div>
                        <div className="text-white text-xl font-medium">{RESUME_DATA.email}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-slate-700 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400">
                        <Phone size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Phone</div>
                        <div className="text-white text-xl font-medium">{RESUME_DATA.phone}</div>
                    </div>
                </div>
                <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-10 flex items-center gap-6 hover:border-slate-700 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-[#161b22] flex items-center justify-center text-cyan-400">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Location</div>
                        <div className="text-white text-xl font-medium">{RESUME_DATA.location}</div>
                    </div>
                </div>
                
                <div className="flex gap-6 mt-6">
                    <a href={RESUME_DATA.social.github} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 flex items-center justify-center gap-4 hover:bg-[#161b22] transition-colors text-white text-xl">
                        <Github size={28} /> GitHub
                    </a>
                    <a href={RESUME_DATA.social.linkedin} target="_blank" rel="noreferrer" className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl p-6 flex items-center justify-center gap-4 hover:bg-[#161b22] transition-colors text-white text-xl">
                        <Linkedin size={28} /> LinkedIn
                    </a>
                </div>

                <button 
                   onClick={(e) => { e.preventDefault(); onOpenResume(); }} 
                   className="w-full bg-gradient-to-r from-cyan-500 to-violet-600 rounded-2xl p-6 text-center font-bold text-white text-xl shadow-lg shadow-cyan-900/20 hover:opacity-90 transition-opacity"
                >
                    View Resume
                </button>
            </div>

            {/* Contact Form (Visual Only) */}
            <div className="flex-[1.5] bg-[#0d1117] border border-slate-800 rounded-2xl p-12">
                 <div className="grid grid-cols-2 gap-8 mb-8">
                     <div>
                         <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Name</label>
                         <input type="text" placeholder="your name" className="w-full bg-[#161b22] border border-slate-700 rounded-xl px-6 py-5 text-lg text-white focus:outline-none focus:border-cyan-500 transition-colors" />
                     </div>
                     <div>
                         <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Email</label>
                         <input type="email" placeholder="you@email.com" className="w-full bg-[#161b22] border border-slate-700 rounded-xl px-6 py-5 text-lg text-white focus:outline-none focus:border-cyan-500 transition-colors" />
                     </div>
                 </div>
                 <div className="mb-10">
                     <label className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3 block">Message</label>
                     <textarea rows={6} placeholder="hey, i'd like to discuss a project..." className="w-full bg-[#161b22] border border-slate-700 rounded-xl px-6 py-5 text-lg text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"></textarea>
                 </div>
                 <button className="bg-white text-black font-bold px-10 py-5 rounded-xl flex items-center gap-3 hover:bg-gray-200 transition-colors text-lg">
                     send message <Send size={20} />
                 </button>
            </div>
        </div>
    </div>
);

const SkillsStatsView = () => (
  <div className="flex flex-col w-full mt-6 animate-fadeIn space-y-10">
    <div className="flex flex-col lg:flex-row gap-10 w-full">
        {/* Left Panel - Tech Stack */}
        <div className="flex-1 bg-[#0d1117] rounded-2xl p-10 border border-slate-800 relative shadow-lg">
          <h3 className="text-slate-200 font-bold mb-8 flex items-center gap-3 text-xl">
             <Cpu size={28} className="text-blue-500"/> Tech Stack
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-8">
            {SKILL_ICONS.map(skill => (
                <div key={skill.name} className="flex flex-col items-center gap-4 p-5 bg-[#161b22] rounded-2xl border border-slate-800 hover:border-slate-600 transition-all hover:-translate-y-1 hover:shadow-lg group cursor-default">
                    <div className="w-16 h-16 flex items-center justify-center p-3 bg-[#0d1117] rounded-xl group-hover:bg-[#1c2128] transition-colors">
                        <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-sm text-slate-400 font-medium text-center group-hover:text-blue-400 transition-colors">{skill.name}</span>
                </div>
            ))}
          </div>
          <div className="mt-12 flex justify-end items-center gap-3 text-base text-blue-500 font-medium">
             <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
             </span>
             available for opportunities
          </div>
        </div>

        {/* Right Panel - Stats */}
        <div className="flex-1 bg-[#0d1117] rounded-2xl p-10 border border-slate-800 flex flex-col gap-10 shadow-lg">
            <div>
                <h3 className="text-slate-200 font-bold mb-8 flex items-center gap-3 text-xl">
                    <BarChart3 size={28} className="text-violet-500"/>
                    quick stats
                </h3>
                <div className="grid grid-cols-3 gap-y-10 gap-x-6 mb-6">
                    <StatItem value={RESUME_DATA.education.cgpa} label="cgpa" />
                    <StatItem value="4+" label="projects" />
                    <StatItem value="5+" label="certifications" />
                    <StatItem value="1" label="internship" />
                    <StatItem value="2" label="leadership" />
                    <StatItem value="3rd" label="year" />
                </div>
            </div>

            {/* Soft Skills */}
            <div>
                <h4 className="text-base uppercase text-slate-500 font-bold mb-6 tracking-wider">Soft Skills</h4>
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
    
    {/* Replaced Contribution Graph with Skills Image */}
    <SkillsDisplayImage />
  </div>
);

const EducationCard = () => (
    <div className="w-full bg-[#0d1117] rounded-2xl p-12 border border-slate-800 relative shadow-lg animate-fadeIn mt-6 group">
        <h3 className="text-blue-400 font-bold text-2xl mb-8 tracking-wide flex items-center gap-4">
            <GraduationCap size={28} /> Education
        </h3>
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-8">
            <div className="flex flex-col gap-4">
                <h4 className="text-white font-bold text-3xl leading-tight group-hover:text-blue-400 transition-colors">{RESUME_DATA.education.university}</h4>
                <div className="text-slate-400 text-xl font-medium">{RESUME_DATA.education.degree}</div>
            </div>
            <div className="flex flex-col md:items-end gap-5 shrink-0">
                <span className="text-blue-500 text-lg font-mono font-medium tracking-tight bg-blue-500/10 px-5 py-2.5 rounded">
                    {RESUME_DATA.education.period}
                </span>
                <div className="bg-blue-700 text-white px-6 py-3 rounded-lg font-bold text-xl shadow-lg shadow-blue-900/50 flex items-center justify-center">
                    CGPA: {RESUME_DATA.education.cgpa}
                </div>
            </div>
        </div>
    </div>
);

const ExperienceCard: React.FC<{ role: string, company: string, period: string, points: string[] }> = ({ role, company, period, points }) => (
    <div className="bg-[#1e293b] rounded-2xl p-10 border border-slate-700/50 hover:border-blue-500/30 transition-all shadow-md group">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div>
                <h3 className="text-blue-400 font-bold text-3xl group-hover:text-blue-300 transition-colors">{role}</h3>
                <div className="text-slate-300 text-xl font-medium mt-1">{company}</div>
            </div>
            <span className="bg-slate-800 text-slate-400 text-base px-5 py-2 rounded-full border border-slate-700 w-fit shrink-0">
                {period}
            </span>
        </div>
        <ul className="list-none space-y-4 mb-8">
            {points.map((pt, i) => (
                <li key={i} className="text-slate-300 text-lg leading-relaxed flex gap-3">
                    <span className="text-blue-500 mt-1.5 shrink-0">◦</span>
                    <span>{pt}</span>
                </li>
            ))}
        </ul>
        <div className="flex flex-wrap gap-4">
            {['Leadership', 'Full Stack', 'Development'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-[#0f172a] text-slate-500 text-sm rounded border border-slate-800 uppercase tracking-wider">
                    {tag}
                </span>
            ))}
        </div>
    </div>
);

const ProjectCard: React.FC<{ project: Project, onDelete?: () => void }> = ({ project, onDelete }) => (
    <div className="bg-[#1e293b] rounded-xl overflow-hidden border border-slate-700/50 hover:border-blue-500/30 transition-all shadow-md flex flex-col h-full group relative">
        {onDelete && (
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    if(window.confirm('Are you sure you want to delete this project?')) {
                        onDelete();
                    }
                }}
                className="absolute top-3 right-3 z-20 p-2 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 hover:scale-110 transition-all"
                title="Delete Project"
            >
                <Trash2 size={16} />
            </button>
        )}
        <div className="h-48 bg-slate-800 relative overflow-hidden shrink-0">
            {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
            ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <Code className="text-slate-600" size={48}/>
                </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] to-transparent opacity-80" />
            <div className="absolute top-4 left-4">
                 <span className="px-3 py-1 bg-violet-600/90 text-white text-xs font-bold rounded shadow-sm backdrop-blur-sm uppercase tracking-wider">
                    Project
                 </span>
            </div>
        </div>
        
        <div className="p-6 flex flex-col flex-1">
            <h3 className="text-white font-bold text-xl mb-3 drop-shadow-md">{project.title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
            </p>
            
            {project.features && project.features.length > 0 && (
                <ul className="text-slate-400 text-xs mb-4 list-disc pl-4 space-y-1">
                    {project.features.slice(0, 2).map((feature, i) => (
                        <li key={i} className="line-clamp-1">{feature}</li>
                    ))}
                </ul>
            )}

            <div className="mt-auto space-y-4">
                 <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-slate-800/80 text-blue-400 text-xs rounded border border-slate-700/50">
                            {tag}
                        </span>
                    ))}
                    {project.tags.length > 3 && (
                        <span className="px-2 py-1 bg-slate-800/80 text-slate-500 text-xs rounded border border-slate-700/50">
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
                            className="flex-1 flex items-center justify-center gap-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 py-2 rounded-lg transition-all shadow-lg shadow-violet-900/20"
                         >
                            <Github size={16} /> Code
                         </a>
                     )}
                     {project.link && (
                        <a 
                            href={project.link}
                            target="_blank"
                            rel="noreferrer" 
                            className="flex-1 flex items-center justify-center gap-2 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 py-2 rounded-lg transition-all border border-slate-700"
                        >
                             <Globe size={16} /> Web
                        </a>
                     )}
                 </div>
            </div>
        </div>
    </div>
);

const CertificationCard: React.FC<{ title: string, issuer: string, logo?: string }> = ({ title, issuer, logo }) => (
    <div className="bg-[#1e293b] p-8 rounded-2xl border border-slate-700/50 flex items-center gap-6 hover:bg-[#252f42] transition-colors">
        <div className="w-16 h-16 bg-white rounded-xl p-3 flex items-center justify-center flex-shrink-0">
            {logo ? <img src={logo} alt={logo} className="w-full" /> : <Award className="text-slate-900" />}
        </div>
        <div>
            <h4 className="text-white font-bold text-lg mb-2">{title}</h4>
            <p className="text-blue-400 text-base">{issuer}</p>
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
                                    className="bg-blue-600 text-white px-4 rounded-lg font-bold"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {newProject.tags?.map((tag, i) => (
                                    <span key={i} className="bg-slate-800 text-blue-400 px-2 py-1 rounded text-xs flex items-center gap-1">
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
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-900/20 transition-all transform hover:scale-105"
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
}

const FullPortfolioView = ({ onOpenResume, projects, onOpenAddProject, onDeleteProject }: FullPortfolioViewProps) => {
    
    return (
    <div id="full-portfolio-view" className="flex flex-col w-full max-w-7xl mx-auto px-4 md:px-10 py-6 relative animate-fadeIn">
        
        {/* Sticky Navigation Bar */}
        <div className="sticky top-6 z-40 bg-[#161b22]/90 backdrop-blur-md border border-slate-700/50 rounded-2xl px-10 py-6 mb-20 flex items-center justify-between shadow-2xl">
             <div 
                className="text-4xl font-black text-cyan-400 tracking-tighter cursor-pointer hover:scale-105 transition-transform" 
                onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth', block: 'center'})}
             >
                 JRP
             </div>
             <nav className="hidden xl:flex items-center gap-3 bg-black/20 p-2 rounded-xl border border-white/5">
                 {['About', 'Projects', 'Skills', 'Experience', 'Achievements', 'Certifications', 'Contact'].map(item => (
                     <button 
                        key={item} 
                        onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({behavior: 'smooth', block: 'start'})}
                        className="px-6 py-3 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                     >
                         {item}
                     </button>
                 ))}
             </nav>
             <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-3 rounded-xl text-base transition-colors shadow-lg shadow-cyan-500/20"
             >
                Let's Talk
             </button>
        </div>

        <div className="flex flex-col gap-48 pb-32">
            {/* About Section */}
            <section id="about" className="scroll-mt-40">
                <AboutSection />
            </section>

            {/* Projects Section - Combined */}
            <section id="projects" className="scroll-mt-40">
                 <div className="mb-20 text-center md:text-left">
                     <h2 className="text-7xl font-bold text-white mb-6 tracking-tight">projects<span className="text-cyan-400">.</span></h2>
                     <p className="text-slate-400 text-2xl max-w-4xl">a showcase of innovation, from top-rated ai systems to full-stack applications.</p>
                 </div>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((proj, i) => (
                        <ProjectCard 
                            key={i} 
                            project={proj} 
                            // Fix: Use onDeleteProject prop instead of undefined handleDeleteProject
                            onDelete={() => onDeleteProject(proj.title)}
                        />
                    ))}

                    {/* Add Project Card - Moved to End */}
                    <div 
                        onClick={onOpenAddProject}
                        className="bg-[#1e293b]/50 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 hover:bg-[#1e293b] transition-all cursor-pointer min-h-[350px] group"
                    >
                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                            <PlusCircle size={32} />
                        </div>
                        <h3 className="font-bold text-xl">Add New Project</h3>
                        <p className="text-sm mt-2 text-slate-500">Showcase your latest work</p>
                    </div>
                 </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="scroll-mt-40">
                 <div className="mb-20 text-center md:text-left">
                     <h2 className="text-7xl font-bold text-white mb-6 tracking-tight">skills<span className="text-cyan-400">.</span></h2>
                     <p className="text-slate-400 text-2xl max-w-4xl">tools i use, stats i'm proud of, and what i'm up to now.</p>
                 </div>
                 <SkillsStatsView />
            </section>

            {/* Experience Section */}
            <section id="experience" className="scroll-mt-40">
                 <div className="mb-20 text-center md:text-left">
                     <h2 className="text-7xl font-bold text-white mb-6 tracking-tight">experience<span className="text-cyan-400">.</span></h2>
                     <p className="text-slate-400 text-2xl max-w-4xl">a collection of the teams i've built with, the systems i've scaled, and the lessons i've carried forward.</p>
                 </div>
                 <div className="space-y-20 relative border-l-4 border-slate-800 ml-8 pl-20">
                    {RESUME_DATA.experience.map((exp, i) => (
                        <div key={i} className="relative group">
                            <span className="absolute -left-[98px] top-10 w-10 h-10 rounded-full bg-[#111827] border-[6px] border-cyan-500 group-hover:scale-125 transition-transform shadow-[0_0_20px_rgba(6,182,212,0.5)]"></span>
                            <ExperienceCard {...exp} />
                        </div>
                    ))}
                 </div>
                 
                 {/* Positions of Responsibility */}
                 <div className="mt-32">
                     <h3 className="text-center text-4xl font-bold text-cyan-400 mb-12 tracking-wide uppercase">Positions of Responsibility</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                         {RESUME_DATA.responsibilities.map((resp, i) => (
                             <div key={i} className="bg-[#161b22] border border-slate-800 rounded-2xl p-10 flex items-center gap-8 hover:border-cyan-500/30 transition-colors shadow-lg">
                                 <div className="bg-[#0d1117] p-5 rounded-xl">
                                     {i % 2 === 0 ? <Bot className="text-pink-500" size={40} /> : <Cpu className="text-blue-500" size={40} />}
                                 </div>
                                 <span className="text-slate-200 font-bold text-xl">{resp}</span>
                             </div>
                         ))}
                     </div>
                 </div>
            </section>

            {/* Achievements Section */}
            <section id="achievements" className="scroll-mt-40">
                 <div className="text-center mb-24">
                     <h2 className="text-7xl font-bold text-cyan-400 mb-6 drop-shadow-2xl" style={{ textShadow: '0 0 40px rgba(34,211,238,0.2)' }}>Achievements</h2>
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
                         <p className="text-base text-slate-400 leading-relaxed">Maintaining 8.6 CGPA in Computer Science & Engineering</p>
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
                     <h2 className="text-7xl font-bold text-cyan-400 mb-6 drop-shadow-2xl" style={{ textShadow: '0 0 40px rgba(34,211,238,0.2)' }}>Certifications</h2>
                     <p className="text-slate-400 text-2xl">Professional certifications validating my expertise</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                     {RESUME_DATA.certifications.map((cert, i) => (
                        <CertificationCard key={i} {...cert} />
                     ))}
                     <div className="bg-[#1e293b] p-10 rounded-2xl border border-slate-700/50 flex items-center gap-8 hover:bg-[#252f42] transition-colors shadow-lg group">
                        <div className="w-24 h-24 bg-white rounded-2xl p-5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Trophy className="text-yellow-600 w-full h-full" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-xl mb-3">Wadhwani GlobalJury</h4>
                            <p className="text-blue-400 text-lg font-medium">Wadhwani Foundation</p>
                        </div>
                    </div>
                    <div className="bg-[#1e293b] p-10 rounded-2xl border border-slate-700/50 flex items-center gap-8 hover:bg-[#252f42] transition-colors shadow-lg group">
                        <div className="w-24 h-24 bg-blue-600 rounded-2xl p-5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Code className="text-white w-full h-full" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-xl mb-3">Python for Data Science</h4>
                            <p className="text-blue-400 text-lg font-medium">IBM</p>
                        </div>
                    </div>
                    <div className="bg-[#1e293b] p-10 rounded-2xl border border-slate-700/50 flex items-center gap-8 hover:bg-[#252f42] transition-colors shadow-lg group">
                        <div className="w-24 h-24 bg-blue-600 rounded-2xl p-5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <BarChart3 className="text-white w-full h-full" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-xl mb-3">Data Science Foundations</h4>
                            <p className="text-blue-400 text-lg font-medium">IBM</p>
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

const ModernDashboard: React.FC<ModernDashboardProps> = ({ onClose, onOpenPDF, resumeLink, initialAction }) => {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<MessageType[]>([
      { role: 'model', type: 'text', text: "Hello! I am Jyothi's AI Portfolio Assistant. I can show you his experience, projects, skills, and even analyze his resume for you. How can I help?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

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

  // State for Add Project Modal
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);

  const handleSaveProject = (project: Project) => {
        // Persist to localStorage
        const existing = JSON.parse(localStorage.getItem('custom_added_projects') || '[]');
        const updated = [...existing, project];
        localStorage.setItem('custom_added_projects', JSON.stringify(updated));
        
        // Update state directly to reflect changes without reload
        setCustomProjects(updated);
        setIsAddProjectOpen(false);
  };

  const handleDeleteProject = (title: string) => {
        // Check if it's a custom project
        const isCustom = customProjects.some(p => p.title === title);
        
        if (isCustom) {
            const updated = customProjects.filter(p => p.title !== title);
            setCustomProjects(updated);
            localStorage.setItem('custom_added_projects', JSON.stringify(updated));
        } else {
            // It's a default project, hide it
            const updated = [...hiddenProjects, title];
            setHiddenProjects(updated);
            localStorage.setItem('hidden_projects', JSON.stringify(updated));
        }
  };

  useEffect(() => {
    if (scrollRef.current) {
        // Special handling for full portfolio view to scroll to top
        const lastMsg = messages[messages.length - 1];
        if (lastMsg?.type === 'full-portfolio') {
             setTimeout(() => {
                 const element = document.getElementById('full-portfolio-view');
                 if (element) {
                     element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                 }
             }, 100);
        } else if (lastMsg?.type === 'combined-projects') {
             // Scroll to the start of the projects view in chat
             setTimeout(() => {
                 const element = document.getElementById('projects-start-anchor');
                 if (element) {
                     element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                 }
             }, 100);
        } else {
             // Default behavior: scroll to bottom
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
        handleAction(initialAction);
    }
  }, [initialAction]);

  const handleAIResponse = async (prompt: string) => {
      try {
        if (!process.env.API_KEY) throw new Error("API Key missing");
        
        if (!chatSessionRef.current) {
            // Fix: Use gemini-3-flash-preview for basic text tasks and initialize with an object
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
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
        
        const result = await chatSessionRef.current.sendMessage({ message: prompt });
        setMessages(prev => [...prev, { role: 'model', text: result.text, type: 'text' }]);
      } catch (err) {
        setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to the neural network. Please try again later.", type: 'text' }]);
      } finally {
        setIsTyping(false);
      }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!chatInput.trim()) return;

      const userMessage = chatInput;
      setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
      setChatInput('');
      setIsTyping(true);

      const lowerMsg = userMessage.toLowerCase();
      
      // Heuristic checks for rich UI triggers
      if (lowerMsg.includes('full portfolio') || lowerMsg.includes('all')) {
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'full-portfolio' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('project') || lowerMsg.includes('gallery')) {
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'combined-projects' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('experience') || lowerMsg.includes('work')) {
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'experience' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('certificate') || lowerMsg.includes('certification')) {
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'certifications' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('top rated') || lowerMsg.includes('stars') || lowerMsg.includes('github')) {
           // Direct to the new detailed view
           handleAction('projects');
           return;
      }
      if (lowerMsg.includes('skills') || lowerMsg.includes('stats')) {
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'skills' }]);
           }, 800);
           return;
      }
      if (lowerMsg.includes('education') || lowerMsg.includes('college') || lowerMsg.includes('study')) {
           setTimeout(() => {
               setIsTyping(false);
               setMessages(prev => [...prev, { role: 'model', type: 'education' }]);
           }, 800);
           return;
      }

      await handleAIResponse(userMessage);
  };

  const resetChat = () => {
      setMessages([
        { role: 'model', type: 'text', text: "Hello! I am Jyothi's AI Portfolio Assistant. I can show you his experience, projects, skills, and even analyze his resume for you. How can I help?" }
      ]);
      setChatInput('');
  };

  // Filter out hidden projects
  const visibleProjects = [...ALL_PROJECTS, ...customProjects].filter(p => !hiddenProjects.includes(p.title));

  return (
    <div className="flex w-full h-full bg-[#111827] text-slate-200 font-sans overflow-hidden select-text cursor-auto">
        
        {/* Sidebar - Desktop Only */}
        <aside className="w-[300px] bg-[#0d1117] border-r border-slate-800 flex-col hidden md:flex shrink-0">
             <div className="p-6">
                 <button 
                    onClick={resetChat}
                    className="w-full flex items-center gap-3 border border-slate-700 rounded-lg px-5 py-4 text-base hover:bg-slate-800 transition-colors text-white mb-10"
                 >
                     <Plus size={20} />
                     <span>New chat</span>
                 </button>

                 <div className="text-xs font-bold text-slate-500 px-2 mb-4">SHORTCUTS</div>
                 <div className="space-y-3">
                     <button onClick={() => handleAction('full-portfolio')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors text-left shadow-lg shadow-violet-900/20 mb-4">
                         <Sparkles size={20} /> Full Portfolio View
                     </button>
                     <button onClick={() => handleAction('projects')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <Layers size={20} /> Projects
                     </button>
                     <button onClick={() => handleAction('experience')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <Briefcase size={20} /> Experience
                     </button>
                     <button onClick={() => handleAction('skills')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <PieChart size={20} /> Skills & Stats
                     </button>
                     <button onClick={() => handleAction('education')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <GraduationCap size={20} /> Education
                     </button>
                     <button onClick={() => handleAction('certifications')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <Award size={20} /> Certifications
                     </button>
                     <button onClick={() => handleAction('analysis')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <Cpu size={20} /> Full CV Analysis
                     </button>
                     {/* Added Shortcuts as per request */}
                     <button onClick={() => handleAction('contact')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <Mail size={20} /> Contact Me
                     </button>
                     <button onClick={() => handleAction('cv-download')} className="w-full flex items-center gap-3 px-5 py-3 text-base text-slate-300 hover:bg-slate-800/50 rounded-lg transition-colors text-left">
                         <Download size={20} /> Download Resume
                     </button>
                 </div>
             </div>

             <div className="mt-auto p-6 border-t border-slate-800">
                 <button onClick={() => onOpenPDF && onOpenPDF()} className="w-full flex items-center gap-3 px-4 py-3 text-base text-slate-300 hover:text-white transition-colors text-left mb-4">
                     <FileText size={20} /> View Original CV
                 </button>
                 <div className="flex items-center gap-4 px-4 py-3 bg-[#161b22] rounded-xl border border-slate-800">
                     <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold text-white">
                         JR
                     </div>
                     <div className="overflow-hidden">
                         <div className="text-base font-medium text-white truncate">Jyothi Reddy</div>
                         <div className="text-xs text-blue-500 flex items-center gap-1.5">
                             <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                             Available
                         </div>
                     </div>
                 </div>
             </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full relative min-w-0">
            {/* Header */}
            <div className="h-20 border-b border-slate-800 flex items-center justify-between px-10 bg-[#111827] sticky top-0 z-10 shrink-0">
                <div className="flex items-center gap-4 md:hidden">
                    <BotAvatar />
                    <span className="font-bold text-white text-lg">Jyothi's Portfolio</span>
                </div>
                {/* Desktop Header Spacer or Title */}
                <div className="hidden md:flex items-center gap-3 text-slate-400 text-base">
                    <Bot size={22} /> Portfolio AI Agent
                </div>
                
                <button 
                    onClick={onClose}
                    className="p-3 hover:bg-slate-800 rounded-full transition-colors"
                >
                    <ExternalLink size={24} className="text-slate-400" />
                </button>
            </div>

            {/* Scrollable Chat Area */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-12 custom-scrollbar-dark" ref={scrollRef}>
                
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fadeIn`}>
                        
                        {/* Avatar */}
                        <div className="flex-shrink-0 mt-1.5">
                            {msg.role === 'user' ? <UserAvatar /> : <BotAvatar />}
                        </div>

                        {/* Content Bubble/Area */}
                        <div className={`flex flex-col gap-4 max-w-[85%] md:max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} ${msg.type === 'full-portfolio' ? 'w-full max-w-full md:max-w-none' : ''}`}>
                            
                            {/* Header for Bot Sections */}
                            {msg.role === 'model' && msg.type !== 'text' && (
                                <div className="flex items-center gap-2 mb-1">
                                    {msg.type === 'experience' && <Briefcase size={20} className="text-blue-400" />}
                                    {msg.type === 'combined-projects' && <Layers size={20} className="text-blue-400" />}
                                    {msg.type === 'certifications' && <Award size={20} className="text-blue-400" />}
                                    {msg.type === 'skills' && <PieChart size={20} className="text-violet-500" />}
                                    {msg.type === 'education' && <GraduationCap size={20} className="text-blue-400" />}
                                    {msg.type === 'contact' && <Mail size={20} className="text-blue-400" />}
                                    {msg.type === 'full-portfolio' && <Sparkles size={20} className="text-blue-400" />}
                                    <span className="text-base font-bold text-slate-300 uppercase tracking-wider">
                                        {msg.type === 'combined-projects' ? 'Projects & Work' : msg.type === 'skills' ? 'Skills & Stats' : msg.type === 'full-portfolio' ? 'Full Portfolio' : msg.type}
                                    </span>
                                </div>
                            )}

                            {/* Text Message */}
                            {msg.text && (
                                <div className={`px-8 py-5 rounded-2xl text-lg leading-relaxed shadow-sm whitespace-pre-wrap
                                    ${msg.role === 'user' 
                                        ? 'bg-violet-600 text-white rounded-tr-sm' 
                                        : 'bg-[#1f293b] text-slate-200 border border-slate-700/50 rounded-tl-sm'
                                    }`}>
                                    {msg.text}
                                </div>
                            )}

                            {/* Rich Content Renderers */}
                            
                            {/* Experience Render */}
                            {msg.type === 'experience' && (
                                <div className="w-full space-y-8 mt-4 min-w-[300px] md:min-w-[600px]">
                                    {RESUME_DATA.experience.map((exp, i) => (
                                        <ExperienceCard key={i} {...exp} />
                                    ))}
                                </div>
                            )}

                            {/* Combined Projects Render */}
                            {msg.type === 'combined-projects' && (
                                <div className="w-full flex flex-col gap-12 mt-5 min-w-[300px] md:min-w-[700px]">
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
                                                    onDelete={() => handleDeleteProject(proj.title)}
                                                />
                                            ))}

                                            {/* Add Project Card */}
                                            <div 
                                                onClick={() => setIsAddProjectOpen(true)}
                                                className="bg-[#1e293b]/50 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 hover:bg-[#1e293b] transition-all cursor-pointer min-h-[350px] group"
                                            >
                                                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                                                    <PlusCircle size={32} />
                                                </div>
                                                <h3 className="font-bold text-xl">Add New Project</h3>
                                                <p className="text-sm mt-2 text-slate-500">Showcase your latest work</p>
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
                                <div className="w-full min-w-[300px] md:min-w-[600px]">
                                    <EducationCard />
                                </div>
                            )}

                            {/* Certifications Render */}
                            {msg.type === 'certifications' && (
                                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 min-w-[300px] md:min-w-[600px]">
                                    {RESUME_DATA.certifications.map((cert, i) => (
                                        <CertificationCard key={i} {...cert} />
                                    ))}
                                    <div className="bg-[#1e293b] p-8 rounded-xl border border-slate-700/50">
                                        <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-3"><Trophy size={22} className="text-yellow-500"/> Achievements</h4>
                                        <ul className="text-base text-slate-400 space-y-3 list-disc pl-6">
                                            {RESUME_DATA.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            )}

                             {/* Contact Render */}
                             {msg.type === 'contact' && (
                                <div className="w-full mt-4 min-w-[300px] md:min-w-[600px]">
                                    <ChatContactView onOpenResume={() => onOpenPDF && onOpenPDF()} />
                                </div>
                            )}

                            {/* Full Portfolio View Render */}
                            {msg.type === 'full-portfolio' && (
                                <div className="w-full mt-4">
                                    <FullPortfolioView 
                                        onOpenResume={() => onOpenPDF && onOpenPDF()} 
                                        projects={visibleProjects} 
                                        onOpenAddProject={() => setIsAddProjectOpen(true)}
                                        onDeleteProject={handleDeleteProject}
                                    />
                                </div>
                            )}

                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="flex gap-6 animate-fadeIn">
                        <BotAvatar />
                        <div className="bg-[#1f293b] border border-slate-700/50 px-6 py-5 rounded-2xl rounded-tl-sm flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce"></span>
                            <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce delay-100"></span>
                            <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce delay-200"></span>
                        </div>
                    </div>
                )}
                
                <div className="h-8"></div>
            </div>

            {/* Input Area */}
            <div className="p-8 bg-[#111827] border-t border-slate-800 shrink-0">
                {/* Mobile Suggestions */}
                <div className="flex flex-wrap gap-4 mb-6 justify-center md:justify-start overflow-x-auto pb-3 md:pb-0 hide-scrollbar">
                    <SuggestionChip label="Analyze CV" onClick={() => handleAction('analysis')} />
                    <SuggestionChip label="Full Portfolio View" onClick={() => handleAction('full-portfolio')} />
                    <SuggestionChip label="Show Skills & Stats" onClick={() => handleAction('skills')} />
                    <SuggestionChip label="View Projects" onClick={() => handleAction('projects')} />
                    <button 
                        onClick={() => handleAction('cv-download')}
                        className="px-6 py-3 bg-blue-600/10 hover:bg-blue-600/20 text-blue-500 text-base rounded-xl transition-colors border border-blue-500/20 flex items-center gap-2 whitespace-nowrap font-medium"
                    >
                        <FileText size={18} /> Download CV
                    </button>
                </div>

                <form onSubmit={handleChatSubmit} className="relative">
                    <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Ask about skills, education, projects..." 
                        className="w-full bg-[#1f293b] text-white rounded-xl py-5 px-8 pr-16 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-500 text-lg shadow-inner"
                    />
                    <button 
                        type="submit" 
                        disabled={!chatInput.trim()}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-slate-400 hover:text-blue-500 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
                    >
                        <Send size={24} />
                    </button>
                </form>
                <div className="text-center mt-4">
                    <p className="text-sm text-slate-600">AI Agent simulating Jyothi's Portfolio. Content derived from CV data.</p>
                </div>
            </div>
            
            {/* Modal rendered here so it works globally */}
            {isAddProjectOpen && (
                <AddProjectModal 
                    onClose={() => setIsAddProjectOpen(false)} 
                    onSave={handleSaveProject} 
                />
            )}
        </main>
    </div>
  );
};

export default ModernDashboard;
