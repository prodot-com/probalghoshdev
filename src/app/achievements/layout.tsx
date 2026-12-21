import { Metadata } from "next";
import type { ReactNode } from "react";
import { achievements } from "@/data/ProjectData";
import { buildMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Achievements",
  description:
    "IEEE ICRCICN 2025 publication by Probal Ghosh: Multimodal Sensor Fusion for Heart Disease Prediction with Artificial Intelligence — 90.67% accuracy.",
  path: "/achievements",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": achievements.map((paper) => ({
    "@type": "ScholarlyArticle",
    headline: paper.title2,
    name: paper.title2,
    abstract: paper.abstract,
    datePublished: paper.year,
    author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: "IEEE" },
    isPartOf: { "@type": "PublicationIssue", name: paper.conference },
    keywords: paper.tags.join(", "),
    ...(paper.doi
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "DOI",
            value: paper.doi,
          },
        }
      : {}),
    ...(paper.doiLink ? { sameAs: [paper.doiLink] } : {}),
    ...(paper.link ? { url: paper.link } : {}),
    ...(paper.image ? { image: `${SITE_URL}${paper.image}` } : {}),
  })),
};

export default function AchievementLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-neutral-900 selection:bg-orange-300 dark:bg-neutral-950 dark:text-white dark:selection:bg-indigo-500">
      {/* Background glow */}
      {/* <div className="pointer-events-none fixed left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-orange-200/30 blur-3xl dark:bg-indigo-500/10" /> */}

      {/* Vertical guide borders */}
      <div className="pointer-events-none fixed inset-y-0 left-1/2 -z-10 hidden w-full max-w-6xl -translate-x-1/2 lg:block">
        <div className="absolute left-0 top-0 h-full w-px bg-neutral-200 dark:bg-white/10" />
        <div className="absolute right-0 top-0 h-full w-px bg-neutral-200 dark:bg-white/10" />
      </div>

      {/* Page Content */}
      <div className="">{children}</div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
