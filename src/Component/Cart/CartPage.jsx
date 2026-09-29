import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FiMinus, FiPlus, FiTrash2, FiHeart, FiMapPin, FiShield, FiTruck, FiArrowRight, FiCheck, FiShoppingCart,
} from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { brandLabel } from "../../Data/Products/brands";
import { productUrl } from "../../Data/Products/productUrl";
import {
  removeFromCart, increaseQuantity, decreaseQuantity, clearCart, MAX_QUANTITY,
} from "../../Features/cartSlice";
import { toggleWishlist } from "../../Features/wishlistSlice";
import { createOrder } from "../../Features/orders";
import { sorters } from "../Shop/shopFiltering";
import ProductCard, { useAddToCart, CartToast } from "../ProductCard/ProductCard";
import "./CartPage.css";

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// matches the promise on the home page: free delivery over ₹10,000 (every phone in the store qualifies)
const FREE_DELIVERY_FROM = 10000;
const DELIVERY_FEE = 99;

const suggestions = [...productsData].sort(sorters.newest).slice(0, 4);

// delivery address, saved per account in this browser
const addressKey = (email) => `mobstore_address_${email}`;
const readAddress = (email) => {
  try {
    return localStorage.getItem(addressKey(email)) || "";
  } catch {
    return "";
  }
};
const saveAddress = (email, value) => {
  try {
    localStorage.setItem(addressKey(email), value);
  } catch {
    // storage unavailable — the address still applies to this order
  }
};

// shows the saved address, or a form while adding / changing it
function AddressBox({ address, onSave, highlight }) {
  const [editing, setEditing] = useState(!address);
  const [draft, setDraft] = useState(address);

  const save = (e) => {
    e.preventDefault();
    const value = draft.trim();
    if (!value) return;
    onSave(value);
    setEditing(false);
  };

  return (
    <div className={`cartAddress ${highlight ? "warn" : ""}`}>
      <div className="cartAddressHead">
        <FiMapPin />
        <span>Deliver to</span>
        {!editing && (
          <button type="button" onClick={() => { setDraft(address); setEditing(true); }}>Change</button>
        )}
      </div>
      {editing ? (
        <form onSubmit={save}>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="House no., street, city, PIN code"
            rows={3}
            aria-label="Delivery address"
          />
          <div className="cartAddressActions">
            <button type="submit" disabled={!draft.trim()}>Save address</button>
            {address && (
              <button type="button" className="ghost" onClick={() => setEditing(false)}>Cancel</button>
            )}
          </div>
        </form>
      ) : (
        <p>{address}</p>
      )}
    </div>
  );
}

function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth.currentUser);
  const wishlistIds = useSelector((state) => state.wishlist.ids);
  const [handleAdd, toast, notify] = useAddToCart();
  const [order, setOrder] = useState(null);
  const [address, setAddress] = useState(() => readAddress(user?.email));
  const [addressMissing, setAddressMissing] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [orderError, setOrderError] = useState("");

  const updateAddress = (value) => {
    setAddress(value);
    saveAddress(user?.email, value);
    setAddressMissing(false);
  };

  const delivery = cart.totalPrice >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = cart.totalPrice + delivery;

  const saveForLater = (item) => {
    if (!wishlistIds.includes(item.id)) dispatch(toggleWishlist(item.id));
    dispatch(removeFromCart(item.id));
    notify(`${item.brand} ${item.series} saved to your wishlist`);
  };

  // saves the order first; the cart is only emptied once that worked
  const placeOrder = async () => {
    if (!address) {
      setAddressMissing(true);
      document.querySelector(".cartAddress")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setPlacing(true);
    setOrderError("");
    try {
      const saved = await createOrder({ cart, user, address, delivery });
      setOrder(saved);
      dispatch(clearCart());
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setOrderError(`Your order wasn't placed: ${err.message}`);
    } finally {
      setPlacing(false);
    }
  };

  // ---------- order placed ----------
  if (order) {
    return (
      <div className="cartPage">
        <div className="cartDone">
          <span className="cartDoneIcon"><FiCheck /></span>
          <h1>Order placed!</h1>
          <p>Thanks{user?.username ? `, ${user.username}` : ""}. Your order <strong>#{order.number}</strong> is confirmed.</p>
          <dl>
            <div><dt>Items</dt><dd>{order.itemCount}</dd></div>
            <div><dt>Order total</dt><dd>{rupees(order.total)}</dd></div>
            <div><dt>Delivering to</dt><dd>{order.address}</dd></div>
          </dl>
          <div className="cartEmptyActions">
            <Link to="/Orders" className="cartBtn cartBtnPrimary">Track my order <FiArrowRight /></Link>
            <Link to="/Shop" className="cartBtn cartBtnGhost">Continue shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  // ---------- empty cart ----------
  if (cart.products.length === 0) {
    return (
      <div className="cartPage">
        <div className="cartEmpty">
          <span className="cartEmptyIcon"><FiShoppingCart /></span>
          <h1>Your cart is empty</h1>
          <p>Looks like you haven't added any phones yet.</p>
          <div className="cartEmptyActions">
            <Link to="/Shop" className="cartBtn cartBtnPrimary">Start shopping <FiArrowRight /></Link>
            {wishlistIds.length > 0 && (
              <Link to="/WhishList" className="cartBtn cartBtnGhost"><FiHeart /> View wishlist ({wishlistIds.length})</Link>
            )}
          </div>
        </div>
        <h2 className="cartSuggestTitle">New arrivals you might like</h2>
        <div className="cartSuggestGrid">
          {suggestions.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={handleAdd} />
          ))}
        </div>
        <CartToast message={toast} />
      </div>
    );
  }

  // ---------- cart with items ----------
  return (
    <div className="cartPage">
      <div className="cartHead">
        <nav className="cartCrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span>/</span> <span>Cart</span>
        </nav>
        <h1>Shopping Cart</h1>
        <p>{cart.totalQuantity} {cart.totalQuantity === 1 ? "item" : "items"} in your cart</p>
      </div>

      <div className="cartLayout">
        <section className="cartItems" aria-label="Items in your cart">
          {cart.products.map((item) => (
            <article className="cartItem" key={item.id}>
              <Link to={productUrl(item)} className="cartItemImg" tabIndex={-1} aria-hidden="true">
                <img src={item.image} alt="" />
              </Link>

              <div className="cartItemInfo">
                <p className="cartItemBrand">{brandLabel(item.brand)}</p>
                <h3><Link to={productUrl(item)}>{item.series}</Link></h3>
                <p className="cartItemMeta">
                  {item.releasedYear && <span>Released {item.releasedYear}</span>}
                  <span className="cartInStock">In stock</span>
                </p>
                <p className="cartItemUnit">{rupees(item.price)} each</p>

                <div className="cartItemLinks">
                  <button onClick={() => saveForLater(item)}><FiHeart /> Save for later</button>
                  <button className="danger" onClick={() => dispatch(removeFromCart(item.id))}><FiTrash2 /> Remove</button>
                </div>
              </div>

              <div className="cartItemSide">
                <div className="cartQty" role="group" aria-label={`Quantity of ${item.series}`}>
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    disabled={item.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    disabled={item.quantity >= MAX_QUANTITY}
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </button>
                </div>
                <strong className="cartItemTotal">{rupees(item.totalPrice)}</strong>
              </div>
            </article>
          ))}

          <div className="cartItemsFoot">
            <Link to="/Shop" className="cartContinue">← Continue shopping</Link>
            <button className="cartClear" onClick={() => dispatch(clearCart())}>Clear cart</button>
          </div>
        </section>

        <aside className="cartSummary" aria-label="Order summary">
          <h2>Order summary</h2>

          <AddressBox address={address} onSave={updateAddress} highlight={addressMissing} />
          {addressMissing && <p className="cartWarn">Add a delivery address to place your order.</p>}

          <dl className="cartTotals">
            <div>
              <dt>Subtotal ({cart.totalQuantity} {cart.totalQuantity === 1 ? "item" : "items"})</dt>
              <dd>{rupees(cart.totalPrice)}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd className={delivery === 0 ? "free" : ""}>{delivery === 0 ? "Free" : rupees(delivery)}</dd>
            </div>
            <div className="cartGrand">
              <dt>Total</dt>
              <dd>{rupees(total)}</dd>
            </div>
          </dl>

          {orderError && <p className="cartWarn" role="alert">{orderError}</p>}
          <button className="cartBtn cartBtnPrimary cartPlace" onClick={placeOrder} disabled={placing}>
            {placing ? "Placing order…" : <>Place order <FiArrowRight /></>}
          </button>

          <ul className="cartPerks">
            <li><FiTruck /> Free delivery on orders over {rupees(FREE_DELIVERY_FROM)}</li>
            <li><FiShield /> Secure checkout · 30-day money back</li>
          </ul>
        </aside>
      </div>

      <CartToast message={toast} />
    </div>
  );
}

export default CartPage;
