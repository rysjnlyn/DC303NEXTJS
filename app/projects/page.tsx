// app/projects/page.tsx
export const metadata = { title: "Projects | Jonalyn Reyes" };

const projects = [
  {
    id: 1,
    name: "Personal Site",
    description: "A multi-page site built with Next.js, Tailwind CSS and the App Router.",
  },
  {
    id: 2,
    name: "Student Registration Form",
    description: "An HTML, CSS and JavaScript form with client-side validation.",
  },
  {
    id: 3,
    name: "Appointments and Patients CRUD",
    description: "A Laravel app for managing appointments and patients with resource controllers.",
  },
  {
    id: 4,
    name: "Vue CRUD App",
    description: "A Vue app that creates, reads, updates and deletes records for my own topic.",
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
