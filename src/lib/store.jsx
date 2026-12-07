import { createContext, useContext, useEffect, useState } from 'react'
const Ctx = createContext()
export const useStore = () => useContext(Ctx)
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || [] } catch { return [] } }
export function StoreProvider({ children }) {
  const [bag, setBag] = useState(() => load('y_bag'))
  const [loved, setLoved] = useState(() => load('y_loved')) // guests save without an account
  const [orders, setOrders] = useState(() => load('y_orders'))
  const [lovedOpen, setLovedOpen] = useState(false)
  useEffect(() => { localStorage.setItem('y_bag', JSON.stringify(bag)) }, [bag])
  useEffect(() => { localStorage.setItem('y_loved', JSON.stringify(loved)) }, [loved])
  useEffect(() => { localStorage.setItem('y_orders', JSON.stringify(orders)) }, [orders])
  const addToBag = (id, size = 'M', custom, qty = 1) => setBag(b => {
    const i = b.findIndex(x => x.id === id && x.size === size)
    if (i > -1) return b.map((x, j) => j === i ? { ...x, qty: x.qty + qty } : x)
    return [...b, { id, size, qty, custom }]
  })
  const setQty = (id, size, qty) => setBag(b => qty < 1 ? b.filter(x => !(x.id === id && x.size === size)) : b.map(x => x.id === id && x.size === size ? { ...x, qty } : x))
  const removeFromBag = (id, size) => setQty(id, size, 0)
  const toggleLoved = id => setLoved(l => l.includes(id) ? l.filter(x => x !== id) : [...l, id])
  const placeOrder = o => { setOrders(l => [o, ...l]); setBag([]) } // TODO: POST to backend / WooCommerce
  const count = bag.reduce((s, x) => s + x.qty, 0)
  return <Ctx.Provider value={{ bag, addToBag, setQty, removeFromBag, count, loved, toggleLoved, lovedOpen, setLovedOpen, orders, placeOrder }}>{children}</Ctx.Provider>
}
