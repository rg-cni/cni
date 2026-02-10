// Server Component — fetches all data at build/request time
// Swap the API functions in lib/api.ts to connect real endpoints
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { StatsBar } from "@/components/sections/StatsBar";
import { MessageSection } from "@/components/sections/MessageSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { NoticesSection } from "@/components/sections/NoticesSection";
import { OrganizationsSection } from "@/components/sections/OrganizationsSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { FaqSection } from "@/components/sections/FaqSection";

import {
  getHeroSlides,
  getMessages,
  getMissions,
  getNotices,
  getOrganizations,
  getNews,
  getFaqs,
  getStats,
} from "@/lib/api";

export default async function HomePage() {
  // All fetched in parallel — replace API functions when backend is ready
  const [heroSlides, messages, missions, notices, organizations, news, faqs, stats] =
    await Promise.all([
      getHeroSlides(),
      getMessages(),
      getMissions(),
      getNotices(),
      getOrganizations(),
      getNews(),
      getFaqs(),
      getStats(),
    ]);

  return (
    <main>
      <HeroCarousel slides={heroSlides} />
      <StatsBar stats={stats} />
      <MessageSection messages={messages} />
      <MissionSection missions={missions} />
      <NoticesSection notices={notices} />
      <OrganizationsSection organizations={organizations} />
      <NewsSection news={news} />
      <FaqSection faqs={faqs} />
    </main>
  );
}