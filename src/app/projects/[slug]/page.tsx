import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetail } from "@/features/projects";
import { findProject, projects } from "@/lib/projects";

// Every project is known ahead of time, so the pages are prerendered.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Navigating here is allowed to wait for the page instead of showing a
// fallback first. The cover can only morph from the bento card into the hero
// if the hero is in the same render as the navigation; behind a <Suspense>
// fallback there would be nothing for it to land on. The bento links prefetch
// the page, so in production the wait is already over by the time of the click.
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  return {
    title: project?.name,
    description: project?.summary,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
