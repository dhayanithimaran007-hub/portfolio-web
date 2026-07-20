import type { LucideIcon } from 'lucide-react';
import {
  Cpu,
  Code2,
  Database,
  Brain,
  Shield,
  Wrench,
  Trophy,
  Users,
  BadgeCheck,
} from 'lucide-react';

export type Skill = { name: string; level: number };
export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  accent: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    icon: Code2,
    accent: 'from-blue-500 to-cyan-400',
    skills: [
      { name: 'C', level: 85 },
      { name: 'Python', level: 90 },
      { name: 'Java', level: 78 },
      { name: 'SQL', level: 82 },
    ],
  },
  {
    title: 'Frontend',
    icon: Code2,
    accent: 'from-sky-500 to-blue-400',
    skills: [
      { name: 'HTML', level: 92 },
      { name: 'CSS', level: 88 },
      { name: 'React', level: 86 },
      { name: 'Tailwind CSS', level: 90 },
    ],
  },
  {
    title: 'Backend',
    icon: Cpu,
    accent: 'from-indigo-500 to-blue-400',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express', level: 80 },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    accent: 'from-cyan-500 to-teal-400',
    skills: [
      { name: 'Supabase', level: 84 },
      { name: 'MySQL', level: 80 },
    ],
  },
  {
    title: 'AI & ML',
    icon: Brain,
    accent: 'from-blue-500 to-violet-400',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'TensorFlow', level: 74 },
      { name: 'Scikit-Learn', level: 80 },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: Shield,
    accent: 'from-emerald-500 to-cyan-400',
    skills: [
      { name: 'Kali Linux', level: 82 },
      { name: 'Burp Suite', level: 72 },
      { name: 'Wireshark', level: 76 },
      { name: 'Nmap', level: 78 },
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    accent: 'from-slate-400 to-blue-400',
    skills: [
      { name: 'Git', level: 86 },
      { name: 'GitHub', level: 90 },
      { name: 'Vercel', level: 80 },
      { name: 'VS Code', level: 92 },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  images?: string[];
  liveUrl: string;
  githubUrl: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: 'School Website',
    description:
      'Complete school management website built with React, Tailwind CSS, Supabase and Node.js. Includes student records, attendance, announcements, authentication, responsive UI and real-time database integration.',
    technologies: ['React', 'Tailwind CSS', 'Supabase', 'Node.js'],
    image: '/Screenshot (188).png',
    images: [
      '/Screenshot (188).png',
      '/Screenshot (189).png',
      '/Screenshot (191).png',
      '/Screenshot (193).png',
      '/Screenshot (194).png',
      '/Screenshot (195).png',
      '/Screenshot (197).png',
      '/Screenshot (198).png',
    ],
    liveUrl: 'https://marthomamhss.vercel.app/',
    githubUrl: 'https://github.com/dhayanithimaran007-hub/mtmhss',
    accent: 'from-blue-500/30 to-cyan-500/20',
  },
];

export type TimelineItem = {
  year: string;
  title: string;
  category: 'Education' | 'Learning' | 'Project' | 'Hackathon' | 'Achievement';
  description: string;
};

export const experience: TimelineItem[] = [
  {
    year: '2025',
    title: 'Started B.E. Computer Science Engineering',
    category: 'Education',
    description:
      'Joined B.E. Computer Science Engineering at Rajalakshmi Engineering College, Chennai. Built a strong foundation in C programming, problem solving, computer fundamentals, and software development while beginning my journey in technology.',
  },
  {
    year: '2025',
    title: 'Learned Programming Fundamentals',
    category: 'Learning',
    description:
      'Developed proficiency in C programming, data structures basics, algorithms, debugging, and programming logic through continuous practice and academic projects.',
  },
  {
    year: '2026',
    title: 'Developed School Management Website',
    category: 'Project',
    description:
      'Designed and developed a modern website for my school using React, Vite, Tailwind CSS, and Supabase. Built responsive pages, improved user experience, and successfully deployed the website.',
  },
  {
    year: '2026',
    title: 'RobChipX AI Hackathon',
    category: 'Hackathon',
    description:
      'Selected as a participant in the RobChipX AI Hackathon. Collaborated with a team to develop innovative AI solutions, enhance problem-solving skills, and gain hands-on experience with modern AI technologies.',
  },
  {
    year: '2026',
    title: 'World Record Achievement',
    category: 'Achievement',
    description:
      'Contributed as a participant in a world record event organized by Rajalakshmi Engineering College, collaborating with hundreds of students in a large-scale AI automation initiative that successfully achieved a world record.',
  },
];

export type Achievement = {
  year: string;
  category: 'Achievement' | 'Online Certification' | 'Milestone';
  title: string;
  description: string;
  icon: LucideIcon;
  metric: string;
};

export const achievements: Achievement[] = [
  {
    year: '2026',
    category: 'Achievement',
    title: 'World Record Participation',
    description:
      'Participated in a world-record event, collaborating with hundreds of students on a large-scale AI automation initiative at Rajalakshmi Engineering College.',
    icon: Trophy,
    metric: 'World Record',
  },
  {
    year: '2026',
    category: 'Achievement',
    title: 'Reached 1,500+ LinkedIn Followers',
    description:
      'Built a professional personal brand by consistently sharing projects, technical content, hackathon experiences, and my learning journey. Grew my LinkedIn network to over 1,500 followers while connecting with students, developers, and industry professionals.',
    icon: Users,
    metric: '1,500+',
  },
  {
    year: '2026',
    category: 'Online Certification',
    title: 'Python Programming (Online)',
    description:
      'Successfully completed an online Python Programming course covering Python fundamentals, problem solving, functions, object-oriented programming, file handling, and practical programming concepts through hands-on exercises and projects.',
    icon: Code2,
    metric: 'Certified',
  },
  {
    year: '2026',
    category: 'Milestone',
    title: 'AI Projects Delivered',
    description:
      'Designed and shipped multiple AI projects including fraud detection and a local LLM chatbot.',
    icon: Brain,
    metric: '4+ Projects',
  },
];

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
