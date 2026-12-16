import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
            <p className="font-display text-7xl font-extrabold text-tomato">404</p>
            <h1 className="mt-2 font-display text-2xl font-bold text-crust">This page got burned</h1>
            <p className="mt-2 text-crust/70">The page you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/" className="mt-6 rounded-full bg-tomato px-6 py-3 font-semibold text-cream">Back to Home</Link>
        </main>
    );
}