import React, { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";

import accessories, {
  ACCESSORY_BRANDS, ACCESSORY_TYPES, accessoriesUrl, accessoryType, companyName,
} from "../../Data/Products/accessories";
import { brandLogos, logoZoom } from "../../Data/Products/brandLogos";
import ProductCard, { useAddToCart, CartToast } from "../ProductCard/ProductCard";
import "../Shop/ShopPage.css";
import "./Accessories.css";

const SORTS = [
  { id: "featured", label: "Featured", sort: null },
  { id: "price-low", label: "Price: low to high", sort: (a, b) => a.price - b.price },
  { id: "price-high", label: "Price: high to low", sort: (a, b) => b.price - a.price },
];

const count = (n) => `${n} ${n === 1 ? "item" : "items"}`;
const has = (brand, type) => accessories.some((a) => (!brand || a.brand === brand) && (!type || a.kind === type));

// /Accessories?brand=Samsung&type=audio&sort=price-low: every part is optional
function AccessoriesPage() {
  const [params, setParams] = useSearchParams();
  const [handleAdd, toast] = useAddToCart();
  const brand = ACCESSORY_BRANDS.find((b) => b === params.get("brand")) || "";
  const type = accessoryType(params.get("type"));
  const order = SORTS.find((s) => s.id === params.get("sort")) || SORTS[0];

  const items = useMemo(() => {
    const list = accessories.filter((a) => (!brand || a.brand === brand) && (!type || a.kind === type.id));
    return order.sort ? [...list].sort(order.sort) : list;
  }, [brand, type, order]);

  // everything: one section per company. One company: one section per type. Sorted by price: one plain list.
  let sections;
  if (order.sort || (brand && type)) {
    sections = [{ id: "all", items }];
  } else if (brand) {
    sections = ACCESSORY_TYPES.map((t) => ({ id: t.id, title: t.label, items: items.filter((a) => a.kind === t.id) }));
  } else {
    sections = ACCESSORY_BRANDS.map((b) => ({
      id: b, title: companyName(b), link: accessoriesUrl(type?.id, b), items: items.filter((a) => a.brand === b),
    }));
  }

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    setParams(next);
  };

  // a company without this type of accessory: show all its accessories instead of an empty page
  const pickBrand = (b) => update({ brand: b, ...(type && !has(b, type.id) && { type: "" }) });

  const title = [brand && companyName(brand), type ? type.label : "accessories"].filter(Boolean).join(" ");

  return (
    <div className="shopPage">
      <div className="shopHead">
        <nav className="shopCrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span>/</span>
          {brand || type ? <><Link to="/Accessories">Accessories</Link> <span>/</span> <span>{title}</span></> : <span>Accessories</span>}
        </nav>
        <h1>{brand || type ? title : "Mobile accessories"}</h1>
        <p>{count(items.length)} {brand ? `from ${companyName(brand)}` : "from the companies whose phones we sell"}</p>
      </div>

      <div className="accBrands" role="group" aria-label="Company">
        {["", ...ACCESSORY_BRANDS].map((b) => (
          <button type="button" key={b || "all"} className={brand === b ? "active" : ""} aria-pressed={brand === b} onClick={() => pickBrand(b)}>
            <span className="accBrandLogo">
              {brandLogos[b]
                ? <img src={brandLogos[b]} alt="" style={{ transform: `scale(${Math.min(logoZoom[b] || 1, 1.5)})` }} />
                : <b>{b ? companyName(b) : "All"}</b>}
            </span>
            <span>{b ? companyName(b) : "All companies"}</span>
          </button>
        ))}
      </div>

      <div className="accBar">
        <div className="accTabs" role="group" aria-label="Accessory type">
          {[{ id: "", label: "All types" }, ...ACCESSORY_TYPES.filter((t) => has(brand, t.id))].map((t) => {
            const on = (type?.id || "") === t.id;
            return (
              <button type="button" key={t.id || "all"} className={on ? "active" : ""} aria-pressed={on} onClick={() => update({ type: t.id })}>
                {t.label}
              </button>
            );
          })}
        </div>
        <label className="shopSort">
          <span>Sort by</span>
          <select value={order.id} onChange={(e) => update({ sort: e.target.value === "featured" ? "" : e.target.value })}>
            {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
      </div>

      {sections.filter((s) => s.items.length).map((s) => (
        <section className="accSection" key={s.id}>
          {s.title && (
            <h2>
              {s.link ? <Link to={s.link}>{s.title}</Link> : s.title} <small>{count(s.items.length)}</small>
            </h2>
          )}
          <div className="shopGrid">
            {s.items.map((item) => <ProductCard key={item.id} product={item} onAdd={handleAdd} />)}
          </div>
        </section>
      ))}

      {items.length === 0 && (
        <div className="shopEmpty">
          <p>No accessories match this choice.</p>
          <Link to="/Accessories">See all accessories</Link>
        </div>
      )}

      <CartToast message={toast} />
    </div>
  );
}

export default AccessoriesPage;
