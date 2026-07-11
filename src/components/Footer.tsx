import React from "react";
import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import Icon from "@/components/ui/AppIcon";
import { schoolInfo } from "@/data/school";

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Admission", href: "/admission" },
    { label: "Gallery", href: "/" },
    { label: "Events", href: "/" },
  ],
  academics: [
    { label: "Pre-Primary", href: "/" },
    { label: "Primary School", href: "/" },
    { label: "Secondary", href: "/" },
    { label: "Higher Secondary", href: "/" },
    { label: "Co-Curricular", href: "/" },
  ],
  contact: [
    { icon: "MapPinIcon", label: "M5JG+42C, Banaganga 32800" },
    { icon: "PhoneIcon", label: "+977 076550110" },
    { icon: "EnvelopeIcon", label: "admissions@horizonebhss.edu" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-white pt-16 pb-8" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-3 group my-1"
              aria-label="SchoolVista Home"
            >
              <AppLogo size={36} />

              <div className="flex flex-col">
                {/* Mobile & Tablet */}
                <span
                  className={`font-display font-800 text-lg leading-tight text-white tracking-tight lg:hidden`}
                >
                  HEBSS
                </span>

                {/* Desktop */}
                <span
                  className={`hidden lg:block font-display font-800 text-lg leading-tight text-white tracking-tight`}
                >
                  Horizon EBHS School
                </span>

                <span
                  className={`text-xs text-muted-white leading-none hidden sm:block`}
                >
                  Excellence in Education
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Shaping future leaders through academic excellence, character
              development, and innovative education since 1998.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: "GlobeAltIcon", label: "Website", href: "#" },
                {
                  icon: "EnvelopeIcon",
                  label: "Email",
                  href: `mailto:${schoolInfo.email}`,
                },
                {
                  icon: "PhoneIcon",
                  label: "Phone",
                  href: `tel:${schoolInfo.phone}`,
                },
              ].map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                  aria-label={label}
                >
                  <Icon
                    name={icon as Parameters<typeof Icon>[0]["name"]}
                    size={16}
                    className="text-white"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-white mb-5 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="font-display font-semibold text-sm text-white mb-5 uppercase tracking-wider">
              Academics
            </h4>
            <ul className="space-y-3">
              {footerLinks.academics.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm text-white mb-5 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-4">
              {footerLinks.contact.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <Icon
                    name={item.icon as Parameters<typeof Icon>[0]["name"]}
                    size={16}
                    className="text-primary mt-0.5 shrink-0"
                  />
                  <span className="text-sm text-white/60 leading-snug">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} SchoolVista. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-white/40 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="text-sm text-white/40 hover:text-white transition-colors"
            >
              Terms of Use
            </Link>
            <Link
              href="/admission"
              className="text-sm text-white/40 hover:text-white transition-colors"
            >
              Admissions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
