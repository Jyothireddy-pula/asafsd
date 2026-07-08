export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  website?: string;
  features: string[];
  image?: string; // Added for project gallery
  subtitle?: string;
  date?: string;
  outcomes?: string[];
  architectureTitle?: string;
  architectureDiagram?: string;
  systemFlow?: string[];
  hardDecisions?: string[];
  tradeoffs?: string[];
  whatIBuilt?: string[];
  problem?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  logo?: string;
}

export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  content: 'portfolio' | 'notepad' | 'browser' | 'chat' | 'pdf' | 'terminal' | 'explorer';
  data?: any;
}

export interface Position {
  x: number;
  y: number;
}