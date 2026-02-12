import { PageHero } from "@/components/layout/PageHero";
import { MediaOverviewContent } from "./_components/MediaOverviewContent";
import { getPhotoAlbums, getVideos } from "@/lib/api";

export const metadata = {
  title: "Media Gallery | CNI Koshi Province",
  description: "Photos, videos, and media resources from CNI Koshi Province events and activities.",
};

export default async function MediaPage() {
  const [albums, videos] = await Promise.all([
    getPhotoAlbums(),
    getVideos(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Media Center"
        title="Photos & Videos"
        description="Explore our gallery of events, activities, and industrial achievements."
        breadcrumbs={[{ label: "Media" }]}
      />
      <MediaOverviewContent albums={albums.slice(0, 4)} videos={videos.slice(0, 4)} />
    </>
  );
}