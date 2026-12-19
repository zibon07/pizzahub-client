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