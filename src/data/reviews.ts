export interface ReviewItem {
  id: number;
  name: string;
  role: string;
  review: string;
  rating: number;
  avatar: string; // Initials or image URL
  date: string;
}

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO, TechCorp",
    review: "Exceptional work! The team delivered beyond expectations. The UI is stunning and the performance is outstanding. Highly recommended!",
    rating: 5,
    avatar: "JD",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Product Manager",
    review: "Great collaboration! The team was responsive and delivered high-quality work on time. Will definitely work with them again.",
    rating: 5,
    avatar: "JS",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Sam Wilson",
    role: "Startup Founder",
    review: "Amazing experience from start to finish. They understood our vision and brought it to life perfectly. The attention to detail is impressive.",
    rating: 5,
    avatar: "SW",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "Alex Johnson",
    role: "CTO",
    review: "Professional, skilled, and creative. The technical expertise is top-notch. Looking forward to future collaborations.",
    rating: 4,
    avatar: "AJ",
    date: "1 week ago",
  },
];