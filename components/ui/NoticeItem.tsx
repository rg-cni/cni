"use client";

import { motion } from "framer-motion";
import { Bell, ArrowRight, Calendar, Sparkles } from "lucide-react";
import Link from "next/link";
import type { Notice } from "@/lib/types";

interface Props {
  notice: Notice;
  index?: number;
}

export function NoticeItem({ notice, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <Link
        href={`/notices/${notice.id}`}
        className="group flex items-start gap-4 p-5 rounded-xl border border-gray-100 bg-white hover:bg-primary/[0.02] hover:border-primary/20 transition-all duration-300 hover:shadow-md"
      >
        <div className="mt-0.5 flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-red-50 group-hover:bg-red-100 flex items-center justify-center transition-colors">
            <Bell size={18} className="text-red-500" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-800 group-hover:text-primary transition-colors leading-snug">
              {notice.title}
            </h3>
            {notice.isNew && (
              <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-dark bg-accent/10 rounded-full">
                <Sparkles size={10} />
                New
              </span>
            )}
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm text-text-muted">
            <Calendar size={14} />
            {notice.date}
          </div>
        </div>

        <ArrowRight
          size={18}
          className="flex-shrink-0 mt-1 text-gray-300 group-hover:text-primary transition-all group-hover:translate-x-1"
        />
      </Link>
    </motion.div>
  );
}