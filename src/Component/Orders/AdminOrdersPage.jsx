import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiRefreshCw, FiAlertCircle, FiSearch, FiPackage, FiMail, FiMapPin, FiChevronDown } from "react-icons/fi";

import { fetchAllOrders, setOrderStatus, STATUS_LABELS } from "../../Features/orders";
import { StatusBadge, OrderProgress, OrderItems, rupees, orderDate } from "./OrderParts";

const FILTERS = ["all", "placed", "shipped", "delivered", "cancelled"];

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setOrders(await fetchAllOrders());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const changeStatus = async (order, status) => {
    if (status === order.status) return;
    try {
      const saved = await setOrderStatus(order.id, status);
      setOrders((list) => list.map((o) => (o.id === order.id ? saved : o)));
    } catch (err) {
      setError(err.message);
    }
  };

  const counts = useMemo(() => {
    const c = Object.fromEntries(FILTERS.map((f) => [f, 0]));
    orders.forEach((o) => { c.all++; c[o.status] = (c[o.status] || 0) + 1; });
    return c;
  }, [orders]);

  const revenue = orders.filter((o) => o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) =>
      (filter === "all" || o.status === filter) &&
      (!q || [o.number, o.customer?.name, o.customer?.email, ...o.items.map((i) => `${i.brand} ${i.series}`)]
        .some((v) => v && v.toLowerCase().includes(q)))
    );
  }, [orders, filter, query]);

  return (
    <div className="ordPage wide">
      <div className="ordHead">
        <div>
          <nav className="ordCrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Admin</span> <span>/</span> <span>Orders</span>
          </nav>
          <h1>Orders</h1>
          <p>
            <Link to="/Admin/Messages" className="ordSwitch">Customer messages →</Link>
          </p>
        </div>
        <button className="ordBtn" onClick={load} disabled={loading}>
          <FiRefreshCw className={loading ? "ordSpin" : ""} /> Refresh
        </button>
      </div>

      <ul className="ordStats">
        <li><strong>{counts.all}</strong><span>Total orders</span></li>
        <li><strong>{counts.placed}</strong><span>To ship</span></li>
        <li><strong>{counts.shipped}</strong><span>On the way</span></li>
        <li><strong>{rupees(revenue)}</strong><span>Revenue (excl. cancelled)</span></li>
      </ul>

      <div className="ordToolbar">
        <div className="ordTabs" role="tablist" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>
              {f === "all" ? "All" : STATUS_LABELS[f]} <small>{counts[f]}</small>
            </button>
          ))}
        </div>
        <label className="ordSearch">
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            placeholder="Order #, customer or product"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search orders"
          />
        </label>
      </div>

      {error && <p className="ordError" role="alert"><FiAlertCircle /> {error}</p>}

      {loading && orders.length === 0 ? (
        <div className="ordEmpty"><FiRefreshCw className="ordSpin" /><p>Loading orders…</p></div>
      ) : shown.length === 0 ? (
        <div className="ordEmpty">
          <FiPackage />
          <h2>{orders.length ? "No orders match" : "No orders yet"}</h2>
          <p>{orders.length ? "Try another status or search." : "Orders placed from the cart will appear here."}</p>
        </div>
      ) : (
        <ul className="ordList">
          {shown.map((order) => (
            <li key={order.id} className="ordCard">
              <div className="ordCardHead">
                <div>
                  <strong>Order #{order.number}</strong>
                  <span>
                    {orderDate(order.createdAt)} · {order.customer?.name || "Customer"} · {order.itemCount} {order.itemCount === 1 ? "item" : "items"} · {rupees(order.total)}
                  </span>
                </div>
                <div className="ordAdminStatus">
                  <StatusBadge status={order.status} />
                  <label className="ordSelect">
                    <select value={order.status} onChange={(e) => changeStatus(order, e.target.value)} aria-label={`Status of order ${order.number}`}>
                      {Object.entries(STATUS_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                    </select>
                    <FiChevronDown aria-hidden="true" />
                  </label>
                </div>
              </div>

              <button className="ordToggle" onClick={() => setOpen(open === order.id ? null : order.id)} aria-expanded={open === order.id}>
                {open === order.id ? "Hide details" : "Show details"} <FiChevronDown />
              </button>

              {open === order.id && (
                <>
                  <OrderProgress order={order} />
                  <OrderItems items={order.items} />
                  <div className="ordCardFoot">
                    <div className="ordAddress">
                      <FiMapPin /> <span>{order.address}</span>
                    </div>
                    {order.customer?.email && (
                      <a className="ordBtn" href={`mailto:${order.customer.email}?subject=${encodeURIComponent(`Your Mob_Store order #${order.number}`)}`}>
                        <FiMail /> Email customer
                      </a>
                    )}
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminOrdersPage;
