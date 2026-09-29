import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';
import Logo1 from "../../Assets/Logo/Logo_1.jpg";
import {
  FiSearch, FiHeart, FiShoppingCart, FiUser, FiLogOut, FiMenu, FiX, FiChevronDown,
  FiShoppingBag, FiSun, FiMoon, FiSmartphone, FiZap, FiGrid, FiArrowRight, FiInbox, FiPackage, FiClipboard
} from "react-icons/fi";
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../Features/authSlice';
import { applyTheme } from '../../theme';
import HeaderSearch from './HeaderSearch';

const links = [
  { to: "/", label: "Home" },
  { to: "/Shop", label: "Shop" },
  { to: "/Categories", label: "Categories" },
  { to: "/About", label: "About" },
  { to: "/Contact", label: "Contact" },
];

// promo strip messages — edit freely
const promos = [
  { icon: <FiSmartphone />, text: "iPhone 17 series is here", cta: "Shop Apple", to: "/Shop?brand=Apple" },
  { icon: <FiZap />, text: "Galaxy S25 Ultra now in store", cta: "Shop Samsung", to: "/Shop?brand=Samsung" },
  { icon: <FiGrid />, text: "10 top brands, one store", cta: "Browse brands", to: "/Categories" },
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

function Header() {
  const cartCount = useSelector(state => state.cart.totalQuantity)
  const wishCount = useSelector(state => state.wishlist.ids.length)
  const currentUser = useSelector(state => state.auth.currentUser)
  const dispatch = useDispatch()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const accountRef = useRef(null)
  const lastCount = useRef(cartCount)

  // compact header once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menus when the page changes
  useEffect(() => {
    setMenuOpen(false)
    setAccountOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  // close the account dropdown on outside click / Escape
  useEffect(() => {
    if (!accountOpen) return
    const onClick = (e) => accountRef.current && !accountRef.current.contains(e.target) && setAccountOpen(false)
    const onKey = (e) => e.key === 'Escape' && setAccountOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [accountOpen])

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

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  // /Shop?… counts as "Shop"
  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.toLowerCase().startsWith(to.toLowerCase())

  const initial = currentUser?.username?.charAt(0).toUpperCase()

  return (
    <>
      <PromoStrip />
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className='navInner'>
          <Link to="/" className='navLogo' aria-label="MobStore home">
            <img src={Logo1} alt="mob" />
          </Link>

          <ul className={`navLinks ${menuOpen ? 'open' : ''}`}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={() => isActive(link.to) ? 'navLink active' : 'navLink'}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            {/* phone only: wishlist moves into the menu */}
            <li className='navMenuExtra'>
              <NavLink to="/WhishList" className={() => isActive('/WhishList') ? 'navLink active' : 'navLink'}>Wishlist {wishCount > 0 && `(${wishCount})`}</NavLink>
            </li>
          </ul>

          <div className='navSearchWrap'>
            <HeaderSearch />
          </div>

          <div className='navActions'>
            <button className='navIcon navSearchToggle' onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" aria-expanded={searchOpen}>
              {searchOpen ? <FiX /> : <FiSearch />}
            </button>
            <button className='navIcon navTheme' onClick={toggleTheme} data-tip={theme === 'dark' ? 'Light mode' : 'Dark mode'} aria-label="Toggle dark mode">
              <span className='navThemeIcon' key={theme}>{theme === 'dark' ? <FiSun /> : <FiMoon />}</span>
            </button>
            <Link to="/WhishList" className='navIcon navHeart navHideSmall' data-tip="Wishlist" aria-label={`Wishlist, ${wishCount} items`}>
              <FiHeart />
              {wishCount > 0 && <span className='navBadge'>{wishCount > 99 ? '99+' : wishCount}</span>}
            </Link>
            <Link to="/Cart" className='navIcon' data-tip="Cart" aria-label={`Cart, ${cartCount} items`}>
              <FiShoppingCart />
              {cartCount > 0 && <span className={`navBadge ${bump ? 'bump' : ''}`}>{cartCount > 99 ? '99+' : cartCount}</span>}
            </Link>

            <div className='navAccount' ref={accountRef}>
              <button
                className='navAvatarBtn'
                onClick={() => setAccountOpen(!accountOpen)}
                aria-expanded={accountOpen}
                aria-label="Account menu"
              >
                <span className='navAvatar'>{initial || <FiUser />}</span>
                <FiChevronDown className={`navChevron ${accountOpen ? 'up' : ''}`} />
              </button>

              {accountOpen && (
                <div className='navDropdown'>
                  <div className='navDropdownHead'>
                    <span className='navAvatar large'>{initial || <FiUser />}</span>
                    <div>
                      <p className='navDropdownName'>{currentUser?.username}</p>
                      <p className='navDropdownEmail'>{currentUser?.email}</p>
                    </div>
                  </div>
                  <Link to="/Login" className='navDropdownItem'><FiUser /> My account</Link>
                  <Link to="/Orders" className='navDropdownItem'><FiPackage /> My orders</Link>
                  <Link to="/Cart" className='navDropdownItem'><FiShoppingBag /> My cart {cartCount > 0 && <small>{cartCount}</small>}</Link>
                  <Link to="/WhishList" className='navDropdownItem'><FiHeart /> Wishlist {wishCount > 0 && <small>{wishCount}</small>}</Link>
                  {currentUser?.role === 'admin' && (
                    <>
                      <Link to="/Admin/Orders" className='navDropdownItem'><FiClipboard /> Manage orders</Link>
                      <Link to="/Admin/Messages" className='navDropdownItem'><FiInbox /> Customer messages</Link>
                    </>
                  )}
                  <button className='navDropdownItem' onClick={toggleTheme}>
                    {theme === 'dark' ? <FiSun /> : <FiMoon />} {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                  </button>
                  <button className='navDropdownItem danger' onClick={() => dispatch(logout())}><FiLogOut /> Log out</button>
                </div>
              )}
            </div>

            <button className='navIcon navBurger' onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen}>
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* small screens: search opens as a row under the header */}
        {searchOpen && (
          <div className='navSearchRow'>
            <HeaderSearch autoFocus onDone={() => setSearchOpen(false)} />
          </div>
        )}
      </nav>
    </>
  )
}

export default Header;
