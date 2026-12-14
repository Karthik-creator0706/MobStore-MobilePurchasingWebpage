import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiShoppingCart } from 'react-icons/fi'

import { companyName } from '../../Data/Products/accessories'
import { productUrl } from '../../Data/Products/productUrl'

const SHOW = 3
const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

// small preview of the cart, shown when the mouse is over the cart button
function MiniCart({ cart, open }) {
  const latest = [...cart.products].reverse().slice(0, SHOW)
  const more = cart.products.length - latest.length

  return (
    <div className={`miniCart ${open ? 'open' : ''}`}>
      {cart.products.length === 0 ? (
        <div className='miniCartEmpty'>
          <span><FiShoppingCart /></span>
          <strong>Your cart is empty</strong>
          <p>Add a product and it will show up here.</p>
          <Link to='/Shop' className='miniCartBtn'>Start shopping <FiArrowRight /></Link>
        </div>
      ) : (
        <>
          <p className='miniCartHead'>
            <strong>Your cart</strong>
            <span>{cart.totalQuantity} {cart.totalQuantity === 1 ? 'item' : 'items'}</span>
          </p>
          <ul>
            {latest.map((item) => (
              <li key={item.id}>
                <Link to={productUrl(item)}>
                  <img src={item.image} alt='' />
                  <span>
                    <strong>{companyName(item.brand)} {item.series}</strong>
                    <small>{item.quantity} × {rupees(item.price)}</small>
                  </span>
                  <b>{rupees(item.totalPrice)}</b>
                </Link>
              </li>
            ))}
          </ul>
          {more > 0 && <p className='miniCartMore'>+ {more} more in your cart</p>}
          <p className='miniCartTotal'><span>Subtotal</span><strong>{rupees(cart.totalPrice)}</strong></p>
          <Link to='/Cart' className='miniCartBtn'>View cart &amp; checkout <FiArrowRight /></Link>
        </>
      )}
    </div>
  )
}

export default MiniCart
