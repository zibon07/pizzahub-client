import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import OrderPanel from "@/components/OrderPanel";
import { getMenuItem } from "@/lib/api";
import { getSession } from "@/lib/session";

export default async function ItemDetailsPage({ params }) {
  const { id } = await params;

  const session = await getSession();
  if (!session) redirect(`/sign-in?next=${encodeURIComponent(`/menu/${id}`)}`);
  if (session.user.isBlocked) redirect("/blocked");
  const role = session.user.role ?? "customer";

  const item = await getMenuItem(id);
  if (!item) notFound();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/menu" className="text-sm font-semibold text-tomato hover:underline">
        ← Back to menu
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ImageGallery images={item.images ?? []} alt={item.itemName} />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <span className="rounded-full bg-basil/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-basil">
            {item.category}
          </span>
          {item.isPremium && (
            <span className="ml-2 rounded-full bg-cheese px-3 py-1 text-xs font-bold text-crust">★ Premium</span>
          )}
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

          {role === "customer" ? (
            <OrderPanel itemId={item._id} />
          ) : (
            <p className="mt-8 rounded-xl bg-crust/5 p-4 text-sm text-crust/70">
              Only customers can place orders. You&apos;re signed in as a {role}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}