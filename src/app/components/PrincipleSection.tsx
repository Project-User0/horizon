'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { motion } from 'framer-motion';
import { schoolInfo } from '@/data/school';

export default function PrincipalSection() {
  return (
    <section className="section-pad bg-muted overflow-hidden" id="principal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col justify-between h-full">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wider uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              A Message From Our Principal
            </div>

            <blockquote className="text-xl lg:text-2xl font-display font-medium text-foreground leading-relaxed mb-8 italic">
              &ldquo;{schoolInfo?.principalQuote}&rdquo;
            </blockquote>

            <p className="text-muted-foreground leading-relaxed mb-8">
              {schoolInfo?.principalBio}
            </p>

            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/20">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_142d3c9bf-1763301932985.png"
                  alt="Portrait of Dr. Margaret A. Collins, Principal of SchoolVista"
                  fill
                  className="object-cover"
                  sizes="64px" />
                
              </div>
              <div>
                <div className="font-display font-bold text-foreground">{schoolInfo?.principalName}</div>
                <div className="text-sm text-muted-foreground">Principal, SchoolVista</div>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5]?.map((s) =>
                  <Icon key={s} name="StarIcon" size={12} className="text-amber-400" variant="solid" />
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative">
            
            <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl max-w-md mx-auto lg:mx-0 lg:ml-auto">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1e2872077-1772237778717.png"
                alt="Dr. Margaret A. Collins, SchoolVista Principal, standing in a bright office with warm professional demeanor"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />
            </div>

            {/* Stat badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -left-4 glass-card rounded-2xl p-4 shadow-xl">
              
              <div className="text-2xl font-display font-bold text-foreground">28+</div>
              <div className="text-xs text-muted-foreground">Years in Education</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute top-8 -right-4 glass-card rounded-2xl p-4 shadow-xl">
              
              <div className="flex items-center gap-2">
                <Icon name="AcademicCapIcon" size={20} className="text-primary" />
                <div>
                  <div className="text-sm font-bold text-foreground">Ph.D.</div>
                  <div className="text-xs text-muted-foreground">Stanford University</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>);



}