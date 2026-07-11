'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { academicPrograms } from '@/data/academix';

const colorBadge: Record<string, string> = {
  yellow: 'bg-yellow-100 text-yellow-700',
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
  indigo: 'bg-indigo-100 text-indigo-700',
  purple: 'bg-purple-100 text-purple-700',
  rose: 'bg-rose-100 text-rose-700',
};

export default function AcademicProgramsSection() {
  return (
    <section className="section-pad bg-white" id="academics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Programs"
          title="A Complete Learning Journey, Pre-K to Grade 12"
          description="Every program is designed to meet students where they are and challenge them to reach further — academically, socially, and creatively."
          centered
        />

        {/* Bento Grid:
          Row 1: [Pre-Primary cs-2] [Primary cs-1 rs-2]
          Row 2: [Lower Sec cs-1] [Secondary cs-1]
          Row 3: [Higher Sec cs-2] [Co-Curricular cs-1]
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-auto">
          {/* Pre-Primary — col-span-2 */}
          {academicPrograms.slice(0, 1).map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-2 group relative rounded-3xl overflow-hidden bg-card border border-border card-hover"
            >
              <div className="relative h-56 overflow-hidden">
                <AppImage src={prog.image} alt={`${prog.title} students in classroom at SchoolVista`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 66vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${colorBadge[prog.color]}`}>{prog.ageGroup}</div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-bold text-xl text-foreground">{prog.title}</h3>
                  <span className="text-xs text-muted-foreground">{prog.grades}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{prog.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {prog.highlights.map((h) => (
                    <span key={h} className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border">{h}</span>
                  ))}
                </div>
                <Link href="/about" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                  Learn More <Icon name="ArrowRightIcon" size={14} />
                </Link>
              </div>
            </motion.div>
          ))}

          {/* Primary — col-span-1, row-span-2 */}
          {academicPrograms.slice(1, 2).map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="md:row-span-2 group relative rounded-3xl overflow-hidden bg-card border border-border card-hover flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <AppImage src={prog.image} alt={`${prog.title} students learning at SchoolVista`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${colorBadge[prog.color]}`}>{prog.ageGroup}</div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-2">
                  <h3 className="font-display font-bold text-xl text-foreground">{prog.title}</h3>
                  <span className="text-xs text-muted-foreground">{prog.grades}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">{prog.description}</p>
                <div className="flex flex-col gap-1.5 mb-4">
                  {prog.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {h}
                    </div>
                  ))}
                </div>
                <Link href="/about" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all mt-auto">
                  Learn More <Icon name="ArrowRightIcon" size={14} />
                </Link>
              </div>
            </motion.div>
          ))}

          {/* Lower Secondary — col-span-1 */}
          {academicPrograms.slice(2, 3).map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="group relative rounded-3xl overflow-hidden bg-card border border-border card-hover"
            >
              <div className="relative h-40 overflow-hidden">
                <AppImage src={prog.image} alt={`${prog.title} students at SchoolVista`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorBadge[prog.color]}`}>{prog.ageGroup}</div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-foreground mb-1">{prog.title}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{prog.description}</p>
                <Link href="/about" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all">
                  Learn More <Icon name="ArrowRightIcon" size={12} />
                </Link>
              </div>
            </motion.div>
          ))}

          {/* Secondary — col-span-1 */}
          {academicPrograms.slice(3, 4).map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group relative rounded-3xl overflow-hidden bg-card border border-border card-hover"
            >
              <div className="relative h-40 overflow-hidden">
                <AppImage src={prog.image} alt={`${prog.title} students at SchoolVista`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorBadge[prog.color]}`}>{prog.ageGroup}</div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-foreground mb-1">{prog.title}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{prog.description}</p>
                <Link href="/about" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all">
                  Learn More <Icon name="ArrowRightIcon" size={12} />
                </Link>
              </div>
            </motion.div>
          ))}

          {/* Higher Secondary — col-span-2 */}
          {academicPrograms.slice(4, 5).map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="md:col-span-2 group relative rounded-3xl overflow-hidden bg-card border border-border card-hover"
            >
              <div className="md:flex">
                <div className="relative h-52 md:h-auto md:w-80 overflow-hidden shrink-0">
                  <AppImage src={prog.image} alt={`${prog.title} students at SchoolVista`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 320px" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${colorBadge[prog.color]}`}>{prog.ageGroup}</div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{prog.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{prog.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {prog.highlights.map((h) => (
                      <span key={h} className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border">{h}</span>
                    ))}
                  </div>
                  <Link href="/about" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                    Explore Program <Icon name="ArrowRightIcon" size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Co-Curricular — col-span-1 */}
          {academicPrograms.slice(5, 6).map((prog) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group relative rounded-3xl overflow-hidden bg-card border border-border card-hover"
            >
              <div className="relative h-40 overflow-hidden">
                <AppImage src={prog.image} alt={`${prog.title} activities at SchoolVista`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorBadge[prog.color]}`}>All Grades</div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base text-foreground mb-1">{prog.title}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{prog.description}</p>
                <Link href="/about" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all">
                  Explore <Icon name="ArrowRightIcon" size={12} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}