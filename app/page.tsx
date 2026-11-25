// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Hello, my name is Jonalyn Reyes</h1>
      <p className="mt-4 text-lg leading-relaxed">
        Welcome to my first Next.js app. I am a 3rd year BSIT student learning web
        development, and this site will show the projects I build.
      </p>
      <Link href="/projects" className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        See my projects
      </Link>
    </main>
  );
}
