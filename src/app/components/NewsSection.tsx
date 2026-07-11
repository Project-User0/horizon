'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { newsItems } from '@/data/news';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function NewsSection() {
  return (
    <section className="section-pad bg-muted" id="news">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Latest News"
          title="Horizon EBHS School in the Spotlight"
          description="Stay informed with the latest announcements, achievements, and innovations from our school community."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <AppImage
                  src={item.image}
                  alt={`News: ${item.title} — Horizon EBHS School school announcement image`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-primary text-white text-xs font-semibold">
                  {item.category}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                  <Icon name="CalendarIcon" size={12} />
                  {formatDate(item.date)}
                </div>
                <h3 className="font-display font-bold text-foreground mb-2 line-clamp-2 leading-snug">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">{item.excerpt}</p>
                <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                  Read More <Icon name="ArrowRightIcon" size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}