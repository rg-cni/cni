import { PageHero } from "@/components/layout/PageHero";
import { MissionCard } from "@/components/ui/MissionCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  getMissions,
  getTeamMembers,
  getAboutStats,
  getCNIJourney,
} from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AboutContent } from "./_components/AboutContent";

export const metadata = {
  title: "About Us | CNI Koshi Province",
  description:
    "Learn about the Confederation of Nepalese Industries, Koshi Province — our mission, history, team, and impact.",
};

export default async function AboutPage() {
  const [missions, team, stats, journey] = await Promise.all([
    getMissions(),
    getTeamMembers(),
    getAboutStats(),
    getCNIJourney(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="About CNI Koshi Province"
        description="The provincial chapter of the Confederation of Nepalese Industries, driving industrial growth and collaboration since 2010."
        breadcrumbs={[{ label: "About" }]}
      />
      <AboutContent
        missions={missions}
        team={team}
        stats={stats}
        journey={journey}
      />
    </>
  );
}
