import { projects } from "@/data/ProjectData";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Metadata } from "next";
import { Github, ArrowUpLeft } from "lucide-react";
import BackButton from "@/components/ui/BackButton";
import { buildMetadata, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (p) => p.slug.toLowerCase() === slug.toLowerCase()
  );

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: project.name,
    description: project.description,
    path: `/projects/${project.slug}`,
    type: "article",
    image: project.image
      ? {
          url: project.image,
          alt: `${project.name} project preview`,
        }
      : OG_IMAGE,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find(
    (p) => p.slug.toLowerCase() === slug.toLowerCase()
  );

  if (!project) return notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    url: `${SITE_URL}/projects/${project.slug}`,
    ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
    keywords: project.tools.join(", "),
    author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
    ...(project.link?.gitlink ? { codeRepository: project.link.gitlink } : {}),
    ...(project.link?.livelink ? { sameAs: [project.link.livelink] } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div
        className="bg-white dark:bg-neutral-900 
                  text-neutral-900 dark:text-white 
                  flex justify-center py-20 px-6 sm:px-8 transition-colors selection:bg-orange-300 dark:selection:bg-indigo-500"
      >
        <div className="max-w-3xl w-full">
          <div className="mb-8">
            <BackButton />
          </div>

          <div className="flex items-center justify-between">
            <h1 className="text-4xl sm:text-5xl font-bold instrument-serif-bold tracking-tight mb-6">
              {project.name}
            </h1>

            <div className="flex flex-wrap gap-4 mb-6">
              {project.working && project.link?.livelink && (
                <a
                  href={project.link.livelink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} live demo (opens in a new tab)`}
                  className="bg-neutral-900 dark:bg-white 
                        text-white dark:text-neutral-900
                        p-2 rounded-full flex items-center gap-2 
                        text-sm font-medium hover:opacity-80 transition"
                >
                  <ArrowUpLeft size={22} aria-hidden="true" />
                </a>
              )}
              {project.link?.gitlink && (
                <a
                  href={project.link.gitlink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
                  className="bg-neutral-900 dark:bg-white 
                        text-white dark:text-neutral-900
                        p-2 rounded-full flex items-center gap-2 
                        text-sm font-medium hover:opacity-80 transition"
                >
                  <Github size={22} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="text-xs bg-neutral-200 dark:bg-neutral-800 
                      text-neutral-800 dark:text-neutral-200 
                      px-3 py-1 rounded-[5px] border 
                      border-neutral-300 dark:border-neutral-700 
                      transition instrument-serif"
              >
                {tool}
              </span>
            ))}
          </div>

          {project.image && (
            <div
              className="rounded-[9px] overflow-hidden 
                        border border-neutral-200 dark:border-neutral-800 
                        shadow-sm mb-8"
            >
              <Image
                src={project.image}
                alt={`${project.name} project preview`}
                width={1000}
                height={600}
                sizes="(min-width: 768px) 768px, 100vw"
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          )}

          <div
            className="text-neutral-600 dark:text-neutral-400 
                      leading-relaxed text-lg instrument-serif"
          >
            <p>{project.description}</p>
          </div>
        </div>
      </div>
    </>
  );
}
