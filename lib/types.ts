export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface Message {
  id: number;
  title: string;
  content: string;
  staff_name: string;
  designation: string;
  image?: string;
}

export interface Mission {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Notice {
  id: number;
  title: string;
  date: string;
  isNew: boolean;
}

export interface Organization {
  id: number;
  name: string;
  logo: string;
  color: string;
  website?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  date: string;
  category: string;
  slug?: string;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
}
export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  image?: string;
  bio?: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface AboutStat {
  label: string;
  value: string;
}
export interface Message {
  id: number;
  title: string;
  content: string;
  staff_name: string;
  designation: string;
  image?: string;
  date?: string;          // e.g. "January 2025"
  tenure?: string;        // e.g. "2023 – Present"
}