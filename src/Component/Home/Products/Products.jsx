import React, { useEffect } from "react";
import { setProducts } from "../../../Features/productSlice";
import { useSelector, useDispatch } from "react-redux";
import productsData from "../../../Data/Products/products";
import { FaStar } from "react-icons/fa6";
import "./Products.css";
import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import { addToCart } from "../../../Features/cartSlice";

function Products() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product);
  useEffect(() => {
    dispatch(setProducts(productsData));
  });
  const handleaddtocart =(e,product)=>{
    e.stopPropagation()
    e.preventDefault()
    dispatch(addToCart(product))
    alert("Product Added Successfully")
  }
  return (
    <>
      <div className="tp">
        <h2 className="tp1">Top Products</h2>
        {/* apple row1 */}
        <div className="tp-a">
          {products.products.slice(0,4).map((product) => (
            <div className="tp-b" key={product.id}>
              <img src={product.image} alt="" className="tp2" />
              <div className="content"><button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button></div>
              <div className="tp-c">
                <Link className="tp-f">
                  <h3 className="tp3">
                    {product.brand}
                    <span className="tp8">
                      <FaRegHeart />
                    </span>
                  </h3>
                  <p className="tp4">
                    {product.series} -
                    <span className="tp5"> {product.releasedYear}</span>
                  </p>
                  <p className="tp6"><span>Rs.</span>{product.price}</p>
                </Link>
                
                <div className="tp-d">
                  <div className="tp-e">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>
                  <span className="tp7">{product.review}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* samsung row-2 */}
        <div className="tpr-a">
          {products.products.slice(12,16).map((product) => (
            <div className="tpr-b" key={product.id}>
              <img src={product.image} alt="" className="tpr2" />
              <div className="content"><button onClick={(e)=>handleaddtocart(e,product)}>Add to Cart</button></div>
              <div className="tpr-c">
                <Link className="tpr-f">
                  <h3 className="tpr3">
                    {product.brand}
                    <span className="tpr8">
                      <FaRegHeart />
                    </span>
                  </h3>
                  <p className="tpr4">
                    {product.series} -
                    <span className="tpr5"> {product.releasedYear}</span>
                  </p>
                  <p className="tpr6"><span>Rs.</span>{product.price}</p>
                </Link>
                <div className="tpr-d">
                  <div className="tpr-e">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>
                  <span className="tpr7">{product.review}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;
