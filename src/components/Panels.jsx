import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, Minus, Plus } from 'lucide-react'
import { products } from '../data/products'
import { useStore } from '../store'

const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 })
const find = (id) => products.find((p) => p.id === id)

export default function Panels() {
  const { panel, setPanel, bag, setQty, addToBag } = useStore()
  const [query, setQuery] = useState('')
  const ref = useRef()
  const { pathname, search } = useLocation()
  useEffect(() => setPanel(null), [pathname, search])
  useEffect(() => {
    if (panel && !ref.current.open) ref.current.showModal()
    if (!panel && ref.current.open) ref.current.close()
  }, [panel])

  const ids = [...new Set(bag)].filter(find)
  const qty = (id) => bag.filter((x) => x === id).length
  const subtotal = ids.reduce((sum, id) => sum + find(id).price * qty(id), 0)
  const sets = Math.min(qty('table'), Math.floor(qty('dining') / 4))
  const discount = sets * (find('table').price + 4 * find('dining').price) * .15
  const results = products.filter((p) => `${p.name} ${p.detail}`.toLowerCase().includes(query.toLowerCase()))
  const quick = panel?.quick && find(panel.quick)
  const kind = quick ? 'quick' : panel

  return (
    <dialog ref={ref} className={`panel panel--${kind}`} aria-label={quick ? quick.name : kind === 'bag' ? 'Shopping bag' : 'Search'}
      onClose={() => setPanel(null)} onClick={(e) => e.target === ref.current && setPanel(null)}>
      <div className="panel__body">
        <button className="icon-btn panel__close" onClick={() => setPanel(null)} aria-label="Close"><X size={20} /></button>
        {kind === 'search' && <>
          <h2>Search</h2>
          <input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Sofa, oak, lamp" aria-label="Search products" />
          {results.map((p) => <Link key={p.id} className="line-item" to={`/shop?q=${encodeURIComponent(p.name)}`}><img src={p.image} alt="" /><b>{p.name}</b><span>{money(p.price)}</span></Link>)}
          {!results.length && <p>No matches. Try “oak” or “sofa”.</p>}
        </>}
        {kind === 'bag' && <>
          <h2>Your bag</h2>
          {!ids.length && <p>Your bag is empty. <Link className="link" to="/shop">Browse the shop</Link></p>}
          {ids.map((id) => (
            <div key={id} className="line-item">
              <img src={find(id).image} alt="" />
              <div><b>{find(id).name}</b><br />{money(find(id).price)}<br /><button className="link plain" onClick={() => setQty(id, 0)}>Remove</button></div>
              <div className="qty">
                <button onClick={() => setQty(id, qty(id) - 1)} aria-label="Decrease quantity"><Minus size={14} /></button>
                {qty(id)}
                <button onClick={() => setQty(id, qty(id) + 1)} aria-label="Increase quantity"><Plus size={14} /></button>
              </div>
            </div>
          ))}
          {discount > 0 && <p className="row"><span>Dining set, 15% off</span><span>−{money(discount)}</span></p>}
          <p className="row"><b>Subtotal</b><b>{money(subtotal - discount)}</b></p>
          {ids.length > 0 && <><Link className="btn" to="/checkout">Checkout</Link><Link className="link" to="/cart">View cart</Link></>}
        </>}
        {quick && <div className="quickview">
          <span className="zoom"><img src={quick.image} alt={quick.name} /></span>
          <div><h2>{quick.name}</h2><p>{quick.detail}</p><p><b>{money(quick.price)}</b></p><button className="btn" onClick={() => addToBag(quick.id)}>Add to Bag</button></div>
        </div>}
      </div>
    </dialog>
  )
}
