import React from "react";
import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { productUrl } from "../../Data/Products/productUrl";
import { ORDER_STEPS, STATUS_LABELS } from "../../Features/orders";
import "./Orders.css";

// shared by My orders and the admin orders page

export const rupees = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

export const orderDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export function StatusBadge({ status }) {
  return <span className={`ordStatus ${status}`}>{STATUS_LABELS[status] || status}</span>;
}

// Placed → Shipped → Delivered, with the dates each step happened
export function OrderProgress({ order }) {
  if (order.status === "cancelled") {
    return <p className="ordCancelled">This order was cancelled{order.cancelledAt ? ` on ${orderDate(order.cancelledAt)}` : ""}.</p>;
  }
  const reached = ORDER_STEPS.indexOf(order.status);
  return (
    <ol className="ordSteps" aria-label={`Order status: ${STATUS_LABELS[order.status]}`}>
      {ORDER_STEPS.map((step, i) => {
        const when = step === "placed" ? order.createdAt : order[`${step}At`];
        return (
          <li key={step} className={i <= reached ? "done" : ""}>
            <span className="ordStepDot">{i <= reached && <FiCheck />}</span>
            <strong>{STATUS_LABELS[step]}</strong>
            {i <= reached && when && <small>{orderDate(when)}</small>}
          </li>
        );
      })}
    </ol>
  );
}

// the phones in an order, with pictures from the current product data
export function OrderItems({ items }) {
  return (
    <ul className="ordItems">
      {items.map((item) => {
        const product = productsData.find((p) => p.id === item.id);
        return (
          <li key={item.id}>
            <span className="ordItemImg">{product && <img src={product.image} alt="" loading="lazy" />}</span>
            <div className="ordItemText">
              {product ? (
                <Link to={productUrl(product)}>{item.brand} {item.series}</Link>
              ) : (
                <span>{item.brand} {item.series}</span>
              )}
              <small>{item.quantity} × {rupees(item.price)}</small>
            </div>
            <strong>{rupees(item.price * item.quantity)}</strong>
          </li>
        );
      })}
    </ul>
  );
}
