import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiSearch, FiX, FiCheck, FiPlus, FiArrowRight } from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { brandLabel } from "../../Data/Products/brands";
import { MAX_COMPARE, toggleCompare, removeFromCompare } from "../../Features/compareSlice";
import { BRANDS } from "../Shop/shopFiltering";
import { searchProducts } from "../Header/HeaderSearch";
import "./PhonePicker.css";

// Window for choosing the phones to compare: search, brand buttons, and a card per phone.
// It stays open while picking, so all three can be chosen in one go.
function PhonePicker({ open, onClose }) {
  const dispatch = useDispatch();
  const ids = useSelector((state) => state.compare.ids);
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const dialogRef = useRef(null);
  const searchRef = useRef(null);
  const listRef = useRef(null);

  // <dialog> keeps the keyboard inside, closes on Escape and gives focus back by itself
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    setQuery("");
    setBrand("");
    dialog.showModal();
    // on touch screens focusing the search box would pop up the keyboard over the list
    if (window.matchMedia("(pointer: fine)").matches) searchRef.current.focus();
    else dialog.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog.close();
    };
  }, [open]);

  // a new search or brand starts at the top of the list
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [query, brand]);

  const groups = useMemo(() => {
    const found = query.trim() ? searchProducts(query, productsData) : productsData;
    return BRANDS.filter((b) => !brand || b === brand)
      .map((b) => ({ brand: b, phones: found.filter((p) => p.brand === b) }))
      .filter((g) => g.phones.length);
  }, [query, brand]);

  const picked = ids.map((id) => productsData.find((p) => p.id === id)).filter(Boolean);
  const full = picked.length >= MAX_COMPARE;

  return (
    <dialog
      ref={dialogRef}
      className="phonePick"
      aria-label="Choose phones to compare"
      tabIndex={-1}
      onClose={() => open && onClose()}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      {open && (
        <div className="phonePickInner">
          <div className="phonePickTop">
            <div className="phonePickTitle">
              <div>
                <h2>Choose phones to compare</h2>
                <p>Pick up to {MAX_COMPARE}.</p>
              </div>
              <button type="button" className="phonePickClose" onClick={onClose} aria-label="Close"><FiX /></button>
            </div>

            <label className="phonePickSearch">
              <FiSearch aria-hidden="true" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search by phone or brand"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search phones"
              />
              {query && (
                <button type="button" onClick={() => { setQuery(""); searchRef.current.focus(); }} aria-label="Clear search"><FiX /></button>
              )}
            </label>

            <div className="phonePickBrands" role="group" aria-label="Filter by brand">
              {["", ...BRANDS].map((b) => (
                <button type="button" key={b || "all"} className={brand === b ? "active" : ""} aria-pressed={brand === b} onClick={() => setBrand(b)}>
                  {b ? brandLabel(b) : "All"}
                </button>
              ))}
            </div>
          </div>

          <div className="phonePickList" ref={listRef}>
            {groups.length === 0 && (
              <div className="phonePickNone">
                <FiSearch />
                <strong>No phones found</strong>
                <p>Try another name{brand ? ", or look in all brands" : ""}.</p>
                <button type="button" className="cmpBtn" onClick={() => { setQuery(""); setBrand(""); }}>Show all phones</button>
              </div>
            )}
            {groups.map((group) => (
              <section key={group.brand}>
                <h3>{brandLabel(group.brand)}</h3>
                <ul>
                  {group.phones.map((p) => {
                    const on = ids.includes(p.id);
                    return (
                      <li key={p.id}>
                        <button
                          type="button"
                          className={`phonePickPhone ${on ? "on" : ""}`}
                          aria-pressed={on}
                          disabled={full && !on}
                          onClick={() => dispatch(toggleCompare(p.id))}
                        >
                          <img src={p.image} alt="" loading="lazy" />
                          <span className="phonePickPhoneText">
                            <strong>{p.series}</strong>
                            <small>{p.releasedYear}</small>
                            <b>₹{p.price.toLocaleString("en-IN")}</b>
                          </span>
                          <span className="phonePickMark" aria-hidden="true">{on ? <FiCheck /> : <FiPlus />}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>

          <div className="phonePickFoot">
            <ul aria-label="Chosen phones">
              {Array.from({ length: MAX_COMPARE }, (_, i) => picked[i] || null).map((p, i) => (
                <li key={p ? p.id : `empty-${i}`} className={p ? "" : "empty"}>
                  {p ? (
                    <button type="button" onClick={() => dispatch(removeFromCompare(p.id))} aria-label={`Remove ${p.brand} ${p.series}`} title={`Remove ${p.series}`}>
                      <img src={p.image} alt="" />
                      <i><FiX /></i>
                    </button>
                  ) : i + 1}
                </li>
              ))}
            </ul>
            <p role="status">
              {full ? "All 3 chosen. Remove one to swap it." : picked.length === 0 ? "No phones chosen yet" : `${picked.length} of ${MAX_COMPARE} chosen`}
            </p>
            <button type="button" className="cmpBtn cmpBtnPrimary" onClick={onClose} disabled={picked.length === 0}>
              {picked.length > 1 ? <>Compare {picked.length} phones <FiArrowRight /></> : "Done"}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default PhonePicker;
