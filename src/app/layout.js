import "./globals.css";
import { Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google";
import NewsProvider from "@/components/news/NewsProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import JsonLd from "@/components/seo/JsonLd";
import { BRAND, SITE_URL } from "@/lib/brand";
import { getNewsDataset } from "@/lib/news";

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans-bengali",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-noto-serif-bengali",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.banglaName} (${BRAND.name}) | ${BRAND.tagline}`,
    template: `%s | ${BRAND.banglaName}`,
  },
  description: BRAND.description,
  applicationName: BRAND.name,
  keywords: [
    "Jonotar Odhikar",
    "জনতার অধিকার",
    "jonotarodhikar",
    "jonotarodhikar.com",
    "বাংলাদেশ সংবাদ",
    "সর্বশেষ বাংলা খবর",
    "রাজনীতি",
    "অর্থনীতি",
    "আন্তর্জাতিক",
    "খেলা",
    "বিনোদন",
    "প্রযুক্তি",
    "জেলা সংবাদ",
  ],
  authors: [{ name: BRAND.editorName, url: SITE_URL }],
  creator: BRAND.name,
  publisher: BRAND.name,
  category: "news",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "bn-BD": SITE_URL,
      "x-default": SITE_URL,
    },
    types: {
      "application/rss+xml": [
        { url: `${SITE_URL}/rss.xml`, title: `${BRAND.banglaName} RSS Feed` },
      ],
      "text/plain": [
        { url: `${SITE_URL}/llms.txt`, title: `${BRAND.name} LLMs Index` },
      ],
    },
  },
  other: {
    "geo.region": "BD",
    "geo.placename": "Dhaka, Bangladesh",
    "geo.position": "23.8103;90.4125",
    ICBM: "23.8103, 90.4125",
    "content-language": "bn-BD",
  },
  verification: {
    google: "A7eL_z5DbNlql0bKKQm9RmjAn8vCrUnTEKB-eqes0ZE",
    other: {
      "msvalidate.01": "DD8BEF5C4A6E5AB9BBEE3BE91BFAD300",
    },
  },
  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    siteName: BRAND.name,
    locale: "bn_BD",
    type: "website",
    url: SITE_URL,
    title: `${BRAND.banglaName} | ${BRAND.name}`,
    description: BRAND.description,
    images: [
      {
        url: `${SITE_URL}${BRAND.ogImagePath}`,
        width: 1200,
        height: 630,
        alt: `${BRAND.banglaName} (${BRAND.name})`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.banglaName} | ${BRAND.name}`,
    description: BRAND.tagline,
    images: [`${SITE_URL}${BRAND.ogImagePath}`],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsMediaOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.name,
      alternateName: [BRAND.banglaName, "Jonotar Odhikar", "jonotarodhikar.com"],
      url: SITE_URL,
      slogan: BRAND.tagline,
      description: BRAND.description,
      email: BRAND.email,
      inLanguage: ["bn-BD", "bn"],
      areaServed: {
        "@type": "Country",
        name: "Bangladesh",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressRegion: "Dhaka Division",
        addressCountry: "BD",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 23.8103,
        longitude: 90.4125,
      },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${BRAND.logoPath}`,
        width: 512,
        height: 512,
      },
      image: `${SITE_URL}${BRAND.ogImagePath}`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "editorial",
        email: BRAND.email,
        areaServed: "BD",
        availableLanguage: ["bn-BD", "en"],
      },
      knowsAbout: [
        "Bangladesh News",
        "Bangla Online Journalism",
        "Bangladesh Politics",
        "Bangladesh Economy",
        "Bangladesh 64 Districts News",
        "Public Rights and Civic Affairs",
      ],
      masthead: `${SITE_URL}/about`,
      publishingPrinciples: `${SITE_URL}/about`,
      ethicsPolicy: `${SITE_URL}/ethics`,
      correctionsPolicy: `${SITE_URL}/contact`,
      privacyPolicy: `${SITE_URL}/privacy`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND.name,
      alternateName: BRAND.banglaName,
      inLanguage: "bn-BD",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default async function RootLayout({ children }) {
  const data = await getNewsDataset();

  return (
    <html
      lang="bn"
      className={`${notoSansBengali.variable} ${notoSerifBengali.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('jo_theme_mode')==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#081124] text-[#0D172A] dark:text-slate-100 antialiased">
        <JsonLd data={organizationSchema} />
        <ThemeProvider>
          <NewsProvider data={data}>{children}</NewsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
