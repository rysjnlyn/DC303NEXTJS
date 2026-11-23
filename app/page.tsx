// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Hello, my name is Jonalyn Reyes</h1>
      <p className="mt-2">
        Welcome to my first Next.js app. I am a 3rd year BSIT student learning web
        development, and this site will show the projects I build.
      </p>
      <Link href="/projects" className="mt-4 inline-block underline">
        See my projects
      </Link>
    </main>
  );
}
