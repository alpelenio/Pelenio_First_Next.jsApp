import Link from "next/link";

export default function NotFound() {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
            <p className="mt-2">The page you are looking for does not exist.</p>
            <Link href="/projects" className="mt-4 px-4 py-2 bg-blue-500 text-white rounded inline-block">
                Back to Projects
            </Link>
        </main>
    );
}