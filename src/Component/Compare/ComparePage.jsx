import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiX, FiColumns, FiArrowRight, FiCheck, FiMinus, FiAward } from "react-icons/fi";
import { BsCart2 } from "react-icons/bs";

import productsData from "../../Data/Products/products";
import { brandLabel, brandNames } from "../../Data/Products/brands";
import { productUrl } from "../../Data/Products/productUrl";
import { specsFor } from "../../Data/Products/specs";
import { MAX_COMPARE, toggleCompare, removeFromCompare, clearCompare } from "../../Features/compareSlice";
import { FEATURES, hasFeature, memoryOf } from "../Shop/shopFiltering";
import { useAddToCart, CartToast } from "../ProductCard/ProductCard";
import "./Compare.css";

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const numberIn = (text, pattern) => Number((String(text).match(pattern) || [])[1]) || null;

// rows of the comparison. `best` picks which value wins (highlighted), when values can be compared fairly.
const ROWS = [
  { key: "price", label: "Price", value: (p) => rupees(p.price), score: (p) => -p.price },
  { key: "year", label: "Release year", value: (p) => p.releasedYear, score: (p) => p.releasedYear },
  { key: "display", label: "Display", value: (p, s) => s?.display },
  { key: "processor", label: "Processor", value: (p, s) => s?.processor },
  { key: "ram", label: "RAM", value: (p, s) => s?.ram, score: (p) => Number(memoryOf(p).ram) || null },
  {
    key: "storage",
    label: "Storage",
    value: (p, s) => s?.storage,
    score: (p) => Math.max(0, ...memoryOf(p).storage.map(Number)) || null,
  },
  { key: "rearCamera", label: "Rear camera", value: (p, s) => s?.rearCamera },
  { key: "frontCamera", label: "Front camera", value: (p, s) => s?.frontCamera, score: (p, s) => numberIn(s?.frontCamera, /([\d.]+) MP/) },
  // iPhones list playback hours instead of mAh, so only mAh values are ranked
  { key: "battery", label: "Battery", value: (p, s) => s?.battery, score: (p, s) => numberIn(s?.battery, /(\d+) mAh/) },
  { key: "charging", label: "Charging", value: (p, s) => (numberIn(s?.battery, /(\d+)W/) ? `${numberIn(s.battery, /(\d+)W/)}W wired` : "—"), score: (p, s) => numberIn(s?.battery, /(\d+)W/) },
  { key: "reviews", label: "Reviews", value: (p) => p.review },
];

// phones grouped by brand for the "add a phone" picker
const byBrand = Object.keys(brandNames)
  .map((brand) => ({ brand, phones: productsData.filter((p) => p.brand === brand) }))
  .filter((g) => g.phones.length);

function ComparePage() {
  const dispatch = useDispatch();
  const ids = useSelector((state) => state.compare.ids);
  const [onlyDiff, setOnlyDiff] = useState(false);
  const [handleAdd, toast] = useAddToCart();

  const phones = useMemo(() => ids.map((id) => productsData.find((p) => p.id === id)).filter(Boolean), [ids]);

  const rows = useMemo(() => {
    const specs = phones.map((p) => specsFor(p.id));
    const built = ROWS.map((row) => {
      const values = phones.map((p, i) => row.value(p, specs[i]) ?? "—");
      let best = [];
      if (row.score && phones.length > 1) {
        const scores = phones.map((p, i) => row.score(p, specs[i]));
        // only rank when every phone has a comparable value and they're not all equal
        if (scores.every((s) => s !== null) && new Set(scores).size > 1) {
          const top = Math.max(...scores);
          best = scores.map((s) => s === top);
        }
      }
      const same = new Set(values.map(String)).size === 1;
      return { ...row, values, best, same };
    });
    const featureRows = FEATURES.map((f) => {
      const values = phones.map((p) => hasFeature(p, f.id));
      return { key: `f-${f.id}`, label: f.label, feature: true, values, best: [], same: new Set(values).size === 1 };
    });
    return [...built, ...featureRows];
  }, [phones]);

  const shownRows = onlyDiff && phones.length > 1 ? rows.filter((r) => !r.same) : rows;
  const slots = phones.length < MAX_COMPARE ? 1 : 0;
  const columns = phones.length + slots;

  const addPhone = (e) => {
    const id = Number(e.target.value);
    if (id) dispatch(toggleCompare(id));
    e.target.value = "";
  };

  return (
    <div className="cmpPage">
      <div className="cmpHead">
        <div>
          <nav className="cmpCrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <Link to="/Shop">Shop</Link> <span>/</span> <span>Compare</span>
          </nav>
          <h1>Compare phones</h1>
          <p>Up to {MAX_COMPARE} phones side by side. The best value in each row is highlighted.</p>
        </div>
        {phones.length > 0 && (
          <div className="cmpHeadActions">
            {phones.length > 1 && (
              <label className="cmpSwitch">
                <input type="checkbox" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} />
                <span aria-hidden="true" />
                Show only differences
              </label>
            )}
            <button className="cmpBtn" onClick={() => dispatch(clearCompare())}>Clear all</button>
          </div>
        )}
      </div>

      {phones.length === 0 ? (
        <div className="cmpEmpty">
          <span className="cmpEmptyIcon"><FiColumns /></span>
          <h2>Pick phones to compare</h2>
          <p>Tap the compare button on any phone, or choose one here.</p>
          <select className="cmpPicker" defaultValue="" onChange={addPhone} aria-label="Add a phone to compare">
            <option value="" disabled>Choose a phone…</option>
            {byBrand.map((g) => (
              <optgroup key={g.brand} label={brandLabel(g.brand)}>
                {g.phones.map((p) => <option key={p.id} value={p.id}>{p.series}</option>)}
              </optgroup>
            ))}
          </select>
          <Link to="/Shop" className="cmpBtn cmpBtnPrimary">Browse the shop <FiArrowRight /></Link>
        </div>
      ) : (
        <div className="cmpTable" style={{ "--cols": columns }}>
          {/* phone headers */}
          <div className="cmpRow cmpPhones">
            <div className="cmpLabel" aria-hidden="true" />
            {phones.map((p) => (
              <div className="cmpPhone" key={p.id}>
                <button className="cmpRemove" onClick={() => dispatch(removeFromCompare(p.id))} aria-label={`Remove ${p.brand} ${p.series}`}>
                  <FiX />
                </button>
                <Link to={productUrl(p)} className="cmpPhoneImg"><img src={p.image} alt="" /></Link>
                <small>{brandLabel(p.brand)}</small>
                <Link to={productUrl(p)} className="cmpPhoneName">{p.series}</Link>
                <strong>{rupees(p.price)}</strong>
                <button className="cmpBtn cmpBtnDark" onClick={() => handleAdd(p)}><BsCart2 /> Add to cart</button>
              </div>
            ))}
            {slots > 0 && (
              <div className="cmpPhone cmpSlot">
                <span className="cmpSlotIcon"><FiColumns /></span>
                <p>Add a phone</p>
                <select className="cmpPicker" defaultValue="" onChange={addPhone} aria-label="Add a phone to compare">
                  <option value="" disabled>Choose…</option>
                  {byBrand.map((g) => (
                    <optgroup key={g.brand} label={brandLabel(g.brand)}>
                      {g.phones.filter((p) => !ids.includes(p.id)).map((p) => (
                        <option key={p.id} value={p.id}>{p.series}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* spec rows */}
          {shownRows.map((row, index) => (
            <React.Fragment key={row.key}>
              {row.feature && (index === 0 || !shownRows[index - 1].feature) && (
                <div className="cmpSection">Features</div>
              )}
              <div className="cmpRow">
                <div className="cmpLabel">{row.label}</div>
                {row.values.map((value, i) => (
                  <div key={phones[i].id} className={`cmpCell ${row.best[i] ? "best" : ""}`}>
                    {row.feature ? (
                      value
                        ? <span className="cmpYes"><FiCheck /> Yes</span>
                        : <span className="cmpNo"><FiMinus /> No</span>
                    ) : (
                      <>
                        {value}
                        {row.best[i] && <span className="cmpBest"><FiAward /> Best</span>}
                      </>
                    )}
                  </div>
                ))}
                {slots > 0 && <div className="cmpCell cmpSlotCell" aria-hidden="true" />}
              </div>
            </React.Fragment>
          ))}

          {onlyDiff && shownRows.length === 0 && (
            <p className="cmpAllSame">These phones match on every row.</p>
          )}
        </div>
      )}

      {phones.length === 1 && (
        <p className="cmpHint">Add at least one more phone to see which one comes out ahead.</p>
      )}

      <CartToast message={toast} />
    </div>
  );
}

export default ComparePage;
