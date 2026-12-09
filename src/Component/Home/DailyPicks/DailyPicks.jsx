import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { FiClock, FiArrowRight, FiShoppingCart } from 'react-icons/fi'
import productsData from '../../../Data/Products/products'
import { brandLabel } from '../../../Data/Products/brands'
import { productUrl } from '../../../Data/Products/productUrl'
import { useAddToCart, CartToast } from '../../ProductCard/ProductCard'
import { useMidnightCountdown, usePointerTilt } from '../../../fx'
import './DailyPicks.css'

const PICKS = 3

// three phones from different brands, chosen from today's date so everyone sees the same picks
// and they change at midnight
function picksFor(date) {
  const day = Math.floor(new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() / 86400000)
  const recent = productsData.filter((p) => p.releasedYear >= 2024)
  const pool = recent.length >= PICKS ? recent : productsData
  const out = []
  const brands = new Set()
  for (let i = 0; out.length < PICKS && i < pool.length * 2; i++) {
    const p = pool[(day * 7 + i * 13) % pool.length]
    if (brands.has(p.brand) && i < pool.length) continue
    if (out.includes(p)) continue
    brands.add(p.brand)
    out.push(p)
  }
  return out
}

function PickCard({ product, onAdd, rank }) {
  const tilt = usePointerTilt(8)
  const name = `${brandLabel(product.brand)} ${product.series}`
  return (
    <article className='pickCard' {...tilt}>
      <span className='pickRank'>#{rank}</span>
      <Link to={productUrl(product)} className='pickMedia' aria-label={name}>
        <img src={product.image} alt='' loading='lazy' />
      </Link>
      <div className='pickBody'>
        <small>{brandLabel(product.brand)}</small>
        <h3><Link to={productUrl(product)}>{product.series}</Link></h3>
        <div className='pickFoot'>
          <strong>₹{product.price.toLocaleString('en-IN')}</strong>
          <button onClick={() => onAdd(product)} aria-label={`Add ${name} to cart`}>
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </article>
  )
}

function DailyPicks() {
  const { h, m, s } = useMidnightCountdown()
  const [handleAdd, toast] = useAddToCart()
  // recompute only when the date changes (the countdown re-renders every second)
  const today = new Date().toDateString()
  const picks = useMemo(() => picksFor(new Date(today)), [today])

  return (
    <section className='homeSection'>
      <div className='picks'>
        <div className='picksIntro'>
          <span className='picksEyebrow'><FiClock /> Today's spotlight</span>
          <h2>Hand-picked phones,<br /><span>fresh every day.</span></h2>
          <p>Three standout phones from different brands. New picks drop at midnight.</p>

          <div className='picksTimer' role='timer' aria-label={`New picks in ${h} hours ${m} minutes`}>
            {[['Hours', h], ['Mins', m], ['Secs', s]].map(([label, v]) => (
              <div className='picksUnit' key={label}>
                <strong key={v}>{v}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <Link to='/Shop?sort=newest' className='picksLink'>
            See all new phones <FiArrowRight />
          </Link>
        </div>

        <div className='picksGrid'>
          {picks.map((p, i) => (
            <PickCard key={p.id} product={p} onAdd={handleAdd} rank={i + 1} />
          ))}
        </div>
      </div>
      <CartToast message={toast} />
    </section>
  )
}

export default DailyPicks
