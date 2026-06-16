import type { Metadata, Viewport } from "next";
import { SITE_URL, API_BASE } from "@/lib/api";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "mcskin.me — Minecraft Skin & Avatar API | Faces, Heads, Bodies",
    template: "%s | mcskin.me",
  },
  description:
    "Fast, free Minecraft skin and avatar API. Render faces, heads, bodies and avatars by username or UUID — as PNG, no API key, with caching.",
  keywords: [
    "Minecraft API",
    "Skin API",
    "Avatar API",
    "Minecraft skin render",
    "Minecraft head",
    "Minecraft face",
    "Minecraft body",
    "UUID",
    "Mojang API",
    "player head",
    "mcskin",
  ],
  authors: [{ name: "mcskin.me" }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: "mcskin.me",
    title: "mcskin.me — Minecraft Skin & Avatar API",
    description:
      "Render Minecraft faces, heads, bodies and avatars by username or UUID. Fast, free, no API key.",
    url: "/",
    locale: "en_US",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "mcskin.me — Minecraft Skin & Avatar API",
    description:
      "Render Minecraft faces, heads, bodies and avatars by username or UUID. Fast, free, no API key.",
    images: ["/og-image.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0f10",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "mcskin.me",
      description: "Minecraft Skin & Avatar API",
      inLanguage: "en",
    },
    {
      "@type": "WebAPI",
      name: "mcskin API",
      description:
        "REST API for rendering Minecraft skins, faces, heads, bodies and avatars by username or UUID.",
      documentation: `${SITE_URL}/docs`,
      termsOfService: `${SITE_URL}/docs`,
      provider: { "@type": "Organization", name: "mcskin.me", url: `${SITE_URL}/` },
      url: `${API_BASE}/`,
    },
  ],
};

// Applies the saved theme before first paint to avoid a flash of the wrong theme.
const themeInit = `(function(){try{var t=localStorage.getItem('mcskin-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href={API_BASE} crossOrigin="anonymous" />
        <link rel="dns-prefetch" href={API_BASE} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
