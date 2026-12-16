import MenuBrowser from "@/components/MenuBrowser";

export default async function MenuPage({ searchParams }) {
    const { category = "" } = await searchParams;

    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="mb-8 font-display text-4xl font-extrabold text-crust">Browse Menu</h1>
            <MenuBrowser initialCategory={category} />
        </section>
    );
}