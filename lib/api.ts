// API layer — swap static data for real API calls here.
// Components import from this file, not from data.ts directly.
// When you have a real API, update these functions — no component changes needed.

import {
  heroSlides,
  messages,
  missions,
  notices,
  sisterOrganizations,
  news,
  faqs,
  stats,
} from "./data";
import type {
  HeroSlide, Message, Mission, Notice,
  Organization, NewsItem, Faq, Stat,
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

// ── Hero ──────────────────────────────────────────────────────────────
export async function getHeroSlides(): Promise<HeroSlide[]> {
  // TODO: replace with real API
  // const res = await fetch(`${API_BASE}/api/hero-slides`, { next: { revalidate: 3600 } });
  // return res.json();
  return heroSlides;
}

// ── Messages ──────────────────────────────────────────────────────────
export async function getMessages(): Promise<Message[]> {
  // const res = await fetch(`${API_BASE}/api/messages`, { next: { revalidate: 3600 } });
  // return res.json();
  return messages;
}

// ── Missions ──────────────────────────────────────────────────────────
export async function getMissions(): Promise<Mission[]> {
  return missions;
}

// ── Notices ───────────────────────────────────────────────────────────
export async function getNotices(): Promise<Notice[]> {
  // const res = await fetch(`${API_BASE}/api/notices`, { next: { revalidate: 60 } });
  // return res.json();
  return notices;
}

// ── Organizations ─────────────────────────────────────────────────────
export async function getOrganizations(): Promise<Organization[]> {
  // const res = await fetch(`${API_BASE}/api/organizations`, { next: { revalidate: 86400 } });
  // return res.json();
  return sisterOrganizations;
}

// ── News ──────────────────────────────────────────────────────────────
export async function getNews(): Promise<NewsItem[]> {
  // const res = await fetch(`${API_BASE}/api/news`, { next: { revalidate: 300 } });
  // return res.json();
  return news;
}

// ── FAQs ──────────────────────────────────────────────────────────────
export async function getFaqs(): Promise<Faq[]> {
  return faqs;
}

// ── Stats ─────────────────────────────────────────────────────────────
export async function getStats(): Promise<Stat[]> {
  // const res = await fetch(`${API_BASE}/api/stats`, { next: { revalidate: 3600 } });
  // return res.json();
  return stats;
}