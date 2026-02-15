import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import {
  getOtherOrganizationBySlug,
  getOtherOrgNews,
  getOtherOrgNewsById,
} from "@/lib/api";
import { OrgNewsDetailContent } from "./_components/OrgNewsDetailContent";

interface Props {
  params: Promise<{ slug: string; newsId: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug, newsId } = await params;
  const org = await getOtherOrganizationBySlug(slug);
  if (!org) return {};
  const newsItem = await getOtherOrgNewsById(org.id, newsId);
  if (!newsItem) return {};
  return {
    title: `${newsItem.title} | ${org.name}`,
    description: newsItem.summary,
  };
}

export default async function OrgNewsDetailPage({ params }: Props) {
  const { slug, newsId } = await params;
  const org = await getOtherOrganizationBySlug(slug);
  if (!org) notFound();

  const newsItem = await getOtherOrgNewsById(org.id, newsId);
  if (!newsItem) notFound();

  const allNews = await getOtherOrgNews(org.id);
  const recentNews = allNews.filter((n) => n.id !== newsItem.id).slice(0, 5);

  return (
    <>
      <PageHero
        eyebrow={org.name}
        title={newsItem.title}
        description={newsItem.date}
        breadcrumbs={[
          { label: "Organizations", href: "/organizations" },
          { label: "Other Organizations", href: "/organizations/other" },
          { label: org.name, href: `/organizations/other/${slug}` },
          { label: "News", href: `/organizations/other/${slug}/news` },
          { label: newsItem.title },
        ]}
      />
      <OrgNewsDetailContent
        news={newsItem}
        recentNews={recentNews}
        orgSlug={slug}
        orgName={org.name}
        basePath="other"
      />
    </>
  );
}
