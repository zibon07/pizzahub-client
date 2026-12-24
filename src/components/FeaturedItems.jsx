import Link from "next/link";
import { getFeaturedItems } from "@/lib/api";
import MenuCard from "./MenuCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default async function FeaturedItems() {
    let items = [];
    let failed = false;

    try {
        items = (await getFeaturedItems()).slice(0, 6);
    } catch {
        failed = true;
    }

    return (
        <section className="mx-auto max-w-6xl px-4 py-16">
            <SectionHeading eyebrow="Fresh picks" title="Featured Items" subtitle="A few favorites from local pizzerias." />

            {failed ? (
                <p className="text-center text-crust/70">We couldn&apos;t load the menu right now. Please try again shortly.</p>
            ) : items.length === 0 ? (
                <p className="text-center text-crust/70">No items on the menu yet. Check back soon.</p>
            ) : (
                <>
                    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
                        {items.map((item, i) => (
                            <Reveal key={item._id} delay={i * 0.05}>
                                <MenuCard item={item} />
                            </Reveal>
                        ))}
                    </div>
                    <div className="mt-10 text-center">
                        <Link href="/menu" className="inline-block rounded-full border border-crust/20 px-6 py-3 text-sm font-semibold transition hover:border-tomato hover:text-tomato">
                            View full menu
                        </Link>
                    </div>
                </>
            )}
        </section>
    );
}