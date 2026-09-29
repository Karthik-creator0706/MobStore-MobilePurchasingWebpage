import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiStar, FiTag } from 'react-icons/fi'
import productsData from '../../../Data/Products/products'
import { productUrl } from '../../../Data/Products/productUrl'
import './HomeHero.css'

const phoneCount = productsData.length
const brandCount = new Set(productsData.map((p) => p.brand)).size

// the phone shown in the hero — change the series to feature another model
// (falls back to the newest, priciest phone if that model is renamed or removed)
const featured =
  productsData.find((p) => p.series === 'iPhone 17 pro') ||
  [...productsData].sort((a, b) => b.releasedYear - a.releasedYear || b.price - a.price)[0]

function HomeHero() {
  return (
    <section className='homeSection heroSection'>
      <div className='hero'>
        <div className='heroText'>
          <span className='heroBadge'>
            <span className='heroBadgeDot' /> New in store · {featured.brand} {featured.series}
          </span>
          <h1>
            The latest phones,<br />
            <span className='heroGradient'>at the best prices.</span>
          </h1>
          <p className='heroLead'>
            Apple, Samsung, OnePlus, Google and more — {phoneCount}+ models from {brandCount} top brands,
            all in one store.
          </p>
          <div className='heroCtas'>
            <Link to='/Shop' className='heroBtn heroBtnPrimary'>
              Shop now <FiArrowRight />
            </Link>
            <Link to='/Categories' className='heroBtn heroBtnGhost'>
              Browse brands
            </Link>
          </div>
          <ul className='heroStats'>
            <li><strong>{phoneCount}+</strong><span>Phones</span></li>
            <li><strong>{brandCount}</strong><span>Brands</span></li>
            <li><strong>24/7</strong><span>Support</span></li>
          </ul>
        </div>

        <div className='heroVisual'>
          <div className='heroGlow' aria-hidden='true' />
          <Link to={productUrl(featured)} className='heroCard'>
            <img src={featured.image} alt={`${featured.brand} ${featured.series}`} />
          </Link>
          <div className='heroChip heroChipTop'>
            <FiStar /> {featured.review}
          </div>
          <div className='heroChip heroChipBottom'>
            <span className='heroChipIcon'><FiTag /></span>
            <span>
              <small>{featured.series}</small>
              <strong>₹{featured.price.toLocaleString('en-IN')}</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeHero
