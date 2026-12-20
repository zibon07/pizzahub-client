export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getMenuItems(params = {}, options = {}) {
    const query = new URLSearchParams(
        Object.entries(params).filter(([, value]) => value)
    ).toString();

    const res = await fetch(`${API_URL}/menu-items${query ? `?${query}` : ""}`, {
        cache: "no-store",
        ...options,
    });
    if (!res.ok) throw new Error("Failed to load menu items");
    return res.json();
}


export async function getMenuItem(id) {
    const res = await fetch(`${API_URL}/menu-items/${id}`, { cache: "no-store" });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to load item");
    return res.json();
}

// Admin functions

// get all items for admin view, optionally filtered by status (pending, approved, rejected)

export async function getAdminItems(status, options = {}) {
  const query = status && status !== "all" ? `?status=${status}` : "";
  const res = await fetch(`${API_URL}/admin/menu-items${query}`, { cache: "no-store", ...options });
  if (!res.ok) throw new Error("Failed to load items");
  return res.json();
}


// Update the status of a menu item (pending, approved, rejected)

export async function setItemStatus(id, status) {
  const res = await fetch(`${API_URL}/menu-items/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Failed to update item");
  }
}