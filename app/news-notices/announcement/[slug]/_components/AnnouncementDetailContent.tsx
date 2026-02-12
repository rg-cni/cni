"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Megaphone, ExternalLink } from "lucide-react";
import { RecentUpdatesSidebar } from "@/components/ui/RecentUpdatesSidebar";
import type { NewsNoticeItem } from "@/lib/types";

interface Props {
  item: NewsNoticeItem;
  recentItems: NewsNoticeItem[];
}

export function AnnouncementDetailContent({ item, recentItems }: Props) {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-light-primary/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 relative">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <Link
            href="/news-notices"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-primary transition-colors group"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            Back to News & Notices
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-start">
          {/* Main content */}
          <div>
            {/* Announcement badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl mb-6"
            >
              <Megaphone size={16} />
              <span className="text-sm font-bold">Official Announcement</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-display text-3xl font-bold text-primary sm:text-4xl lg:text-5xl leading-tight mb-6"
            >
              {item.title}
            </motion.h1>

            {/* Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex items-center gap-4 flex-wrap mb-8 pb-6 border-b border-gray-200"
            >
              <span className="inline-flex items-center gap-1.5 text-sm text-text-muted">
                <Calendar size={14} />
                Announced: {item.date}
              </span>
              {item.isNew && (
                <span className="px-2.5 py-1 text-xs font-bold bg-accent/10 text-accent-dark rounded-full">
                  NEW
                </span>
              )}
            </motion.div>

            {/* Image */}
            {item.image && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mb-8 rounded-2xl overflow-hidden shadow-lg"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={600}
                  className="w-full h-[400px] object-cover"
                />
              </motion.div>
            )}

            {/* Lead paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-xl text-gray-700 leading-relaxed mb-8 font-medium"
            >
              {item.summary}
            </motion.p>

            {/* Announcement body */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-gray-600 leading-relaxed">
                CNI Koshi Province is pleased to announce a significantly enhanced membership benefits package, designed to 
                provide even greater value to our member industries. This comprehensive upgrade reflects our commitment to 
                supporting business growth and competitiveness in the region.
              </p>

              <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Key Benefits</h2>
              
              <h3 className="text-xl font-bold text-primary mt-6 mb-3">Priority Government Tender Access</h3>
              <p className="text-gray-600 leading-relaxed">
                Members will now receive early notifications about government procurement opportunities, along with 
                dedicated support in preparing competitive bids. Our team will provide tender document review services 
                and connect members with relevant government departments.
              </p>

              <h3 className="text-xl font-bold text-primary mt-6 mb-3">Free Legal Consultation Services</h3>
              <p className="text-gray-600 leading-relaxed">
                Access to expert legal advice on business matters including contracts, compliance, labor law, and 
                intellectual property. Members can schedule up to 10 hours of free consultation per year with our 
                panel of experienced business lawyers.
              </p>

              <h3 className="text-xl font-bold text-primary mt-6 mb-3">Subsidized Training Programs</h3>
              <p className="text-gray-600 leading-relaxed">
                Enjoy 50% discount on all CNI-organized training workshops, seminars, and certification programs. 
                Topics include digital transformation, export procedures, quality management systems, and leadership development.
              </p>

              <h2 className="text-2xl font-bold text-primary mt-8 mb-4">How to Access These Benefits</h2>
              <p className="text-gray-600 leading-relaxed">
                All benefits are automatically available to active members in good standing. Simply contact our member 
                services team to schedule consultations or register for programs. Detailed information packets will be 
                sent to all registered member email addresses.
              </p>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-10 pt-8 border-t border-gray-200 flex flex-wrap gap-4"
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all"
              >
                Learn More About Membership
                <ExternalLink size={16} />
              </Link>
              <Link
                href="/news-notices"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all"
              >
                <ArrowLeft size={16} />
                All Announcements
              </Link>
            </motion.div>
          </div>

          {/* Sidebar */}
          <RecentUpdatesSidebar 
            items={recentItems} 
            title="Recent Announcements"
            currentItemId={item.id}
          />
        </div>
      </div>
    </section>
  );
}