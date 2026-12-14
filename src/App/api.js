// A small json-server–style database that lives in this browser's localStorage,
// so the site works on any static host with no backend.
// Supports the calls the app makes: GET /orders?_sort=createdAt&_order=desc, GET /subscribers?email=…,
// GET/POST /collection, PATCH/DELETE /collection/:id.
// Each visitor has their own copy of the data.

const DB_KEY = "mobstore_db";

const seed = () => ({
    orders: [],
    messages: [],
    subscribers: [],
});

// Saved data can be damaged (old versions, browser tools). Unreadable records are
// dropped and missing details filled in, so one bad record can't break a page.
const records = (list) => (Array.isArray(list) ? list.filter((r) => r && typeof r === "object") : []);
const text = (value) => (value == null ? "" : String(value));
const amount = (value) => Number(value) || 0;

const cleanOrder = (order) => ({
    ...order,
    number: text(order.number || order.id),
    status: text(order.status) || "placed",
    items: records(order.items),
    itemCount: amount(order.itemCount),
    delivery: amount(order.delivery),
    total: amount(order.total),
});

const cleanMessage = (message) => ({
    ...message,
    name: text(message.name),
    email: text(message.email),
    phone: text(message.phone),
    message: text(message.message),
});

const readDb = () => {
    try {
        const db = JSON.parse(localStorage.getItem(DB_KEY));
        if (db && typeof db === "object") {
            return {
                orders: records(db.orders).map(cleanOrder),
                messages: records(db.messages).map(cleanMessage),
                subscribers: records(db.subscribers),
            };
        }
    } catch {
        // missing or broken — start fresh
    }
    return seed();
};

const writeDb = (db) => {
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch {
        throw new Error("Your browser blocked saving data. Allow site storage and try again.");
    }
};

// "customer.email" → record.customer.email
const valueAt = (record, path) => path.split(".").reduce((v, key) => (v == null ? v : v[key]), record);

const nextId = (list) => list.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1;

const copy = (value) => JSON.parse(JSON.stringify(value));

export const request = async (path, options = {}) => {
    const method = (options.method || "GET").toUpperCase();
    const url = new URL(path, "http://local");
    const [collection, rawId] = url.pathname.split("/").filter(Boolean);
    const db = readDb();
    const list = db[collection];
    if (!Array.isArray(list)) throw new Error(`Unknown data: ${collection}`);

    const id = rawId === undefined ? undefined : Number(rawId);
    const index = id === undefined ? -1 : list.findIndex((r) => r.id === id);
    const body = options.body ? JSON.parse(options.body) : {};

    if (method === "GET" && id === undefined) {
        let result = list;
        let sortKey = null;
        let desc = false;
        url.searchParams.forEach((value, key) => {
            if (key === "_sort") sortKey = value;
            else if (key === "_order") desc = value === "desc";
            else result = result.filter((r) => String(valueAt(r, key)) === value);
        });
        if (sortKey) {
            result = [...result].sort((a, b) => {
                const x = valueAt(a, sortKey);
                const y = valueAt(b, sortKey);
                return (x > y ? 1 : x < y ? -1 : 0) * (desc ? -1 : 1);
            });
        }
        return copy(result);
    }

    if (method === "POST") {
        const record = { ...body, id: nextId(list) };
        list.push(record);
        writeDb(db);
        return copy(record);
    }

    if (index === -1) throw new Error("Not found (404)");

    if (method === "GET") return copy(list[index]);

    if (method === "PATCH") {
        list[index] = { ...list[index], ...body, id };
        writeDb(db);
        return copy(list[index]);
    }

    if (method === "DELETE") {
        list.splice(index, 1);
        writeDb(db);
        return {};
    }

    throw new Error(`Unsupported request: ${method} ${path}`);
}

const sendJson = (method) => (path, data) =>
    request(path, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

export const postJson = sendJson("POST");
export const patchJson = sendJson("PATCH");
export const deleteJson = (path) => request(path, { method: "DELETE" });
