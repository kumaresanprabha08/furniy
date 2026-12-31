import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Trees, BadgeCheck, Truck } from 'lucide-react'
import { categories, shortNames } from '../data/categories'
import { products, rooms } from '../data/products'
import ProductCard from '../components/ProductCard'

const tabs = ['Best Sellers', 'New Arrivals', 'Trending']
const collections = [
  ['credenza', 'Limited edition', 'The Kyoto Walnut Series', 'Fluted American black walnut casegoods with soft-close brass hardware and hand-rubbed oil finish.', 'Shop Kyoto Series'],
  ['sofa', 'Most requested', 'Oat & Bouclé Modular', 'Deep-seated modular seating upholstered in stain-resistant Belgian linen and Italian bouclé.', 'Shop Modular Seating'],
]
const promises = [
  [Trees, 'FSC-Certified Hardwoods', 'Kiln-dried solid walnut, white oak, and ash sourced from responsibly managed forests.'],
  [BadgeCheck, '10-Year Structural Guarantee', 'Every frame, joint, and spring suspension is backed for a decade of daily living.'],
  [Truck, 'White-Glove Delivery & 30-Day Trial', 'In-room assembly and packaging removal, with straightforward 30-day returns.'],
]
const reviews = [
  ['Oslo Linen Sofa, Oatmeal', 'The seat depth hits the exact balance between upright conversation and evening lounging. The oatmeal weave has held up effortlessly with two kids.', 'Maya K., Portland'],
  ['Kyoto Walnut Credenza, 70"', 'Fluting and grain matching across the doors look genuinely bespoke. White-glove delivery team leveled it on our hardwood floor in ten minutes.', 'David R., Chicago'],
]
const Head = ({ title, text, children }) => (
  <div className="head"><div><h2>{title}</h2><p className="muted">{text}</p></div>{children}</div>
)

export default function Home() {
  const [tab, setTab] = useState(tabs[0])
  const [joined, setJoined] = useState(false)
  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__text">
          <span className="badge">Autumn / Winter Lookbook</span>
          <h1 aria-label="Architecture for Quiet Living">{['Architecture', 'for Quiet Living'].map((l) => <span key={l} className="line" aria-hidden="true"><span>{l}</span></span>)}</h1>
          <p>Solid FSC-certified timber, tactile Italian bouclé, and enduring proportions crafted to anchor calm spaces.</p>
        </div>
        <div className="hero__actions">
          <Link className="btn btn--light" to="/collections">Explore Collection</Link>
          <button className="btn btn--ghost" onClick={() => document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' })}>Shop by Room</button>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="row"><h3>Shop by Category</h3><Link className="link" to="/categories">View All Categories</Link></div>
          <div className="categories">
            {categories.map(({ slug, name, Icon }) => (
              <Link key={slug} to={`/shop?category=${slug}`} className="card" aria-label={name}>
                <Icon /><span className="wide">{name}</span><span className="narrow">{shortNames[slug]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="rooms" className="container section">
        <Head title="Shop by Room" text="Thoughtfully proportioned pieces curated for every corner of your home.">
          <Link className="link" to="/categories">Explore All Rooms</Link>
        </Head>
        <div className="grid grid--4">
          {rooms.map(([id, name, img]) => (
            <Link key={id} to={`/shop?room=${id}`} className="card room">
              <span className="zoom"><img src={`/img/${img}.jpg`} alt={name} loading="lazy" /></span>
              <span className="row"><span><b className="wide">{name}</b><b className="narrow">{id === 'office' ? 'Office' : name.split(' ')[0]}</b><br /><small>{products.filter((p) => p.room === id).length} pieces</small></span><ArrowRight /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band band--space collections">
        <div className="container">
        <Head title="Featured Collections" text="Signature series uniting warm architectural joinery with breathable natural textiles." />
        <div className="grid grid--2">
          {collections.map(([img, label, title, text, cta]) => (
            <article key={img} className="card split">
              <img src={`/img/${img}.jpg`} alt={title} loading="lazy" />
              <div><small className="tag">{label}</small><h3>{title}</h3><p className="muted">{text}</p><Link className="link" to="/collections">{cta}</Link></div>
            </article>
          ))}
        </div>
        </div>
      </section>

      <section className="container section">
        <Head title="Curated Pieces" text="Explore customer favorites, just-released silhouettes, and trending designs.">
          <div className="tabs">{tabs.map((t) => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}</div>
        </Head>
        <div className="grid grid--4">{products.filter((p) => p.tab === tab).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="container section">
        <div className="offer">
          <div>
            <small>Seasonal Dining Event</small>
            <h2>Save 15% when pairing any dining table with four chairs</h2>
            <p>Discount applies automatically in your shopping bag. Includes complimentary room-of-choice placement.</p>
          </div>
          <Link className="btn btn--light" to="/shop?room=dining">Shop Dining Sets</Link>
        </div>
      </section>

      <section className="container section feature">
        <img src="/img/workshop.jpg" alt="Craftsman fitting a walnut joint" loading="lazy" />
        <div>
          <small className="tag">Our craftsmanship</small>
          <h2>Built from honest timber, finished by hand</h2>
          <p>Furniy partners directly with family-owned workshops to eliminate retail markups while preserving heirloom mortise-and-tenon joinery.</p>
          {promises.map(([Icon, title, text]) => <div key={title} className="promise"><Icon /><div><b>{title}</b><p className="muted">{text}</p></div></div>)}
        </div>
      </section>

      <section className="container section feature reviews">
        <div>
          <Head title="In Real Homes" text="Notes from Furniy homeowners and interior architects." />
          {reviews.map(([item, quote, who]) => <blockquote key={who} className="card"><b>{item}</b><p><i>“{quote}”</i></p><small>{who}</small></blockquote>)}
        </div>
        <figure className="card">
          <img src="/img/armchair.jpg" alt="Terracotta armchair beside a travertine table" loading="lazy" />
          <figcaption className="row"><span><b>Interior Inspiration</b><br /><small>Styling warm terracotta with travertine</small></span><Link className="btn btn--light" to="/shop?room=living">Shop the Room</Link></figcaption>
        </figure>
      </section>

      <section className="news">
        <div className="container news__inner">
        <div><h2>Join the Furniy Journal</h2><p className="muted">Receive seasonal lookbooks, material care guides, and early access to small-batch releases.</p></div>
        {joined ? <p role="status">Thanks. This is a demo, so nothing was sent.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setJoined(true) }}>
            <input type="email" required placeholder="you@domain.com" aria-label="Email address" />
            <button className="btn">Subscribe</button>
          </form>
        )}
        </div>
      </section>
    </>
  )
}
