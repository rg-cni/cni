import { PageHero } from "@/components/layout/PageHero";
import { NewsContent } from "./_components/NewsContent";
import { getNews } from "@/lib/api";

export const metadata = {
  title: "News & Press Releases | CNI Koshi Province",
  description:
    "Latest news, press releases, and industry updates from CNI Koshi Province.",
};

export default async function NewsPage() {
  const news = await getNews();
  return (
    <>
      <PageHero
        eyebrow="Latest Updates"
        title="News & Press Releases"
        description="Stay up to date with industry developments, event recaps, and CNI announcements."
        breadcrumbs={[{ label: "News" }]}
      />
      <NewsContent news={news} />
    </>
  );
}