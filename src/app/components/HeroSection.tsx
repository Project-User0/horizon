"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AppImage from "@/components/ui/AppImage";
import Icon from "@/components/ui/AppIcon";
import { motion } from "framer-motion";
import { schoolInfo } from "@/data/school";

const heroSlides = [
  {
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_1eb591289-1767419774671.png",
    alt: "Students in modern smart classroom with interactive whiteboard and engaged learning atmosphere",
    title: "Where Excellence\nMeets Education",
    subtitle:
      "Shaping future leaders through rigorous academics, innovative learning, and holistic development.",
  },
  {
    image:
      "https://img.rocket.new/generatedImages/rocket_gen_img_19b9c9099-1772060871962.png",
    alt: "University campus with students walking through bright, open academic buildings",
    title: "Your Future\nStarts Here",
    subtitle:
      "98% college acceptance rate. 26 years of academic excellence in the heart of California.",
  },
  {
    image: "https://images.unsplash.com/photo-1663861985507-ebf9776b78af",
    alt: "Students celebrating graduation in caps and gowns, representing academic achievement",
    title: "Inspiring Minds,\nBuilding Character",
    subtitle:
      "Over 12,000 proud graduates shaping communities, industries, and the world.",
  },
];

const floatingStats = [
  { value: "3,200+", label: "Students", icon: "UserGroupIcon", delay: 0 },
  {
    value: "98%",
    label: "College Accepted",
    icon: "AcademicCapIcon",
    delay: 0.2,
  },
  { value: "#1", label: "STEM in California", icon: "TrophyIcon", delay: 0.4 },
  { value: "180+", label: "Expert Faculty", icon: "StarIcon", delay: 0.6 },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((p) => (p + 1) % heroSlides.length),
      5000,
    );
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background Images */}
      {heroSlides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <AppImage
            src={s.image}
            alt={s.alt}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      {/* Scrim — dark overlay for white text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/20 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            key={current + "-eyebrow"}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Established {schoolInfo.established} · Westfield, California
          </motion.div>

          {/* Headline */}
          <motion.h1
            key={current + "-title"}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-hero-display font-display font-bold text-white whitespace-pre-line mb-6"
          >
            {slide.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            key={current + "-sub"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg lg:text-xl text-white/80 leading-relaxed mb-10 max-w-xl"
          >
            {slide.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/admission/#apply-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Apply Now
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/15 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all"
            >
              Explore School
              <Icon name="ChevronDownIcon" size={16} />
            </Link>
          </motion.div>
        </div>

        {/* Floating Stat Cards */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl">
          {floatingStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="glass-card-dark rounded-xl p-4 flex flex-col gap-1"
            >
              <Icon
                name={stat.icon as Parameters<typeof Icon>[0]["name"]}
                size={18}
                className="text-primary mb-1"
              />
              <div className="text-xl font-display font-bold text-white">
                {stat.value}
              </div>
              <div className="text-xs text-white/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-white" : "w-2 bg-white/40"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 right-8 z-20 hidden lg:flex flex-col items-center gap-1 text-white/50"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <Icon name="ChevronDownIcon" size={16} />
      </motion.div>
    </section>
  );
}
