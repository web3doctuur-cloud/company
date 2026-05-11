export interface NavItem {
  id: string;
  label: string;
}

export interface Service {
  id: number;
  icon: React.ReactNode;
  title: string;
  features: string[];
  gradient: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  icon: string;
  gradient: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  review: string;
  rating: number;
  avatar: string;
  date: string;
}