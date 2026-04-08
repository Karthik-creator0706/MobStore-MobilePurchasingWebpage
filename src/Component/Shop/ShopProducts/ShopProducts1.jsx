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

function ShopProducts1() {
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
          {/* row1 */}
          <div className="row1-a">
            {products.products.slice(0, 4).map((product) => (
              <div className="row1-b" key={product.id}>
                <img src={product.image} alt="" className="row1-2" />
                <div className="content-row1">
                  <button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button>
                </div>
                <div className="row1-c">
                  <Link className="row1-f">
                    <h3 className="row1-3">
                      {product.brand}
                      <span className="row1-8">
                        <FaRegHeart />
                      </span>
                    </h3>
                    <p className="row1-4">
                      {product.series} -
                      <span className="row1-5"> {product.releasedYear}</span>
                    </p>
                    <p className="row1-6">
                      <span>Rs.</span>
                      {product.price}
                    </p>
                  </Link>

                  <div className="row1-d">
                    <div className="row1-e">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <span className="row1-7">{product.review}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* row2 */}
          <div className="row2-a">
            {products.products.slice(4, 8).map((product) => (
              <div className="row2-b" key={product.id}>
                <img src={product.image} alt="" className="row2-2" />
                <div className="content-row2">
                  <button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button>
                </div>
                <div className="row2-c">
                  <Link className="row2-f">
                    <h3 className="row2-3">
                      {product.brand}
                      <span className="row2-8">
                        <FaRegHeart />
                      </span>
                    </h3>
                    <p className="row2-4">
                      {product.series} -
                      <span className="row2-5"> {product.releasedYear}</span>
                    </p>
                    <p className="row2-6">
                      <span>Rs.</span>
                      {product.price}
                    </p>
                  </Link>
                  <div className="row2-d">
                    <div className="row2-e">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <span className="row2-7">{product.review}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* row3 */}
          <div className="row2-a">
            {products.products.slice(8, 12).map((product) => (
              <div className="row2-b" key={product.id}>
                <img src={product.image} alt="" className="row2-2" />
                <div className="content-row2">
                  <button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button>
                </div>
                <div className="row2-c">
                  <Link className="row2-f">
                    <h3 className="row2-3">
                      {product.brand}
                      <span className="row2-8">
                        <FaRegHeart />
                      </span>
                    </h3>
                    <p className="row2-4">
                      {product.series} -
                      <span className="row2-5"> {product.releasedYear}</span>
                    </p>
                    <p className="row2-6">
                      <span>Rs.</span>
                      {product.price}
                    </p>
                  </Link>
                  <div className="row2-d">
                    <div className="row2-e">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <span className="row2-7">{product.review}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
      <Pagination/>
      </div>
      
    </>
  );
}

export default ShopProducts1;
