"use client";

import { motion } from "framer-motion";
import type { Organization } from "@/lib/types";

interface Props {
  org: Organization;
  index?: number;
}

export function OrgCard({ org, index = 0 }: Props) {
  return (
    <motion.a
      href={org.website ?? "#"}
      target={org.website ? "_blank" : undefined}
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="group relative flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-gray-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="relative text-5xl mb-3 transition-transform duration-500 group-hover:scale-110 block">
        {org.logo}
      </span>
      <span className="relative text-[11px] font-medium text-text-muted text-center leading-tight group-hover:text-primary transition-colors">
        {org.name}
      </span>
    </motion.a>
  );
}