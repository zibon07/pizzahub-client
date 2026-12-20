"use client";

import PageTitle from "@/components/PageTitle";
import AddItemForm from "@/components/AddItemForm";
import { authClient } from "@/lib/auth-client";

export default function AddItemPage() {
  const { data: session } = authClient.useSession();

  return (
    <>
      <PageTitle>Add Menu Item</PageTitle>
      <p className="mt-1 text-sm text-crust/70">New items are reviewed by an admin before they appear on the menu.</p>
      {session?.user && <AddItemForm user={session.user} />}
    </>
  );
}