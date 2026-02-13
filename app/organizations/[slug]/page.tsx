import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { getOrganizations, getOrganizationBySlug } from "@/lib/api";
import { OrganizationDetailContent } from "./_components/OrganizationDetailContent";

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

export default async function OrganizationDetailPage({ params }: Props) {
  const { slug } = await params;
  const org = await getOrganizationBySlug(slug);
  if (!org) notFound();

  return (
    <>
      <PageHero
        eyebrow="Sister Organization"
        title={org.name}
        description={org.category ?? "Partner Organization"}
        breadcrumbs={[
          { label: "Organizations", href: "/organizations" },
          { label: org.name },
        ]}
      />
      <OrganizationDetailContent organization={org} />
    </>
  );
}
