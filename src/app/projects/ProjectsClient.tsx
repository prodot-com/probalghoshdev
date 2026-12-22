"use client";

import Section from "@/components/Section";
import Divider from "@/components/Divider";
import { Projectcard } from "@/components/ProjectCard";

export default function ProjectsClient() {
  return (
    <Section className="mt-14" showTopBorder={false}>
      <div className="px-3 py-1.5 flex gap-3 items-center">
        <div className="flex flex-col">
          <h1 className="instrument-serif-bold text-[30px] md:text-[24px] leading-none text-neutral-900 dark:text-white">
            All Projects
          </h1>

          <span className="instrument-serif text-[15px] leading-5 text-neutral-500 dark:text-neutral-400">
            Full Project Archive
          </span>
        </div>
      </div>

      <Divider dashed />

      <Projectcard
        showHeading={false}
        showViewAll={false}
        mainProjectSection={false}
      />
    </Section>
  );
}
