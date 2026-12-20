"use client";

import PageTitle from "@/components/PageTitle";
import VendorOrders from "@/components/VendorOrders";
import { authClient } from "@/lib/auth-client";

export default function VendorOrdersPage() {
  const { data: session } = authClient.useSession();

  return (
    <>
      <PageTitle>Customer Orders</PageTitle>
      <p className="mt-1 text-sm text-crust/70">Accept or reject incoming orders. Each pending order can be decided once.</p>
      {session?.user && <VendorOrders user={session.user} />}
    </>
  );
}