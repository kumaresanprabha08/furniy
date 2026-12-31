import { createContext, useContext, useEffect, useState } from 'react'
const Store = createContext()
const load = (key) => { try { return JSON.parse(localStorage.getItem(key)) || [] } catch { return [] } }

export function StoreProvider({ children }) {
  const [bag, setBag] = useState(() => load('furniy-bag'))
  const [wishlist, setWishlist] = useState(() => load('furniy-wishlist'))
  useEffect(() => localStorage.setItem('furniy-bag', JSON.stringify(bag)), [bag])
  useEffect(() => localStorage.setItem('furniy-wishlist', JSON.stringify(wishlist)), [wishlist])
  const [panel, setPanel] = useState(null) // 'bag' | 'search' | { quick: id }
  const addToBag = (id) => { setBag((b) => [...b, id]); setPanel('bag') }
  const setQty = (id, n) => setBag((b) => [...b.filter((x) => x !== id), ...Array(Math.max(0, n)).fill(id)])
  const clearBag = () => setBag([])
  const toggleWish = (id) => setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id])
  return <Store.Provider value={{ clearBag, panel, setPanel, setQty, bag, wishlist, addToBag, toggleWish }}>{children}</Store.Provider>
}
export const useStore = () => useContext(Store)
