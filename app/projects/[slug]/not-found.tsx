import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Project not found</h1>
      <p className="mt-2">
        Sorry, I could not find that project. Check the list of my projects
        and try again.
      </p>
      <Link href="/projects" className="mt-4 mr-4 inline-block underline">
        See all projects
      </Link>
      <Link href="/" className="mt-4 inline-block underline">
        Back home
      </Link>
    </main>
  );
}
