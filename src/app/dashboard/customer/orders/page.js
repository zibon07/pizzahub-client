"use client";

import PageTitle from "@/components/PageTitle";
import MyOrders from "@/components/MyOrders";
import { authClient } from "@/lib/auth-client";

export default function CustomerOrdersPage() {
  const { data: session } = authClient.useSession();

  return (
    <>
      <PageTitle>My Orders</PageTitle>
      <p className="mt-1 text-sm text-crust/70">Track your orders. You can cancel while they&apos;re still pending.</p>
      {session?.user && <MyOrders user={session.user} />}
    </>
  );
}