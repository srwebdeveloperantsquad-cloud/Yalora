import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '../lib/store.jsx'
import { inr } from '../lib/api.js'
import { useSEO } from '../lib/seo.js'
import ProductImage from '../components/ProductImage.jsx'
const day = (d, n) => new Date(new Date(d).getTime() + n * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
export default function ThankYou() {
  const { id } = useParams(); const { orders } = useStore(); const o = orders.find(x => x.id === id); useSEO('Thank you')
  if (!o) return <div className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="text-4xl">We could not find that order.</h1><Link to="/account" className="mt-6 inline-block underline">Go to Your Yalora</Link></div>
  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <div className="text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-plum text-2xl text-ivory">✓</motion.div>
        <h1 className="mt-6 text-4xl md:text-5xl">Thank you, {o.address.name.split(' ')[0]}.</h1>
        <p className="mt-3">Your order <b>{o.id}</b> is confirmed. A note will be sent to {o.address.email}.</p>
        <p className="mt-1 text-sm">Estimated delivery: {day(o.date, 4)} – {day(o.date, 6)}</p>
      </div>
      <div className="mt-10 rounded-3xl bg-white/70 p-6">
        <ul className="space-y-3">{o.items.map(p => <li key={p.name + p.size} className="flex gap-3 text-sm"><ProductImage p={p} className="h-20 w-16 shrink-0 rounded-lg" /><div className="flex-1"><p className="font-medium">{p.name}</p><p className="text-plum/70">Size {p.size} · Qty {p.qty}</p></div><p>{inr(p.price * p.qty)}</p></li>)}</ul>
        <dl className="mt-5 space-y-1 border-t border-beige pt-4 text-sm"><div className="flex justify-between"><dt>Delivery</dt><dd>{o.delivery ? inr(o.delivery) : 'Free'}</dd></div><div className="flex justify-between"><dt>Total ({o.payment === 'cod' ? 'pay on delivery' : 'online'})</dt><dd className="font-display text-2xl">{inr(o.total)}</dd></div></dl>
        <div className="mt-5 border-t border-beige pt-4 text-sm"><p className="font-medium">Shipping to</p><address className="not-italic">{o.address.name}<br />{o.address.line1}{o.address.line2 && `, ${o.address.line2}`}<br />{o.address.city}, {o.address.state} {o.address.pin}<br />{o.address.phone}</address></div>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/wardrobe" className="rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-ivory">Continue shopping</Link><Link to="/account" className="rounded-full border border-plum px-7 py-3.5 text-sm font-semibold">Your Yalora</Link>
        <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP || ''}?text=${encodeURIComponent('Hi Yalora, about order ' + o.id)}`} target="_blank" rel="noreferrer" className="rounded-full bg-sage px-7 py-3.5 text-sm font-semibold">Ask us on WhatsApp</a></div>
    </div>)
}
