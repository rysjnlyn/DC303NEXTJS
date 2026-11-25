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
    <main className="p-8">
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
