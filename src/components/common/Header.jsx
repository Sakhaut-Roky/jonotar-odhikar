"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Sun,
  Moon,
  Rss,
  Scale,
} from "lucide-react";
import { useNews } from "@/components/news/NewsProvider";
import { useTheme } from "@/components/ThemeProvider";
import PublicAd from "@/components/news/PublicAd";
import {
  FacebookIcon,
  TwitterIcon,
  YouTubeIcon,
} from "@/components/common/SocialIcons";
import {
  BRAND,
  SITE_URL,
  categoryDisplayName,
  formatUtilityDate,
  getBanglaCalendarDate,
} from "@/lib/brand";
import { buildMenuRows } from "@/lib/sections";
import { DIVISIONS, districtsByDivision } from "@/lib/districts";

export default function Header({ showTicker = false }) {
  const pathname = usePathname();
  const router = useRouter();
  const { categories = [], articles = [], dateLabel } = useNews();
  const { theme, toggleTheme } = useTheme();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [divisionOpen, setDivisionOpen] = useState(false);
  const [activeDivision, setActiveDivision] = useState(DIVISIONS[0].id);
  const [query, setQuery] = useState("");
  const [tickerIdx, setTickerIdx] = useState(0);
  const divisionRef = useRef(null);

  const { primary, secondary, all } = buildMenuRows(categories);

  const tickerStories = (() => {
    const breaking = articles.filter((a) => a.isLive);
    const base = breaking.length > 0 ? breaking : articles;
    return base.slice(0, 10);
  })();

  const formattedDate = formatUtilityDate() || dateLabel;
  const banglaCalDate = getBanglaCalendarDate();

  useEffect(() => {
    if (!showTicker || tickerStories.length <= 1) return;
    const timer = window.setInterval(() => {
      setTickerIdx((i) => (i + 1) % tickerStories.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [showTicker, tickerStories.length]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (divisionRef.current && !divisionRef.current.contains(e.target)) {
        setDivisionOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = (() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return articles
      .filter((a) => {
        const cat = categoryDisplayName(a.category, a.categoryLabel).toLowerCase();
        return (
          (a.title || "").toLowerCase().includes(q) ||
          (a.subtitle || "").toLowerCase().includes(q) ||
          cat.includes(q)
        );
      })
      .slice(0, 6);
  })();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const currentTicker =
    tickerStories[tickerIdx % Math.max(1, tickerStories.length)];

  const divisionDistricts = districtsByDivision(activeDivision);

  return (
    <header className="w-full bg-white dark:bg-[#081124]">
      {/* Top Sovereign Civic Navy Utility Strip with Gold Hairline */}
      <div className="bg-[#0B1F4D] text-white border-b-2 border-[#D4A33A]">
        <div className="site-container flex flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#C61E24] ring-2 ring-[#C61E24]/40" />
              <MapPin className="h-3.5 w-3.5 text-[#E8C05A]" />
              <span className="font-bold">ঢাকা</span>
            </span>
            <span className="text-[#D4A33A]/60">|</span>
            <span>{formattedDate}</span>
            {banglaCalDate && (
              <>
                <span className="hidden md:inline text-[#D4A33A]/60">·</span>
                <span className="hidden md:inline text-[#F5D98A] font-semibold">
                  {banglaCalDate}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/newstoday"
              className="hidden lg:inline text-[11px] font-semibold text-white/85 hover:text-[#E8C05A] transition-colors"
            >
              আজকের সংবাদ
            </Link>
            <Link
              href="/archive-calendar"
              className="hidden lg:inline text-[11px] font-semibold text-white/85 hover:text-[#E8C05A] transition-colors"
            >
              আর্কাইভ
            </Link>
            <Link
              href="/rss.xml"
              className="hidden lg:inline-flex items-center gap-1 text-[11px] font-semibold text-white/85 hover:text-[#E8C05A] transition-colors"
            >
              <Rss className="h-3 w-3 text-[#E8C05A]" />
              <span>RSS</span>
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 rounded border border-[#D4A33A]/60 bg-[#123175] hover:bg-[#D4A33A] hover:text-[#0B1F4D] px-2.5 py-0.5 text-[11px] font-bold transition-colors"
            >
              <ShieldCheck className="h-3 w-3" />
              <span>এডিটরিয়াল ডেস্ক</span>
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="থিম পরিবর্তন করুন"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 hover:bg-[#D4A33A] hover:text-[#0B1F4D] transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5 text-[#E8C05A]" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>
            <div className="hidden sm:flex items-center gap-1.5">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  SITE_URL
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook-এ শেয়ার"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#D4A33A] hover:text-[#0B1F4D] transition-colors"
              >
                <FacebookIcon className="h-3 w-3" />
              </a>
              <Link
                href="/tube"
                aria-label="ভিডিও"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C61E24] text-white hover:bg-[#E8C05A] hover:text-[#0B1F4D] transition-colors"
              >
                <YouTubeIcon className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  BRAND.banglaName
                )}&url=${encodeURIComponent(SITE_URL)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X-এ শেয়ার"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#D4A33A] hover:text-[#0B1F4D] transition-colors"
              >
                <TwitterIcon className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Crest + Wordmark Masthead */}
      <div className="bg-gradient-to-b from-[#FAF9F5] to-white dark:from-[#0C1833] dark:to-[#081124] border-b border-[#DCE2EE] dark:border-[#1E3156]">
        <div className="site-container py-3.5 sm:py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center justify-between w-full md:w-auto gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="সব সংবাদের বিভাগ খুলুন"
              className="md:hidden shrink-0 inline-flex items-center gap-1 rounded border border-[#CBD5E1] dark:border-[#243B6B] bg-white dark:bg-[#0F1C38] px-2 py-1.5 text-xs font-bold text-[#0B1F4D] dark:text-white"
            >
              <Menu className="h-4 w-4 text-[#123175] dark:text-[#E8C05A]" />
              <span>বিভাগ</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 sm:gap-4 group min-w-0"
            >
              <img
                src={BRAND.logoPath}
                alt={`${BRAND.banglaName} (${BRAND.name})`}
                className="h-11 w-11 sm:h-[74px] sm:w-[74px] object-contain shrink-0 drop-shadow-[0_3px_10px_rgba(18,49,117,0.22)] transition-transform duration-200 group-hover:scale-[1.03]"
              />
              <div className="text-left min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display-bn text-[19px] sm:text-[34px] font-black leading-none tracking-tight text-[#0B1F4D] dark:text-white group-hover:text-[#123175] dark:group-hover:text-[#E8C05A] transition-colors truncate">
                    {BRAND.banglaName}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 sm:gap-2">
                  <span className="h-[3px] w-4 sm:w-7 rounded-full bg-[#C61E24] shrink-0" />
                  <span className="text-[9px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] sm:tracking-[0.18em] text-[#9A6F18] dark:text-[#E8C05A] truncate">
                    {BRAND.domainLabel}
                  </span>
                  <span className="hidden sm:inline text-[#CBD5E1] dark:text-[#2D4373]">|</span>
                  <span className="hidden sm:inline text-[11px] font-bold text-[#475569] dark:text-slate-300">
                    {BRAND.tagline}
                  </span>
                </div>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen((o) => !o)}
              aria-label="খুঁজুন"
              className="md:hidden shrink-0 inline-flex h-8 w-8 items-center justify-center rounded border border-[#CBD5E1] dark:border-[#243B6B] bg-white dark:bg-[#0F1C38] text-[#0B1F4D] dark:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          <div className="w-full md:max-w-[640px] flex flex-col items-end">
            <PublicAd slot="BANNER_TOP" />
            <div className="hidden md:flex items-center gap-3 rounded-lg border border-[#DCE2EE] dark:border-[#1E3156] bg-white/80 dark:bg-[#0F1C38]/80 px-4 py-2 text-xs shadow-2xs">
              <Scale className="h-4 w-4 text-[#C61E24] shrink-0" />
              <div className="leading-tight">
                <p className="font-extrabold text-[#0B1F4D] dark:text-white">
                  জনতার কণ্ঠে সত্যের প্রতিধ্বনি
                </p>
                <p className="text-[11px] text-[#475569] dark:text-slate-400">
                  সারাদেশের ২৪/৭ নির্ভরযোগ্য সংবাদ সংস্করণ · {BRAND.domainLabel}
                </p>
              </div>
              <Link
                href="/category/jela-songbad"
                className="ml-2 shrink-0 rounded bg-[#123175] hover:bg-[#C61E24] text-white px-2.5 py-1 text-[11px] font-bold transition-colors"
              >
                ৬৪ জেলা
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Civic Navy Navigation Bar + Gold Active Underline */}
      <div className="sticky top-0 z-40 shadow-sm">
        <nav
          aria-label="মূল বিভাগসমূহ"
          className="bg-[#123175] text-white border-b-2 border-[#D4A33A]"
        >
          <div
            ref={divisionRef}
            className="site-container relative flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar py-1.5">
              <Link
                href="/"
                className={`shrink-0 px-3.5 py-1.5 text-[14px] font-extrabold rounded-xs transition-colors ${
                  pathname === "/"
                    ? "bg-[#D4A33A] text-[#0B1F4D]"
                    : "text-white hover:bg-white/15 hover:text-[#F5D98A]"
                }`}
              >
                প্রচ্ছদ
              </Link>

              {primary.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                if (item.slug === "jela-songbad") {
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-expanded={divisionOpen}
                      onClick={() => setDivisionOpen((o) => !o)}
                      className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 text-[14px] font-bold rounded-xs transition-colors ${
                        isActive || divisionOpen
                          ? "bg-[#D4A33A] text-[#0B1F4D]"
                          : "text-white/95 hover:bg-white/15 hover:text-[#F5D98A]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-[14px] font-bold rounded-xs transition-colors ${
                      isActive
                        ? "bg-[#D4A33A] text-[#0B1F4D]"
                        : "text-white/95 hover:bg-white/15 hover:text-[#F5D98A]"
                    }`}
                  >
                    {item.slug === "latest" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F87171]" />
                    )}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {divisionOpen && (
              <div className="absolute left-4 right-4 sm:left-4 sm:right-auto top-full mt-1 w-auto sm:w-[450px] rounded-lg border border-[#D4A33A]/50 bg-white dark:bg-[#0F1C38] p-4 shadow-2xl z-50 text-[#0D172A] dark:text-slate-100">
                <div className="flex items-center justify-between border-b border-[#DCE2EE] dark:border-[#1E3156] pb-2 mb-3">
                  <span className="text-xs font-extrabold text-[#123175] dark:text-[#E8C05A]">
                    বিভাগ ও ৬৪ জেলার সংবাদ
                  </span>
                  <Link
                    href="/category/jela-songbad"
                    onClick={() => setDivisionOpen(false)}
                    className="text-xs font-bold text-[#C61E24] dark:text-[#f87171] hover:underline"
                  >
                    সব জেলা দেখুন →
                  </Link>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {DIVISIONS.map((div) => (
                    <button
                      key={div.id}
                      type="button"
                      onClick={() => setActiveDivision(div.id)}
                      className={`rounded px-2.5 py-1 text-xs font-bold transition-colors ${
                        activeDivision === div.id
                          ? "bg-[#123175] text-white"
                          : "bg-[#F2F4F9] dark:bg-[#142547] text-[#334155] dark:text-slate-200 hover:bg-[#123175]/15"
                      }`}
                    >
                      {div.name}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1.5 max-h-48 overflow-y-auto">
                  {divisionDistricts.map((dist) => (
                    <Link
                      key={dist.slug}
                      href={`/category/jela-songbad?division=${encodeURIComponent(
                        activeDivision
                      )}&district=${encodeURIComponent(dist.slug)}`}
                      onClick={() => setDivisionOpen(false)}
                      className="rounded border border-[#DCE2EE] dark:border-[#1E3156] px-2 py-1 text-xs font-semibold text-[#0D172A] dark:text-slate-100 hover:border-[#123175] hover:text-[#123175] dark:hover:text-[#E8C05A] transition-colors truncate"
                    >
                      {dist.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="hidden md:flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((o) => !o)}
                aria-label="সংবাদ খুঁজুন"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 text-white hover:bg-[#D4A33A] hover:text-[#0B1F4D] hover:border-[#D4A33A] transition-colors"
              >
                {searchOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="সব বিভাগ"
                className="inline-flex items-center gap-1 rounded border border-[#D4A33A]/60 bg-[#0B1F4D] px-2.5 py-1 text-xs font-bold text-[#F5D98A] hover:bg-[#D4A33A] hover:text-[#0B1F4D] transition-colors"
              >
                <Menu className="h-3.5 w-3.5" />
                <span>সব</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Secondary Ivory Ribbon */}
        {secondary.length > 0 && (
          <div className="border-b border-[#DCE2EE] dark:border-[#1E3156] bg-[#FBF6E8] dark:bg-[#0D1933]">
            <div className="site-container flex items-center gap-1 overflow-x-auto no-scrollbar py-1.5">
              {secondary.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className={`shrink-0 px-2.5 py-0.5 text-[12.5px] font-bold rounded transition-colors ${
                      isActive
                        ? "bg-[#123175] text-white"
                        : "text-[#0B1F4D] dark:text-slate-200 hover:text-[#C61E24] dark:hover:text-[#E8C05A]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Search Dropdown Bar */}
        {searchOpen && (
          <div className="border-b border-[#DCE2EE] dark:border-[#1E3156] bg-white dark:bg-[#0F1C38] shadow-lg">
            <div className="site-container py-3">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="জনতার অধিকারে সংবাদ খুঁজুন (শিরোনাম, বিষয় বা জেলা)..."
                    autoFocus
                    className="w-full rounded border border-[#CBD5E1] dark:border-[#243B6B] bg-[#FAF9F5] dark:bg-[#081124] py-2 pl-9 pr-3 text-sm text-[#0D172A] dark:text-white focus:border-[#123175] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded bg-[#123175] hover:bg-[#C61E24] px-4 py-2 text-sm font-bold text-white transition-colors"
                >
                  খুঁজুন
                </button>
              </form>

              {searchResults.length > 0 && (
                <div className="mt-2.5 divide-y divide-[#E2E8F0] dark:divide-[#1E3156] rounded border border-[#DCE2EE] dark:border-[#1E3156] bg-white dark:bg-[#0B152A]">
                  {searchResults.map((story) => (
                    <Link
                      key={story.id}
                      href={`/news/${encodeURIComponent(story.slug)}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-sm hover:bg-[#F2F4F9] dark:hover:bg-[#142547] transition-colors"
                    >
                      <span className="font-bold text-[#0D172A] dark:text-slate-100 line-clamp-1">
                        {story.title}
                      </span>
                      <span className="shrink-0 rounded bg-[#123175]/10 dark:bg-[#D4A33A]/15 px-2 py-0.5 text-[11px] font-bold text-[#123175] dark:text-[#E8C05A]">
                        {categoryDisplayName(story.category, story.categoryLabel)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Breaking News Ticker (Homepage) */}
      {showTicker && currentTicker && (
        <div className="border-b border-[#DCE2EE] dark:border-[#1E3156] bg-white dark:bg-[#0D1933]">
          <div className="site-container py-2 flex items-center gap-3">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xs bg-[#C61E24] border-l-[3px] border-[#E8C05A] px-2.5 py-1 text-xs font-extrabold text-white tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              <span>সর্বশেষ</span>
            </span>

            <Link
              href={`/news/${encodeURIComponent(currentTicker.slug)}`}
              className="flex-1 min-w-0 truncate text-sm font-bold text-[#0D172A] dark:text-slate-100 hover:text-[#123175] dark:hover:text-[#E8C05A] transition-colors"
            >
              {currentTicker.title}
            </Link>

            {tickerStories.length > 1 && (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="পূর্ববর্তী সংবাদ"
                  onClick={() =>
                    setTickerIdx(
                      (i) => (i - 1 + tickerStories.length) % tickerStories.length
                    )
                  }
                  className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#DCE2EE] dark:border-[#243B6B] text-[#475569] dark:text-slate-300 hover:border-[#123175] hover:text-[#123175]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="পরবর্তী সংবাদ"
                  onClick={() =>
                    setTickerIdx((i) => (i + 1) % tickerStories.length)
                  }
                  className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#DCE2EE] dark:border-[#243B6B] text-[#475569] dark:text-slate-300 hover:border-[#123175] hover:text-[#123175]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full-Screen / Slide-Over Category Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/55 backdrop-blur-[2px]"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] h-full overflow-y-auto bg-white dark:bg-[#0B152A] shadow-2xl border-r-2 border-[#D4A33A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#0B1F4D] text-white px-4 py-3.5 border-b-2 border-[#D4A33A]">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img
                  src={BRAND.logoPath}
                  alt={BRAND.banglaName}
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <p className="font-display-bn text-lg font-black leading-none">
                    {BRAND.banglaName}
                  </p>
                  <p className="text-[10px] font-bold text-[#E8C05A] tracking-wider uppercase mt-0.5">
                    {BRAND.domainLabel}
                  </p>
                </div>
              </Link>
              <button
                type="button"
                aria-label="মেনু বন্ধ করুন"
                onClick={() => setDrawerOpen(false)}
                className="rounded p-1 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 space-y-1">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="block rounded px-3 py-2 text-sm font-extrabold text-[#123175] dark:text-[#E8C05A] hover:bg-[#F2F4F9] dark:hover:bg-[#142547]"
              >
                প্রচ্ছদ
              </Link>
              {all.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="block rounded px-3 py-2 text-sm font-bold text-[#0D172A] dark:text-slate-100 hover:bg-[#F2F4F9] dark:hover:bg-[#142547] hover:text-[#123175] dark:hover:text-[#E8C05A]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="border-t border-[#DCE2EE] dark:border-[#1E3156] p-4 space-y-2">
              <Link
                href="/admin/login"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-center gap-2 w-full rounded bg-[#123175] hover:bg-[#C61E24] py-2 text-xs font-bold text-white transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-[#E8C05A]" />
                <span>এডিটরিয়াল ডেস্ক লগইন</span>
              </Link>
              <div className="flex flex-wrap gap-2 pt-2 text-xs text-[#475569] dark:text-slate-400">
                <Link href="/about" onClick={() => setDrawerOpen(false)} className="hover:underline">
                  আমাদের সম্পর্কে
                </Link>
                <span>·</span>
                <Link href="/contact" onClick={() => setDrawerOpen(false)} className="hover:underline">
                  যোগাযোগ
                </Link>
                <span>·</span>
                <Link href="/advertise" onClick={() => setDrawerOpen(false)} className="hover:underline">
                  বিজ্ঞাপন
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
