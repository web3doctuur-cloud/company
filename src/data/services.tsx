import { Code, HddStack, Brush, Gear } from 'react-bootstrap-icons';
import type { ReactNode } from 'react';

export interface ServiceItem {
  id: number;
  icon: ReactNode;
  title: string;
  features: string[];
  gradient: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    icon: <Code className="text-5xl" aria-hidden="true" />,
    title: 'Front-end Development',
    features: [
      'Responsive React applications',
      'Modern UI/UX implementations',
      'Performance optimization',
    ],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    icon: <HddStack className="text-5xl" aria-hidden="true" />,
    title: 'Back-end Development',
    features: [
      'Node.js & Express APIs',
      'Database integration',
      'Authentication systems',
    ],
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    id: 3,
    icon: <Brush className="text-5xl" aria-hidden="true" />,
    title: 'UI/UX Design',
    features: [
      'User-centered design',
      'Interactive prototypes',
      'Design systems',
    ],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    icon: <Gear className="text-5xl" aria-hidden="true" />,
    title: 'DevOps Services',
    features: [
      'CI/CD pipelines',
      'Cloud deployment',
      'Monitoring & logging',
    ],
    gradient: 'from-orange-500 to-red-500',
  },
];