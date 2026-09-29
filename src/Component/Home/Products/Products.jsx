import React, { useState } from "react";
import productsData from "../../../Data/Products/products";
import { shopBrandUrl } from "../../../Data/Products/brands";
import { sorters } from "../../Shop/shopFiltering";
import ProductCard, { useAddToCart, CartToast } from "../../ProductCard/ProductCard";
import SectionHead from "../SectionHead";
import "./Products.css";

const SHOW = 8;
const newestFirst = (list) => [...list].sort(sorters.newest);

// each tab: which phones it shows, and where "View all" goes in the shop
const tabs = [
  {
    id: "newest",
    label: "Newest",
    products: newestFirst(productsData),
    link: "/Shop?sort=newest",
  },
  {
    id: "apple",
    label: "Apple",
    products: newestFirst(productsData.filter((p) => p.brand === "Apple")),
    link: `${shopBrandUrl("Apple")}&sort=newest`,
  },
  {
    id: "samsung",
    label: "Samsung",
    products: newestFirst(productsData.filter((p) => p.brand === "Samsung")),
    link: `${shopBrandUrl("Samsung")}&sort=newest`,
  },
  {
    id: "value",
    label: "Under ₹50,000",
    products: newestFirst(productsData.filter((p) => p.price < 50000)),
    link: "/Shop?price=0-30000&price=30000-50000&sort=newest",
  },
];

function Products() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [handleAdd, toast] = useAddToCart();
  const active = tabs.find((t) => t.id === activeId);

  return (
    <section className="homeSection">
      <SectionHead
        eyebrow="Our picks"
        title="Top Products"
        subtitle="The newest phones, by brand and budget."
        linkTo={active.link}
      />

      <div className="topTabs" role="tablist" aria-label="Top products">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={tab.id === activeId}
            aria-controls="topProductsPanel"
            className={tab.id === activeId ? "active" : ""}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* key restarts the fade-in when the tab changes */}
      <div className="topGrid" id="topProductsPanel" role="tabpanel" key={activeId}>
        {active.products.slice(0, SHOW).map((product) => (
          <ProductCard key={product.id} product={product} onAdd={handleAdd} />
        ))}
      </div>

      <CartToast message={toast} />
    </section>
  );
}

export default Products;
