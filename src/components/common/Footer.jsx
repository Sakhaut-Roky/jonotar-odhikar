"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, ShieldCheck, Globe } from "lucide-react";
import { BRAND, SITE_URL } from "@/lib/brand";
import {
  FacebookIcon,
  YouTubeIcon,
  TwitterIcon,
} from "@/components/common/SocialIcons";

const FOOTER_LINKS = [
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "যোগাযোগ", href: "/contact" },
  { label: "বিজ্ঞাপন", href: "/advertise" },
  { label: "গোপনীয়তা নীতি", href: "/privacy" },
  { label: "কুকি নীতি", href: "/cookies" },
  { label: "শর্তাবলি", href: "/terms" },
  { label: "DMCA", href: "/dmca" },
  { label: "সাইটম্যাপ", href: "/sitemap-page" },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-14 bg-[#0B1F4D] text-white border-t-[4px] border-t-[#D4A33A]">
      {/* Thin Crimson Sovereign Ribbon */}
      <div className="h-1 w-full bg-[#C61E24]" />

      <div className="site-container py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-7">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3.5 group shrink-0"
          >
            <img
              src={BRAND.logoPath}
              alt={`${BRAND.banglaName} (${BRAND.name})`}
              className="h-18 w-18 sm:h-20 sm:w-20 object-contain drop-shadow-[0_4px_14px_rgba(212,163,58,0.28)] transition-transform duration-200 group-hover:scale-105"
            />
            <div>
              <p className="font-display-bn text-2xl sm:text-[28px] font-black leading-none text-white tracking-tight">
                {BRAND.banglaName}
              </p>
              <p className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E8C05A]">
                {BRAND.domainLabel}
              </p>
              <p className="mt-1 text-xs font-medium text-white/80">
                {BRAND.tagline}
              </p>
            </div>
          </Link>
        </div>

        <div className="space-y-3 text-xs sm:text-[13px] text-white/90 md:text-right">
          <div className="space-y-1">
            <p className="font-bold text-sm text-[#F5D98A]">
              {BRAND.editorName} · {BRAND.publisher}
            </p>
            <p className="flex flex-wrap md:justify-end items-center gap-x-3 gap-y-1 text-white/85">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#E8C05A]" />
                <span>{BRAND.address}</span>
              </span>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-1 hover:text-[#E8C05A] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#E8C05A]" />
                <span>{BRAND.email}</span>
              </a>
              <span className="inline-flex items-center gap-1">
                <Globe className="h-3.5 w-3.5 text-[#E8C05A]" />
                <span>www.{BRAND.domainLabel}</span>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap md:justify-end items-center gap-2.5 pt-1">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 rounded border border-[#D4A33A]/50 bg-[#123175] hover:bg-[#D4A33A] hover:text-[#0B1F4D] px-3 py-1.5 text-xs font-bold transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>এডিটরিয়াল ডেস্ক</span>
            </Link>
            <Link
              href="/rss.xml"
              className="rounded border border-white/20 bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-bold transition-colors"
            >
              RSS
            </Link>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                SITE_URL
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#D4A33A] hover:text-[#0B1F4D] transition-colors"
            >
              <FacebookIcon className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/tube"
              aria-label="ভিডিও"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C61E24] text-white hover:bg-[#E8C05A] hover:text-[#0B1F4D] transition-colors"
            >
              <YouTubeIcon className="h-4 w-4" />
            </Link>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                BRAND.banglaName
              )}&url=${encodeURIComponent(SITE_URL)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#D4A33A] hover:text-[#0B1F4D] transition-colors"
            >
              <TwitterIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Navigation Strip */}
      <div className="bg-[#071536] border-t border-white/10">
        <div className="site-container py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/80">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1.5">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#E8C05A] font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <p className="text-[11px] text-white/70 text-center md:text-right md:pr-12">
            © {new Date().getFullYear()} {BRAND.banglaName} ({BRAND.domainLabel}) · সর্বস্বত্ব সংরক্ষিত
          </p>
        </div>
      </div>

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="উপরে যান"
          className="no-print fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#123175] border-2 border-[#D4A33A] text-white shadow-lg hover:bg-[#C61E24] transition-colors"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </footer>
  );
}
