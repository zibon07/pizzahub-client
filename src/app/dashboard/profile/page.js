"use client";

import PageTitle from "@/components/PageTitle";
import ProfileForm from "@/components/ProfileForm";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  return (
    <>
      <PageTitle>Profile Settings</PageTitle>
      {isPending ? (
        <div className="mt-6 h-80 max-w-xl animate-pulse rounded-2xl bg-crust/10" />
      ) : session?.user ? (
        <ProfileForm user={session.user} />
      ) : null}
    </>
  );
}