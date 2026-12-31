import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useStore } from '../store'

// Sample orders for the demo. There is no backend.
const orders = [
  { no: 'FNY-84920', date: 'Placed Dec 24, 2026', status: 'In White-Glove Transit', step: 3, total: '$2,780', items: ['sofa', 'chair'] },
  { no: 'FNY-79104', date: 'Delivered Oct 14, 2026', status: 'Delivered', step: 4, total: '$1,240', items: ['table'] },
]
const steps = ['Order Confirmed', 'Quality Check', 'In Transit', 'In-Room Delivery']
const tabs = { orders: 'Orders and Tracking', wishlist: 'Saved Wishlist', profile: 'Profile and Address' }

function Order({ order }) {
  const { addToBag } = useStore()
  return (
    <article className="card stack">
      <div className="row"><span><b>#{order.no}</b><br />{order.date}</span><span><b>{order.total}</b><br />{order.status}</span></div>
      <ol className="steps">{steps.map((s, i) => <li key={s} className={i < order.step ? 'done' : ''}>{s}</li>)}</ol>
      {order.items.map((id) => {
        const p = products.find((x) => x.id === id)
        return <div key={id} className="line-item"><img src={p.image} alt="" /><b>{p.name}</b><button className="btn btn--light" onClick={() => addToBag(id)}>Buy Again</button></div>
      })}
    </article>
  )
}

function Tracker() {
  const [query, setQuery] = useState('')
  const [found, setFound] = useState(null)
  const match = orders.find((o) => o.no === found)
  return (
    <>
      <form className="card filters" onSubmit={(e) => { e.preventDefault(); setFound(query.trim().replace('#', '').toUpperCase()) }}>
        <label>Track an order by number<input required value={query} onChange={(e) => setQuery(e.target.value)} placeholder="FNY-84920" /></label>
        <button className="btn">Track Order</button>
      </form>
      {found && (match ? <Order order={match} /> : <p role="status">No order found. Try the sample number FNY-84920.</p>)}
    </>
  )
}

function Profile() {
  const [saved, setSaved] = useState(false)
  const [data, setData] = useState(() => { try { return JSON.parse(localStorage.getItem('furniy-profile')) || {} } catch { return {} } })
  return (
    <form className="card contact stack" onChange={() => setSaved(false)} onSubmit={(e) => { e.preventDefault(); localStorage.setItem('furniy-profile', JSON.stringify(data)); setSaved(true) }}>
      {[['name', 'Full name'], ['email', 'Email address'], ['address', 'Delivery address']].map(([k, label]) => (
        <label key={k}>{label}<input required type={k === 'email' ? 'email' : 'text'} value={data[k] || ''} onChange={(e) => setData({ ...data, [k]: e.target.value })} /></label>
      ))}
      <button className="btn">Save details</button>
      {saved && <p role="status">Saved in this browser.</p>}
    </form>
  )
}

export default function Account() {
  const { hash, key } = useLocation()
  const { wishlist } = useStore()
  const [tab, setTab] = useState('orders')
  useEffect(() => { setTab(hash === '#wishlist' ? 'wishlist' : hash === '#profile' ? 'profile' : 'orders') }, [hash, key])
  const saved = products.filter((p) => wishlist.includes(p.id))
  return (
    <div className="container shop">
      <h1>My Account</h1>
      <div className="tabs">{Object.entries(tabs).map(([k, t]) => <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)}>{t}</button>)}</div>
      {tab === 'orders' && <><Tracker /><h2>Sample orders</h2>{orders.map((o) => <Order key={o.no} order={o} />)}</>}
      {tab === 'wishlist' && (saved.length ? <div className="grid grid--4">{saved.map((p) => <ProductCard key={p.id} product={p} />)}</div> : <p>No saved pieces yet. Select the heart on any product to save it.</p>)}
      {tab === 'profile' && <Profile />}
    </div>
  )
}

export function OrderTracking() {
  return <div className="container shop"><h1>Track Your Order</h1><Tracker /></div>
}
