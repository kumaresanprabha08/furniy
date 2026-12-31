import { useSearchParams } from 'react-router-dom'
import { products, rooms } from '../data/products'
import { categories } from '../data/categories'
import ProductCard from '../components/ProductCard'

export default function Shop({ title = 'Shop' }) {
  const [params, setParams] = useSearchParams()
  const get = (k) => params.get(k) || ''
  const set = (k, v) => { const next = new URLSearchParams(params); v ? next.set(k, v) : next.delete(k); setParams(next, { replace: true }) }
  const list = products.filter((p) =>
    (!get('category') || p.category === get('category')) && (!get('room') || p.room === get('room')) &&
    (!get('max') || p.price <= +get('max')) && `${p.name} ${p.detail}`.toLowerCase().includes(get('q').toLowerCase()))
  if (get('sort')) list.sort((a, b) => get('sort') === 'low' ? a.price - b.price : b.price - a.price)
  const select = (key, label, options) => (
    <label>{label}<select value={get(key)} onChange={(e) => set(key, e.target.value)}>
      <option value="">{key === 'sort' ? 'Featured' : 'All'}</option>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select></label>
  )
  return (
    <div className="container shop">
      <h1>{title}</h1>
      <div className="filters">
        <label>Search<input type="search" value={get('q')} onChange={(e) => set('q', e.target.value)} /></label>
        {select('category', 'Category', categories.map((c) => [c.slug, c.name]))}
        {select('room', 'Room', rooms.map(([id, name]) => [id, name]))}
        {select('max', 'Price', [['500', 'Up to $500'], ['1000', 'Up to $1,000'], ['1500', 'Up to $1,500']])}
        {select('sort', 'Sort', [['low', 'Price: low to high'], ['high', 'Price: high to low']])}
      </div>
      <p className="muted" role="status">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
      {list.length ? <div className="grid grid--4">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        : <p>Nothing matches. <button className="link plain" onClick={() => setParams({})}>Clear filters</button></p>}
    </div>
  )
}
