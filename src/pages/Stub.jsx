import { Link } from 'react-router-dom'
// Temporary: each route gets its own page in a later step.
export default function Stub({ title }) {
  return (
    <div className="container page">
      <h1>{title}</h1>
      <p>This page is still being built.</p>
      <Link className="btn btn--light" to="/">Back to home</Link>
    </div>
  )
}
