import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import { Categories, BestSellers, About, Contact } from './pages/Info'
import Account, { OrderTracking } from './pages/Account'
import { Cart, Checkout } from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import Stub from './pages/Stub'

const routes = [
  ['product/:id', 'Product Details'], 
  
  
  ['support', 'Support and Policies'], ['*', 'Page not found']]

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="account" element={<Account />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation" element={<Confirmation />} />
        <Route path="order-tracking" element={<OrderTracking />} />
        <Route key="collections" path="collections" element={<Shop key="c" title="All Furniture and Objects" />} />
        <Route key="categories" path="categories" element={<Categories />} />
        <Route key="best-sellers" path="best-sellers" element={<BestSellers />} />
        <Route key="about" path="about" element={<About />} />
        <Route key="contact" path="contact" element={<Contact />} />
        {routes.map(([path, title]) => <Route key={path} path={path} element={<Stub key={path} title={title} />} />)}
      </Route>
    </Routes>
  )
}
