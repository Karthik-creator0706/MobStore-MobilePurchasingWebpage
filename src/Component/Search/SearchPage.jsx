import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import productsData from "../../Data/Products/products";
import ProductCard, { useAddToCart, CartToast } from "../ProductCard/ProductCard";
import { searchProducts } from "../Header/HeaderSearch";
import "./SearchPage.css";

const suggestions = ["iPhone", "Samsung S25", "Pixel", "OnePlus", "Charger", "Earphones", "Power bank"];

// newest phones, shown before anything is searched
const latest = [...productsData].sort((a, b) => b.releasedYear - a.releasedYear || b.price - a.price).slice(0, 8);

function SearchPage() {
  const [params] = useSearchParams();
  const query = (params.get("q") || "").trim();
  const results = query ? searchProducts(query) : latest;
  const [handleAdd, toast] = useAddToCart();

  return (
    <div className="searchPage">
      <div className="searchHead">
        {query ? (
          <>
            <h2>Results for “{query}”</h2>
            <p>{results.length} {results.length === 1 ? "result" : "results"}</p>
          </>
        ) : (
          <>
            <h2>Search the store</h2>
            <p>Use the search box at the top — or start with the latest launches below</p>
          </>
        )}
        <div className="searchTags">
          {suggestions.map((tag) => (
            <Link key={tag} to={`/Search?q=${encodeURIComponent(tag)}`} className={tag.toLowerCase() === query.toLowerCase() ? "active" : ""}>
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="searchEmpty">
          <FiSearch />
          <h3>Nothing matches “{query}”</h3>
          <p>Try a brand name like “Samsung”, a model like “15 Pro”, or an accessory like “charger”.</p>
          <Link to="/Shop">Browse the shop</Link>
        </div>
      ) : (
        <div className="searchGrid">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={handleAdd} />
          ))}
        </div>
      )}

      <CartToast message={toast} />
    </div>
  );
}

export default SearchPage;
