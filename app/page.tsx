import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-3">Hello, my name is Jonalyn Reyes</h1>
      <p className="mb-6 max-w-xl">
        I am a student learning web development. This site shows who I am and
        what I have built so far.
      </p>
      <Link
        href="/projects"
        className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        See my projects
      </Link>
    </main>
  );
}