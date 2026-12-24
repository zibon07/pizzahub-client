export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function readError(res, fallback) {
    const data = await res.json().catch(() => ({}));
    return data.message || fallback;
}

export async function getMenuItems(params = {}, options = {}) {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value)).toString();

    const res = await fetch(`${API_URL}/menu-items${query ? `?${query}` : ""}`, { cache: "no-store", ...options });
    if (!res.ok) throw new Error("Failed to load menu items");
    return res.json();
}

export async function getMenuItem(id) {
    const res = await fetch(`${API_URL}/menu-items/${id}`, { cache: "no-store" });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to load item");
    return res.json();
}


export async function getFeaturedItems() {
    const res = await fetch(`${API_URL}/featured-items`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load featured items");
    return res.json();
}