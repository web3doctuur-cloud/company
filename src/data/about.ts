
export interface Director {
  name: string;
  role: string;
  description: string;
  icon: string; // Using emoji/string for simplicity, or you can swap for Icon components later
}

export interface Metric {
  value: string;
  label: string;
  color: string;
  iconType: 'check' | 'people' | 'graph';
}

export const ABOUT_DATA = {
  legacyYear: "1457",
  quote: "Our success is attributed to the leadership and vision of our dedicated board of directors, whose unwavering spirit and commitment have shaped Almas Tech into the global powerhouse it is today.",
  directors: [
    {
      name: "John Doe",
      role: "Chief Executive Officer",
      description: "16+ years of visionary leadership driving innovation and global expansion.",
      icon: "👔",
    },
    {
      name: "Jane Smith",
      role: "Chief Operating Officer",
      description: "Operational excellence specialist ensuring seamless global delivery.",
      icon: "🎯",
    },
    {
      name: "Michael Brown",
      role: "Chief Technology Officer",
      description: "Tech visionary leading digital transformation and AI initiatives.",
      icon: "💻",
    },
  ] as Director[],
  metrics: [
    { value: "99.9%", label: "Accuracy Rate", color: "from-blue-500 to-cyan-500", iconType: 'check' as const },
    { value: "100%", label: "Client Satisfaction", color: "from-green-500 to-emerald-500", iconType: 'people' as const },
    { value: "200%", label: "Growth Rate", color: "from-purple-500 to-pink-500", iconType: 'graph' as const },
  ] as Metric[],
};