"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import Icon from "@/components/ui/AppIcon";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Admission", href: "/admission" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between h-14 lg:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
              aria-label="Horizon EBHS School Home"
            >
              <AppLogo size={36} />

              <div className="flex flex-col">
                {/* Mobile & Tablet */}
                <span className={`font-display font-800 text-lg leading-tight ${isScrolled ? "text-foreground" : "text-white"} tracking-tight lg:hidden`}>
                  HEBSS
                </span>

                {/* Desktop */}
                <span className={`hidden lg:block font-display font-800 text-lg leading-tight ${isScrolled ? "text-foreground" : "text-white"} tracking-tight`}>
                  Horizon EBHS School
                </span>

                <span className={`text-xs ${isScrolled ? "text-muted-foreground" : "text-white"} leading-none hidden sm:block`}>
                  Excellence in Education
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks?.map((link) => (
                <Link
                  key={link?.href}
                  href={link?.href}
                  className={`px-4 py-2 text-sm font-medium ${isScrolled ? "text-foreground hover:text-foreground" : "text-white hover:text-foreground"} hover:bg-muted rounded-lg transition-all duration-200`}
                >
                  {link?.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              {/* <Link
                href="/admission"
                className={`px-4 py-2 text-sm font-semibold ${isScrolled ? "text-foreground hover:text-foreground" : "text-white hover:text-white hover:bg-gray-600 rounded-full"} transition-colors`}
              >
                Inquire
              </Link> */}
              <Link
                href="/admission"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-xl hover:bg-accent transition-all duration-200 shadow-sm hover:shadow-glow-blue"
              >
                Apply Now
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <Icon name="XMarkIcon" size={24} />
              ) : (
                <Icon name="Bars3Icon" size={24} />
              )}
            </button>
          </div>
        </nav>
      </header>
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white z-50 lg:hidden shadow-2xl flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <AppLogo size={32} />
                  <span className="font-display font-bold text-base">
                    SchoolVista
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  aria-label="Close menu"
                >
                  <Icon name="XMarkIcon" size={20} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {navLinks?.map((link, i) => (
                  <motion.div
                    key={link?.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link?.href}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground font-medium hover:bg-muted transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link?.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="p-4 border-t border-border space-y-3">
                <Link
                  href="/admission"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-accent transition-colors"
                >
                  Apply Now
                  <Icon name="ArrowRightIcon" size={14} />
                </Link>
                <Link
                  href="/admission"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 border border-border text-foreground font-medium rounded-xl hover:bg-muted transition-colors"
                >
                  Inquiry Form
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
