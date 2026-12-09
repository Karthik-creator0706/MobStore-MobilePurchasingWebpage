import React from 'react'
import { Link } from 'react-router-dom'
import { brandNames, shopBrandUrl } from '../../../Data/Products/brands'
import { brandLogos, logoZoom } from '../../../Data/Products/brandLogos'
import './BrandMarquee.css'

const brands = Object.keys(brandNames)

// one row of brand chips; rendered twice so the strip loops without a gap
const Row = ({ hidden }) => (
  <ul className='marqueeRow' aria-hidden={hidden || undefined}>
    {brands.map((b) => (
      <li key={b}>
        <Link to={shopBrandUrl(b)} className='marqueeChip' tabIndex={hidden ? -1 : undefined} aria-label={`Shop ${brandNames[b]}`}>
          {brandLogos[b] ? (
            <img src={brandLogos[b]} alt='' style={logoZoom[b] ? { transform: `scale(${logoZoom[b]})` } : undefined} />
          ) : (
            <span className='marqueeName'>{brandNames[b]}</span>
          )}
        </Link>
      </li>
    ))}
  </ul>
)

function BrandMarquee() {
  return (
    <section className='homeSection marqueeSection' aria-label='Brands we sell'>
      <div className='marquee'>
        <div className='marqueeTrack'>
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  )
}

export default BrandMarquee
