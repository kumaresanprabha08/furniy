import { Link, useLocation } from 'react-router-dom'

export default function Confirmation() {
  const { state } = useLocation()
  return (
    <div className="container page">
      {state ? <>
        <h1>Order confirmed</h1>
        <p>Thank you, {state.name}. Your demo order #{state.no} for {state.total} is placed.</p>
      </> : <h1>No recent order</h1>}
      <Link className="btn" to="/collections">Continue shopping</Link>
    </div>
  )
}
