"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Target,
  Eye,
  Award,
  Calendar,
} from "lucide-react";
import { OrgTeamMember } from "@/components/ui/OrgTeamMember";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Organization } from "@/lib/types";

interface Props {
  organization: Organization;
}

export function OrganizationDetailContent({ organization: org }: Props) {
  return (
    <main>
      {/* ── Intro Section ── */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-light-primary/50 to-transparent pointer-events-none" />

        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 relative">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-10"
          >
            <Link
              href="/organizations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-primary transition-colors group"
            >
              <ArrowLeft
                size={15}
                className="transition-transform group-hover:-translate-x-1"
              />
              Back to Organizations
            </Link>
          </motion.div>

          <div className="grid gap-16 lg:grid-cols-2 items-start">
            {/* Image & Logo */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative group">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
                  <Image
                    src={
                      org.image ??
                      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                    }
                    alt={org.name}
                    width={800}
                    height={600}
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent" />
                </div>

                {/* Logo badge */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-white shadow-2xl border-4 border-light-primary flex items-center justify-center text-6xl">
                  {org.logo}
                </div>

                {/* Decorative border */}
                <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border-2 border-accent/20 -z-10" />
              </div>

              {/* Contact card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-10 bg-light-primary rounded-2xl p-6 space-y-4"
              >
                <h4 className="font-semibold text-primary text-sm uppercase tracking-wider">
                  Contact Information
                </h4>
                {org.address && (
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <MapPin
                      size={16}
                      className="flex-shrink-0 mt-0.5 text-primary"
                    />
                    <span>{org.address}</span>
                  </div>
                )}
                {org.phone && (
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Phone size={16} className="flex-shrink-0 text-primary" />
                    <a
                      href={`tel:${org.phone}`}
                      className="hover:text-primary transition-colors"
                    >
                      {org.phone}
                    </a>
                  </div>
                )}
                {org.email && (
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Mail size={16} className="flex-shrink-0 text-primary" />
                    <Link
                      href={`mailto:${org.email}`}
                      className="hover:text-primary transition-colors truncate"
                    >
                      {org.email}
                    </Link>
                  </div>
                )}
                {org.website && (
                  <div className="pt-3 border-t border-gray-200">
                    <Link
                      href={org.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                    >
                      Visit Official Website
                      <ExternalLink
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Category & Established */}
              <div className="flex items-center gap-4 flex-wrap">
                {org.category && (
                  <span className="px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-xl border border-primary/20">
                    {org.category}
                  </span>
                )}
                {org.established && (
                  <span className="inline-flex items-center gap-2 text-sm text-text-muted">
                    <Calendar size={14} />
                    Established {org.established}
                  </span>
                )}
              </div>

              {/* Name */}
              <h1 className="font-display text-3xl font-bold text-primary sm:text-4xl leading-tight">
                {org.name}
              </h1>

              {/* Short description */}
              {org.description && (
                <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-accent/30 pl-6">
                  {org.description}
                </p>
              )}

              {/* Full description */}
              {org.fullDescription && (
                <p className="text-gray-600 leading-relaxed">
                  {org.fullDescription}
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Mission, Vision, Values ── */}
      <section className="py-20 lg:py-28 bg-light-primary">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Stand For"
            title="Mission, Vision & Values"
            description={`Guiding principles that drive ${org.name}'s work.`}
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Mission */}
            {org.mission && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group relative px-8 py-10 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-light transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <div className="mb-5 w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-primary flex items-center justify-center text-primary group-hover:text-white transition-all duration-500">
                  <Target size={32} />
                </div>
                <h3 className="mb-3 text-sm font-bold tracking-[0.2em] text-primary uppercase">
                  Mission
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {org.mission}
                </p>
              </motion.div>
            )}

            {/* Vision */}
            {org.vision && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="group relative px-8 py-10 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-light transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <div className="mb-5 w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-primary flex items-center justify-center text-primary group-hover:text-white transition-all duration-500">
                  <Eye size={32} />
                </div>
                <h3 className="mb-3 text-sm font-bold tracking-[0.2em] text-primary uppercase">
                  Vision
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {org.vision}
                </p>
              </motion.div>
            )}

            {/* Values */}
            {org.values && org.values.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="group relative px-8 py-10 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden md:col-span-2 lg:col-span-1"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-light transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <div className="mb-5 w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-primary flex items-center justify-center text-primary group-hover:text-white transition-all duration-500">
                  <Award size={32} />
                </div>
                <h3 className="mb-4 text-sm font-bold tracking-[0.2em] text-primary uppercase">
                  Core Values
                </h3>
                <ul className="space-y-2">
                  {org.values.map((value, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-text-muted"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {value}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── Team Section ── */}
      {org.teamMembers && org.teamMembers.length > 0 && (
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Leadership"
              title="Our Team"
              description={`Meet the dedicated leaders of ${org.name}.`}
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {org.teamMembers.map((member, i) => (
                <OrgTeamMember key={member.id} member={member} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
