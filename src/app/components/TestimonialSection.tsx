'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { testimonials } from '@/data/testimonial';


function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 mb-4 shadow-card">
      <div className="flex gap-1 mb-4">
        {[1,2,3,4,5].map((s) => (
          <Icon key={s} name="StarIcon" size={14} className="text-amber-400" variant="solid" />
        ))}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 border-t border-border pt-4">
        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
          <AppImage src={t.image} alt={`Portrait of ${t.name}, SchoolVista ${t.type}`} fill className="object-cover" sizes="40px" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">{t.name}</div>
          <div className="text-xs text-muted-foreground">{t.role}</div>
        </div>
        <div className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium ${
          t.type === 'parent' ? 'bg-blue-50 text-blue-600' :
          t.type === 'student'? 'bg-green-50 text-green-600' : 'bg-purple-50 text-purple-600'
        }`}>
          {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const col1 = testimonials.filter((_, i) => i % 3 === 0);
  const col2 = testimonials.filter((_, i) => i % 3 === 1);
  const col3 = testimonials.filter((_, i) => i % 3 === 2);

  return (
    <section className="section-pad bg-muted overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Families Say"
          title="Trusted by 3,200+ Students & Their Families"
          description="Real stories from the parents, students, and alumni who make up the Horizon EBHS School community."
          centered
        />

        {/* 3-column marquee grid — masked fade top/bottom */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px] overflow-hidden relative"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
          }}
        >
          {/* Column 1 — scroll up */}
          <div className="relative overflow-hidden hidden md:block">
            <div className="marquee-up flex flex-col">
              <div className="flex flex-col">
                {col1.map((t) => <TestimonialCard key={t.id} t={t} />)}
              </div>
              <div className="flex flex-col" aria-hidden>
                {col1.map((t) => <TestimonialCard key={t.id + '-dup'} t={t} />)}
              </div>
            </div>
          </div>

          {/* Column 2 — scroll down */}
          <div className="relative overflow-hidden">
            <div className="marquee-down flex flex-col">
              <div className="flex flex-col">
                {col2.map((t) => <TestimonialCard key={t.id} t={t} />)}
              </div>
              <div className="flex flex-col" aria-hidden>
                {col2.map((t) => <TestimonialCard key={t.id + '-dup'} t={t} />)}
              </div>
            </div>
          </div>

          {/* Column 3 — scroll up */}
          <div className="relative overflow-hidden hidden md:block">
            <div className="marquee-up flex flex-col" style={{ animationDelay: '1s' }}>
              <div className="flex flex-col">
                {col3.map((t) => <TestimonialCard key={t.id} t={t} />)}
              </div>
              <div className="flex flex-col" aria-hidden>
                {col3.map((t) => <TestimonialCard key={t.id + '-dup'} t={t} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}