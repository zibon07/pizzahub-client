import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireRole(role) {
  const session = await getSession();
  if (!session) redirect("/sign-in");
  const userRole = session.user.role ?? "customer";
  if (userRole !== role) redirect(`/dashboard/${userRole}`);
  return session;
}