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
  description?: string;
  established?: string;
  category?: string;
  image?: string;

  // NEW: detailed info for detail page
  slug: string;
  fullDescription?: string;
  mission?: string;
  vision?: string;
  values?: string[];
  address?: string;
  phone?: string;
  email?: string;
  teamMembers?: OrgTeamMember[];
  journey?: JourneyMilestone[];
}

export interface OrgTeamMember {
  id: number;
  name: string;
  designation: string;
  image?: string;
  email?: string;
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
  date?: string; // e.g. "January 2025"
  tenure?: string; // e.g. "2023 – Present"
}

export type NewsNoticeCategory = "News" | "Notice" | "Announcement";

export interface NewsNoticeItem {
  id: string;
  title: string;
  summary: string;
  image?: string;
  date: string;
  category: NewsNoticeCategory;
  isNew?: boolean;
  slug?: string;
}

export interface PhotoAlbum {
  id: string;
  title: string;
  description: string;
  date: string;
  coverImage: string;
  thumbnailImages: string[]; // Preview images (4 shown on album card)
  totalPhotos: number;
  slug: string;
}

export interface Photo {
  id: string;
  url: string;
  caption?: string;
  albumId: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string; // YouTube embed or video file URL
  date: string;
  duration?: string; // e.g., "5:32"
  category?: string; // e.g., "Events", "Workshops", "Interviews"
}

export interface Staff {
  id: number;
  name: string;
  designation: string;
  image?: string;
  email?: string;
  phone?: string;
  address?: string;
  bio?: string;
  order: number; // for custom ordering
}

export interface OrgNews {
  id: string;
  organizationId: number;
  title: string;
  summary: string;
  content: string;
  image?: string;
  date: string;
  slug: string;
}

export interface OrgNotice {
  id: string;
  organizationId: number;
  title: string;
  summary: string;
  content: string;
  date: string;
  isNew?: boolean;
  slug: string;
}

export interface OrgFaq {
  id: number;
  organizationId: number;
  question: string;
  answer: string;
}

export interface JourneyMilestone {
  date: string;
  title: string;
  description: string;
  // images?: string[];
}

export type OtherOrganization = Organization;
