import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = { title: "Projects | Jonalyn Reyes" };

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="mt-6 space-y-4">
        {projects.map((project) => (
          <li key={project.slug} className="rounded-lg border border-gray-300 p-4">
            <Link
              href={`/projects/${project.slug}`}
              className="text-xl font-semibold text-blue-600 underline"
            >
              {project.name}
            </Link>
            <p className="mt-1">{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
