"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { NoticeItem } from "@/components/ui/NoticeItem";
import type { Notice } from "@/lib/types";

interface Props {
  notices: Notice[];
}

export function NoticesContent({ notices }: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "new">("all");

  const filtered = notices.filter((n) => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || n.isNew;
    return matchSearch && matchFilter;
  });

  return (
    <section className="py-20 bg-white min-h-[60vh]">
      <div className="max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search notices..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 bg-light-primary rounded-xl p-1">
            {(["all", "new"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  filter === tab
                    ? "bg-primary text-white shadow-sm"
                    : "text-text-muted hover:text-primary"
                }`}
              >
                {tab === "all" ? "All Notices" : "New Only"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-text-muted mb-6"
        >
          Showing{" "}
          <span className="font-semibold text-primary">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "notice" : "notices"}
        </motion.p>

        {/* List */}
        <div className="space-y-3">
          {filtered.length > 0 ? (
            filtered.map((notice, i) => (
              <NoticeItem key={notice.id} notice={notice} index={i} />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 text-text-muted"
            >
              <SlidersHorizontal
                size={40}
                className="mx-auto mb-4 text-gray-300"
              />
              <p className="font-semibold text-gray-500">No notices found</p>
              <p className="text-sm mt-1">Try adjusting your search or filter</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}