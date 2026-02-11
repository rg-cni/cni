"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, LayoutGrid, LayoutList, Inbox } from "lucide-react";
import { NewsCard } from "@/components/ui/NewsCard";
import type { NewsItem } from "@/lib/types";

interface Props {
  news: NewsItem[];
}

const ALL = "All";

export function NewsContent({ news }: Props) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [grid, setGrid] = useState(true);

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(news.map((n) => n.category)))],
    [news]
  );

  const filtered = news.filter((n) => {
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.summary.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      activeCategory === ALL || n.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <section className="py-20 bg-white min-h-[60vh]">
      <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-4 mb-10"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search news..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
            />
          </div>

          {/* Category pills */}
          <div className="flex items-center gap-2 flex-wrap flex-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-gray-100 text-text-muted hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid/List toggle */}
          <div className="flex items-center gap-1 bg-light-primary rounded-xl p-1 self-start">
            <button
              onClick={() => setGrid(true)}
              className={`p-2 rounded-lg transition-all ${
                grid ? "bg-white shadow-sm text-primary" : "text-text-muted"
              }`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setGrid(false)}
              className={`p-2 rounded-lg transition-all ${
                !grid ? "bg-white shadow-sm text-primary" : "text-text-muted"
              }`}
            >
              <LayoutList size={16} />
            </button>
          </div>
        </motion.div>

        {/* Count */}
        <p className="text-sm text-text-muted mb-8">
          Showing{" "}
          <span className="font-semibold text-primary">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "article" : "articles"}
        </p>

        {/* Results */}
        {filtered.length > 0 ? (
          <div
            className={
              grid
                ? "grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-6"
            }
          >
            {filtered.map((item, i) =>
              grid ? (
                <NewsCard key={item.id} item={item} index={i} />
              ) : (
                // List view
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="group flex gap-6 bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-primary/10 transition-all duration-300"
                >
                  <div className="relative overflow-hidden w-48 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col justify-center py-5 pr-6 gap-2">
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-gray-800 group-hover:text-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-muted line-clamp-2">
                      {item.summary}
                    </p>
                    <p className="text-xs text-text-muted mt-1">{item.date}</p>
                  </div>
                </motion.div>
              )
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-text-muted"
          >
            <Inbox size={44} className="mx-auto mb-4 text-gray-300" />
            <p className="font-semibold text-gray-500">No articles found</p>
            <p className="text-sm mt-1">Try a different search or category</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}