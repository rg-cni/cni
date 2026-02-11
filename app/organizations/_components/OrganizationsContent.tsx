"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Inbox } from "lucide-react";
import { OrgCard } from "@/components/ui/OrgCard";
import type { Organization } from "@/lib/types";
import Link from "next/link";
import { section } from "framer-motion/client";

interface Props {
  organizations: Organization[];
}

export function OrganizationsContent({ organizations }: Props) {
  const [search, setSearch] = useState("");

  const filtered = organizations.filter((o) =>
    o.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-20 bg-light-primary min-h-[60vh]">
      <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mb-10"
        >
          <div className="relative">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search organizations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
            />
          </div>
        </motion.div>

        {/* Count */}
        <p className="text-sm text-text-muted mb-8">
          <span className="font-semibold text-primary">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "organization" : "organizations"} listed
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((org, i) => (
              <OrgCard key={org.id} org={org} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-text-muted"
          >
            <Inbox size={44} className="mx-auto mb-4 text-gray-300" />
            <p className="font-semibold text-gray-500">No organizations found</p>
            <p className="text-sm mt-1">Try a different search term</p>
          </motion.div>
        )}

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-2xl bg-gradient-to-r from-primary to-primary-dark p-10 text-white text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
          <h3 className="font-display text-2xl font-bold mb-3 relative">
            Is your organization not listed?
          </h3>
          <p className="text-white/70 mb-6 max-w-md mx-auto text-sm relative">
            We welcome new partnerships and collaborations. Reach out to us to explore how we can grow together.
          </p>
          
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-primary-dark font-semibold rounded-xl hover:bg-accent-light transition-all hover:shadow-lg relative"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}