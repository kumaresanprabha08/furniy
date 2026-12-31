import Panels from './Panels'
import useMotion from '../useMotion'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Search, Heart, User, ShoppingBag, Menu, X, ArrowUp } from 'lucide-react'

import { useStore } from '../store'

const nav = [['/#rooms', 'Rooms'], ['/categories', 'Categories'], ['/collections', 'Collections'],
  ['/best-sellers', 'Best Sellers'], ['/about', 'About'], ['/contact', 'Contact']]
const footer = [
  ['Shop', [['/shop?room=living', 'Living Room'], ['/shop?room=dining', 'Dining Room'], ['/shop?room=bedroom', 'Bedroom'], ['/shop?room=office', 'Home Office']]],
  ['Support', [['/support#shipping', 'Shipping Policy'], ['/support#returns', '30-Day Returns'], ['/order-tracking', 'Track Your Order'], ['/support#faq', 'Care & FAQ']]],
]
const icons = [['/shop', 'Search products', Search], ['/account#wishlist', 'Wishlist', Heart],
  ['/account#profile', 'My account', User], ['/cart', 'Shopping bag', ShoppingBag]]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash, key } = useLocation()
  const { bag, wishlist, setPanel } = useStore()
  const [scrolled, setScrolled] = useState(false)
  useMotion(pathname)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const openPanel = { 'Search products': 'search', 'Shopping bag': 'bag' }
  // = useStore()
  const counts = { Wishlist: wishlist.length, 'Shopping bag': bag.length }
  useEffect(() => {
    setOpen(false)
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])
  return (
    <>
      <div className="announcement">
        <span>Complimentary White-Glove Delivery on Orders Over $1,500</span>
        <span className="announcement__extra"><Link className="link" to="/shop?room=dining">Seasonal Dining Event: Save 15%</Link> · 30-Day Home Trial</span>
      </div>
      <header className={scrolled ? 'header scrolled' : 'header'}>
        <div className="container header__bar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/" className="logo">Furniy</Link>
          <nav id="main-nav" className={open ? 'nav open' : 'nav'}>
            {nav.map(([to, label]) => to.includes('#') ? <Link key={to} to={to}>{label}</Link> : <NavLink key={to} to={to}>{label}</NavLink>)}
            <Link className="menu-only" to="/account">My account</Link>
            <Link className="menu-only" to="/account#wishlist">Wishlist</Link>
          </nav>
          <div className="icons">
            {icons.map(([to, label, Icon]) => (
              <Link key={label} to={to} onClick={(e) => { if (openPanel[label]) { e.preventDefault(); setPanel(openPanel[label]) } }} className={`icon-btn icon--${label.split(' ').pop()}`} aria-label={counts[label] ? `${label}, ${counts[label]} items` : label}><Icon size={20} />{label === 'Shopping bag' && <span className="bag-label">Bag</span>}{counts[label] > 0 && <span className="count">{counts[label]}</span>}</Link>
            ))}
          </div>
        </div>
      </header>
      <main key={pathname} className="fade"><Outlet /></main>
      <Panels />
      {scrolled && <button className="icon-btn to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={20} /></button>}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <p className="logo">Furniy</p>
              <p>Architectural furniture crafted from sustainably harvested hardwoods and tactile natural textiles.</p>
              <p><a href="mailto:hello@furniy.com">hello@furniy.com</a> · <a href="tel:+18005550194">+1 (800) 555-0194</a></p>
            </div>
            {footer.map(([title, links]) => (
              <nav key={title} aria-label={title}><b>{title}</b>{links.map(([to, label]) => <Link key={label} to={to}>{label}</Link>)}</nav>
            ))}
            <div className="footer__show"><b>Showrooms</b><p>412 Mercer St, New York, NY</p><p>Mon–Sat 10am – 7pm<br />Sun 11am – 6pm</p></div>
          </div>
          <div className="footer__base"><span>© 2026 Furniy Inc. All rights reserved.</span><span><Link to="/support#privacy">Privacy Policy</Link> · <Link to="/support#terms">Terms & Conditions</Link></span></div>
        </div>
      </footer>
    </>
  )
}
