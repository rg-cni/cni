import {
  heroSlides,
  messages,
  missions,
  notices,
  sisterOrganizations,
  news,
  faqs,
  stats,
  teamMembers,
  aboutStats,
} from "./data";
import type {
  HeroSlide, Message, Mission, Notice,
  Organization, NewsItem, Faq, Stat,TeamMember, AboutStat
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";


export async function getHeroSlides(): Promise<HeroSlide[]> {
  return heroSlides;
}


export async function getMessages(): Promise<Message[]> {
  return messages;
}

export async function getMessageById(id: number): Promise<Message | undefined> {
  return messages.find((m) => m.id === id);
}

export async function getMissions(): Promise<Mission[]> {
  return missions;
}


export async function getNotices(): Promise<Notice[]> {
  return notices;
}


export async function getOrganizations(): Promise<Organization[]> {

  return sisterOrganizations;
}


export async function getNews(): Promise<NewsItem[]> {
  return news;
}

export async function getFaqs(): Promise<Faq[]> {
  return faqs;
}


export async function getStats(): Promise<Stat[]> {
  return stats;
}
export async function getTeamMembers(): Promise<TeamMember[]> {
  return teamMembers;
}

export async function getAboutStats(): Promise<AboutStat[]> {
  return aboutStats;
}