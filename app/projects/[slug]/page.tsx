import Link from "next/link";
import { notFound } from "next/navigation";
import FavoriteButton from "../favorite-button";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  return {
    title: project
      ? `${project.name} | Jonalyn Reyes`
      : "Project not found | Jonalyn Reyes",
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <Link href="/projects" className="text-sm underline">
        Back to projects
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{project.name}</h1>
      <p className="mt-4">{project.description}</p>
      <div className="mt-6">
        <FavoriteButton />
      </div>
    </main>
  );
}
