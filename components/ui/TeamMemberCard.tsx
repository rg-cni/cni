"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import type { Staff } from "@/lib/types";
import Link from "next/link";

interface Props {
  member: Staff;
  index?: number;
}

export function TeamMemberCard({ member, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
    >
      <div className="flex gap-6 p-6">
        {/* Photo */}
        <div className="relative flex-shrink-0">
          <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-md">
            <Image
              src={
                member.image ??
                "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
              }
              alt={member.name}
              width={128}
              height={128}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="font-display font-bold text-gray-800 text-xl mb-1 group-hover:text-primary transition-colors">
            {member.name}
          </h3>
          <p className="text-sm text-text-muted mb-4">{member.designation}</p>

          <div className="space-y-2">
            {member.address && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={14} className="text-primary flex-shrink-0" />
                <span>{member.address}</span>
              </div>
            )}
            {member.phone && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone size={14} className="text-primary flex-shrink-0" />
                <a
                  href={`tel:${member.phone}`}
                  className="hover:text-primary transition-colors"
                >
                  {member.phone}
                </a>
              </div>
            )}
            {member.email && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail size={14} className="text-primary flex-shrink-0" />
                <Link
                  href={`mailto:${member.email}`}
                  className="hover:text-primary transition-colors truncate"
                >
                  {member.email}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
