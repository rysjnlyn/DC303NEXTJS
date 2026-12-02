export const metadata = { title: "Projects | Jonalyn Reyes" };

const projects = [
  {
    id: 1,
    name: "ClearTrack: Online Student Clearance System",
    description: "A web that replaces the traditional clearance system for a more convenient and smooth process.",
  },
  {
    id: 2,
    name: "Water Supply Reporting and Monitoring System",
    description: "A web and mobile-friendly platform where residents can quickly report water supply problems in their area.",
  },
  {
    id: 3,
    name: "Personal Portfolio",
    description: "A web that contains most of my information and qualifications for this field.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="mt-6 space-y-4">
        {projects.map((project) => (
          <li key={project.id} className="rounded-lg border border-gray-300 p-4">
            <h2 className="text-xl font-semibold text-blue-600">{project.name}</h2>
            <p className="mt-1">{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}