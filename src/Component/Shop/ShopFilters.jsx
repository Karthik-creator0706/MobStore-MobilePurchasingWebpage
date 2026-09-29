import React from "react";
import { FiX } from "react-icons/fi";
import { brandLabel } from "../../Data/Products/brands";
import { BRANDS, PRICE_RANGES, YEARS, RAM_OPTIONS, STORAGE_OPTIONS, FEATURES, gbLabel } from "./shopFiltering";

function CheckOption({ checked, label, count, onChange }) {
  return (
    <label className={`shopCheck ${count === 0 && !checked ? "empty" : ""}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="shopCheckBox" aria-hidden="true" />
      <span className="shopCheckLabel">{label}</span>
      <span className="shopCheckCount">{count}</span>
    </label>
  );
}

function PillGroup({ legend, options, label = (v) => v, selected, counts, onToggle }) {
  return (
    <fieldset className="shopGroup">
      <legend>{legend}</legend>
      <div className="shopPills">
        {options.map((value) => {
          const active = selected.includes(value);
          return (
            <button
              key={value}
              type="button"
              className={`${active ? "active" : ""} ${counts[value] === 0 && !active ? "empty" : ""}`}
              aria-pressed={active}
              onClick={() => onToggle(value)}
            >
              {label(value)} <small>{counts[value]}</small>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ShopFilters({ filters, counts, activeCount, onToggle, onClear, onClose, resultCount }) {
  return (
    <div className="shopFilters">
      <div className="shopFiltersHead">
        <h2>Filters</h2>
        {activeCount > 0 && (
          <button className="shopFiltersClear" onClick={onClear}>Clear all</button>
        )}
        <button className="shopFiltersClose" onClick={onClose} aria-label="Close filters">
          <FiX />
        </button>
      </div>

      <div className="shopFiltersBody">
        <fieldset className="shopGroup">
          <legend>Brand</legend>
          {BRANDS.map((brand) => (
            <CheckOption
              key={brand}
              label={brandLabel(brand)}
              count={counts.brand[brand]}
              checked={filters.brand.includes(brand)}
              onChange={() => onToggle("brand", brand)}
            />
          ))}
        </fieldset>

        <fieldset className="shopGroup">
          <legend>Price</legend>
          {PRICE_RANGES.map((range) => (
            <CheckOption
              key={range.id}
              label={range.label}
              count={counts.price[range.id]}
              checked={filters.price.includes(range.id)}
              onChange={() => onToggle("price", range.id)}
            />
          ))}
        </fieldset>

        <fieldset className="shopGroup">
          <legend>Features</legend>
          {FEATURES.map((feature) => (
            <CheckOption
              key={feature.id}
              label={feature.label}
              count={counts.feature[feature.id]}
              checked={filters.feature.includes(feature.id)}
              onChange={() => onToggle("feature", feature.id)}
            />
          ))}
        </fieldset>

        <PillGroup
          legend="RAM"
          options={RAM_OPTIONS}
          label={gbLabel}
          selected={filters.ram}
          counts={counts.ram}
          onToggle={(gb) => onToggle("ram", gb)}
        />

        <PillGroup
          legend="Storage"
          options={STORAGE_OPTIONS}
          label={gbLabel}
          selected={filters.storage}
          counts={counts.storage}
          onToggle={(gb) => onToggle("storage", gb)}
        />

        <PillGroup
          legend="Release year"
          options={YEARS}
          selected={filters.year}
          counts={counts.year}
          onToggle={(year) => onToggle("year", year)}
        />
      </div>

      {/* phones only: the drawer's footer */}
      <div className="shopFiltersFoot">
        <button onClick={onClose}>
          Show {resultCount} {resultCount === 1 ? "phone" : "phones"}
        </button>
      </div>
    </div>
  );
}

export default ShopFilters;
