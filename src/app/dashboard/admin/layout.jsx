import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { requireRole } from "@/lib/session";

export default async function AdminLayout({ children }) {
  await requireRole("admin");
  return children;
}