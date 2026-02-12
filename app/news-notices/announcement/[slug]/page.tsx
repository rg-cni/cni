import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { getNewsNotices, getNewsNoticeById } from "@/lib/api";
import { AnnouncementDetailContent } from "./_components/AnnouncementDetailContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = await getNewsNotices();
  const announcements = items.filter((item) => item.category === "Announcement");
  return announcements.map((item) => ({ slug: item.slug ?? item.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsNoticeById(slug);
  if (!item || item.category !== "Announcement") return {};
  return {
    title: `${item.title} | CNI Koshi Province`,
    description: item.summary,
  };
}

export default async function AnnouncementDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsNoticeById(slug);
  
  if (!item || item.category !== "Announcement") notFound();

  const allItems = await getNewsNotices();
  const recentAnnouncements = allItems.filter((i) => i.category === "Announcement");

  return (
    <>
      <PageHero
        eyebrow="Announcement"
        title={item.title}
        description={item.date}
        breadcrumbs={[
          { label: "News & Notices", href: "/news-notices" },
          { label: "Announcement" },
        ]}
      />
      <AnnouncementDetailContent item={item} recentItems={recentAnnouncements} />
    </>
  );
}