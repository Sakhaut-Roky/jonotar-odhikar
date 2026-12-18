export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.jonotarodhikar.com"
).replace(/\/+$/, "");

export const BRAND = {
  name: "Jonotar Odhikar",
  shortName: "জনতার অধিকার",
  banglaName: "জনতার অধিকার",
  domainLabel: "jonotarodhikar.com",
  tagline: "ন্যায়, সত্য ও গণমানুষের কণ্ঠস্বর",
  englishTagline: "Voice of Justice, Truth & People's Rights",
  description:
    "জনতার অধিকার (Jonotar Odhikar — jonotarodhikar.com) — ন্যায়, সত্য ও গণমানুষের কণ্ঠস্বর। বাংলাদেশের জাতীয়, রাজনীতি, অর্থনীতি, আন্তর্জাতিক, খেলা, বিনোদন, প্রযুক্তি, মতামত ও সারা দেশের ৬৪ জেলার সর্বশেষ ও নির্ভীক অনলাইন বাংলা সংবাদপত্র।",
  publisher: "জনতার অধিকার মিডিয়া লিমিটেড",
  editorName: "সম্পাদকমণ্ডলী, জনতার অধিকার",
  address: "ঢাকা, বাংলাদেশ",
  email: "editor@jonotarodhikar.com",
  logoPath: "/images/jonotar-odhikar-logo.png",
  emblemPath: "/images/jonotar-odhikar-emblem.png",
  ogImagePath: "/images/jonotar-odhikar-og.jpg",
  accent: "#123175",
  accentDark: "#0B1F4D",
  gold: "#D4A33A",
  crimson: "#C61E24",
  orange: "#D97706",
};

export const PILLARS = {
  navy: { accent: "#123175", badgeBg: "#123175", label: "মূল সংবাদ" },
  crimson: { accent: "#C61E24", badgeBg: "#C61E24", label: "বিশেষ" },
  gold: { accent: "#B8841E", badgeBg: "#B8841E", label: "বিশ্লেষণ" },
  slate: { accent: "#0B1F4D", badgeBg: "#0B1F4D", label: "আন্তর্জাতিক" },
};

const SLUG_PILLARS = {
  latest: "crimson",
  breaking: "crimson",
  bangladesh: "navy",
  national: "navy",
  "jela-songbad": "navy",
  country: "navy",
  politics: "crimson",
  sports: "navy",
  sport: "navy",
  culture: "gold",
  entertainment: "gold",
  business: "gold",
  world: "slate",
  opinion: "gold",
  tech: "navy",
  lifestyle: "navy",
  crime: "crimson",
};

export function getPillar(slug) {
  const key = SLUG_PILLARS[String(slug || "").toLowerCase()] || "navy";
  return PILLARS[key] || PILLARS.navy;
}

export function categoryDisplayName(slug, fallbackName = "সংবাদ") {
  if (fallbackName && String(fallbackName).trim()) {
    return String(fallbackName).trim();
  }
  const map = {
    latest: "সর্বশেষ",
    bangladesh: "বাংলাদেশ",
    politics: "রাজনীতি",
    "jela-songbad": "জেলা সংবাদ",
    world: "আন্তর্জাতিক",
    business: "অর্থনীতি",
    sports: "খেলা",
    culture: "বিনোদন",
    opinion: "মতামত",
    tech: "প্রযুক্তি",
    lifestyle: "জীবনযাপন",
    crime: "অপরাধ",
    photostory: "ছবি",
    tube: "ভিডিও",
    newstoday: "আজকের সংবাদ",
    archive: "আর্কাইভ",
  };
  return map[String(slug || "").toLowerCase()] || "সংবাদ";
}

export function toBanglaDigits(value) {
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value ?? "").replace(/\d/g, (d) => bn[Number(d)]);
}

const BANGLA_MONTHS = [
  "বৈশাখ",
  "জ্যৈষ্ঠ",
  "আষাঢ়",
  "শ্রাবণ",
  "ভাদ্র",
  "আশ্বিন",
  "কার্তিক",
  "অগ্রহায়ণ",
  "পৌষ",
  "মাঘ",
  "ফাল্গুন",
  "চৈত্র",
];

/**
 * Official Revised Bangladesh Bangla Calendar (বঙ্গাব্দ) for Asia/Dhaka.
 */
export function getBanglaCalendarDate(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(date)
      .reduce((acc, p) => {
        if (p.type !== "literal") acc[p.type] = Number(p.value);
        return acc;
      }, {});

    const gYear = parts.year;
    const gMonth = parts.month;
    const gDay = parts.day;
    const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

    const currentUtc = Date.UTC(gYear, gMonth - 1, gDay);
    const boishakhStartThisYear = Date.UTC(gYear, 3, 14);
    let bYear = gYear - 593;
    let startUtc = boishakhStartThisYear;
    if (currentUtc < boishakhStartThisYear) {
      bYear = gYear - 594;
      startUtc = Date.UTC(gYear - 1, 3, 14);
    }

    const falgunLeapYear = isLeap(bYear + 594);
    const monthDays = [
      31,
      31,
      31,
      31,
      31,
      31,
      30,
      30,
      30,
      30,
      falgunLeapYear ? 30 : 29,
      30,
    ];
    let diff = Math.floor((currentUtc - startUtc) / 86400000);
    let mIdx = 0;
    while (mIdx < 11 && diff >= monthDays[mIdx]) {
      diff -= monthDays[mIdx];
      mIdx += 1;
    }
    const bDay = diff + 1;
    return `${toBanglaDigits(bDay)} ${BANGLA_MONTHS[mIdx]} ${toBanglaDigits(bYear)} বঙ্গাব্দ`;
  } catch {
    return "";
  }
}

export function formatUtilityDate(now = new Date()) {
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
  } catch {
    return "";
  }
}

export function formatRelativeBanglaTime(isoString) {
  if (!isoString) return "";
  const ts = new Date(isoString).getTime();
  if (Number.isNaN(ts)) return "";
  const diffMin = Math.floor((Date.now() - ts) / 60000);
  if (diffMin < 1) return "এইমাত্র";
  if (diffMin < 60) return `${toBanglaDigits(diffMin)} মিনিট আগে`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${toBanglaDigits(diffHours)} ঘণ্টা আগে`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays <= 7) return `${toBanglaDigits(diffDays)} দিন আগে`;
  return new Date(ts).toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    dateStyle: "long",
  });
}

export function formatBanglaDateTime(isoString) {
  if (!isoString) return "";
  const ts = new Date(isoString).getTime();
  if (Number.isNaN(ts)) return "";
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date(ts));
  } catch {
    return "";
  }
}
