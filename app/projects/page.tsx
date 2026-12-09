import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata: Metadata = {
  title: "Projects | My site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}