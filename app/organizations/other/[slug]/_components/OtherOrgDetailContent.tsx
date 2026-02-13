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
  ArrowRight,
  Building2,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { OtherOrganization } from "@/lib/types";
import { Timeline } from "@/components/ui/Timeline";

interface Props {
  organization: OtherOrganization;
}

export function OtherOrgDetailContent({ organization: org }: Props) {
  return (
    <main className="bg-white">
      {/* ── Hero Section (Redesigned) ── */}
      <section className="relative bg-primary-dark text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            style={{
              backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
            className="w-full h-full"
          />
        </div>

        {/* Background image overlay */}
        <div className="absolute inset-0">
          <Image
            src={
              org.image ??
              "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            }
            alt={org.name}
            width={1920}
            height={600}
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/95 to-primary-dark/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-10"
          >
            <Link
              href="/organizations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors group"
            >
              <ArrowLeft
                size={15}
                className="transition-transform group-hover:-translate-x-1"
              />
              Back to Organizations
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {/* Category badge */}
              <div className="flex items-center gap-3 mb-4">
                {org.category && (
                  <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-accent text-xs font-semibold rounded-lg">
                    {org.category}
                  </span>
                )}
                {org.established && (
                  <span className="inline-flex items-center gap-2 text-sm text-white/60">
                    <Calendar size={14} />
                    Est. {org.established}
                  </span>
                )}
              </div>

              {/* Organization name */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {org.name}
              </h1>

              {/* Description */}
              <p className="text-lg text-white/80 leading-relaxed max-w-3xl mb-8">
                {org.description}
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-4">
                {org.website && (
                  <Link
                    href={org.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-primary-dark font-semibold rounded-xl hover:bg-accent-light transition-all hover:shadow-lg shadow-accent/20"
                  >
                    Visit Official Website
                    <ExternalLink
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                )}
                <Link
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Right: Logo + Quick info */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col items-center"
            >
              {/* Large logo */}
              <div className="w-48 h-48 rounded-3xl bg-white shadow-2xl flex items-center justify-center text-8xl mb-6 border-4 border-accent/20">
                {org.logo}
              </div>

              {/* Quick contact */}
              <div className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 space-y-3">
                {org.phone && (
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <Phone size={14} />
                    <a
                      href={`tel:${org.phone}`}
                      className="hover:text-accent transition-colors"
                    >
                      {org.phone}
                    </a>
                  </div>
                )}
                {org.email && (
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <Mail size={14} />
                    <a
                      href={`mailto:${org.email}`}
                      className="hover:text-accent transition-colors truncate"
                    >
                      {org.email}
                    </a>
                  </div>
                )}
                {org.address && (
                  <div className="flex items-start gap-3 text-sm text-white/80">
                    <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                    <span>{org.address}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── About Section ── */}
      <section id="about" className="py-20 lg:py-28 bg-light-primary">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-[2fr_1fr] gap-12"
          >
            {/* Text */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-accent" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">
                  About Us
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl mb-6">
                Who We Are
              </h2>
              {org.fullDescription && (
                <p className="text-gray-600 leading-relaxed text-lg mb-8">
                  {org.fullDescription}
                </p>
              )}

              {/* Mission & Vision cards */}
              <div className="grid sm:grid-cols-2 gap-6">
                {org.mission && (
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Target size={24} className="text-primary" />
                    </div>
                    <h3 className="font-bold text-primary mb-2 text-sm uppercase tracking-wider">
                      Our Mission
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {org.mission}
                    </p>
                  </div>
                )}
                {org.vision && (
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Eye size={24} className="text-primary" />
                    </div>
                    <h3 className="font-bold text-primary mb-2 text-sm uppercase tracking-wider">
                      Our Vision
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {org.vision}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Values sidebar */}
            {org.values && org.values.length > 0 && (
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm h-fit sticky top-28">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Award size={24} className="text-accent" />
                </div>
                <h3 className="font-bold text-primary mb-6 text-sm uppercase tracking-wider">
                  Core Values
                </h3>
                <ul className="space-y-3">
                  {org.values.map((value, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="text-sm text-text-muted">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Our Journey Section ── */}
      {org.journey && org.journey.length > 0 && (
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Our Story"
              title="Our Journey"
              description={`Key milestones in ${org.name}'s growth and development`}
            />
            <Timeline data={org.journey} />
          </div>
        </section>
      )}
    </main>
  );
}
