"use client";

export default function Error({error, retry}: {error: Error, retry: () => void}) {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold">Error</h1>
            <p className="mt-2 text-red-500">{error.message}</p>
            <button onClick={retry} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
                Retry
            </button>
        </main>
    );
}