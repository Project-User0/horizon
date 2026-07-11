'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { schoolInfo } from '@/data/school';

export default function WelcomeSection() {
  return (
    <section className="section-pad bg-white overflow-hidden" id="welcome">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative">
            
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_15cb0cb97-1768750204674.png"
                alt="Students collaborating in a bright, modern learning space with natural light"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-4 lg:-right-8 glass-card rounded-2xl p-4 shadow-xl">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="TrophyIcon" size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">#1 STEM School</div>
                  <div className="text-xs text-muted-foreground">California 2026</div>
                </div>
              </div>
            </motion.div>

            {/* Accreditation badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -top-4 -left-4 lg:-left-6 glass-card rounded-2xl p-4 shadow-xl">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                  <Icon name="CheckBadgeIcon" size={20} className="text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">WASC Accredited</div>
                  <div className="text-xs text-muted-foreground">With Commendation</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col justify-between h-full">
            
            <SectionHeading
              eyebrow="Welcome to Horizon EBHS School"
              title="A Community Built on Academic Excellence"
              description="For over 26 years, Horizon EBHS School has been the trusted choice for families who believe every child deserves an extraordinary education." />
            

            {/* Mission & Vision */}
            <div className="space-y-4 mb-8">
              {[
              { icon: 'LightBulbIcon', label: 'Our Mission', text: schoolInfo.mission },
              { icon: 'EyeIcon', label: 'Our Vision', text: schoolInfo.vision }].
              map((item) =>
              <div key={item.label} className="flex gap-4 p-4 rounded-2xl bg-muted border border-border">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground mb-1">{item.label}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {schoolInfo.values.map((v) =>
              <div key={v.title} className="flex items-center gap-2 p-3 rounded-xl border border-border">
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span className="text-sm font-semibold text-foreground">{v.title}</span>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              
              Discover Our Full Story
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>);

}