import React, { useEffect } from "react";
import "./ShopProducts.css";
import Filters from "../Filter/Filter";
import { setProducts } from "../../../Features/productSlice";
import { useSelector, useDispatch } from "react-redux";
import productData from "../../../Data/Products/products";
import { FaStar } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import Pagination from "../Pagination/Pagination";
import { addToCart } from "../../../Features/cartSlice";

function ShopProducts5() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product);
  useEffect(() => {
    dispatch(setProducts(productData));
  });
    const handleaddtocart =(e,product)=>{
      e.stopPropagation()
      e.preventDefault()
      dispatch(addToCart(product))
      alert("Product Added Successfully")
    }
  return (
    <>
      <div className="shop-col">
        <div className="shop-col1">
          <Filters />
        </div>
        <div className="shop-col2">
          {/* row13 */}
          <div className="row4-a">
            {products.products.slice(48, 52).map((product) => (
              <div className="row4-b" key={product.id}>
                <img src={product.image} alt="" className="row13-2" />
                <div className="content-row4">
                  <button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button>
                </div>
                <div className="row4-c">
                  <Link className="row4-f">
                    <h3 className="row4-3">
                      {product.brand}
                      <span className="row13-8">
                        <FaRegHeart />
                      </span>
                    </h3>
                    <p className="row4-4">
                      {product.series} -
                      <span className="row4-5"> {product.releasedYear}</span>
                    </p>
                    <p className="row4-6">
                      <span>Rs.</span>
                      {product.price}
                    </p>
                  </Link>
                  <div className="row4-d">
                    <div className="row4-e">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <span className="row4-7">{product.review}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          

          {/* row14 */}
          <div className="row4-a">
            {products.products.slice(52, 56).map((product) => (
              <div className="row4-b" key={product.id}>
                <img src={product.image} alt="" className="row14-2" />
                <div className="content-row4">
                  <button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button>
                </div>
                <div className="row4-c">
                  <Link className="row4-f">
                    <h3 className="row4-3">
                      {product.brand}
                      <span className="row14-8">
                        <FaRegHeart />
                      </span>
                    </h3>
                    <p className="row4-4">
                      {product.series} -
                      <span className="row4-5"> {product.releasedYear}</span>
                    </p>
                    <p className="row4-6">
                      <span>Rs.</span>
                      {product.price}
                    </p>
                  </Link>
                  <div className="row4-d">
                    <div className="row4-e">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <span className="row4-7">{product.review}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* row15 */}
          <div className="row4-a">
            {products.products.slice(56, 58).map((product) => (
              <div className="row4-b" key={product.id}>
                <img src={product.image} alt="" className="row15-2" />
                <div className="content-row4">
                  <button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button>
                </div>
                <div className="row4-c">
                  <Link className="row4-f">
                    <h3 className="row4-3">
                      {product.brand}
                      <span className="row15-8">
                        <FaRegHeart />
                      </span>
                    </h3>
                    <p className="row4-4">
                      {product.series} -
                      <span className="row4-5"> {product.releasedYear}</span>
                    </p>
                    <p className="row4-6">
                      <span>Rs.</span>
                      {product.price}
                    </p>
                  </Link>
                  <div className="row4-d">
                    <div className="row4-e">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <span className="row4-7">{product.review}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <Pagination />
      </div>
    </>
  );
}

export default ShopProducts5;
