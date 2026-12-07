import { products } from '../data/products.js'
export { products }
// Replace with fetch(`${import.meta.env.VITE_WC_URL}/wp-json/wc/v3/products`) when the backend is ready.
export const getProducts = async () => products
export const getProduct = (slug) => products.find(p => p.slug === slug)
export const getById = (id) => products.find(p => p.id === id)
export const inr = n => '₹' + n.toLocaleString('en-IN')
export const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const FREE_AT = 2999
export const lineItem = x => x.custom || getById(x.id)
export const totals = bag => { const subtotal = bag.reduce((s, x) => s + lineItem(x).price * x.qty, 0); const delivery = subtotal === 0 || subtotal >= FREE_AT ? 0 : 99; return { subtotal, delivery, total: subtotal + delivery } }
