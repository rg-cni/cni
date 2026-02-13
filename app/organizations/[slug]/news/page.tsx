import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { getOrganizationBySlug, getOrganizationNews } from "@/lib/api";
import { OrgNewsContent } from "./_components/OrgNewsContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const org = await getOrganizationBySlug(slug);
  if (!org) return {};
  return {
    title: `News | ${org.name} | CNI Koshi Province`,
    description: `Latest news and updates from ${org.name}`,
  };
}

export default async function OrgNewsPage({ params }: Props) {
  const { slug } = await params;
  const org = await getOrganizationBySlug(slug);
  if (!org) notFound();

  const news = await getOrganizationNews(org.id);

  return (
    <>
      <PageHero
        eyebrow={org.name}
        title="News & Updates"
        description="Latest developments and announcements"
        breadcrumbs={[
          { label: "Organizations", href: "/organizations" },
          { label: org.name, href: `/organizations/${slug}` },
          { label: "News" },
        ]}
      />
      <OrgNewsContent news={news} orgSlug={slug} orgName={org.name} />
    </>
  );
}
