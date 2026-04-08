import React from "react";
import { useSelector,useDispatch } from "react-redux";
import "./CartPage.css";
import emptycart from "../../Assets/cartisempty.jpg";
import { FaTrashAlt } from "react-icons/fa";
import { useState } from "react";
import {removeFromCart} from '../../Features/cartSlice'
import { increaseQuantity } from "../../Features/cartSlice";
import { decreaseQuantity } from "../../Features/cartSlice";

function CartPage() {
  const cart = useSelector((state) => state.cart);
  const [address,setAddress] = useState('Main Street, 000123')
  const dispatch = useDispatch();
  return (
    <>
      <div>
        {cart.products.length > 0 ? (
          <div className="cart-1">
            <h3 className="carta">Shopping Cart</h3>
            <div className="cart-row2">
            <div className="cart-2">
                <div className="cart-3">
                  <p className="cartb">Products</p>
                  <p className="cartc">Price</p>
                  <p className="cartd">Quantity</p>
                  <p className="carte">Subtotal</p>
                  <p className="cartf">Remove</p>
                </div>
                <div className="cart-4">
                  {cart.products.map((product) => (
                    <div key={product.id}>
                      <div className="cart-5">
                          <img src={product.image} alt="" className="cartg"/>
                            <h3 className="carth">
                              {product.brand} <br />
                              <span> {product.series}</span>
                            </h3>
                          <p className="carti">Rs.{product.price}</p>
                          <div className="cart-6">
                            <button onClick={()=>dispatch(decreaseQuantity(product.id))}>-</button>
                            <p>{product.quantity}</p>
                            <button onClick={()=>dispatch(increaseQuantity(product.id))}>+</button>
                          </div>
                          <p className="cartj">
                            Rs.{(product.quantity * product.price).toFixed(2)}
                          </p>
                          <p  className="cartk" onClick={()=>dispatch(removeFromCart(product.id))}>
                            <FaTrashAlt />
                          </p>
                      </div>
                    </div>
                  ))}
                </div>

              <div className="cart-7">
                <h3>Cart Total</h3>
                <div className="cart-8">
                    <span>Total Items:</span>
                    <span className="cart-8s">{cart.totalQuantity}</span>
                </div>
                <div className="cart-9">
                    <p>Shipping:</p>
                    <p>Shipping to<span>{address}</span></p>
                    <button>Change Address</button>
                </div>
                <div className="cart-10">
                    <span>Total Price:</span>
                    <span className="cart-10s"> Rs.{cart.totalPrice.toFixed(2)}</span>
                </div>
                <button className="cart-7s">Place order</button>
              </div>
            </div>
            </div>
          </div>
        ) : (
          <div className="cart1">
            <img src={emptycart} alt="" className="cart2" />
          </div>
        )}
      </div>
    </>
  );
}

export default CartPage;
