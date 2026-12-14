import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiBookOpen, FiCamera, FiBatteryCharging, FiSmartphone, FiZap } from "react-icons/fi";
import { IoGameControllerOutline } from "react-icons/io5";

import productsData from "../../Data/Products/products";
import AccessoryTiles from "../Accessories/AccessoryTiles";
import { brandLabel, shopBrandUrl } from "../../Data/Products/brands";
import { brandLogos, logoZoom } from "../../Data/Products/brandLogos";
import { BRANDS, PRICE_RANGES, FEATURES, applyFilters, sorters, inPriceRange } from "../Shop/shopFiltering";
import "./CategoriesPage.css";

const featureIcons = {
  foldable: FiBookOpen,
  gaming: IoGameControllerOutline,
  zoom: FiCamera,
  battery: FiBatteryCharging,
  compact: FiSmartphone,
  fastcharge: FiZap,
};

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const newestFirst = (list) => [...list].sort(sorters.newest);
const noFilters = { brand: [], price: [], year: [], ram: [], storage: [], feature: [] };

// ---------- the three groups of categories, built from the product data ----------

const brands = BRANDS.map((brand) => {
  const prices = productsData.filter((p) => p.brand === brand).map((p) => p.price);
  return {
    key: brand,
    name: brandLabel(brand),
    logo: brandLogos[brand],
    zoom: logoZoom[brand] || 1,
    count: prices.length,
    from: Math.min(...prices),
    link: shopBrandUrl(brand),
  };
});

const budgets = PRICE_RANGES.map((range) => {
  const phones = newestFirst(productsData.filter((p) => inPriceRange(p.price, [range.id])));
  return { key: range.id, name: range.label, count: phones.length, phones: phones.slice(0, 3), link: `/Shop?price=${range.id}` };
});

const features = FEATURES.map((feature) => {
  const phones = newestFirst(applyFilters({ ...noFilters, feature: [feature.id] }));
  return {
    key: feature.id,
    name: feature.label,
    description: feature.description,
    Icon: featureIcons[feature.id],
    count: phones.length,
    phones: phones.slice(0, 3),
    link: `/Shop?feature=${feature.id}`,
  };
}).filter((f) => f.count > 0);

const sections = [
  { id: "cat-brands", label: "Brands", count: brands.length },
  { id: "cat-budget", label: "Budget", count: budgets.length },
  { id: "cat-features", label: "Features", count: features.length },
];

// small overlapping phone pictures
function Thumbs({ phones }) {
  return (
    <div className="catThumbs" aria-hidden="true">
      {phones.map((p) => (
        <span key={p.id}><img src={p.image} alt="" loading="lazy" /></span>
      ))}
    </div>
  );
}

function SectionHead({ id, title, subtitle }) {
  return (
    <div className="catSectionHead" id={id}>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function CategoriesPage() {
  const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="catPage">
      <div className="catHead">
        <nav className="catCrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span>/</span> <span>Categories</span>
        </nav>
        <h1>Shop by category</h1>
        <p>Find your next phone by brand, budget or the feature that matters most to you.</p>
        <div className="catJump">
          {sections.map((s) => (
            <button key={s.id} onClick={() => jumpTo(s.id)}>
              {s.label} <small>{s.count}</small>
            </button>
          ))}
          <Link to="/Shop" className="catJumpAll">All {productsData.length} phones <FiArrowRight /></Link>
        </div>
      </div>

      {/* ---------- brands ---------- */}
      <section>
        <SectionHead id="cat-brands" title="Brands" subtitle="Every major brand, from flagship to budget." />
        <div className="catBrandGrid">
          {brands.map((b) => (
            <Link to={b.link} className="catBrand" key={b.key}>
              <div className="catBrandLogo">
                {b.logo
                  ? <img src={b.logo} alt={b.name} style={{ "--zoom": b.zoom }} />
                  : <span className="catBrandWord">{b.name}</span>}
              </div>
              <div className="catBrandBody">
                <h3>{b.name}</h3>
                <p>{b.count} {b.count === 1 ? "model" : "models"} · from <span className="catPrice">{rupees(b.from)}</span></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- budget ---------- */}
      <section>
        <SectionHead id="cat-budget" title="Shop by budget" subtitle="Great phones at every price point." />
        <div className="catBudgetGrid">
          {budgets.map((b, i) => (
            <Link to={b.link} className={`catBudget tone${i}`} key={b.key}>
              <p className="catBudgetCount">{b.count} phones</p>
              <h3>{b.name}</h3>
              <Thumbs phones={b.phones} />
              <span className="catGo">Shop now <FiArrowRight /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- features ---------- */}
      <section>
        <SectionHead id="cat-features" title="Shop by feature" subtitle="Pick what matters most — we'll show the phones that have it." />
        <div className="catFeatureGrid">
          {features.map(({ key, name, description, Icon, count, phones, link }) => (
            <Link to={link} className="catFeature" key={key}>
              <span className="catFeatureIcon"><Icon /></span>
              <div className="catFeatureText">
                <h3>{name}</h3>
                <p>{description}</p>
                <span className="catGo">{count} {count === 1 ? "phone" : "phones"} <FiArrowRight /></span>
              </div>
              <Thumbs phones={phones} />
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- accessories ---------- */}
      <section>
        <SectionHead id="cat-accessories" title="Accessories by company" subtitle="Earphones, chargers, power banks and watches." />
        <AccessoryTiles />
      </section>
    </div>
  );
}

export default CategoriesPage;
