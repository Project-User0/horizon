'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { events } from '@/data/events';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function EventsSection() {
  const upcoming = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming).slice(0, 3);

  return (
    <section className="section-pad bg-white" id="events">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="School Events"
          title="What's Happening at Horizon EBHS School"
          description="From academic competitions to cultural celebrations, our calendar is full of opportunities for students to shine."
          centered
        />

        {/* Upcoming Events */}
        <div className="mb-12">
          <h3 className="font-display font-bold text-lg text-foreground mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Upcoming Events
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {upcoming.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden card-hover"
              >
                <div className="relative h-44 overflow-hidden">
                  <AppImage src={event.image} alt={`${event.title} event at Horizon EBHS School school campus`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-primary text-white text-xs font-semibold">
                    {event.category}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-2">
                    <Icon name="CalendarIcon" size={12} className="text-white" />
                    <span className="text-xs text-white font-medium">{formatDate(event.date)}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-display font-bold text-foreground mb-2">{event.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{event.description}</p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Icon name="MapPinIcon" size={12} />
                    <span className="truncate">{event.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-muted-foreground" />
            Recent Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {past.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-4 p-4 rounded-2xl border border-border hover:border-primary/30 hover:bg-muted transition-all"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                  <AppImage src={event.image} alt={`${event.title} past event at Horizon EBHS School`} fill className="object-cover" sizes="80px" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground mb-1">{formatDate(event.date)}</div>
                  <div className="font-semibold text-sm text-foreground mb-1 line-clamp-1">{event.title}</div>
                  <div className="text-xs text-muted-foreground line-clamp-2">{event.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link href="/" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            View All Events <Icon name="ArrowRightIcon" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}