import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FiHeart, FiShare2, FiMinus, FiPlus, FiShoppingCart, FiZap, FiTruck, FiRotateCcw, FiShield, FiSearch,
  FiMonitor, FiCpu, FiCamera, FiBatteryCharging, FiColumns,
} from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { brandLabel, shopBrandUrl } from "../../Data/Products/brands";
import { productUrl } from "../../Data/Products/productUrl";
import { specsFor, specLabels } from "../../Data/Products/specs";
import { addToCart, MAX_QUANTITY } from "../../Features/cartSlice";
import { toggleWishlist } from "../../Features/wishlistSlice";
import { toggleCompare } from "../../Features/compareSlice";
import { sorters, YEARS } from "../Shop/shopFiltering";
import ProductCard, { useAddToCart, CartToast } from "../ProductCard/ProductCard";
import "./ProductDetail.css";

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const newestYear = Number(YEARS[0]);

// ---------- recently viewed, saved per account in this browser ----------
const recentKey = (email) => `mobstore_recent_${email || "guest"}`;
const readRecent = (email) => {
  try {
    const ids = JSON.parse(localStorage.getItem(recentKey(email)));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
};
const rememberViewed = (email, id) => {
  const ids = [id, ...readRecent(email).filter((x) => x !== id)].slice(0, 12);
  try {
    localStorage.setItem(recentKey(email), JSON.stringify(ids));
  } catch {
    // storage unavailable — nothing to remember
  }
  return ids;
};

// image that zooms towards the mouse pointer
function ZoomImage({ src, alt }) {
  const [origin, setOrigin] = useState(null);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div
      className={`pdZoom ${origin ? "zoomed" : ""}`}
      onMouseMove={onMove}
      onMouseLeave={() => setOrigin(null)}
    >
      <img src={src} alt={alt} style={origin ? { transformOrigin: origin } : undefined} />
    </div>
  );
}

function RelatedRow({ title, link, linkLabel, products, onAdd }) {
  if (!products.length) return null;
  return (
    <section className="pdRelated">
      <div className="pdRelatedHead">
        <h2>{title}</h2>
        {link && <Link to={link}>{linkLabel}</Link>}
      </div>
      <div className="pdRelatedGrid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const product = productsData.find((p) => String(p.id) === id);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const email = useSelector((state) => state.auth.currentUser?.email);
  const inCart = useSelector((state) => state.cart.products.find((i) => i.id === product?.id)?.quantity || 0);
  const saved = useSelector((state) => state.wishlist.ids.includes(product?.id));
  const comparing = useSelector((state) => state.compare.ids.includes(product?.id));
  const [handleAdd, toast, notify] = useAddToCart();
  const [quantity, setQuantity] = useState(1);
  const [recentIds, setRecentIds] = useState([]);

  const canAdd = Math.max(MAX_QUANTITY - inCart, 0);

  // /Product/8 or an outdated name in the link → switch to the proper link
  useEffect(() => {
    if (product && pathname !== productUrl(product)) navigate(productUrl(product), { replace: true });
  }, [product, pathname, navigate]);

  // new product: back to the top, reset the quantity, remember the visit, update the tab title
  useEffect(() => {
    window.scrollTo({ top: 0 });
    setQuantity(1);
    if (!product) return;
    setRecentIds(rememberViewed(email, product.id));
    const previousTitle = document.title;
    document.title = `${product.brand} ${product.series} | Mob Store`;
    return () => { document.title = previousTitle; };
  }, [product, email]);

  const related = useMemo(() => {
    if (!product) return { brand: [], price: [], recent: [] };
    const others = productsData.filter((p) => p.id !== product.id);
    return {
      brand: others.filter((p) => p.brand === product.brand).sort(sorters.newest).slice(0, 4),
      // other brands, closest in price
      price: others
        .filter((p) => p.brand !== product.brand)
        .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
        .slice(0, 4),
      recent: recentIds
        .filter((x) => x !== product.id)
        .map((x) => productsData.find((p) => p.id === x))
        .filter(Boolean)
        .slice(0, 4),
    };
  }, [product, recentIds]);

  if (!product) {
    return (
      <div className="pdPage">
        <div className="pdMissing">
          <FiSearch />
          <h1>Phone not found</h1>
          <p>This phone may have been removed, or the link is incorrect.</p>
          <Link to="/Shop" className="pdBtn pdBtnPrimary">Browse all phones</Link>
        </div>
      </div>
    );
  }

  const name = `${product.brand} ${product.series}`;

  const add = () => {
    const qty = Math.min(quantity, canAdd);
    if (qty < 1) return;
    dispatch(addToCart(product, qty));
    notify(`${qty} × ${name} added to cart`);
    setQuantity(1);
  };

  const buyNow = () => {
    const qty = Math.min(quantity, canAdd);
    if (qty > 0) dispatch(addToCart(product, qty));
    navigate("/Cart");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: name, url });
      } else {
        await navigator.clipboard.writeText(url);
        notify("Link copied to clipboard");
      }
    } catch {
      // share sheet closed or clipboard blocked — nothing to do
    }
  };

  const specs = specsFor(product.id);
  const general = [
    ["Brand", brandLabel(product.brand)],
    ["Model", product.series],
    ["Release year", product.releasedYear],
    ["Price", rupees(product.price)],
    ["Customer reviews", product.review],
  ];
  const keySpecs = specs
    ? [
        [FiMonitor, "Display", specs.display],
        [FiCpu, "Processor", specs.processor],
        [FiCamera, "Rear camera", specs.rearCamera],
        [FiBatteryCharging, "Battery", specs.battery],
      ]
    : [];

  return (
    <div className="pdPage">
      <nav className="pdCrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> <span>/</span>
        <Link to="/Shop">Shop</Link> <span>/</span>
        <Link to={shopBrandUrl(product.brand)}>{brandLabel(product.brand)}</Link> <span>/</span>
        <span aria-current="page">{product.series}</span>
      </nav>

      <div className="pdMain">
        {/* ---------- image ---------- */}
        <div className="pdGallery">
          <div className="pdBadges">
            {product.releasedYear === newestYear && <span className="pdBadgeNew">New</span>}
            <span>{product.releasedYear}</span>
          </div>
          <ZoomImage src={product.image} alt={name} />
          <p className="pdZoomHint">Hover over the image to zoom</p>
        </div>

        {/* ---------- buy box ---------- */}
        <div className="pdInfo">
          <Link to={shopBrandUrl(product.brand)} className="pdBrand">{brandLabel(product.brand)}</Link>
          <h1>{name}</h1>
          <p className="pdRating">
            <span className="pdStars" aria-hidden="true">★★★★★</span> {product.review}
          </p>

          {keySpecs.length > 0 && (
            <ul className="pdKeySpecs" aria-label="Key specs">
              {keySpecs.map(([Icon, label, value]) => (
                <li key={label}>
                  <Icon aria-hidden="true" />
                  <div>
                    <small>{label}</small>
                    <span>{value}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="pdPriceRow">
            <strong className="pdPrice">{rupees(product.price)}</strong>
            <span className="pdStock">In stock</span>
          </div>

          <div className="pdBuy">
            <div className="pdQty" role="group" aria-label="Quantity">
              <button onClick={() => setQuantity((q) => Math.max(q - 1, 1))} disabled={quantity <= 1} aria-label="Decrease quantity">
                <FiMinus />
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(q + 1, Math.max(canAdd, 1)))}
                disabled={quantity >= canAdd}
                aria-label="Increase quantity"
              >
                <FiPlus />
              </button>
            </div>
            <button className="pdBtn pdBtnDark" onClick={add} disabled={canAdd === 0}>
              <FiShoppingCart /> Add to cart
            </button>
            <button className="pdBtn pdBtnPrimary" onClick={buyNow}>
              <FiZap /> Buy now
            </button>
          </div>

          {inCart > 0 && (
            <p className="pdInCart">
              {inCart} already in your cart{canAdd === 0 ? ` (maximum ${MAX_QUANTITY})` : ""} · <Link to="/Cart">View cart</Link>
            </p>
          )}

          <div className="pdActions">
            <button className={saved ? "saved" : ""} onClick={() => dispatch(toggleWishlist(product.id))} aria-pressed={saved}>
              <FiHeart /> {saved ? "Saved to wishlist" : "Add to wishlist"}
            </button>
            <button className={comparing ? "on" : ""} onClick={() => dispatch(toggleCompare(product.id))} aria-pressed={comparing}>
              <FiColumns /> {comparing ? "Added to compare" : "Compare"}
            </button>
            <button onClick={share}>
              <FiShare2 /> Share
            </button>
          </div>

          <ul className="pdPerks">
            <li><FiTruck /><div><strong>Free delivery</strong><span>On all orders over ₹10,000</span></div></li>
            <li><FiRotateCcw /><div><strong>30-day money back</strong><span>Not happy? Return it within 30 days</span></div></li>
            <li><FiShield /><div><strong>Secure payments</strong><span>UPI, cards and net banking</span></div></li>
          </ul>
        </div>
      </div>

      {/* ---------- specifications ---------- */}
      <section className="pdDetails">
        <h2>Specifications</h2>
        <div className="pdDetailsGrid">
          <div>
            <p className="pdAbout">
              The {name} is part of {brandLabel(product.brand)}'s {product.releasedYear} line-up
              {specs && <>, with a {specs.display} display, the {specs.processor} and {specs.ram} of RAM</>}.
              It's available at Mob Store for {rupees(product.price)}, ships free and comes with a 30-day money
              back guarantee.
            </p>
            <h3 className="pdSpecsTitle">General</h3>
            <dl className="pdSpecs">
              {general.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {specs && (
            <div>
              <h3 className="pdSpecsTitle">Hardware</h3>
              <dl className="pdSpecs">
                {Object.entries(specLabels).map(([key, label]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{specs[key]}</dd>
                  </div>
                ))}
              </dl>
              <p className="pdSpecsNote">Specs are for the launch model; RAM shows the base variant.</p>
            </div>
          )}
        </div>
      </section>

      <RelatedRow
        title={`More from ${brandLabel(product.brand)}`}
        link={shopBrandUrl(product.brand)}
        linkLabel={`All ${brandLabel(product.brand)} phones`}
        products={related.brand}
        onAdd={handleAdd}
      />
      <RelatedRow title="Similar price, other brands" products={related.price} onAdd={handleAdd} />
      <RelatedRow title="Recently viewed" products={related.recent} onAdd={handleAdd} />

      {/* phones: price and buttons stay reachable at the bottom of the screen */}
      <div className="pdStickyBar">
        <div>
          <small>{product.series}</small>
          <strong>{rupees(product.price)}</strong>
        </div>
        <button className="pdBtn pdBtnDark" onClick={add} disabled={canAdd === 0} aria-label="Add to cart">
          <FiShoppingCart />
        </button>
        <button className="pdBtn pdBtnPrimary" onClick={buyNow}>Buy now</button>
      </div>

      <CartToast message={toast} />
    </div>
  );
}

export default ProductDetail;
