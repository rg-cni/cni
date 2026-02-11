import { PageHero } from "@/components/layout/PageHero";
import { NoticesContent } from "./_components/NoticesContent";
import { getNotices } from "@/lib/api";

export const metadata = {
  title: "Notices & Announcements | CNI Koshi Province",
  description:
    "Stay updated with the latest official notices, circulars and announcements from CNI Koshi Province.",
};

export default async function NoticesPage() {
  const notices = await getNotices();
  return (
    <>
      <PageHero
        eyebrow="Stay Informed"
        title="Notices & Announcements"
        description="Official circulars, meeting notices, and important announcements from CNI Koshi Province."
        breadcrumbs={[{ label: "Notices" }]}
      />
      <NoticesContent notices={notices} />
    </>
  );
}