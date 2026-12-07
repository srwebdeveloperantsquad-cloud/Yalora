import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { inr, lineItem, totals } from '../lib/api.js'
import { useSEO } from '../lib/seo.js'
import ProductImage from '../components/ProductImage.jsx'
const F = [['name', 'Full name', 'text', 'name', 2], ['email', 'Email', 'email', 'email', 1], ['phone', 'Mobile number', 'tel', 'tel', 1], ['line1', 'Address', 'text', 'address-line1', 2], ['line2', 'Apartment, landmark (optional)', 'text', 'address-line2', 2], ['city', 'City', 'text', 'address-level2', 1], ['state', 'State', 'text', 'address-level1', 1], ['pin', 'PIN code', 'text', 'postal-code', 1]]
const rules = { name: v => v.trim().length > 1 || 'Enter your name.', email: v => /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email.', phone: v => /^[6-9]\d{9}$/.test(v.replace(/\s/g, '')) || 'Enter a 10-digit mobile number.', line1: v => v.trim().length > 4 || 'Enter your address.', city: v => !!v.trim() || 'Enter your city.', state: v => !!v.trim() || 'Enter your state.', pin: v => /^\d{6}$/.test(v) || 'Enter a 6-digit PIN code.' }
export default function Checkout() {
  const { bag, placeOrder } = useStore(); const nav = useNavigate(); useSEO('Checkout')
  const [f, setF] = useState({ name: '', email: '', phone: '', line1: '', line2: '', city: '', state: 'Tamil Nadu', pin: '' }); const [pay, setPay] = useState('online'); const [err, setErr] = useState({})
  if (!bag.length) return <Navigate to="/bag" replace />
  const t = totals(bag)
  const submit = e => {
    e.preventDefault(); const er = {}; Object.entries(rules).forEach(([k, r]) => { const m = r(f[k]); if (m !== true) er[k] = m }); setErr(er)
    if (Object.keys(er).length) return document.querySelector('[aria-invalid="true"]')?.focus()
    const id = 'YAL-' + Date.now().toString().slice(-7)
    placeOrder({ id, date: new Date().toISOString(), items: bag.map(x => ({ ...lineItem(x), size: x.size, qty: x.qty })), ...t, address: f, payment: pay })
    nav(`/thank-you/${id}`, { replace: true })
  }
  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-7xl px-5 py-10">
      <h1 className="text-4xl md:text-5xl">Checkout</h1><p className="mt-2 text-sm">Checking out as a guest. <Link to="/account" className="underline">Have an account?</Link></p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          <section className="rounded-3xl bg-white/70 p-6"><h2 className="text-2xl">Contact & delivery</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">{F.map(([k, l, type, ac, span]) => <label key={k} className={`text-sm ${span === 2 ? 'sm:col-span-2' : ''}`}>{l}
              <input value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} type={type} autoComplete={ac} aria-invalid={!!err[k]} className={`mt-1 w-full rounded-xl border bg-ivory px-4 py-3 ${err[k] ? 'border-[#a3262e]' : 'border-beige'}`} />
              {err[k] && <span role="alert" className="mt-1 block text-xs text-[#a3262e]">{err[k]}</span>}</label>)}</div></section>
          <section className="rounded-3xl bg-white/70 p-6"><h2 className="text-2xl">Delivery</h2>
            <p className="mt-3 flex justify-between rounded-xl border border-plum p-4 text-sm"><span>Standard · 4–6 days</span><span>{t.delivery ? inr(t.delivery) : 'Free'}</span></p></section>
          <section className="rounded-3xl bg-white/70 p-6"><h2 className="text-2xl">Payment</h2>
            <div className="mt-4 space-y-3 text-sm" role="radiogroup">{[['online', 'UPI, cards and netbanking', 'Secure online payment. Connects when the payment gateway is live.'], ['cod', 'Cash on delivery', 'Pay when your order arrives.']].map(([v, l, d]) => <label key={v} className={`flex cursor-pointer gap-3 rounded-xl border p-4 ${pay === v ? 'border-plum bg-blush/40' : 'border-beige'}`}><input type="radio" name="pay" checked={pay === v} onChange={() => setPay(v)} /><span><b className="font-medium">{l}</b><br />{d}</span></label>)}</div></section>
        </div>
        <aside className="h-fit rounded-3xl bg-white/70 p-6 lg:sticky lg:top-36">
          <h2 className="text-2xl">Order summary</h2>
          <ul className="mt-4 space-y-3">{bag.map(x => { const p = lineItem(x); return <li key={x.id + x.size} className="flex gap-3 text-sm"><ProductImage p={p} className="h-20 w-16 shrink-0 rounded-lg" /><div className="flex-1"><p className="font-medium">{p.name}</p><p className="text-plum/70">Size {x.size} · Qty {x.qty}</p></div><p>{inr(p.price * x.qty)}</p></li> })}</ul>
          <dl className="mt-5 space-y-2 border-t border-beige pt-4 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{inr(t.subtotal)}</dd></div><div className="flex justify-between"><dt>Delivery</dt><dd>{t.delivery ? inr(t.delivery) : 'Free'}</dd></div><div className="flex items-end justify-between pt-2"><dt>Total</dt><dd className="font-display text-3xl">{inr(t.total)}</dd></div></dl>
          <button className="mt-6 w-full rounded-full bg-plum py-3.5 text-sm font-semibold text-ivory">Place order · {inr(t.total)}</button>
          <Link to="/bag" className="mt-3 block text-center text-sm underline">Back to bag</Link>
        </aside>
      </div>
    </form>)
}
