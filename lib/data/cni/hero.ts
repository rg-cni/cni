import type { HeroSlide } from "@/lib/types";
import api from "@/lib/axios";

// Static fallback data
export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Empowering Industries Across Koshi Province",
    subtitle:
      "Building a competitive, innovation-driven industrial ecosystem for sustainable growth",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
  },
  {
    id: 2,
    title: "Driving Economic Transformation",
    subtitle:
      "Connecting businesses, fostering collaboration, and creating opportunities",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80",
  },
  {
    id: 3,
    title: "Innovation & Sustainable Development",
    subtitle:
      "Pioneering industrial excellence through technology and sustainable practices",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80",
  },
];

// API response type matching the endpoint format
interface HeroApiResponse {
  data: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
  }[];
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  start: string;
  offset: string;
  count: number;
}

/**
 * Fetches hero slides from the API.
 * Falls back to static data if the API call fails.
 */
export async function fetchHeroSlides(): Promise<HeroSlide[]> {
  try {
    const response = await api.get<HeroApiResponse>("/api/heros/null");
    const json = response.data;

    if (!json.data || json.data.length === 0) {
      console.warn("Hero API returned empty data, using fallback.");
      return heroSlides;
    }

    // Map API response items to HeroSlide type
    return json.data.map((item, index) => ({
      id: Number(item.id) || index + 1,
      title: item.title,
      subtitle: item.subtitle,
      image: item.image,
    }));
  } catch (error) {
    console.error("Failed to fetch hero slides from API:", error);
    return heroSlides;
  }
}
