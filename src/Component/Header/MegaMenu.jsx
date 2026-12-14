import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiBookOpen, FiCamera, FiBatteryCharging, FiSmartphone, FiZap } from 'react-icons/fi'
import { IoGameControllerOutline } from 'react-icons/io5'

import productsData from '../../Data/Products/products'
import { ACCESSORY_BRANDS, accessoriesUrl, accessoryCover, companyName } from '../../Data/Products/accessories'
import { brandLabel, shopBrandUrl } from '../../Data/Products/brands'
import { brandLogos, logoZoom } from '../../Data/Products/brandLogos'
import { productUrl } from '../../Data/Products/productUrl'
import { BRANDS, FEATURES, PRICE_RANGES, inPriceRange, sorters } from '../Shop/shopFiltering'

const featureIcons = {
  foldable: FiBookOpen,
  gaming: IoGameControllerOutline,
  zoom: FiCamera,
  battery: FiBatteryCharging,
  compact: FiSmartphone,
  fastcharge: FiZap,
}

// phone shown in the orange card — change the series name to feature another one
const FEATURED = 'iPhone 17 pro'
const featured = productsData.find((p) => p.series === FEATURED) || [...productsData].sort(sorters.newest)[0]

// the logo boxes here are small, so the wide logos are zoomed less than on the categories page
const MAX_ZOOM = 1.35

const brands = BRANDS.map((brand) => ({
  brand,
  count: productsData.filter((p) => p.brand === brand).length,
}))

const budgets = PRICE_RANGES.map((range) => ({
  ...range,
  count: productsData.filter((p) => inPriceRange(p.price, [range.id])).length,
}))

// the big panel under "All categories": brands, budgets, features and one featured phone
function MegaMenu({ open, onClose }) {
  // any link in the panel closes it, also when it leads to the page already open
  const closeOnLink = (e) => e.target.closest('a') && onClose()

  return (
    <div className={`mega ${open ? 'open' : ''}`} id='navMega' onClick={closeOnLink}>
      <div className='megaInner'>
        <section className='megaBrands'>
          <h3>Shop by brand</h3>
          <ul>
            {brands.map(({ brand, count }) => (
              <li key={brand}>
                <Link to={shopBrandUrl(brand)} className='megaBrand'>
                  <span className='megaBrandLogo'>
                    {brandLogos[brand]
                      ? <img src={brandLogos[brand]} alt='' loading='lazy' style={{ transform: `scale(${Math.min(logoZoom[brand] || 1, MAX_ZOOM)})` }} />
                      : <b>{brandLabel(brand)}</b>}
                  </span>
                  <span className='megaBrandText'>
                    <strong>{brandLabel(brand)}</strong>
                    <small>{count} phones</small>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link to='/Categories' className='megaBrand megaAll'>
                View all <FiArrowRight />
              </Link>
            </li>
          </ul>
        </section>

        <section className='megaList'>
          <h3>Shop by budget</h3>
          <ul>
            {budgets.map((b) => (
              <li key={b.id}>
                <Link to={`/Shop?price=${b.id}`}>{b.label} <small>{b.count}</small></Link>
              </li>
            ))}
          </ul>
        </section>

        <section className='megaList'>
          <h3>Shop by feature</h3>
          <ul>
            {FEATURES.map((f) => {
              const Icon = featureIcons[f.id] || FiSmartphone
              return (
                <li key={f.id}>
                  <Link to={`/Shop?feature=${f.id}`}><Icon /> {f.label}</Link>
                </li>
              )
            })}
          </ul>
        </section>

        <Link to={productUrl(featured)} className='megaCard'>
          <span className='megaCardTag'>Featured</span>
          <img src={featured.image} alt='' loading='lazy' />
          <small>{brandLabel(featured.brand)}</small>
          <strong>{featured.series}</strong>
          <span className='megaCardFoot'>
            ₹{featured.price.toLocaleString('en-IN')} <i><FiArrowRight /></i>
          </span>
        </Link>

        <section className='megaAcc'>
          <h3>Accessories by company</h3>
          <ul>
            {ACCESSORY_BRANDS.map((b) => (
              <li key={b}>
                <Link to={accessoriesUrl('', b)}><img src={accessoryCover(b)} alt='' loading='lazy' /> {companyName(b)}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default MegaMenu
