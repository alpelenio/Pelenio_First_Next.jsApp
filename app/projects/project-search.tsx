"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matchingProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <div className="mt-4">
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search projects"
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />

      {matchingProjects.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {matchingProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="text-xl font-semibold text-indigo-600 hover:underline"
              >
                {project.name}
              </Link>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-slate-600">No projects found.</p>
      )}
    </div>
  );
}
