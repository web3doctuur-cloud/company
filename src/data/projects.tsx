import { Eye, Github, ArrowUpRight } from 'react-bootstrap-icons';
import type { ReactNode } from 'react';

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  tech: string[];
  icon: ReactNode;
  gradient: string;
  liveUrl: string;
  repoUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 1,
    title: "SDSSN Membership Platform",
    description: "Certificate & membership management system with secure Paystack integration and role-based admin dashboard.",
    tech: ["Next.js", "Node.js", "MongoDB", "Paystack"],
    icon: <ArrowUpRight className="text-4xl" />,
    gradient: "from-blue-500 to-cyan-500",
    liveUrl: "https://sdssn.org",
    repoUrl: "#", // Add if public
  },
  {
    id: 2,
    title: "Decentra Web (Web3)",
    description: "Web3-inspired learning platform with simulated wallet connections, Supabase sync, and NFT-style certificates.",
    tech: ["React", "Supabase", "Tailwind", "Web3 Concepts"],
    icon: <Eye className="text-4xl" />,
    gradient: "from-purple-500 to-pink-500",
    liveUrl: "https://decentra-web-zeta.vercel.app",
    repoUrl: "#",
  },
  {
    id: 3,
    title: "LifeHub Productivity Suite",
    description: "Full-stack productivity app with Auth, CRUD operations for Todos/Notes, and Prisma/MongoDB backend.",
    tech: ["Next.js", "Prisma", "MongoDB", "Auth.js"],
    icon: <Github className="text-4xl" />,
    gradient: "from-green-500 to-emerald-500",
    liveUrl: "https://lifehub-blond.vercel.app",
    repoUrl: "#",
  },
  {
    id: 4,
    title: "EduStack LMS",
    description: "Learning Management System with RBAC, student/instructor dashboards, and structured lesson delivery.",
    tech: ["React", "Node.js", "JWT", "Tailwind"],
    icon: <ArrowUpRight className="text-4xl" />,
    gradient: "from-orange-500 to-red-500",
    liveUrl: "https://edustackpro.vercel.app",
    repoUrl: "#",
  },
  {
    id: 5,
    title: "Neclo News Platform",
    description: "Real-time news aggregation with category filtering, optimized API performance, and dynamic UI rendering.",
    tech: ["Next.js", "REST API", "Tailwind", "SSR"],
    icon: <Eye className="text-4xl" />,
    gradient: "from-indigo-500 to-purple-500",
    liveUrl: "https://neclo-nine.vercel.app",
    repoUrl: "#",
  },
  {
    id: 6,
    title: "Osamedic Healthcare UI",
    description: "Responsive healthcare application UI with memoization, lazy loading, and complex data visualization.",
    tech: ["React", "TypeScript", "Performance Optimization"],
    icon: <Github className="text-4xl" />,
    gradient: "from-pink-500 to-rose-500",
    liveUrl: "#", // Add if public
    repoUrl: "#",
  },
];