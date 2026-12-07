import { projects } from "@/lib/projects";
import Link from "next/link";
import { notFound } from "next/navigation";
import FavoriteButton from "./favorite-button";


export const instant = false;

export default async function ProjectPage ({
    params,
}: PageProps<"/projects/[slug]">) {
    const {slug} = await params;

    await new Promise((resolve) => setTimeout(resolve, 5000));
    
    if (slug === "broken" || slug === "error") {
        throw new Error("Demo error: This project failed to load. Please try again.");
    };

    const project = projects.find((project) => project.slug === slug);

    if  (!project) {
        notFound();
    }
    
    return(
        <main className="p-8">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">{project?.name}</h1>
                    <p className="mt-2">{project?.description}</p>
                </div>
                <FavoriteButton />
            </div>
            <Link href="/projects" className="text-blue-500 underline">
                Back to Projects
            </Link>
        </main>
    )
}