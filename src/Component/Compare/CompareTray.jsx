import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiX, FiColumns, FiArrowRight, FiPlus } from "react-icons/fi";

import productsData from "../../Data/Products/products";
import { MAX_COMPARE, removeFromCompare, clearCompare, dismissCompareFull } from "../../Features/compareSlice";
import "./Compare.css";

// Bar at the bottom of the screen while phones are picked for comparison (hidden on the compare page itself)
function CompareTray() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const { ids, full } = useSelector((state) => state.compare);
  const phones = ids.map((id) => productsData.find((p) => p.id === id)).filter(Boolean);

  // the "up to 3" note goes away by itself
  useEffect(() => {
    if (!full) return;
    const timer = setTimeout(() => dispatch(dismissCompareFull()), 3500);
    return () => clearTimeout(timer);
  }, [full, dispatch]);

  if (phones.length === 0 || pathname.toLowerCase() === "/compare") return null;

  const emptySlots = MAX_COMPARE - phones.length;

  return (
    <aside className="cmpTray" aria-label="Phones to compare">
      {full && (
        <p className="cmpTrayNote" role="status">
          You can compare up to {MAX_COMPARE} phones — remove one to add another.
        </p>
      )}
      <div className="cmpTrayInner">
        <span className="cmpTrayTitle"><FiColumns /> Compare <small>{phones.length}/{MAX_COMPARE}</small></span>
        <ul className="cmpTrayList">
          {phones.map((p) => (
            <li key={p.id}>
              <img src={p.image} alt="" />
              <span className="cmpTrayName">{p.series}</span>
              <button onClick={() => dispatch(removeFromCompare(p.id))} aria-label={`Remove ${p.brand} ${p.series}`}>
                <FiX />
              </button>
            </li>
          ))}
          {Array.from({ length: emptySlots }, (_, i) => (
            <li key={`empty-${i}`} className="cmpTrayEmpty" aria-hidden="true"><FiPlus /></li>
          ))}
        </ul>
        <div className="cmpTrayActions">
          <button className="cmpTrayClear" onClick={() => dispatch(clearCompare())}>Clear</button>
          {phones.length >= 2 ? (
            <Link to="/Compare" className="cmpBtn cmpBtnPrimary">Compare now <FiArrowRight /></Link>
          ) : (
            <span className="cmpTrayHint">Add one more phone</span>
          )}
        </div>
      </div>
    </aside>
  );
}

export default CompareTray;
