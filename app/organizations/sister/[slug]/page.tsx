import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import {
  getOrganizations,
  getOrganizationBySlug,
  getOrganizationNews,
  getOrganizationNotices,
  getOrganizationFaqs,
} from "@/lib/api";
import { SisterOrgDetailContent } from "./_components/SisterOrgDetailContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const organizations = await getOrganizations();
  return organizations.map((org) => ({ slug: org.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const org = await getOrganizationBySlug(slug);
  if (!org) return {};
  return {
    title: `${org.name} | CNI Koshi Province`,
    description: org.description,
  };
}

export default async function SisterOrgDetailPage({ params }: Props) {
  const { slug } = await params;
  const org = await getOrganizationBySlug(slug);
  if (!org) notFound();

  const [news, notices, faqs] = await Promise.all([
    getOrganizationNews(org.id),
    getOrganizationNotices(org.id),
    getOrganizationFaqs(org.id),
  ]);

  return (
    <>
      {/* <PageHero
        eyebrow="Sister Organization"
        title={org.name}
        description={org.category ?? "Partner Organization"}
        breadcrumbs={[
          { label: "Organizations", href: "/organizations" },
          { label: "Sister Organizations", href: "/organizations/sister" },
          { label: org.name },
        ]}
      /> */}
      <SisterOrgDetailContent
        organization={org}
        news={news.slice(0, 3)}
        notices={notices.slice(0, 3)}
        faqs={faqs.slice(0, 5)}
      />
    </>
  );
}
