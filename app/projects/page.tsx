import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | My site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="mt-4 space-y-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="text-xl font-semibold text-indigo-600 hover:underline"
            >
              {p.name}
            </Link>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}