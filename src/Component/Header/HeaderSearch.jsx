import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { FiSearch, FiX, FiArrowRight } from "react-icons/fi";
import catalog, { isAccessory } from '../../Data/Products/catalog';
import { accessoryType } from '../../Data/Products/accessories';
import { productUrl } from '../../Data/Products/productUrl';

// what a product can be found by: brand and name, plus words like "charger" for accessories
const searchText = (p) =>
  `${p.brand} ${p.series} ${isAccessory(p) ? `accessory accessories ${accessoryType(p.kind).keywords}` : ''}`.toLowerCase();

// every typed word must appear in the product's search text
export const searchProducts = (query, list = catalog) => {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return list.filter((product) => {
    const text = searchText(product);
    return words.every((word) => text.includes(word));
  });
};

// shown when the empty search box is clicked — edit freely
const ideas = ['iPhone 17', 'Samsung S25', 'Pixel 10', 'OnePlus', 'Charger', 'Earphones']

function HeaderSearch() {
  const navigate = useNavigate()
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const boxRef = useRef(null)
  const listId = useId()

  // keep the box in sync with /Search?q=…
  useEffect(() => {
    if (location.pathname === '/Search') {
      setQuery(new URLSearchParams(location.search).get('q') || '')
    }
  }, [location.pathname, location.search])

  const matches = useMemo(() => searchProducts(query).slice(0, 6), [query])

  useEffect(() => setActive(-1), [query])

  useEffect(() => {
    if (!open) return
    const onClick = (e) => boxRef.current && !boxRef.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  const go = (text) => {
    const q = text.trim()
    if (!q) return
    setOpen(false)
    navigate(`/Search?q=${encodeURIComponent(q)}`)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' && matches.length) {
      e.preventDefault()
      setOpen(true)
      setActive((i) => (i + 1) % matches.length)
    } else if (e.key === 'ArrowUp' && matches.length) {
      e.preventDefault()
      setActive((i) => (i <= 0 ? matches.length - 1 : i - 1))
    } else if (e.key === 'Escape') {
      setOpen(false)
      e.currentTarget.blur()
    }
  }

  // a picked suggestion opens that product's page
  const openProduct = (product) => {
    setOpen(false)
    setQuery('')
    navigate(productUrl(product))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const picked = matches[active]
    if (picked) openProduct(picked)
    else go(query)
  }

  return (
    <form className='navSearch' role='search' onSubmit={onSubmit} ref={boxRef}>
      <FiSearch className='navSearchIcon' />
      <input
        type='text'
        placeholder='Search for phones, accessories and more'
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        aria-label='Search products'
        role='combobox'
        aria-controls={listId}
        aria-autocomplete='list'
        aria-expanded={open && query.trim() !== ''}
      />
      {query && (
        <button type='button' className='navSearchClear' onClick={() => setQuery('')} aria-label='Clear search'>
          <FiX />
        </button>
      )}
      <button type='submit' className='navSearchBtn' aria-label='Search'>
        <FiSearch /> <span>Search</span>
      </button>

      {open && !query.trim() && (
        <div className='navSuggest navIdeas'>
          <p>Try searching for</p>
          <div>
            {ideas.map((idea) => (
              <button type='button' key={idea} onClick={() => { setQuery(idea); go(idea) }}><FiSearch /> {idea}</button>
            ))}
          </div>
        </div>
      )}

      {open && query.trim() && (
        <div className='navSuggest' role='listbox' id={listId}>
          {matches.length === 0 ? (
            <p className='navSuggestEmpty'>Nothing matches “{query.trim()}”</p>
          ) : (
            matches.map((product, i) => (
              <button
                type='button'
                key={`${product.id}-${product.series}`}
                role='option'
                aria-selected={i === active}
                className={`navSuggestItem ${i === active ? 'active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => openProduct(product)}
              >
                <img src={product.image} alt='' />
                <span className='navSuggestText'>
                  <strong>{product.brand} {product.series}</strong>
                  <small>{isAccessory(product) ? accessoryType(product.kind).label : product.releasedYear}</small>
                </span>
                <span className='navSuggestPrice'>₹{product.price.toLocaleString('en-IN')}</span>
              </button>
            ))
          )}
          <button type='button' className='navSuggestAll' onClick={() => go(query)}>
            See all results for “{query.trim()}” <FiArrowRight />
          </button>
        </div>
      )}
    </form>
  )
}

export default HeaderSearch;
