import Link from "next/link";
import SectionHeading from "./SectionHeading";

const categories = [
  { name: "Classic Pizzas", emoji: "🍕", tint: "bg-tomato/10" },
  { name: "Vegetarian Pizzas", emoji: "🥬", tint: "bg-basil/10" },
  { name: "Meat Lovers", emoji: "🥓", tint: "bg-crust/10" },
  { name: "Specialty / Gourmet Pizzas", emoji: "✨", tint: "bg-cheese/30" },
  { name: "Sides & Appetizers", emoji: "🍟", tint: "bg-cheese/30" },
  { name: "Beverages & Desserts", emoji: "🥤", tint: "bg-tomato/10" },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading eyebrow="Explore" title="Pick your craving" subtitle="Jump straight to the kind of food you feel like." />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.name}
            href={`/menu?category=${encodeURIComponent(c.name)}`}
            className={`flex flex-col items-center gap-3 rounded-2xl p-6 text-center font-semibold text-crust transition hover:-translate-y-1 hover:shadow-lg ${c.tint}`}
          >
            <span className="text-4xl">{c.emoji}</span>
            {c.name}
          </Link>
        ))}
      </div>
    </section>
  );
}