import type { PhotoAlbum, Photo } from "@/lib/types";

export const photoAlbums: PhotoAlbum[] = [
  {
    id: "1",
    title: "1st Budget Watch FY-82/83",
    description:
      "Budget analysis and policy discussion event with industry leaders and government representatives.",
    date: "February 15, 2083",
    coverImage:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
    ],
    totalPhotos: 24,
    slug: "budget-watch-fy-82-83",
  },
  {
    id: "2",
    title: "21st Annual General Meeting",
    description:
      "Members gathering for the 21st AGM, featuring committee elections, financial reports, and strategic planning sessions.",
    date: "January 28, 2083",
    coverImage:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    ],
    totalPhotos: 36,
    slug: "21st-annual-general-meeting",
  },
  {
    id: "3",
    title: "Industrial Exhibition & Trade Fair 2024",
    description:
      "Showcasing innovations from member industries, networking opportunities, and product demonstrations.",
    date: "December 10, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
    ],
    totalPhotos: 48,
    slug: "industrial-exhibition-trade-fair-2024",
  },
  {
    id: "4",
    title: "Digital Transformation Workshop",
    description:
      "Three-day intensive training on digital tools and strategies for SME growth.",
    date: "November 20, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
    ],
    totalPhotos: 18,
    slug: "digital-transformation-workshop",
  },
  {
    id: "5",
    title: "Youth Entrepreneurship Summit",
    description:
      "Empowering young entrepreneurs through mentorship, funding opportunities, and networking.",
    date: "October 5, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
    ],
    totalPhotos: 30,
    slug: "youth-entrepreneurship-summit",
  },
  {
    id: "6",
    title: "Infrastructure Development Roundtable",
    description:
      "Discussion on industrial infrastructure needs with government stakeholders.",
    date: "September 12, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
    ],
    totalPhotos: 15,
    slug: "infrastructure-development-roundtable",
  },
];

// Generate photos for each album (in real app, these come from API)
export function getAlbumPhotos(albumId: string): Photo[] {
  const album = photoAlbums.find((a) => a.id === albumId);
  if (!album) return [];

  // Generate dummy photos based on album's totalPhotos
  return Array.from({ length: album.totalPhotos }, (_, i) => ({
    id: `${albumId}-photo-${i + 1}`,
    url: album.thumbnailImages[i % album.thumbnailImages.length],
    caption: `Photo ${i + 1} from ${album.title}`,
    albumId,
  }));
}
