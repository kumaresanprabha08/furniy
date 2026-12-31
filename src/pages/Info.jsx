import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductCard from '../components/ProductCard'
import { useStore } from '../store'

const Intro = ({ title, text }) => <div className="head"><div><h1>{title}</h1><p>{text}</p></div></div>

export function Categories() {
  return (
    <div className="container shop">
      <Intro title="Explore by Category" text="Browse every Furniy collection by silhouette, room function, and heirloom material." />
      <div className="grid grid--3">
        {categories.map(({ slug, name }) => {
          const list = products.filter((p) => p.category === slug)
          return (
            <Link key={slug} to={`/shop?category=${slug}`} className="card room">
              <span className="zoom"><img src={list[0].image} alt="" /></span>
              <span className="row"><span><b>{name}</b><br /><small>{list.length} {list.length === 1 ? 'piece' : 'pieces'}, from ${Math.min(...list.map((p) => p.price)).toLocaleString('en-US')}</small></span><span className="link">Explore</span></span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export function BestSellers() {
  const { addToBag, setPanel } = useStore()
  const [top, ...rest] = [...products].sort((a, b) => b.reviews - a.reviews)
  return (
    <div className="container shop">
      <Intro title="Most-Loved Pieces" text="Our most-reviewed sofas, solid wood tables, and architectural storage." />
      <article className="card split">
        <img src={top.image} alt={top.name} />
        <div>
          <h2>{top.name}</h2><p>{top.detail}</p><p><b>${top.price.toLocaleString('en-US')}</b></p>
          <button className="btn" onClick={() => addToBag(top.id)}>Add to Bag</button>
          <button className="btn btn--light" onClick={() => setPanel({ quick: top.id })}>Quick view</button>
        </div>
      </article>
      <div className="grid grid--4">{rest.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  )
}

const team = [['Elena Vance', 'Co-Founder and Creative Director'], ['Marcus Lindqvist', 'Head of Furniture Engineering'], ['Priya Nair', 'Director of Sustainable Sourcing'], ['Julian Reyes', 'Lead Textile and Finish Specialist']]
const story = [
  ['armchair', 'Traditional Joinery, Modern Precision', 'Every dining table, bed frame, and sofa plinth is built using mortise-and-tenon and dowel joinery, never brittle staples. Our wood is kiln-dried to prevent seasonal warping, then finished with low-VOC plant oils that let the natural grain breathe.'],
  ['dining-room', 'Responsible Forestry and Clean Transit', 'We source timber from responsibly managed forests and ship in recyclable corrugated crates with zero polystyrene foam.'],
]

export function About() {
  return (
    <div className="container shop">
      <div className="feature">
        <div>
          <h1>Architecture for Everyday Living</h1>
          <p>Founded in 2018, Furniy began with a simple frustration: furniture was either built to last and priced out of reach, or affordable and destined for a landfill within three years.</p>
          <p>We work directly with family-owned joinery workshops and textile mills to make architectural pieces in solid white oak, black walnut, and natural Belgian linen.</p>
        </div>
        <img src="/img/workshop.jpg" alt="Craftsman fitting a walnut joint" />
      </div>
      <div className="grid grid--4">
        {[['2018', 'Studio founded'], ['100%', 'Solid hardwoods'], ['10 Yr', 'Joinery warranty'], ['30 Day', 'Home trial']].map(([n, t]) => <div key={n} className="card"><h2>{n}</h2><p>{t}</p></div>)}
      </div>
      {story.map(([img, title, text]) => <div key={img} className="feature"><img src={`/img/${img}.jpg`} alt="" /><div><h2>{title}</h2><p>{text}</p></div></div>)}
      <h2>The Studio Behind the Craft</h2>
      <div className="grid grid--4">{team.map(([name, role]) => <div key={name} className="card"><h3>{name}</h3><p className="muted">{role}</p></div>)}</div>
      <p><Link className="btn" to="/collections">Explore Collection</Link></p>
    </div>
  )
}

const faqs = [
  ['How does White-Glove Delivery work?', 'Our team brings your furniture into the room of your choice, assembles it, and removes the packaging. It is complimentary on orders over $1,500.'],
  ['What is covered by the 30-Day Home Trial?', 'Live with your piece for 30 days. If it is not right, contact us to arrange a return.'],
  ['Can I request fabric or wood swatches before ordering?', 'Send us a message below with the finishes you would like to see.'],
  ['Do you offer trade pricing for interior designers?', 'Send us a message with details of your studio and project.'],
]

export function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <div className="container shop">
      <Intro title="We’re Here to Help" text="Questions about finish swatches, room sizing, delivery, or an existing order? Reach our New York studio team." />
      <div className="feature feature--top">
        {sent ? <p role="status" className="card">Thanks. This is a demo, so your message was not sent.</p> : (
          <form className="card contact" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <h2>Send Us a Note</h2>
            <label>Full name<input required /></label>
            <label>Email address<input type="email" required /></label>
            <label>Inquiry topic<select><option>Product and material question</option><option>Existing order</option><option>Trade inquiry</option></select></label>
            <label>Order number (optional)<input /></label>
            <label>Message<textarea rows="4" required /></label>
            <button className="btn">Send Message</button>
          </form>
        )}
        <div className="card">
          <h2>Direct Channels</h2>
          <p><a className="link" href="mailto:hello@furniy.com">hello@furniy.com</a></p>
          <p><a className="link" href="tel:+18005550194">+1 (800) 555-0194</a></p>
          <p>412 Mercer St, New York, NY</p>
          <p>Mon–Sat 10am – 7pm, Sun 11am – 6pm</p>
        </div>
      </div>
      <h2>Frequently Asked Questions</h2>
      {faqs.map(([q, a]) => <details key={q} className="card"><summary><b>{q}</b></summary><p>{a}</p></details>)}
    </div>
  )
}
