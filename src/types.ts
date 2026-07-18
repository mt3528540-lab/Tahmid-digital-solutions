export interface ServicePackage {
  name: string;
  price: string;
  features: string[];
  deliveryTime: string;
  revisions: string;
}

export interface ServicePackages {
  starter: ServicePackage;
  professional: ServicePackage;
  enterprise: ServicePackage;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  category: "Digital Marketing" | "Website Design & Development" | "Graphics Design" | "Video Editing";
  slug: string;
  description: string;
  icon: string;
  benefits: string[];
  process: string[];
  packages: ServicePackages;
  faq: FAQItem[];
}

export interface Project {
  id: string;
  title: string;
  category: "Digital Marketing" | "Website Design & Development" | "Graphics Design" | "Video Editing";
  image: string;
  liveUrl?: string;
  clientName: string;
  location: string;
  technologies: string[];
  description: string;
  scope: string[];
  completedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  serviceCategory: string;
}

export interface BlogComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  views: number;
  likes: number;
  comments: BlogComment[];
  isFeatured: boolean;
  status: "published" | "draft";
  seoTitle: string;
  metaDescription: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "unread" | "read";
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  status: "active" | "unsubscribed";
  createdAt: string;
}

export interface DailyStat {
  date: string;
  views: number;
  leads: number;
}

export interface AnalyticsSummary {
  totalViews: number;
  totalLeads: number;
  totalSubscribers: number;
  totalBlogs: number;
  dailyStats: DailyStat[];
}
