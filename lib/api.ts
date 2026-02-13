import {
  heroSlides,
  messages,
  missions,
  notices,
  newsNotices,
  sisterOrganizations,
  news,
  faqs,
  stats,
  teamMembers,
  aboutStats,
  photoAlbums,
  videos,
  getAlbumPhotos,
  staff,
  organizationNews,
  organizationNotices,
  organizationFaqs,
  cniJourney,
  otherOrganizations,
} from "./data";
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

export async function getOrganizationBySlug(
  slug: string,
): Promise<Organization | undefined> {
  return sisterOrganizations.find((org) => org.slug === slug);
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
export async function getOrganizationById(
  id: number,
): Promise<Organization | undefined> {
  // const res = await fetch(`${API_BASE}/api/organizations/${id}`, {
  //   next: { revalidate: 86400 }
  // });
  // return res.json();
  return sisterOrganizations.find((org) => org.id === id);
}

// ── Photo Albums ──
export async function getPhotoAlbums(): Promise<PhotoAlbum[]> {
  // const res = await fetch(`${API_BASE}/api/albums`, { next: { revalidate: 3600 } });
  // return res.json();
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

// ── Videos ──
export async function getVideos(): Promise<Video[]> {
  // const res = await fetch(`${API_BASE}/api/videos`, { next: { revalidate: 3600 } });
  // return res.json();
  return videos;
}

export async function getStaff(): Promise<Staff[]> {
  // const res = await fetch(`${API_BASE}/api/staff`, { next: { revalidate: 3600 } });
  // return res.json();
  return staff.sort((a, b) => a.order - b.order);
}

export async function getOrganizationNews(orgId: number): Promise<OrgNews[]> {
  // const res = await fetch(`${API_BASE}/api/organizations/${orgId}/news`, {
  //   next: { revalidate: 300 }
  // });
  // return res.json();
  return organizationNews.filter((news) => news.organizationId === orgId);
}

export async function getOrgNewsById(
  orgId: number,
  newsId: string,
): Promise<OrgNews | undefined> {
  // const res = await fetch(`${API_BASE}/api/organizations/${orgId}/news/${newsId}`, {
  //   next: { revalidate: 3600 }
  // });
  // return res.json();
  return organizationNews.find(
    (news) => news.organizationId === orgId && news.slug === newsId,
  );
}

// ── Organization Notices ──
export async function getOrganizationNotices(
  orgId: number,
): Promise<OrgNotice[]> {
  // const res = await fetch(`${API_BASE}/api/organizations/${orgId}/notices`, {
  //   next: { revalidate: 60 }
  // });
  // return res.json();
  return organizationNotices.filter(
    (notice) => notice.organizationId === orgId,
  );
}

export async function getOrgNoticeById(
  orgId: number,
  noticeId: string,
): Promise<OrgNotice | undefined> {
  // const res = await fetch(`${API_BASE}/api/organizations/${orgId}/notices/${noticeId}`, {
  //   next: { revalidate: 3600 }
  // });
  // return res.json();
  return organizationNotices.find(
    (notice) => notice.organizationId === orgId && notice.slug === noticeId,
  );
}

// ── Organization FAQs ──
export async function getOrganizationFaqs(orgId: number): Promise<OrgFaq[]> {
  // const res = await fetch(`${API_BASE}/api/organizations/${orgId}/faqs`, {
  //   next: { revalidate: 86400 }
  // });
  // return res.json();
  return organizationFaqs.filter((faq) => faq.organizationId === orgId);
}

export async function getCNIJourney(): Promise<JourneyMilestone[]> {
  return cniJourney;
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
