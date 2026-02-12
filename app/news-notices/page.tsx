import { PageHero } from "@/components/layout/PageHero";

import { getNewsNotices } from "@/lib/api";
import { NewsNoticesContent } from "./_components/NewsNoticesContent";

export const metadata = {
  title: "News & Notices | CNI Koshi Province",
  description:
    "Latest news, official notices, and important announcements from CNI Koshi Province.",
};

export default async function NewsNoticesPage() {
  const items = await getNewsNotices();
  
  return (
    <>
      <PageHero
        eyebrow="Stay Informed"
        title="News & Notices"
        description="Latest updates, official notices, and announcements from CNI Koshi Province."
        breadcrumbs={[{ label: "News & Notices" }]}
      />
      <NewsNoticesContent items={items} />
    </>
  );
}