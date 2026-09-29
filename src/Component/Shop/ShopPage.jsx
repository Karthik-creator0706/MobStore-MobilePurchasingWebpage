import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiSliders, FiX, FiChevronLeft, FiChevronRight, FiSearch } from "react-icons/fi";

import { brandLabel } from "../../Data/Products/brands";
import ProductCard, { useAddToCart, CartToast } from "../ProductCard/ProductCard";
import ShopFilters from "./ShopFilters";
import {
  PAGE_SIZE, PRICE_RANGES, SORTS, BRANDS, YEARS, RAM_OPTIONS, STORAGE_OPTIONS, FEATURES,
  inPriceRange, applyFilters, sorters, memoryOf, gbLabel, hasFeature,
} from "./shopFiltering";
import "./ShopPage.css";

// All filter state lives in the URL (?brand=Apple&price=30000-50000&feature=compact&ram=12&storage=512&year=2025&sort=price-asc&page=2)
// so filtered pages can be linked to, shared and restored with the back button.

function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [handleAdd, toast] = useAddToCart();

  const filters = useMemo(
    () => ({
      brand: params.getAll("brand").filter((b) => BRANDS.includes(b)),
      price: params.getAll("price").filter((id) => PRICE_RANGES.some((r) => r.id === id)),
      year: params.getAll("year").filter((y) => YEARS.includes(y)),
      ram: params.getAll("ram").filter((gb) => RAM_OPTIONS.includes(gb)),
      storage: params.getAll("storage").filter((gb) => STORAGE_OPTIONS.includes(gb)),
      feature: params.getAll("feature").filter((id) => FEATURES.some((f) => f.id === id)),
    }),
    [params]
  );
  const sort = SORTS.some((s) => s.id === params.get("sort")) ? params.get("sort") : "featured";

  const results = useMemo(() => {
    const list = applyFilters(filters);
    return sorters[sort] ? [...list].sort(sorters[sort]) : list;
  }, [filters, sort]);

  // option counts reflect the other active filters
  const counts = useMemo(() => {
    const count = (group, test) => applyFilters(filters, group).filter(test).length;
    return {
      brand: Object.fromEntries(BRANDS.map((b) => [b, count("brand", (p) => p.brand === b)])),
      price: Object.fromEntries(PRICE_RANGES.map((r) => [r.id, count("price", (p) => inPriceRange(p.price, [r.id]))])),
      year: Object.fromEntries(YEARS.map((y) => [y, count("year", (p) => String(p.releasedYear) === y)])),
      ram: Object.fromEntries(RAM_OPTIONS.map((gb) => [gb, count("ram", (p) => memoryOf(p).ram === gb)])),
      storage: Object.fromEntries(STORAGE_OPTIONS.map((gb) => [gb, count("storage", (p) => memoryOf(p).storage.includes(gb))])),
      // features combine with AND, so each count is "current results that also have it"
      feature: Object.fromEntries(FEATURES.map((f) => [f.id, applyFilters(filters).filter((p) => hasFeature(p, f.id)).length])),
    };
  }, [filters]);

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(Math.max(Number(params.get("page")) || 1, 1), pageCount);
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activeCount = Object.values(filters).reduce((sum, list) => sum + list.length, 0);

  // any change except paging goes back to page 1
  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      next.delete(key);
      if (Array.isArray(value)) value.forEach((v) => next.append(key, v));
      else if (value) next.set(key, value);
    });
    if (!("page" in changes)) next.delete("page");
    setParams(next);
  };

  const toggle = (group, value) => {
    const list = filters[group];
    update({ [group]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
  };

  const clearAll = () => update({ brand: [], price: [], feature: [], ram: [], storage: [], year: [] });

  const goToPage = (n) => update({ page: n > 1 ? String(n) : null });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  // mobile filter drawer: lock page scroll and close on Escape
  useEffect(() => {
    if (!filtersOpen) return;
    const onKey = (e) => e.key === "Escape" && setFiltersOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const title = filters.brand.length === 1 ? `${brandLabel(filters.brand[0])} phones` : "All phones";

  const chips = [
    ...filters.brand.map((b) => ({ group: "brand", value: b, label: brandLabel(b) })),
    ...filters.price.map((id) => ({ group: "price", value: id, label: PRICE_RANGES.find((r) => r.id === id).label })),
    ...filters.feature.map((id) => ({ group: "feature", value: id, label: FEATURES.find((f) => f.id === id).label })),
    ...filters.ram.map((gb) => ({ group: "ram", value: gb, label: `${gbLabel(gb)} RAM` })),
    ...filters.storage.map((gb) => ({ group: "storage", value: gb, label: `${gbLabel(gb)} storage` })),
    ...filters.year.map((y) => ({ group: "year", value: y, label: `Released ${y}` })),
  ];

  return (
    <div className="shopPage">
      <div className="shopHead">
        <nav className="shopCrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span>/</span> <span>Shop</span>
        </nav>
        <h1>{title}</h1>
        <p>
          {results.length} {results.length === 1 ? "phone" : "phones"}
          {activeCount > 0 ? (results.length === 1 ? " matches your filters" : " match your filters") : " from the top brands"}
        </p>
      </div>

      {/* full-width row, so the filter panel and the product grid start at the same height */}
      <div className="shopToolbar">
        <button className="shopFilterBtn" onClick={() => setFiltersOpen(true)}>
          <FiSliders /> Filters {activeCount > 0 && <span>{activeCount}</span>}
        </button>
        <p className="shopShowing">
          {results.length > 0
            ? `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, results.length)} of ${results.length}`
            : "No results"}
        </p>
        <label className="shopSort">
          <span>Sort by</span>
          <select value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}>
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </label>
      </div>

      {chips.length > 0 && (
        <div className="shopChips">
          {chips.map((chip) => (
            <button key={`${chip.group}-${chip.value}`} onClick={() => toggle(chip.group, chip.value)} aria-label={`Remove ${chip.label}`}>
              {chip.label} <FiX />
            </button>
          ))}
          <button className="shopChipsClear" onClick={clearAll}>Clear all</button>
        </div>
      )}

      <div className="shopLayout">
        {filtersOpen && <div className="shopBackdrop" onClick={() => setFiltersOpen(false)} aria-hidden="true" />}
        <aside className={`shopSidebar ${filtersOpen ? "open" : ""}`} aria-label="Filters">
          <ShopFilters
            filters={filters}
            counts={counts}
            activeCount={activeCount}
            onToggle={toggle}
            onClear={clearAll}
            onClose={() => setFiltersOpen(false)}
            resultCount={results.length}
          />
        </aside>

        <section className="shopMain">
          {results.length === 0 ? (
            <div className="shopEmpty">
              <FiSearch />
              <h3>No phones match these filters</h3>
              <p>Try removing a filter or choosing a wider price range.</p>
              <button onClick={clearAll}>Clear all filters</button>
            </div>
          ) : (
            <div className="shopGrid">
              {pageItems.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={handleAdd} />
              ))}
            </div>
          )}

          {pageCount > 1 && (
            <nav className="shopPager" aria-label="Pages">
              <button onClick={() => goToPage(page - 1)} disabled={page === 1} aria-label="Previous page">
                <FiChevronLeft />
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <button key={n} className={n === page ? "active" : ""} onClick={() => goToPage(n)} aria-current={n === page ? "page" : undefined}>
                  {n}
                </button>
              ))}
              <button onClick={() => goToPage(page + 1)} disabled={page === pageCount} aria-label="Next page">
                <FiChevronRight />
              </button>
            </nav>
          )}
        </section>
      </div>

      <CartToast message={toast} />
    </div>
  );
}

export default ShopPage;
