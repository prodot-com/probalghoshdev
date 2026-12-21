import type { Metadata } from "next";

/**
 * Current live origin. When https://probalghosh.dev is renewed, change this
 * single constant to "https://probalghosh.dev" (canonicals, sitemap, robots,
 * Open Graph URLs and JSON-LD all read from here).
 */
export const SITE_URL = "https://probal-ghosh.vercel.app";

export const SITE_NAME = "Probal Ghosh";
export const SITE_TITLE = "Probal Ghosh — Full Stack Developer";
export const SITE_DESCRIPTION =
  "Probal Ghosh is a Full Stack Developer from West Bengal, India, building fast, modern web apps with React, Next.js, Node.js and PostgreSQL. IEEE-published AI researcher.";

export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Probal Ghosh — Full Stack Developer",
};

type PageImage = {
  url: string;
  width?: number;
  height?: number;
  alt: string;
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: PageImage;
  type?: "website" | "article";
  noIndex?: boolean;
};

/**
 * Builds per-page metadata with a canonical URL, Open Graph and Twitter card.
 * `title` is short — the root layout template appends "| Probal Ghosh".
 */
export function buildMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: "Probal Ghosh Portfolio",
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
