import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Explore the full project archive of Probal Ghosh — full-stack web applications built with Next.js, React, Node.js, TypeScript, Prisma, PostgreSQL and more.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsClient />;
}
