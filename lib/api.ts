// Import from organized data structure
import { heroSlides, fetchHeroSlides } from "./data/cni/hero";
import { messages } from "./data/cni/messages";
import { missions } from "./data/cni/missions";
import { teamMembers, staff } from "./data/cni/team";
import { stats, aboutStats } from "./data/cni/stats";
import { faqs, fetchFaqs } from "./data/cni/faqs";
import { cniJourney } from "./data/cni/journey";

import { news, notices, newsNotices } from "./data/news-notices";

import { photoAlbums, getAlbumPhotos, videos } from "./data/media";

import {
  sisterOrganizations,
  sisterOrgNews,
  sisterOrgNotices,
  sisterOrgFaqs,
} from "./data/organizations/sister";

import {
  otherOrganizations,
  otherOrgNews,
  otherOrgNotices,
  otherOrgFaqs,
} from "./data/organizations/other";

import type {
  HeroSlide,
  Message,
  Mission,
  Notice,
  Organization,
  NewsItem,
  Faq,
  Stat,
  TeamMember,
  AboutStat,
  NewsNoticeItem,
  NewsNoticeCategory,
  PhotoAlbum,
  Video,
  Photo,
  Staff,
  OrgNews,
  OrgNotice,
  OrgFaq,
  JourneyMilestone,
  OtherOrganization,
} from "./types";

// ── CNI Data ──
export async function getHeroSlides(): Promise<HeroSlide[]> {
  return fetchHeroSlides();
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

export async function getFaqs(): Promise<Faq[]> {
  return fetchFaqs();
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

export async function getStaff(): Promise<Staff[]> {
  return staff.sort((a, b) => a.order - b.order);
}

export async function getCNIJourney(): Promise<JourneyMilestone[]> {
  return cniJourney;
}

// ── News & Notices ──
export async function getNews(): Promise<NewsItem[]> {
  return news;
}

export async function getNewsNotices(
  category?: NewsNoticeCategory | "All",
): Promise<NewsNoticeItem[]> {
  if (!category || category === "All") return newsNotices;
  return newsNotices.filter((item) => item.category === category);
}

export async function getNewsNoticeById(
  idOrSlug: string,
): Promise<NewsNoticeItem | undefined> {
  return newsNotices.find(
    (item) => item.id === idOrSlug || item.slug === idOrSlug,
  );
}

// ── Media ──
export async function getPhotoAlbums(): Promise<PhotoAlbum[]> {
  return photoAlbums;
}

export async function getAlbumBySlug(
  slug: string,
): Promise<PhotoAlbum | undefined> {
  return photoAlbums.find((album) => album.slug === slug);
}

export async function getPhotosForAlbum(albumId: string): Promise<Photo[]> {
  return getAlbumPhotos(albumId);
}

export async function getVideos(): Promise<Video[]> {
  return videos;
}

// ── Sister Organizations ──
export async function getOrganizations(): Promise<Organization[]> {
  return sisterOrganizations;
}

export async function getOrganizationBySlug(
  slug: string,
): Promise<Organization | undefined> {
  return sisterOrganizations.find((org) => org.slug === slug);
}

export async function getOrganizationById(
  id: number,
): Promise<Organization | undefined> {
  return sisterOrganizations.find((org) => org.id === id);
}

export async function getOrganizationNews(orgId: number): Promise<OrgNews[]> {
  return sisterOrgNews.filter((news) => news.organizationId === orgId);
}

export async function getOrgNewsById(
  orgId: number,
  newsSlug: string,
): Promise<OrgNews | undefined> {
  return sisterOrgNews.find(
    (news) => news.organizationId === orgId && news.slug === newsSlug,
  );
}

export async function getOrganizationNotices(
  orgId: number,
): Promise<OrgNotice[]> {
  return sisterOrgNotices.filter((notice) => notice.organizationId === orgId);
}

export async function getOrgNoticeById(
  orgId: number,
  noticeSlug: string,
): Promise<OrgNotice | undefined> {
  return sisterOrgNotices.find(
    (notice) => notice.organizationId === orgId && notice.slug === noticeSlug,
  );
}

export async function getOrganizationFaqs(orgId: number): Promise<OrgFaq[]> {
  return sisterOrgFaqs.filter((faq) => faq.organizationId === orgId);
}

// ── Other Organizations ──
export async function getOtherOrganizations(): Promise<OtherOrganization[]> {
  return otherOrganizations;
}

export async function getOtherOrganizationBySlug(
  slug: string,
): Promise<OtherOrganization | undefined> {
  return otherOrganizations.find((org) => org.slug === slug);
}

export async function getOtherOrganizationById(
  id: number,
): Promise<OtherOrganization | undefined> {
  return otherOrganizations.find((org) => org.id === id);
}

export async function getOtherOrgNews(orgId: number): Promise<OrgNews[]> {
  return otherOrgNews.filter((news) => news.organizationId === orgId);
}

export async function getOtherOrgNewsById(
  orgId: number,
  newsSlug: string,
): Promise<OrgNews | undefined> {
  return otherOrgNews.find(
    (news) => news.organizationId === orgId && news.slug === newsSlug,
  );
}

export async function getOtherOrgNotices(orgId: number): Promise<OrgNotice[]> {
  return otherOrgNotices.filter((notice) => notice.organizationId === orgId);
}

export async function getOtherOrgNoticeById(
  orgId: number,
  noticeSlug: string,
): Promise<OrgNotice | undefined> {
  return otherOrgNotices.find(
    (notice) => notice.organizationId === orgId && notice.slug === noticeSlug,
  );
}

export async function getOtherOrgFaqs(orgId: number): Promise<OrgFaq[]> {
  return otherOrgFaqs.filter((faq) => faq.organizationId === orgId);
}
