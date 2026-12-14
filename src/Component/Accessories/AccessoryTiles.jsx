import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

import accessories, { ACCESSORY_BRANDS, accessoriesUrl, accessoryCover, companyName } from "../../Data/Products/accessories";
import "./Accessories.css";

// one tile per company, used on the home page and on the categories page
const companies = ACCESSORY_BRANDS.map((brand) => {
  const items = accessories.filter((a) => a.brand === brand);
  return { brand, cover: accessoryCover(brand), count: items.length, from: Math.min(...items.map((a) => a.price)) };
});

function AccessoryTiles() {
  return (
    <div className="accTiles">
      {companies.map((c) => (
        <Link to={accessoriesUrl("", c.brand)} className="accTile" key={c.brand}>
          <span className="accTileMedia"><img src={c.cover} alt="" loading="lazy" /></span>
          <span className="accTileText">
            <strong>{companyName(c.brand)}</strong>
            <small>{c.count === 1 ? "1 item" : `${c.count} items`} · from ₹{c.from.toLocaleString("en-IN")}</small>
          </span>
          <FiArrowUpRight className="accTileArrow" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

export default AccessoryTiles;
