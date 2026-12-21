import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Instrument_Serif, Kablammo, Caveat } from "next/font/google";
// @ts-ignore
import "./globals.css";
import Script from "next/script";
import { config } from "@fortawesome/fontawesome-svg-core";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Toaster } from "sonner";
import ScrollToTopOnLoad from "@/components/ScrollToponLoad";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import OnekoCat from "@/components/OnekoCat";
import Footer from "@/components/Footer";
import LenisProvider from "@/components/LenisProvider";
import Section from "@/components/Section";
import { tanker, architect } from "./font";
import { AudioProvider } from "@/components/AudioProvider";
import {
  Cursor,
  CursorProvider,
} from "@/components/animate-ui/components/animate/cursor";
import KeyboardShortcuts from "@/components/KeyboardShortcut";
import { GithUbLink, LinkedInLink } from "@/lib/Links";
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/seo";

config.autoAddCss = false;

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const kablammo = Kablammo({
  subsets: ["latin"],
  variable: "--font-kablammo",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Probal Ghosh",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript",
    "PostgreSQL",
    "Portfolio",
    "Web Developer India",
    "West Bengal",
    "IEEE Publication",
    "Artificial Intelligence",
    "Machine Learning",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    siteName: "Probal Ghosh Portfolio",
    locale: "en_US",
    type: "website",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1d1c1c" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/profile.png`,
      jobTitle: "Full Stack Developer",
      description: SITE_DESCRIPTION,
      email: "mailto:xprobal52@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Government College of Engineering & Textile Technology, Serampore",
        },
        {
          "@type": "HighSchool",
          name: "Sargachi Ramakrishna Mission High School",
        },
      ],
      knowsAbout: [
        "Full Stack Development",
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Tailwind CSS",
        "Prisma",
        "PostgreSQL",
        "MongoDB",
        "Artificial Intelligence",
        "Machine Learning",
        "IEEE Research",
      ],
      sameAs: [LinkedInLink, GithUbLink],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Probal Ghosh Portfolio",
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`selection:bg-orange-300 dark:selection:bg-indigo-500 overflow-x-hidden ${instrumentSerif.variable} ${kablammo.variable} ${fraunces.variable} ${tanker.variable} ${architect.variable} ${caveat.variable} `}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <CursorProvider global>
            <Cursor />
            <LenisProvider>
              <AudioProvider>
                <KeyboardShortcuts />
                <ScrollToTopOnLoad />
                <Toaster />
                <Navbar />
                <ScrollProgress className="fixed left-0 w-full h-0.5 transition-all duration-300 z-100" />
                <div className="relative min-h-screen bg-zinc-100/40 dark:bg-[#1d1c1c] text-black dark:text-white">
                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 hidden lg:block
                            border-l border-dashed border-neutral-400 dark:border-neutral-800 z-50"
                    style={{
                      transform: "translateX(calc(var(--content-width) / -2))",
                    }}
                  />

                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 hidden lg:block
                            border-l border-dashed border-neutral-400 dark:border-neutral-800 z-50"
                    style={{
                      transform: "translateX(calc(var(--content-width) / 2))",
                    }}
                  />

                    <div className="relative z-20">
                      <main>{children}</main>
                      <Section className="mt-5" showBottomBorder={false}>
                        <Footer />
                      </Section>
                    </div>
                </div>
                <OnekoCat />
                <Analytics />
                <SpeedInsights />
              </AudioProvider>
            </LenisProvider>
          </CursorProvider>
        </ThemeProvider>
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="652051f2-24d5-4acb-b79c-82930a61d307"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-KFF26Y45GH"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-KFF26Y45GH');
  `}
        </Script>
      </body>
    </html>
  );
}
