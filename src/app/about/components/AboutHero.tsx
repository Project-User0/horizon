"use client";

import React from "react";
import Link from "next/link";
import AppImage from "@/components/ui/AppImage";
import Icon from "@/components/ui/AppIcon";
import { motion } from "framer-motion";
import { schoolInfo } from "@/data/school";

export default function AboutHero() {
  return (
    <section
      className="relative min-h-[60vh] flex items-center overflow-hidden"
      aria-label="About page hero"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1679639182640-7df1ca879b57"
          alt="Horizon EBHS School campus aerial view showing modern academic buildings surrounded by green grounds in bright daylight"
          fill
          priority
          className="object-cover brightness-[0.4]"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 text-white/60 text-sm mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Icon name="ChevronRightIcon" size={14} />
            <span className="text-white">About Us</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold tracking-wider uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Est. {schoolInfo?.established}
          </div>

          <h1 className="text-hero-display font-display font-bold text-white mb-6">
            Our Story,
            <br />
            Our Mission
          </h1>

          <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
            For over 26 years, Horizon EBHS School has been building a community
            where every student is known, valued, and challenged to reach their
            fullest potential.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/admission/#apply-form"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-all shadow-lg"
            >
              Apply Now
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
            <a
              href="#history"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all"
            >
              Our History
              <Icon name="ChevronDownIcon" size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
