import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowRight } from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { findProduct } from "../../Data/Products/catalog";
import { addToCart } from "../../Features/cartSlice";
import { clearWishlist } from "../../Features/wishlistSlice";
import { sorters } from "../Shop/shopFiltering";
import ProductCard, { useAddToCart, CartToast } from "../ProductCard/ProductCard";
import "./WishlistPage.css";

// shown under the empty state so there is something to save straight away
const suggestions = [...productsData].sort(sorters.newest).slice(0, 4);

function WishlistPage() {
  const dispatch = useDispatch();
  const ids = useSelector((state) => state.wishlist.ids);
  const [handleAdd, toast, notify] = useAddToCart();
  const [confirmClear, setConfirmClear] = useState(false);

  // keep the saved order (newest saved first); skip ids no longer in the catalogue
  const items = useMemo(
    () => ids.map(findProduct).filter(Boolean),
    [ids]
  );
  const total = items.reduce((sum, p) => sum + p.price, 0);

  const moveAllToCart = () => {
    items.forEach((product) => dispatch(addToCart(product)));
    dispatch(clearWishlist());
    notify(`${items.length} ${items.length === 1 ? "item" : "items"} moved to your cart`);
  };

  const clearAll = () => {
    dispatch(clearWishlist());
    setConfirmClear(false);
    notify("Wishlist cleared");
  };

  return (
    <div className="wishPage">
      <div className="wishHead">
        <div>
          <nav className="wishCrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Wishlist</span>
          </nav>
          <h1>My Wishlist</h1>
          <p>
            {items.length > 0
              ? `${items.length} saved ${items.length === 1 ? "item" : "items"} · worth ₹${total.toLocaleString("en-IN")}`
              : "Save the things you love and come back to them any time."}
          </p>
        </div>

        {items.length > 0 && (
          <div className="wishActions">
            {confirmClear ? (
              <div className="wishConfirm" role="group" aria-label="Confirm clearing the wishlist">
                <span>Remove all {items.length}?</span>
                <button className="wishBtn wishBtnDanger" onClick={clearAll}>Yes, clear</button>
                <button className="wishBtn wishBtnGhost" onClick={() => setConfirmClear(false)}>Cancel</button>
              </div>
            ) : (
              <>
                <button className="wishBtn wishBtnGhost" onClick={() => setConfirmClear(true)}>
                  <FiTrash2 /> Clear
                </button>
                <button className="wishBtn wishBtnPrimary" onClick={moveAllToCart}>
                  <FiShoppingCart /> Move all to cart
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {items.length > 0 ? (
        <div className="wishGrid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={handleAdd} />
          ))}
        </div>
      ) : (
        <>
          <div className="wishEmpty">
            <span className="wishEmptyIcon"><FiHeart /></span>
            <h2>Your wishlist is empty</h2>
            <p>Tap the heart on any product to save it here.</p>
            <Link to="/Shop" className="wishBtn wishBtnPrimary">
              Browse phones <FiArrowRight />
            </Link>
          </div>

          <h2 className="wishSuggestTitle">New arrivals you might like</h2>
          <div className="wishGrid">
            {suggestions.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </div>
        </>
      )}

      <CartToast message={toast} />
    </div>
  );
}

export default WishlistPage;
