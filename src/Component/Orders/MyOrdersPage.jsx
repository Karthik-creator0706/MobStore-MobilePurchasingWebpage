import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiPackage, FiRefreshCw, FiAlertCircle, FiArrowRight, FiMapPin, FiRotateCcw } from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { addToCart } from "../../Features/cartSlice";
import { fetchMyOrders, setOrderStatus, canCancel } from "../../Features/orders";
import { StatusBadge, OrderProgress, OrderItems, rupees, orderDate } from "./OrderParts";

function MyOrdersPage() {
  const user = useSelector((state) => state.auth.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirmCancel, setConfirmCancel] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setOrders(await fetchMyOrders(user));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const cancel = async (order) => {
    try {
      const saved = await setOrderStatus(order.id, "cancelled");
      setOrders((list) => list.map((o) => (o.id === order.id ? saved : o)));
    } catch (err) {
      setError(err.message);
    }
    setConfirmCancel(null);
  };

  // adds every phone of an old order to the cart (skips phones no longer sold)
  const buyAgain = (order) => {
    order.items.forEach((item) => {
      const product = productsData.find((p) => p.id === item.id);
      if (product) dispatch(addToCart(product, item.quantity));
    });
    navigate("/Cart");
  };

  return (
    <div className="ordPage">
      <div className="ordHead">
        <div>
          <nav className="ordCrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>My orders</span>
          </nav>
          <h1>My orders</h1>
          <p>{orders.length > 0 ? `${orders.length} ${orders.length === 1 ? "order" : "orders"}, newest first` : "Track and manage your orders."}</p>
        </div>
        <button className="ordBtn" onClick={load} disabled={loading}>
          <FiRefreshCw className={loading ? "ordSpin" : ""} /> Refresh
        </button>
      </div>

      {error && <p className="ordError" role="alert"><FiAlertCircle /> {error}</p>}

      {loading && orders.length === 0 ? (
        <div className="ordEmpty"><FiRefreshCw className="ordSpin" /><p>Loading your orders…</p></div>
      ) : orders.length === 0 && !error ? (
        <div className="ordEmpty">
          <FiPackage />
          <h2>No orders yet</h2>
          <p>When you place an order, you can track it here.</p>
          <Link to="/Shop" className="ordBtn ordBtnPrimary">Start shopping <FiArrowRight /></Link>
        </div>
      ) : (
        <ul className="ordList">
          {orders.map((order) => (
            <li key={order.id} className="ordCard">
              <div className="ordCardHead">
                <div>
                  <strong>Order #{order.number}</strong>
                  <span>Placed on {orderDate(order.createdAt)} · {order.itemCount} {order.itemCount === 1 ? "item" : "items"}</span>
                </div>
                <StatusBadge status={order.status} />
              </div>

              <OrderProgress order={order} />
              <OrderItems items={order.items} />

              <div className="ordCardFoot">
                <div className="ordAddress"><FiMapPin /> <span>{order.address}</span></div>
                <div className="ordTotal">
                  <small>{order.delivery === 0 ? "Free delivery" : `Delivery ${rupees(order.delivery)}`}</small>
                  <strong>{rupees(order.total)}</strong>
                </div>
              </div>

              <div className="ordActions">
                <button className="ordBtn" onClick={() => buyAgain(order)}><FiRotateCcw /> Buy again</button>
                {canCancel(order) && (confirmCancel === order.id ? (
                  <span className="ordConfirm">
                    Cancel this order?
                    <button className="ordBtn ordBtnDanger" onClick={() => cancel(order)}>Yes, cancel</button>
                    <button className="ordBtn" onClick={() => setConfirmCancel(null)}>Keep it</button>
                  </span>
                ) : (
                  <button className="ordBtn ordBtnQuiet" onClick={() => setConfirmCancel(order.id)}>Cancel order</button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MyOrdersPage;
