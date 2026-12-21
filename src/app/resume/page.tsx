import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { ResumeLink } from "@/lib/Links";
import { buildMetadata } from "@/lib/seo";
import Section from "@/components/Section";
import Divider from "@/components/Divider";

export const metadata: Metadata = buildMetadata({
  title: "Resume",
  description:
    "View and download the resume of Probal Ghosh — Full Stack Developer skilled in React, Next.js, Node.js, TypeScript and PostgreSQL.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <Section className="mt-14" showTopBorder={false}>
      <div className="px-3 py-1.5 pb-7">
        <div className="mx-auto w-full max-w-[var(--content-width)]">
          <header className="mt-2 flex items-start justify-between gap-4">
            <div className="flex items-center justify-between w-full gap-2">
              <div className="flex flex-col">
                <h1 className="instrument-serif-bold text-[19px] md:text-[21px] leading-none text-neutral-900 dark:text-white">
                  Probal Ghosh <span className="">·</span> Resume
                </h1>

                <span className="instrument-serif text-[13px] md:text-[15px] leading-5 text-neutral-500 dark:text-neutral-400">
                  PDF document · Updated resume
                </span>
              </div>
              <a
                href={ResumeLink}
                target="_blank"
                rel="noopener noreferrer"
                download
                aria-label="Open Probal Ghosh's resume (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-[3px] border-2 border-neutral-800 bg-linear-to-b from-neutral-700 to-neutral-900 px-4 py-2 sm:px-5 sm:py-2.5 text-[14px] 
                  font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_1px_2px_rgba(0,0,0,0.5)] transition-all duration-150 hover:from-neutral-700 
                  hover:to-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
              >
                <ExternalLink
                  className="h-3 w-3 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                Open
              </a>
            </div>
          </header>

          <Divider dashed className="mt-2" />

          <section className="" aria-labelledby="resume-document-heading">
            <h2 id="resume-document-heading" className="sr-only">
              Resume document preview
            </h2>
            <div className="flex justify-between py-4 flex-row sm:items-center sm:justify-between"></div>

            <div className="overflow-hidden p-2 border border-neutral-200 dark:border-neutral-800 dark:bg-neutral-950">
              <Image
                src="/resume.png"
                alt="Probal Ghosh — Resume preview"
                width={1656}
                height={2339}
                sizes="(min-width: 820px) 820px, 100vw"
                className="w-full h-auto"
                priority
              />
            </div>
          </section>
        </div>
      </div>
    </Section>
  );
}
