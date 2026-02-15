import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { getOtherOrganizationBySlug, getOtherOrgFaqs } from "@/lib/api";
import { OrgFaqContent } from "./_components/OrgFaqContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const org = await getOtherOrganizationBySlug(slug);
  if (!org) return {};
  return {
    title: `FAQ | ${org.name} | CNI Koshi Province`,
    description: `Frequently asked questions about ${org.name}`,
  };
}

export default async function OrgFaqPage({ params }: Props) {
  const { slug } = await params;
  const org = await getOtherOrganizationBySlug(slug);
  if (!org) notFound();

  const faqs = await getOtherOrgFaqs(org.id);

  return (
    <>
      <PageHero
        eyebrow={org.name}
        title="Frequently Asked Questions"
        description="Common questions about our services and operations"
        breadcrumbs={[
          { label: "Organizations", href: "/organizations" },
          { label: "Other Organizations", href: "/organizations/other" },
          { label: org.name, href: `/organizations/other/${slug}` },
          { label: "FAQ" },
        ]}
      />
      <OrgFaqContent
        faqs={faqs}
        orgSlug={slug}
        orgName={org.name}
        basePath="other"
      />
    </>
  );
}
