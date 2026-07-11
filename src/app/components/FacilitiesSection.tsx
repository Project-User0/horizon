'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { facilities } from '@/data/facilities';

export default function FacilitiesSection() {
  return (
    <section className="section-pad bg-foreground overflow-hidden" id="facilities">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus Facilities"
          title="World-Class Infrastructure for World-Class Learning"
          description="Every facility at Horizon EBHS School is designed to inspire curiosity, enable discovery, and support every dimension of student development."
          light
        />

        {/* Bento grid — 3 cols */}
        {/* Row 1: [Computer Lab cs-2] [Science Lab cs-1]
            Row 2: [Library cs-1] [Playground cs-2]
            Row 3: [Transport cs-1] [Smart Class cs-1] [Cafeteria cs-1]
            Row 4: [Hostel cs-1] [Music cs-1] [Art cs-1] */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Computer Lab — col-span-2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 group relative rounded-3xl overflow-hidden h-72"
          >
            <AppImage src={facilities[0].image} alt={`${facilities[0].title} at Horizon EBHS School with modern workstations and bright lighting`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 100vw, 66vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Icon name={facilities[0].icon as Parameters<typeof Icon>[0]['name']} size={16} className="text-white" />
                </div>
                <div className="text-xs font-semibold text-primary bg-primary/20 px-2.5 py-0.5 rounded-full">{facilities[0].highlight}</div>
              </div>
              <h3 className="font-display font-bold text-xl text-white">{facilities[0].title}</h3>
              <p className="text-sm text-white/70 mt-1 line-clamp-2">{facilities[0].description}</p>
            </div>
          </motion.div>

          {/* Science Lab */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative rounded-3xl overflow-hidden h-72"
          >
            <AppImage src={facilities[1].image} alt={`${facilities[1].title} at Horizon EBHS School with modern equipment and safety stations`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-center gap-2 mb-1">
                <div className="text-xs font-semibold text-primary bg-primary/20 px-2 py-0.5 rounded-full">{facilities[1].highlight}</div>
              </div>
              <h3 className="font-display font-bold text-lg text-white">{facilities[1].title}</h3>
              <p className="text-xs text-white/60 mt-1 line-clamp-2">{facilities[1].description}</p>
            </div>
          </motion.div>

          {/* Library */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="group relative rounded-3xl overflow-hidden h-64"
          >
            <AppImage src={facilities[2].image} alt={`${facilities[2].title} at Horizon EBHS School with extensive book collection and reading areas`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="text-xs font-semibold text-primary bg-primary/20 px-2 py-0.5 rounded-full inline-block mb-1">{facilities[2].highlight}</div>
              <h3 className="font-display font-bold text-lg text-white">{facilities[2].title}</h3>
              <p className="text-xs text-white/60 mt-1 line-clamp-2">{facilities[2].description}</p>
            </div>
          </motion.div>

          {/* Playground — col-span-2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 group relative rounded-3xl overflow-hidden h-64"
          >
            <AppImage src={facilities[3].image} alt={`${facilities[3].title} at Horizon EBHS School with Olympic-size facilities and well-maintained grounds`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 100vw, 66vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="text-xs font-semibold text-primary bg-primary/20 px-2.5 py-0.5 rounded-full inline-block mb-2">{facilities[3].highlight}</div>
              <h3 className="font-display font-bold text-xl text-white">{facilities[3].title}</h3>
              <p className="text-sm text-white/70 mt-1 line-clamp-2">{facilities[3].description}</p>
            </div>
          </motion.div>

          {/* Row 3: Transport, Smart Class, Cafeteria */}
          {facilities.slice(4, 7).map((fac, i) => (
            <motion.div
              key={fac.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.07 }}
              className="group relative rounded-3xl overflow-hidden h-56"
            >
              <AppImage src={fac.image} alt={`${fac.title} at Horizon EBHS School providing quality services to students`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-xs font-semibold text-primary bg-primary/20 px-2 py-0.5 rounded-full inline-block mb-1">{fac.highlight}</div>
                <h3 className="font-display font-bold text-base text-white">{fac.title}</h3>
                <p className="text-xs text-white/60 mt-0.5 line-clamp-1">{fac.description}</p>
              </div>
            </motion.div>
          ))}

          {/* Row 4: Hostel, Music, Art */}
          {facilities.slice(7, 10).map((fac, i) => (
            <motion.div
              key={fac.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 + i * 0.07 }}
              className="group relative rounded-3xl overflow-hidden h-56"
            >
              <AppImage src={fac.image} alt={`${fac.title} at Horizon EBHS School offering exceptional student experiences`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-xs font-semibold text-primary bg-primary/20 px-2 py-0.5 rounded-full inline-block mb-1">{fac.highlight}</div>
                <h3 className="font-display font-bold text-base text-white">{fac.title}</h3>
                <p className="text-xs text-white/60 mt-0.5 line-clamp-1">{fac.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}