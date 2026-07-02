import type { LucideIcon } from 'lucide-react'
import {
  Award,
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  Globe,
  GraduationCap,
  HeartPulse,
  ScanText,
  Sparkles,
  Trophy,
  Wrench,
} from 'lucide-react'

export const profile = {
  name: 'Aryan Dongare',
  title: 'AI/ML Engineer',
  subtitle:
    'Building intelligent systems using Machine Learning, Computer Vision, OCR, and Generative AI.',
  tagline: 'Final-year Computer Engineering Student · Seeking AI/ML & Research Internships',
  cgpa: '9.2 / 10',
  email: 'aryandongare2004@gmail.com',
  github: 'https://github.com/aryandon2004',
  linkedin: 'https://www.linkedin.com/in/aryan-dongare-391997295/',
  resumeUrl: '/Aryan_Dongare_Resume.pdf',
  about: [
    'I am a final-year Computer Engineering student with a CGPA of 9.2/10 and a deep focus on applied artificial intelligence. My work sits at the intersection of Machine Learning, Computer Vision, OCR, and Generative AI — turning research ideas into systems that solve real problems.',
    'From YOLOv8-powered occupancy detection to OCR pipelines that make medical reports human-readable, I enjoy shipping end-to-end products: training the models, building the APIs, and designing the dashboards that bring them to life. I am actively seeking AI/ML and Research internships where I can contribute to meaningful, impact-driven work.',
  ],
}

export type NavItem = { label: string; href: string }

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
]

export type SkillCategory = {
  title: string
  icon: LucideIcon
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  { title: 'Programming', icon: Code2, skills: ['Python', 'Java', 'SQL'] },
  { title: 'AI / ML', icon: Brain, skills: ['Scikit-learn', 'TensorFlow', 'PyTorch'] },
  {
    title: 'Computer Vision',
    icon: Eye,
    skills: ['OpenCV', 'YOLOv8', 'OCR', 'Tesseract'],
  },
  { title: 'Web', icon: Globe, skills: ['React', 'Node.js', 'Express'] },
  { title: 'Databases', icon: Database, skills: ['MongoDB', 'SQL'] },
  { title: 'Tools', icon: Wrench, skills: ['Git', 'GitHub', 'VS Code'] },
]

export type Project = {
  name: string
  blurb: string
  highlights: string[]
  tags: string[]
  icon: LucideIcon
  year: string
  repoUrl?: string
}

export const projects: Project[] = [
  {
    name: 'SmartBreeze AI',
    blurb: 'AI-powered smart AC automation system that optimizes energy using real-time occupancy.',
    highlights: [
      'YOLOv8 people detection',
      'Heatmap analytics',
      'Energy optimization engine',
      'React monitoring dashboard',
    ],
    tags: ['YOLOv8', 'Computer Vision', 'React', 'IoT'],
    icon: Cpu,
    year: '2025',
  },
  {
    name: 'Medical Report OCR',
    blurb: 'OCR-based pipeline that extracts and simplifies medical reports for patients.',
    highlights: [
      'OCR extraction from scans',
      'PDF processing pipeline',
      'Patient-friendly summaries',
    ],
    tags: ['OCR', 'Tesseract', 'NLP', 'Healthcare'],
    icon: ScanText,
    year: '2024',
  },
  {
    name: 'MediMind AI',
    blurb: 'Smart medicine reminder that recognizes medicines and sends timely notifications.',
    highlights: [
      'OCR medicine recognition',
      'Smart notification scheduling',
      'Adherence tracking',
    ],
    tags: ['OCR', 'Computer Vision', 'Mobile', 'Healthcare'],
    icon: HeartPulse,
    year: '2024',
  },
  {
    name: 'Crop Recommendation System',
    blurb: 'Machine learning model that predicts the best crop from soil and climate parameters.',
    highlights: [
      'Feature-engineered ML model',
      'Soil & climate inputs',
      'Accurate crop prediction',
    ],
    tags: ['Scikit-learn', 'ML', 'AgriTech'],
    icon: Sparkles,
    year: '2023',
  },
]

export type Achievement = {
  title: string
  detail: string
  icon: LucideIcon
}

export const achievements: Achievement[] = [
  { title: 'CGPA 9.2 / 10', detail: 'Computer Engineering, final year', icon: GraduationCap },
  { title: 'HackVerse 2.0 — Rank 11', detail: '24 hours hackathon', icon: Trophy },
  { title: 'NMMS Scholarship', detail: 'National Means-cum-Merit Scholarship', icon: Award },
]

export type Certification = {
  title: string
  issuer: string
}

export const certifications: Certification[] = [
  { title: 'IBM Front-End Development Certificate (2024)', issuer: 'IBM' },
  { title: 'Prompt Engineering (2024)', issuer: 'IBM' },
  { title: 'Building an AI Agent (2025)', issuer: 'IBM' },
  { title: 'Introduction to Machine Learning (2025)', issuer: 'NPTEL · IIT Kharagpur' },
  { title: 'Generative AI: From Prompt to Production (2025)', issuer: 'IBM' },
]

export const researchInterests: { label: string; icon: LucideIcon }[] = [
  { label: 'Computer Vision', icon: Eye },
  { label: 'Medical AI', icon: HeartPulse },
  { label: 'Generative AI', icon: Sparkles },
  { label: 'Agentic AI', icon: Brain },
  { label: 'Healthcare AI', icon: HeartPulse },
  { label: 'OCR Systems', icon: ScanText },
]

export type Repo = {
  name: string
  description: string
  language: string
  stars: number
  repoUrl?: string
}

export const repos: Repo[] = [
  {
    name: 'smartbreeze-ai',
    description: 'YOLOv8 occupancy detection + energy optimization dashboard.',
    language: 'Python',
    stars: 42,
    repoUrl: 'https://github.com/aryandon2004/SmartBreeze-AI',
  },
  {
    name: 'Medical-Report-OCR',
    description: 'OCR pipeline for extracting and summarizing medical reports.',
    language: 'Python',
    stars: 28,
    repoUrl: 'https://github.com/aryandon2004/Report-OCR-ML-Project',
  },
 
  
  {
  name: 'flappy-bird-ai-agent',
  description: 'Reinforcement Learning agent using Q-Learning and DQN to autonomously play Flappy Bird and optimize obstacle avoidance.',
  language: 'Python',
  stars: 42,
  repoUrl: 'https://github.com/aryandon2004/FlappyBird-AI-Agent',
},
{
  name: 'Medi-bot',
  description: 'Agentic AI medicine reminder assistant that manages medication schedules and sends automated reminders through Telegram.',
  language: 'Python',
  stars: 42,
  repoUrl: 'https://github.com/aryandon2004/TechTojans-Medicine-Remanider-AI',
}
]
