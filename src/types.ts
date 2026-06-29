export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Review {
  id: string;
  name: string;
  company?: string;
  rating: number;
  content: string;
  date: string;
}

export interface ProjectImage {
  id: string;
  title: string;
  category: "residential" | "commercial" | "manufacturing" | "logistics";
  description: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatCounter {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface ContactInquiry {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ConfigStatus {
  configured: boolean;
  provider: string;
  adminEmail: string;
}
