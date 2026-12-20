import PageTitle from "@/components/PageTitle";
import AdminMenuItems from "@/components/AdminMenuItems";

export default function ManageMenuItemsPage() {
  return (
    <>
      <PageTitle>Manage Menu Items</PageTitle>
      <p className="mt-1 text-sm text-crust/70">Approve items to put them on the public menu.</p>
      <AdminMenuItems />
    </>
  );
}