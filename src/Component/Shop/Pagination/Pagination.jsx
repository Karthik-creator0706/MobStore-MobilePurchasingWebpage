import React from "react";
import { Link } from "react-router-dom";
import "./Pagination.css";

function pagination() {
  return (
    <>
      <nav className="pagination">
        <ul className="pagination1">
          <li className="page-item">
            <Link className="page-link" to=""><span aria-hidden="true">&laquo;</span></Link>
          </li>
          <li className="page-item"><Link className="page-link" to="/Shop1">1</Link></li>
          <li className="page-item"><Link className="page-link" to="/Shop2">2</Link></li>
          <li className="page-item"><Link className="page-link" to="/Shop3">3</Link></li>
          <li className="page-item"><Link className="page-link" to="/Shop4">4</Link></li>
          <li className="page-item"><Link className="page-link" to="/Shop5">5</Link></li>
          <li className="page-item"><Link className="page-link" to="/Shop6">6</Link></li>
          <li className="page-item"><Link className="page-link" to="/Shop7">7</Link></li>
          <li className="page-item"><Link className="page-link" to=""><span aria-hidden="true">&raquo;</span></Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default pagination;
