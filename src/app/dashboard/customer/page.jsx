"use client";

import CustomerOverview from "@/components/CustomerOverview";
import PageTitle from "@/components/PageTitle";
import { authClient } from "@/lib/auth-client";

export default function CustomerDashboardPage() {
  const { data: session } = authClient.useSession();

  return (
    <>
      <PageTitle>Customer Overview</PageTitle>
      {session?.user && <CustomerOverview user={session.user} />}
    </>
  );
}