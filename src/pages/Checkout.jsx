import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../store'

const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 })
const find = (id) => products.find((p) => p.id === id)

function useTotals() {
  const { bag } = useStore()
  const ids = [...new Set(bag)].filter(find)
  const qty = (id) => bag.filter((x) => x === id).length
  const subtotal = ids.reduce((s, id) => s + find(id).price * qty(id), 0)
  const sets = Math.min(qty('table'), Math.floor(qty('dining') / 4))
  const discount = sets * (find('table').price + 4 * find('dining').price) * .15
  return { ids, qty, subtotal, discount, total: subtotal - discount }
}

function Summary({ editable }) {
  const { setQty } = useStore()
  const { ids, qty, subtotal, discount, total } = useTotals()
  return (
    <div className="card stack">
      <h2>Order summary</h2>
      {ids.map((id) => (
        <div key={id} className="line-item">
          <img src={find(id).image} alt="" />
          <div><b>{find(id).name}</b><br />{money(find(id).price)} × {qty(id)}</div>
          {editable && <div className="qty">
            <button onClick={() => setQty(id, qty(id) - 1)} aria-label="Decrease quantity">−</button>
            <button onClick={() => setQty(id, qty(id) + 1)} aria-label="Increase quantity">+</button>
          </div>}
        </div>
      ))}
      <p className="row"><span>Subtotal</span><span>{money(subtotal)}</span></p>
      {discount > 0 && <p className="row"><span>Dining set, 15% off</span><span>−{money(discount)}</span></p>}
      <p className="row"><b>Total</b><b>{money(total)}</b></p>
    </div>
  )
}

const Empty = () => <p>Your bag is empty. <Link className="link" to="/collections">Browse the collection</Link></p>

export function Cart() {
  const { ids } = useTotals()
  return (
    <div className="container shop">
      <h1>Shopping Cart</h1>
      {ids.length ? <><Summary editable /><p><Link className="btn" to="/checkout">Proceed to Checkout</Link></p></> : <Empty />}
    </div>
  )
}

const fields = [['name', 'Full name', 'text'], ['email', 'Email address', 'email'], ['phone', 'Phone number', 'tel'], ['address', 'Delivery address', 'text'], ['city', 'City', 'text'], ['zip', 'Postal code', 'text']]

export function Checkout() {
  const { clearBag } = useStore()
  const { ids, total } = useTotals()
  const navigate = useNavigate()
  const [saved] = useState(() => { try { return JSON.parse(localStorage.getItem('furniy-profile')) || {} } catch { return {} } })
  if (!ids.length) return <div className="container shop"><h1>Checkout</h1><Empty /></div>
  const place = (e) => {
    e.preventDefault()
    const order = { no: 'FNY-' + String(Date.now()).slice(-5), total: money(total), name: new FormData(e.target).get('name') }
    navigate('/order-confirmation', { state: order })
    clearBag()
  }
  return (
    <div className="container shop">
      <h1>Checkout</h1>
      <div className="feature feature--top">
        <form className="card contact stack" onSubmit={place}>
          <h2>Delivery details</h2>
          {fields.map(([k, label, type]) => <label key={k}>{label}<input name={k} type={type} required pattern={type === 'email' ? undefined : '.*\\S.*'} defaultValue={saved[k] || ''} /></label>)}
          <p className="muted">This is a demo. No payment is taken and no card details are needed.</p>
          <button className="btn">Place Order</button>
        </form>
        <Summary />
      </div>
    </div>
  )
}
