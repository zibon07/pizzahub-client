import Link from "next/link";
import ItemImage from "./ItemImage";

export default function MenuCard({ item }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-crust/10 bg-white text-crust transition hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">

        <ItemImage
          src={item.images?.[0]}
          alt={item.itemName}
          sizes="(min-width: 1024px) 33vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {item.isPremium && (
          <span className="absolute left-2 top-2 rounded-full bg-cheese px-2 py-0.5 text-[10px] font-extrabold text-crust sm:text-xs">
            ★ Premium
          </span>
        )}
        <span className="absolute bottom-2 right-2 rounded-lg bg-crust/90 px-2 py-0.5 text-xs font-bold text-cream sm:bottom-3 sm:right-3 sm:px-3 sm:py-1 sm:text-sm">
          ৳{item.price}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="truncate text-[10px] font-bold uppercase tracking-wider text-tomato sm:text-xs">{item.category}</p>
        <h3 className="mt-1 line-clamp-2 font-display text-sm font-extrabold leading-snug sm:text-xl">{item.itemName}</h3>
        <p className="mt-1 truncate text-xs text-crust/70 sm:text-sm">{item.vendorName} · {item.location}</p>
        <Link
          href={`/menu/${item._id}`}
          className="mt-auto flex items-center justify-between border-t border-crust/10 pt-2 text-xs font-semibold text-tomato sm:pt-3 sm:text-sm"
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