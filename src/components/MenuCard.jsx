import Image from "next/image";
import Link from "next/link";

export default function MenuCard({ item }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-crust/10 bg-white text-crust transition hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={item.images[0]} alt={item.itemName} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute bottom-3 right-3 rounded-lg bg-crust/90 px-3 py-1 text-sm font-bold text-cream">
          ৳{item.price}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-tomato">{item.category}</p>
        <h3 className="mt-1 font-display text-xl font-extrabold">{item.itemName}</h3>
        <p className="mt-1 text-sm text-crust/70">{item.vendorName} · {item.location}</p>
        <Link
          href={`/menu/${item._id}`}
          className="mt-auto flex items-center justify-between border-t border-crust/10 pt-3 text-sm font-semibold text-tomato"
          style={{ marginTop: "auto" }}
        >
          View Details
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </article>
  );
}