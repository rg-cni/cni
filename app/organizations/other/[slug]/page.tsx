import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import {
  getOtherOrganizations,
  getOtherOrganizationBySlug,
  getOrganizationNews,
  getOrganizationNotices,
  getOrganizationFaqs,
} from "@/lib/api";
import { OtherOrgDetailContent } from "./_components/OtherOrgDetailContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const organizations = await getOtherOrganizations();
  return organizations.map((org) => ({ slug: org.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const org = await getOtherOrganizationBySlug(slug);
  if (!org) return {};
  return {
    title: `${org.name} | CNI Koshi Province`,
    description: org.description,
  };
}

export default async function OtherOrgDetailPage({ params }: Props) {
  const { slug } = await params;
  const org = await getOtherOrganizationBySlug(slug);
  if (!org) notFound();

  const [news, notices, faqs] = await Promise.all([
    getOrganizationNews(org.id),
    getOrganizationNotices(org.id),
    getOrganizationFaqs(org.id),
  ]);

  return (
    <>
      {/* <PageHero
        eyebrow="Partner Organization"
        title={org.name}
        description={org.category ?? "Partner Organization"}
        breadcrumbs={[
          { label: "Organizations", href: "/organizations" },
          { label: "Other Organizations", href: "/organizations/other" },
          { label: org.name },
        ]}
      /> */}
      <OtherOrgDetailContent
        organization={org}
        news={news.slice(0, 3)}
        notices={notices.slice(0, 3)}
        faqs={faqs.slice(0, 5)}
      />
    </>
  );
}
