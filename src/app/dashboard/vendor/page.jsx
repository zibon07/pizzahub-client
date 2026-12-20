"use client";

import PageTitle from "@/components/PageTitle";
import VendorOverview from "@/components/VendorOverview";
import { authClient } from "@/lib/auth-client";

export default function VendorDashboardPage() {
  const { data: session } = authClient.useSession();

  return (
    <>
      <PageTitle>Vendor Overview</PageTitle>
      {session?.user && <VendorOverview user={session.user} />}
    </>
  );
}