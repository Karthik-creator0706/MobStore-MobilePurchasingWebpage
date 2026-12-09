import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiStar, FiTag, FiTruck, FiShield } from 'react-icons/fi'
import productsData from '../../../Data/Products/products'
import { productUrl } from '../../../Data/Products/productUrl'
import { brandLabel } from '../../../Data/Products/brands'
import { usePointerTilt, useCountUp } from '../../../fx'
import './HomeHero.css'

const phoneCount = productsData.length
const brandCount = new Set(productsData.map((p) => p.brand)).size

// phones the hero rotates through — change the series names to feature other models
// (any name that no longer exists is skipped; if none are found, the newest phones are used)
const FEATURED_SERIES = ['iPhone 17 pro', 'S25 ultra Series', 'Pixel 10 pro 5G', '15 No Series 5G']
const byNewest = [...productsData].sort((a, b) => b.releasedYear - a.releasedYear || b.price - a.price)
const picked = FEATURED_SERIES.map((s) => productsData.find((p) => p.series === s)).filter(Boolean)
const featuredList = picked.length ? picked : byNewest.slice(0, 4)

const ROTATE_MS = 4500

function Stat({ to, suffix = '', label, text }) {
  const [ref, value] = useCountUp(to || 0)
  return (
    <li ref={ref}>
      <strong>{text || `${value}${suffix}`}</strong>
      <span>{label}</span>
    </li>
  )
}

function HomeHero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const tilt = usePointerTilt(10)
  const featured = featuredList[index]

  useEffect(() => {
    if (paused || featuredList.length < 2) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % featuredList.length), ROTATE_MS)
    return () => clearTimeout(timer)
  }, [index, paused])

  return (
    <section className='homeSection heroSection'>
      <div className='hero' {...tilt}>
        <div className='heroGlow' aria-hidden='true' />
        <div className='heroGrid' aria-hidden='true' />

        <div className='heroText'>
          <span className='heroBadge'>
            <span className='heroBadgeDot' /> New in store · {brandLabel(featuredList[0].brand)} {featuredList[0].series}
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
            <Stat to={phoneCount} suffix='+' label='Phones' />
            <Stat to={brandCount} label='Brands' />
            <Stat text='24/7' label='Support' />
          </ul>
        </div>

        <div
          className='heroVisual'
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className='heroRing' aria-hidden='true' />
          <Link to={productUrl(featured)} className='heroCard' aria-label={`${featured.brand} ${featured.series}`}>
            <img key={featured.id} src={featured.image} alt='' />
            <span className='heroCardShine' aria-hidden='true' />
          </Link>

          <div className='heroChip heroChipTop' key={`r${featured.id}`}>
            <FiStar /> {featured.review}
          </div>
          <div className='heroChip heroChipBottom' key={`p${featured.id}`}>
            <span className='heroChipIcon'><FiTag /></span>
            <span>
              <small>{brandLabel(featured.brand)} {featured.series}</small>
              <strong>₹{featured.price.toLocaleString('en-IN')}</strong>
            </span>
          </div>
          <div className='heroChip heroChipSide'>
            <FiTruck /> Free delivery
          </div>

          {featuredList.length > 1 && (
            <div className='heroPicker' role='tablist' aria-label='Featured phones'>
              {featuredList.map((p, i) => (
                <button
                  key={p.id}
                  role='tab'
                  aria-selected={i === index}
                  aria-label={`${p.brand} ${p.series}`}
                  className={i === index ? 'active' : ''}
                  onClick={() => setIndex(i)}
                >
                  <img src={p.image} alt='' />
                  {i === index && !paused && <span className='heroPickerBar' style={{ animationDuration: `${ROTATE_MS}ms` }} />}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className='heroTrust'>
          <FiShield /> Free delivery over ₹10,000 · 30-day money back · Secure UPI &amp; card payments
        </p>
      </div>
    </section>
  )
}

export default HomeHero
