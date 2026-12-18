import { BRAND } from "@/lib/brand";

export default function manifest() {
  return {
    name: `${BRAND.banglaName} — ${BRAND.name}`,
    short_name: BRAND.shortName,
    description: BRAND.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F5",
    theme_color: "#123175",
    lang: "bn-BD",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
