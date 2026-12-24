"use client";

import { authClient } from "@/lib/auth-client";
import { API_URL, readError } from "@/lib/api";

let cached = { token: null, exp: 0 };

// call this whenever the signed-in user changes (sign in, sign up, sign out)
export function resetToken() {
    cached = { token: null, exp: 0 };
}

const decodePayload = (token) => JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));

async function getToken() {
    if (cached.token && Date.now() < cached.exp - 30_000) return cached.token; // reuse until 30s before it expires

    const { data, error } = await authClient.token();
    if (error || !data?.token) throw new Error("Please sign in again");

    cached = { token: data.token, exp: decodePayload(data.token).exp * 1000 };
    return cached.token;
}

export async function authFetch(path, options = {}) {
    const send = async () =>
        fetch(`${API_URL}${path}`, {
            cache: "no-store",
            ...options,
            headers: { ...options.headers, Authorization: `Bearer ${await getToken()}` },
        });

    let res = await send();
    if (res.status === 401) {
        resetToken(); // the token may have just expired, so ask for a fresh one and try once more
        res = await send();
    }
    return res;
}

const sendJson = (method, body) => ({
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
});

async function request(path, options, fallback) {
    const res = await authFetch(path, options);
    if (!res.ok) throw new Error(await readError(res, fallback));
    return res.json().catch(() => ({}));
}

// vendor: menu items
export const getVendorItems = (options = {}) => request("/vendor/menu-items", options, "Failed to load your items");
export const getVendorItem = (id) => request(`/vendor/menu-items/${id}`, {}, "Failed to load item");
export const createItem = (payload) => request("/menu-items", sendJson("POST", payload), "Failed to add item");
export const updateItem = (id, payload) => request(`/menu-items/${id}`, sendJson("PUT", payload), "Failed to update item");
export const deleteItem = (id) => request(`/menu-items/${id}`, { method: "DELETE" }, "Failed to delete item");
export const setItemAvailability = (id, active) =>
    request(`/menu-items/${id}/availability`, sendJson("PATCH", { active }), "Failed to update availability");

// vendor: orders
export const getVendorOrders = (options = {}) => request("/vendor/orders", options, "Failed to load orders");
export const setOrderStatus = (id, status) =>
    request(`/orders/${id}/status`, sendJson("PATCH", { status }), "Failed to update order");

// customer: orders
export const createOrder = (payload) => request("/orders", sendJson("POST", payload), "Failed to place order");
export const getCustomerOrders = (options = {}) => request("/customer/orders", options, "Failed to load your orders");
export const cancelOrder = (id) => request(`/orders/${id}/cancel`, { method: "PATCH" }, "Failed to cancel order");

// admin
export function getAdminItems(status, options = {}) {
    const query = status && status !== "all" ? `?status=${status}` : "";
    return request(`/admin/menu-items${query}`, options, "Failed to load items");
}
export const setItemStatus = (id, status) =>
    request(`/menu-items/${id}/status`, sendJson("PATCH", { status }), "Failed to update item");

export function getAdminUsers(params = {}, options = {}) {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value)).toString();
    return request(`/admin/users${query ? `?${query}` : ""}`, options, "Failed to load users");
}
export const setUserBlocked = (id, blocked) =>
    request(`/admin/users/${id}/block`, sendJson("PATCH", { blocked }), "Failed to update user");

// dashboard overviews
export const getAuthedOverview = (path, options = {}) => request(path, options, "Failed to load overview");



// subscription
export const getSubscription = () => request("/vendor/subscription", {}, "Failed to load your plan");
export const startCheckout = () => request("/billing/checkout", { method: "POST" }, "Couldn't start checkout");
export const cancelSubscription = () => request("/billing/cancel", { method: "POST" }, "Couldn't cancel");
export const getTransactions = (options = {}) => request("/admin/transactions", options, "Failed to load transactions");