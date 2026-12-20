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


// Vendor functions

// Get all menu items for a specific vendor

async function readError(res, fallback) {
    const data = await res.json().catch(() => ({}));
    return data.message || fallback;
}

export async function getVendorItems(vendorId, options = {}) {
    const res = await fetch(`${API_URL}/vendor/menu-items?vendorId=${encodeURIComponent(vendorId)}`, { cache: "no-store", ...options });
    if (!res.ok) throw new Error(await readError(res, "Failed to load your items"));
    return res.json();
}

// Update the availability of a menu item (active or inactive) for a specific vendor

export async function setItemAvailability(id, vendorId, active) {
    const res = await fetch(`${API_URL}/menu-items/${id}/availability`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vendorId, active }),
    });
    if (!res.ok) throw new Error(await readError(res, "Failed to update availability"));
    return res.json();
}

// Delete a menu item for a specific vendor

export async function deleteItem(id, vendorId) {
    const res = await fetch(`${API_URL}/menu-items/${id}?vendorId=${encodeURIComponent(vendorId)}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await readError(res, "Failed to delete item"));
}


// Get a specific menu item for a specific vendor

export async function getVendorItem(id, vendorId) {
    const res = await fetch(`${API_URL}/vendor/menu-items/${id}?vendorId=${encodeURIComponent(vendorId)}`, { cache: "no-store" });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(await readError(res, "Failed to load item"));
    return res.json();
}

// Create a new menu item for a specific vendor

export async function createItem(payload) {
    const res = await fetch(`${API_URL}/menu-items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(await readError(res, "Failed to add item"));
}

// Update an existing menu item for a specific vendor
export async function updateItem(id, payload) {
    const res = await fetch(`${API_URL}/menu-items/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(await readError(res, "Failed to update item"));
}

// Order functions

// Create a new order

export async function createOrder(payload) {
    const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(await readError(res, "Failed to place order"));
}

// Get all orders for a specific customer

export async function getCustomerOrders(customerId, options = {}) {
    const res = await fetch(`${API_URL}/customer/orders?customerId=${encodeURIComponent(customerId)}`, { cache: "no-store", ...options });
    if (!res.ok) throw new Error(await readError(res, "Failed to load your orders"));
    return res.json();
}

export async function cancelOrder(id, customerId) {
    const res = await fetch(`${API_URL}/orders/${id}/cancel`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId }),
    });
    if (!res.ok) throw new Error(await readError(res, "Failed to cancel order"));
}

// Vendor order functions

export async function getVendorOrders(vendorId, options = {}) {
    const res = await fetch(`${API_URL}/vendor/orders?vendorId=${encodeURIComponent(vendorId)}`, { cache: "no-store", ...options });
    if (!res.ok) throw new Error(await readError(res, "Failed to load orders"));
    return res.json();
}


// Update the status of an order (pending, preparing, ready, completed, cancelled) for a specific vendor

export async function setOrderStatus(id, vendorId, status) {
    const res = await fetch(`${API_URL}/orders/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vendorId, status }),
    });
    if (!res.ok) throw new Error(await readError(res, "Failed to update order"));
    return res.json();
}

// Admin user management functions

export async function getAdminUsers(params = {}, options = {}) {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value)).toString();
  const res = await fetch(`${API_URL}/admin/users${query ? `?${query}` : ""}`, { cache: "no-store", ...options });
  if (!res.ok) throw new Error(await readError(res, "Failed to load users"));
  return res.json();
}

// Set the blocked status of a user (true or false) for admin management

export async function setUserBlocked(id, blocked) {
  const res = await fetch(`${API_URL}/admin/users/${id}/block`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ blocked }),
  });
  if (!res.ok) throw new Error(await readError(res, "Failed to update user"));
  return res.json();
}



// Get an overview of orders and users for admin dashboard
export async function getOverview(path, params = {}, options = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}${path}${query ? `?${query}` : ""}`, { cache: "no-store", ...options });
  if (!res.ok) throw new Error(await readError(res, "Failed to load overview"));
  return res.json();
}