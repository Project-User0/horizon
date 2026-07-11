"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppImage from "@/components/ui/AppImage";
import Icon from "@/components/ui/AppIcon";
import SectionHeading from "@/components/SectionHeading";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages } from "@/data/gallery";

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<
    (typeof galleryImages)[number] | null
  >(null);
  const preview = galleryImages?.slice(0, 9);

  return (
    <section className="section-pad bg-white" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="Life at Horizon EBHS School"
          description="A glimpse into the vibrant, enriching experiences that define the Horizon EBHS School community every single day."
          centered
        />

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {preview?.map((img, i) => (
            <motion.div
              key={img?.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setLightbox(img)}
            >
              <AppImage
                src={img?.src}
                alt={img?.alt}
                width={400}
                height={i % 3 === 1 ? 500 : 300}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="text-xs text-white/70 mb-0.5">
                  {img?.category}
                </div>
                <div className="text-sm font-semibold text-white">
                  {img?.caption}
                </div>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Icon
                  name="MagnifyingGlassPlusIcon"
                  size={14}
                  className="text-white"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-border rounded-xl font-semibold text-foreground hover:border-primary hover:text-primary transition-all"
          >
            View Full Gallery
            <Icon name="ArrowRightIcon" size={16} />
          </Link>
        </div>
      </div>
      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden"
              onClick={(e) => e?.stopPropagation()}
            >
              <AppImage
                src={lightbox?.src}
                alt={lightbox?.alt}
                width={1200}
                height={800}
                className="w-full object-contain max-h-[80vh]"
                sizes="100vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="text-xs text-white/60 mb-1">
                  {lightbox?.category}
                </div>
                <div className="font-semibold text-white">
                  {lightbox?.caption}
                </div>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                aria-label="Close lightbox"
              >
                <Icon name="XMarkIcon" size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
