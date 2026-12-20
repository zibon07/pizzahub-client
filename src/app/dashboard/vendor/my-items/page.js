"use client";

import PageTitle from "@/components/PageTitle";
import MyMenuItems from "@/components/MyMenuItems";
import { authClient } from "@/lib/auth-client";

export default function MyItemsPage() {
  const { data: session } = authClient.useSession();

  return (
    <>
      <PageTitle>My Menu Items</PageTitle>
      <p className="mt-1 text-sm text-crust/70">Your items and their approval status.</p>
      {session?.user && <MyMenuItems user={session.user} />}
    </>
  );
}