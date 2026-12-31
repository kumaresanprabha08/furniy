import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useStore } from '../store'

export default function ProductCard({ product: p }) {
  const { setPanel, wishlist, addToBag, toggleWish } = useStore()
  const [added, setAdded] = useState(false)
  const saved = wishlist.includes(p.id)
  return (
    <article className="card product">
      <div className="product__media">
        <Link to={`/product/${p.id}`} className="zoom"><img src={p.image} alt={p.name} loading="lazy" /></Link>
        <button className="quick btn btn--light" onClick={() => setPanel({ quick: p.id })}>Quick view</button>
        <span className="badge">{p.tab.replace(/s$/, '')}</span>
        <button className="icon-btn wish" onClick={() => toggleWish(p.id)} aria-pressed={saved} aria-label={`Save ${p.name}`}>
          <Heart size={18} fill={saved ? 'var(--accent)' : 'none'} />
        </button>
      </div>
      <div className="row"><h3>{p.name}</h3><strong>${p.price.toLocaleString('en-US')}</strong></div>
      <p className="muted">{p.detail}</p>
      <div className="swatches" aria-label={`${p.colors.length} finishes`}>{p.colors.map((c) => <span key={c} style={{ background: c }} />)}</div>
      <p className="muted">{p.rating.toFixed(1)} out of 5 ({p.reviews})</p>
      <button className="btn" data-added={added} onClick={() => { addToBag(p.id); setAdded(true) }}>{added ? 'Added. Add another' : 'Add to Bag'}</button>
    </article>
  )
}
