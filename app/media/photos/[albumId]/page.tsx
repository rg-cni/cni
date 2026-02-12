import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { getPhotoAlbums, getAlbumBySlug, getPhotosForAlbum } from "@/lib/api";
import { PhotoGalleryContent } from "./_components/PhotoGalleryContent";

interface Props {
  params: Promise<{ albumId: string }>;
}

export async function generateStaticParams() {
  const albums = await getPhotoAlbums();
  return albums.map((album) => ({ albumId: album.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { albumId } = await params;
  const album = await getAlbumBySlug(albumId);
  if (!album) return {};
  return {
    title: `${album.title} | Photo Gallery | CNI Koshi Province`,
    description: album.description,
  };
}

export default async function PhotoGalleryPage({ params }: Props) {
  const { albumId } = await params;
  const album = await getAlbumBySlug(albumId);
  if (!album) notFound();

  const photos = await getPhotosForAlbum(album.id);

  return (
    <>
      <PageHero
        eyebrow="Photo Gallery"
        title={album.title}
        description={`${album.totalPhotos} photos • ${album.date}`}
        breadcrumbs={[
          { label: "Media", href: "/media" },
          { label: "Photo Albums", href: "/media/photos" },
          { label: album.title },
        ]}
      />
      <PhotoGalleryContent album={album} photos={photos} />
    </>
  );
}