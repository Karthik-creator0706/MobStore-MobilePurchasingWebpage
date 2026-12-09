import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { BsCart2 } from "react-icons/bs";
import { FiCheckCircle, FiHeart, FiColumns } from "react-icons/fi";
import { brandLabel } from "../../Data/Products/brands";
import { productUrl } from "../../Data/Products/productUrl";
import { addToCart } from "../../Features/cartSlice";
import { toggleWishlist } from "../../Features/wishlistSlice";
import { toggleCompare } from "../../Features/compareSlice";
import { usePointerTilt } from "../../fx";
import "./ProductCard.css";

// Product card shared by the shop, search, wishlist and Top Products on the home page
function ProductCard({ product, onAdd }) {
  const dispatch = useDispatch();
  const saved = useSelector((state) => state.wishlist.ids.includes(product.id));
  const comparing = useSelector((state) => state.compare.ids.includes(product.id));
  const tilt = usePointerTilt(5);
  const name = `${product.brand} ${product.series}`;
  return (
    <article className="productCard" {...tilt}>
      <div className="productCardMedia">
        <Link to={productUrl(product)} className="productCardImgLink" tabIndex={-1} aria-hidden="true">
          <img src={product.image} alt="" loading="lazy" />
        </Link>
        <span>{product.releasedYear}</span>
        <button
          className={`productCardWish ${saved ? "saved" : ""}`}
          onClick={() => dispatch(toggleWishlist(product.id))}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
          title={saved ? "Remove from wishlist" : "Save to wishlist"}
        >
          <FiHeart />
        </button>
        <button
          className={`productCardCompare ${comparing ? "on" : ""}`}
          onClick={() => dispatch(toggleCompare(product.id))}
          aria-pressed={comparing}
          aria-label={comparing ? `Remove ${name} from compare` : `Add ${name} to compare`}
          title={comparing ? "Remove from compare" : "Add to compare"}
        >
          <FiColumns />
        </button>
      </div>
      <div className="productCardBody">
        <p className="productCardBrand">{brandLabel(product.brand)}</p>
        <h3><Link to={productUrl(product)} aria-label={name}>{product.series}</Link></h3>
        <p className="productCardReview">★★★★★ <span>{product.review}</span></p>
        <div className="productCardFoot">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <button onClick={() => onAdd(product)} aria-label={`Add ${name} to cart`}>
            <BsCart2 /> Add
          </button>
        </div>
      </div>
    </article>
  );
}

// adds to the cart and shows a short "added" message; render <CartToast message={toast} /> once per page.
// The third value shows any other message in the same toast.
export function useAddToCart() {
  const dispatch = useDispatch();
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const notify = useCallback((message) => {
    setToast(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const add = useCallback((product) => {
    dispatch(addToCart(product));
    notify(`${product.brand} ${product.series} added to cart`);
  }, [dispatch, notify]);

  return [add, toast, notify];
}

export function CartToast({ message }) {
  if (!message) return null;
  return (
    <div className="cartToast" role="status">
      <FiCheckCircle /> {message}
    </div>
  );
}

export default ProductCard;
