import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "./HomeCategory.css";

import productsData from "../../../Data/Products/products";
import { brandNames, shopBrandUrl } from "../../../Data/Products/brands";
import SectionHead from "../SectionHead";

// one tile per brand: model count, starting price and its newest phone as the picture
const brands = Object.keys(brandNames)
  .map((brand) => {
    const phones = productsData.filter((p) => p.brand === brand);
    if (!phones.length) return null;
    const newest = [...phones].sort((a, b) => b.releasedYear - a.releasedYear || b.price - a.price)[0];
    return {
      brand,
      name: brandNames[brand],
      count: phones.length,
      from: Math.min(...phones.map((p) => p.price)),
      image: newest.image,
    };
  })
  .filter(Boolean);

function HomeCategory() {
  return (
    <section className="homeSection">
      <SectionHead
        eyebrow="Shop by brand"
        title="Top Brands"
        subtitle="Every major brand, from flagship to budget."
        linkTo="/Categories"
        linkLabel="All brands"
      />
      <div className="brandGrid">
        {brands.map((b) => (
          <Link to={shopBrandUrl(b.brand)} className="brandTile" key={b.brand}>
            <div className="brandTileMedia">
              <img src={b.image} alt={b.name} loading="lazy" />
            </div>
            <div className="brandTileBody">
              <h3>{b.name}</h3>
              <p>
                {b.count} {b.count === 1 ? "model" : "models"} · from ₹{b.from.toLocaleString("en-IN")}
              </p>
            </div>
            <FiArrowUpRight className="brandTileArrow" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default HomeCategory;
