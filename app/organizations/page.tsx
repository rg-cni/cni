import { PageHero } from "@/components/layout/PageHero";
import { OrganizationsContent } from "./_components/OrganizationsContent";
import { getOrganizations } from "@/lib/api";

export const metadata = {
  title: "Sister Organizations | CNI Koshi Province",
  description:
    "Explore CNI Koshi Province's network of sister organizations and strategic partners.",
};

export default async function OrganizationsPage() {
  const organizations = await getOrganizations();
  return (
    <>
      <PageHero
        eyebrow="Our Network"
        title="Sister Organizations"
        description="A strong coalition of industry bodies, chambers, and associations shaping the future of Koshi Province together."
        breadcrumbs={[{ label: "Organizations" }]}
      />
      <OrganizationsContent organizations={organizations} />
    </>
  );
}