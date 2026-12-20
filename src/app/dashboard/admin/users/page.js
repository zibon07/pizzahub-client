import PageTitle from "@/components/PageTitle";
import AdminUsers from "@/components/AdminUsers";

export default function ManageUsersPage() {
  return (
    <>
      <PageTitle>Manage Users</PageTitle>
      <p className="mt-1 text-sm text-crust/70">Search accounts and block or unblock customers and vendors.</p>
      <AdminUsers />
    </>
  );
}