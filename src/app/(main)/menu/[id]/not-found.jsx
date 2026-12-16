import Link from "next/link";

export default function NotFound() {
    return (
        <section className="mx-auto max-w-xl px-4 py-24 text-center">
            <h1 className="font-display text-3xl font-extrabold text-crust">This pizza isn&apos;t on the menu</h1>
            <p className="mt-3 text-crust/70">The item may have been removed, or the link is wrong.</p>
            <Link href="/menu" className="mt-6 inline-block rounded-full bg-tomato px-6 py-3 font-semibold text-cream">
                Back to Browse Menu
            </Link>
        </section>
    );
}