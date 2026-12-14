import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import logo from "../../Assets/Logo/logo.webp";
import {
  FiHeart, FiShoppingCart, FiMenu, FiX, FiSun, FiMoon, FiSmartphone, FiZap, FiGrid,
  FiArrowRight, FiPackage, FiChevronDown, FiTruck, FiMapPin
} from "react-icons/fi";
import { useSelector } from 'react-redux';
import { applyTheme } from '../../theme';
import { BRANDS } from '../Shop/shopFiltering';
import HeaderSearch from './HeaderSearch';
import MegaMenu from './MegaMenu';
import MiniCart from './MiniCart';
import MobileDrawer from './MobileDrawer';

// links in the second row ("All categories" sits in front of them)
const links = [
  { to: "/", label: "Home" },
  { to: "/Shop", label: "Shop" },
  { to: "/Accessories", label: "Accessories" },
  { to: "/Shop?sort=newest", label: "New Arrivals", tag: "New" },
  { to: "/Shop?price=0-30000", label: "Under ₹30,000" },
  { to: "/Compare", label: "Compare" },
  { to: "/About", label: "About" },
  { to: "/Contact", label: "Contact" },
];

// promo strip messages — edit freely
const promos = [
  { icon: <FiSmartphone />, text: "iPhone 17 series is here", cta: "Shop Apple", to: "/Shop?brand=Apple" },
  { icon: <FiZap />, text: "Galaxy S25 Ultra now in store", cta: "Shop Samsung", to: "/Shop?brand=Samsung" },
  { icon: <FiGrid />, text: `${BRANDS.length} top brands, one store`, cta: "Browse brands", to: "/Categories" },
];
const PROMO_KEY = "mobstore_promo_closed";

function PromoStrip() {
  const [index, setIndex] = useState(0)
  const [closed, setClosed] = useState(() => {
    try { return sessionStorage.getItem(PROMO_KEY) === "1" } catch { return false }
  })

  useEffect(() => {
    if (closed) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % promos.length), 4000)
    return () => clearInterval(timer)
  }, [closed])

  if (closed) return null

  const close = () => {
    setClosed(true)
    try { sessionStorage.setItem(PROMO_KEY, "1") } catch { /* ignore */ }
  }
  const promo = promos[index]

  return (
    <div className='promoStrip'>
      <div className='promoMessage' key={index}>
        <span className='promoIcon'>{promo.icon}</span>
        <span>{promo.text}</span>
        <Link to={promo.to} className='promoCta'>{promo.cta} <FiArrowRight /></Link>
      </div>
      <div className='promoDots'>
        {promos.map((p, i) => (
          <button key={p.text} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`Message ${i + 1}`} />
        ))}
      </div>
      <button className='promoClose' onClick={close} aria-label='Close announcement'><FiX /></button>
    </div>
  )
}

const badge = (n) => (n > 99 ? '99+' : n)

// Two rows. The top one (logo, search, cart) always stays on screen; the second one slides away
// while scrolling down and comes back on scrolling up. On phones the second row is the search box.
function Header() {
  const cart = useSelector(state => state.cart)
  const cartCount = cart.totalQuantity
  const wishCount = useSelector(state => state.wishlist.ids.length)
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [tucked, setTucked] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const lastCount = useRef(cartCount)
  const megaTimer = useRef(null)
  const megaBtn = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0)
      setScrolled(y > 10)
      if (y < 120) setTucked(false)
      else if (Math.abs(y - lastY) < 6) return
      else setTucked(y > lastY)
      lastY = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menus when the page changes
  useEffect(() => {
    setDrawerOpen(false)
    setMegaOpen(false)
    setCartOpen(false)
  }, [location.pathname, location.search])

  // bounce the cart badge when something is added
  useEffect(() => {
    if (cartCount > lastCount.current) {
      setBump(true)
      const timer = setTimeout(() => setBump(false), 450)
      lastCount.current = cartCount
      return () => clearTimeout(timer)
    }
    lastCount.current = cartCount
  }, [cartCount])

  // ---------- "All categories" panel: opens on hover or click, closes on Escape or a click outside ----------
  const closeMega = useCallback(() => {
    clearTimeout(megaTimer.current)
    setMegaOpen(false)
  }, [])

  const hoverMega = (open) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(megaTimer.current)
    megaTimer.current = setTimeout(() => setMegaOpen(open), open ? 120 : 220)
  }

  // a mouse has already opened it by hovering, so its click keeps it open; touch and keyboard toggle it
  const clickMega = (e) => {
    clearTimeout(megaTimer.current)
    setMegaOpen(e.nativeEvent.pointerType === 'mouse' || !megaOpen)
  }

  useEffect(() => () => clearTimeout(megaTimer.current), [])

  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      closeMega()
      megaBtn.current?.focus()
    }
    const onDown = (e) => !navRef.current?.contains(e.target) && closeMega()
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [megaOpen, closeMega])

  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  // "/Shop?sort=newest" is active only with that filter; plain "/Shop" covers every other shop view
  const isActive = (to) => {
    const [path, query] = to.toLowerCase().split('?')
    const here = location.pathname.toLowerCase()
    const search = location.search.toLowerCase().slice(1)
    if (path === '/') return here === '/'
    if (query) return here === path && search === query
    if (path === '/shop') return here === path && !links.some((l) => l.to.includes('?') && isActive(l.to))
    return here.startsWith(path)
  }

  const onCartPage = location.pathname.toLowerCase() === '/cart'

  return (
    <>
      <PromoStrip />
      <div className={`navShade ${megaOpen ? 'open' : ''}`} aria-hidden='true' />

      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${tucked && !megaOpen ? 'tucked' : ''}`} ref={navRef}>
        {/* ---------- top row ---------- */}
        <div className='navTop'>
          <div className='navInner'>
            <button type='button' className='navIcon navBurger' onClick={() => setDrawerOpen(true)} aria-label='Open menu' aria-expanded={drawerOpen} aria-controls='navDrawer'>
              <FiMenu />
            </button>

            <Link to="/" className='navLogo' aria-label="MobStore home">
              <img src={logo} alt="mob" />
            </Link>

            <div className='navSearchWrap'>
              <HeaderSearch />
            </div>

            <div className='navActions'>
              <button type='button' className='navIcon navTheme' onClick={toggleTheme} data-tip={theme === 'dark' ? 'Light mode' : 'Dark mode'} aria-label="Toggle dark mode">
                <span className='navThemeIcon' key={theme}>{theme === 'dark' ? <FiSun /> : <FiMoon />}</span>
              </button>
              <Link to="/Orders" className='navAction navOrders'>
                <span className='navActionIcon'><FiPackage /></span>
                <span className='navActionLabel'>Orders</span>
              </Link>
              <Link to="/WhishList" className='navAction navHeart' aria-label={`Wishlist, ${wishCount} items`}>
                <span className='navActionIcon'>
                  <FiHeart />
                  {wishCount > 0 && <span className='navBadge'>{badge(wishCount)}</span>}
                </span>
                <span className='navActionLabel'>Wishlist</span>
              </Link>

              <div
                className='navCartWrap'
                onPointerEnter={(e) => e.pointerType === 'mouse' && !onCartPage && setCartOpen(true)}
                onPointerLeave={() => setCartOpen(false)}
              >
                <Link to="/Cart" className='navCart' onClick={() => setCartOpen(false)} aria-label={`Cart, ${cartCount} items`}>
                  <span className='navActionIcon'>
                    <FiShoppingCart />
                    {cartCount > 0 && <span className={`navBadge ${bump ? 'bump' : ''}`}>{badge(cartCount)}</span>}
                  </span>
                  <span className='navCartText'>
                    <small>My cart</small>
                    <strong>₹{cart.totalPrice.toLocaleString('en-IN')}</strong>
                  </span>
                </Link>
                <MiniCart cart={cart} open={cartOpen} />
              </div>
            </div>
          </div>
        </div>

        {/* ---------- second row: categories and links (large screens) ---------- */}
        <div className='navBottom'>
          <div className='navInner'>
            <div className='navMegaWrap' onPointerEnter={hoverMega(true)} onPointerLeave={hoverMega(false)}>
              <button
                type='button'
                ref={megaBtn}
                className={`navCatBtn ${megaOpen ? 'open' : ''}`}
                onClick={clickMega}
                aria-expanded={megaOpen}
                aria-controls='navMega'
              >
                <FiGrid /> All Categories <FiChevronDown className='navCatArrow' />
              </button>
              <MegaMenu open={megaOpen} onClose={closeMega} />
            </div>

            <nav aria-label='Main'>
              <ul className='navLinks'>
                {links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={`navLink ${isActive(link.to) ? 'active' : ''}`} aria-current={isActive(link.to) ? 'page' : undefined}>
                      {link.label}
                      {link.tag && <em>{link.tag}</em>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className='navInfo'>
              <span><FiTruck /> Free delivery over ₹10,000</span>
              <Link to='/Contact#stores'><FiMapPin /> Find a store</Link>
            </div>
          </div>
        </div>

        {/* ---------- second row on phones: search ---------- */}
        <div className='navSearchRow'>
          <HeaderSearch />
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        isActive={isActive}
        wishCount={wishCount}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </>
  )
}

export default Header;
