import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  FiX, FiHeadphones, FiHome, FiShoppingBag, FiStar, FiGrid, FiColumns, FiInfo, FiPhone, FiHeart, FiPackage, FiSun, FiMoon, FiChevronRight,
} from 'react-icons/fi'

import { brandLabel, shopBrandUrl } from '../../Data/Products/brands'
import { BRANDS } from '../Shop/shopFiltering'
import logo from '../../Assets/Logo/logo.webp'

const groups = [
  {
    title: 'Shop',
    links: [
      { to: '/', label: 'Home', Icon: FiHome },
      { to: '/Shop', label: 'Shop all phones', Icon: FiShoppingBag },
      { to: '/Accessories', label: 'Accessories', Icon: FiHeadphones },
      { to: '/Shop?sort=newest', label: 'New arrivals', Icon: FiStar },
      { to: '/Categories', label: 'All categories', Icon: FiGrid },
      { to: '/Compare', label: 'Compare phones', Icon: FiColumns },
    ],
  },
  {
    title: 'My shopping',
    links: [
      { to: '/Orders', label: 'My orders', Icon: FiPackage },
      { to: '/WhishList', label: 'Wishlist', Icon: FiHeart, count: 'wish' },
    ],
  },
  {
    title: 'Help',
    links: [
      { to: '/About', label: 'About us', Icon: FiInfo },
      { to: '/Contact', label: 'Contact us', Icon: FiPhone },
    ],
  },
]

// phones and small tablets: the menu slides in from the left
function MobileDrawer({ open, onClose, isActive, wishCount, theme, onToggleTheme }) {
  const closeRef = useRef(null)

  // lock the page behind it, close on Escape, and give focus back to the menu button afterwards
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener?.focus?.()
    }
  }, [open, onClose])

  return (
    <>
      <div className={`navShade drawerShade ${open ? 'open' : ''}`} onClick={onClose} aria-hidden='true' />
      <aside
        className={`drawer ${open ? 'open' : ''}`}
        id='navDrawer'
        role='dialog'
        aria-modal='true'
        aria-label='Menu'
        inert={!open}
        onClick={(e) => e.target.closest('a') && onClose()}
      >
        <div className='drawerHead'>
          <Link to='/' className='navLogo' aria-label='MobStore home'><img src={logo} alt='mob' /></Link>
          <button ref={closeRef} type='button' className='navIcon' onClick={onClose} aria-label='Close menu'><FiX /></button>
        </div>

        <div className='drawerBody'>
          {groups.map((group) => (
            <section key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map(({ to, label, Icon, count }) => (
                  <li key={to}>
                    <Link to={to} className={`drawerLink ${isActive(to) ? 'active' : ''}`}>
                      <Icon /> {label}
                      {count === 'wish' && wishCount > 0 && <em>{wishCount}</em>}
                      <FiChevronRight className='drawerArrow' />
                    </Link>
                  </li>
                ))}
              </ul>
              {group.title === 'Shop' && (
                <ul className='drawerBrands' aria-label='Brands'>
                  {BRANDS.map((b) => (
                    <li key={b}><Link to={shopBrandUrl(b)}>{brandLabel(b)}</Link></li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <button type='button' className='drawerTheme' onClick={onToggleTheme}>
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
          {theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        </button>
      </aside>
    </>
  )
}

export default MobileDrawer
