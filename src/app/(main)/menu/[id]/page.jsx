import Link from "next/link";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import { menuItems } from "@/data/MenuItems";

export default async function ItemDetailsPage({ params }) {
  const { id } = await params;
  const item = menuItems.find((i) => i._id === id);

  if (!item || item.status !== "approved") notFound();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/menu" className="text-sm font-semibold text-tomato hover:underline">
        ← Back to menu
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ImageGallery images={item.images} alt={item.itemName} />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <span className="rounded-full bg-basil/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-basil">
            {item.category}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-crust">{item.itemName}</h1>
          <p className="mt-2 text-3xl font-extrabold text-tomato">৳{item.price}</p>
          <p className="mt-5 leading-relaxed text-crust/80">{item.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-crust/10 bg-white p-4 text-sm">
            <div>
              <dt className="font-semibold text-crust/60">Restaurant</dt>
              <dd className="font-bold">{item.vendorName}</dd>
            </div>
            <div>
              <dt className="font-semibold text-crust/60">Location</dt>
              <dd className="font-bold">{item.location}</dd>
            </div>
          </dl>

          <button className="mt-8 w-full rounded-full bg-tomato py-3 font-semibold text-cream shadow-lg transition hover:bg-crust">
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}