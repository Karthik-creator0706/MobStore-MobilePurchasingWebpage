import { request, postJson, patchJson } from "../App/api";

// Orders are stored in the in-browser database (App/api.js).
// Status flow: placed → shipped → delivered, or cancelled (by the customer before shipping, or by an admin).

export const ORDER_STEPS = ["placed", "shipped", "delivered"];

export const STATUS_LABELS = {
    placed: "Placed",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
};

export const canCancel = (order) => order.status === "placed";

const newOrderNumber = () => `MOB${Date.now().toString(36).toUpperCase().slice(-6)}`;

export const createOrder = ({ cart, user, address, delivery }) =>
    postJson("/orders", {
        number: newOrderNumber(),
        userId: user?.id ?? null,
        customer: { name: user?.username || "", email: user?.email || "" },
        items: cart.products.map(({ id, brand, series, price, quantity }) => ({ id, brand, series, price, quantity })),
        itemCount: cart.totalQuantity,
        subtotal: cart.totalPrice,
        delivery,
        total: cart.totalPrice + delivery,
        address,
        status: "placed",
        createdAt: new Date().toISOString(),
    });

export const fetchMyOrders = (user) =>
    request(`/orders?customer.email=${encodeURIComponent(user.email)}&_sort=createdAt&_order=desc`);

export const fetchAllOrders = () => request("/orders?_sort=createdAt&_order=desc");

export const setOrderStatus = (id, status) =>
    patchJson(`/orders/${id}`, { status, [`${status}At`]: new Date().toISOString() });
