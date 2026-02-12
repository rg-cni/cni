"use client";

import { motion } from "framer-motion";
import { Target, Users, TrendingUp } from "lucide-react";
import Image from "next/image";
import type { Mission } from "@/lib/types";

const iconMap: Record<string, React.ReactNode> = {
  target: <Target size={32} />,
  users: <Users size={32} />,
  "trending-up": <TrendingUp size={32} />,
};

interface Props {
  missions: Mission[];
}

export function MissionSection({ missions }: Props) {
  return (
    <section id="mission" className="py-20 lg:py-28 bg-light-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231a3a5c' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-accent" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">
                  What We Stand For
                </span>
              </div>
              <h2 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl lg:text-6xl leading-tight">
                Our Mission
              </h2>
              <p className="max-w-lg text-lg leading-relaxed text-gray-600 mb-8">
                As CNI Koshi Province, our mission is to promote a dynamic, competitive, and
                innovation-driven industrial environment within Koshi Province.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white text-xs font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-text-muted">
                  <span className="font-semibold text-primary">500+</span> member industries trust us
                </p>
              </div>
            </motion.div>

            {/* Image Collage */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden group rounded-2xl shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80"
                    width={400} height={192}
                    className="object-cover w-full h-48 transition-transform duration-700 ease-out group-hover:scale-110"
                    alt="Office"
                  />
                </div>
                <div className="overflow-hidden group rounded-2xl shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80"
                    width={400} height={224}
                    className="object-cover w-full h-56 transition-transform duration-700 ease-out group-hover:scale-110"
                    alt="Team"
                  />
                </div>
              </div>
              <div className="overflow-hidden group rounded-2xl shadow-lg mt-4 mb-4">
                <Image
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&q=80"
                  width={400} height={500}
                  className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-110"
                  alt="Industry"
                />
              </div>
            </motion.div>
          </div>

          {/* Mission Cards */}
          <div className="grid gap-6 mt-20 md:grid-cols-3">
            {missions.map((mission, i) => (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group relative px-8 py-10 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-light transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <div className="mb-5 w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-primary flex items-center justify-center text-primary group-hover:text-white transition-all duration-500">
                  {iconMap[mission.icon]}
                </div>
                <h3 className="mb-3 text-sm font-bold tracking-[0.2em] text-primary uppercase">
                  {mission.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">{mission.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}