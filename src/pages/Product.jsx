import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getProduct, getById, inr, slugify } from '../lib/api.js'
import { useStore } from '../lib/store.jsx'
import { useSEO } from '../lib/seo.js'
import Heart from '../components/Heart.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { NotFound } from './Others.jsx'
const Acc = ({ t, children, open }) => <details open={open} className="border-t border-beige py-3 text-sm"><summary className="cursor-pointer font-medium">{t}</summary><div className="mt-2 leading-relaxed">{children}</div></details>
export default function Product() {
  const p = getProduct(useParams().slug); const { addToBag, setLovedOpen } = useStore()
  const [v, setV] = useState(0), [size, setSize] = useState(''), [qty, setQty] = useState(1), [guide, setGuide] = useState(false), [err, setErr] = useState(false), [sent, setSent] = useState(false), [added, setAdded] = useState(false), [lens, setLens] = useState(null)
  useEffect(() => { setV(0); setSize(''); setQty(1); setSent(false) }, [p?.id])
  useEffect(() => { if (!added) return; const t = setTimeout(() => setAdded(false), 3500); return () => clearTimeout(t) }, [added])
  useSEO(p?.name, p && `${p.name}: ${p.cloth}`)
  if (!p) return <NotFound />
  const views = [...p.images.map(s => ({ s, o: '50% 0%', z: 1 })), { s: p.images[0], o: '50% 30%', z: 2.3 }, { s: p.images[0], o: '50% 90%', z: 2.1 }]
  const vi = Math.min(v, views.length - 1), cur = views[vi], F = .4
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n))
  const onMove = e => { if (e.pointerType !== 'mouse' || window.innerWidth < 1024 || cur.z !== 1) return; const r = e.currentTarget.getBoundingClientRect(); setLens({ L: clamp((e.clientX - r.left) / r.width - F / 2, 0, 1 - F), T: clamp((e.clientY - r.top) / r.height - F / 2, 0, 1 - F) }) }
  const add = () => { if (!size) return setErr(true); addToBag(p.id, size, undefined, qty); setAdded(true) }
  const wa = `https://wa.me/${import.meta.env.VITE_WHATSAPP || ''}?text=${encodeURIComponent('Hi Yalora, I need help with ' + p.name)}`
  const ld = [{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, image: p.images.map(i => `/images/${i}.jpg`), description: p.cloth, offers: { '@type': 'Offer', priceCurrency: 'INR', price: p.price, availability: `https://schema.org/${p.soldOut ? 'OutOfStock' : 'InStock'}` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], [p.category, `/collections/${slugify(p.category)}`], [p.name, `/wardrobe/${p.slug}`]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }]
  const more = p.wornWith.map(getById).filter(Boolean)
  return (
    <div className="mx-auto max-w-7xl px-5 pb-28 pt-6 lg:pb-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" className="mb-5 text-xs"><Link to="/">Home</Link> / <Link to={`/collections/${slugify(p.category)}`}>{p.category}</Link> / {p.name}</nav>
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col-reverse gap-3 lg:flex-row">
          <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">{views.map((w, i) => <button key={i} onClick={() => setV(i)} aria-label={`View ${i + 1}`} aria-current={i === vi} className={`h-24 w-20 shrink-0 overflow-hidden rounded-lg ${i === vi ? 'ring-2 ring-plum' : 'opacity-70'}`}><img src={`/images/${w.s}.jpg`} alt="" className="h-full w-full object-cover" style={{ transform: `scale(${w.z})`, transformOrigin: w.o, objectPosition: 'top' }} /></button>)}</div>
          <div onPointerMove={onMove} onPointerLeave={() => setLens(null)} className={`relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl ${cur.z === 1 ? 'lg:cursor-crosshair' : ''}`} style={{ background: p.color }}>
            <AnimatePresence mode="wait"><motion.div key={vi} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }} className="absolute inset-0">
              <img src={`/images/${cur.s}.jpg`} alt={p.name} className="h-full w-full object-cover object-top transition-transform duration-700" style={{ transform: `scale(${cur.z})`, transformOrigin: cur.o }} /></motion.div></AnimatePresence>
            {lens && <div aria-hidden className="pointer-events-none absolute z-10 border border-plum/50 bg-white/25" style={{ left: `${lens.L * 100}%`, top: `${lens.T * 100}%`, width: `${F * 100}%`, height: `${F * 100}%` }} />}
            <Heart id={p.id} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-ivory/90" />
          </div>
        </div>
        <div className="lg:sticky lg:top-36 lg:self-start">
          {lens && <div aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl lg:block" style={{ background: p.color }}>
            <img src={`/images/${cur.s}.jpg`} alt="" className="absolute max-w-none object-cover object-top" style={{ width: `${100 / F}%`, height: `${100 / F}%`, left: `${-lens.L / F * 100}%`, top: `${-lens.T / F * 100}%` }} /></div>}
          <h1 className="text-4xl md:text-5xl">{p.name}</h1><p className="mt-3 font-display text-2xl">{inr(p.price)} <span className="font-sans text-xs text-plum/70">incl. taxes</span></p>
          <p className="mt-4 leading-relaxed">{p.cloth}</p>
          <div className="mt-6 flex items-center justify-between text-sm"><span className="font-medium">Size</span><button onClick={() => setGuide(true)} className="underline">Size guide</button></div>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">{p.sizes.map(s => <button key={s} role="radio" aria-checked={size === s} onClick={() => { setSize(s); setErr(false) }} className={`h-11 w-11 rounded-full border text-sm ${size === s ? 'border-plum bg-plum text-ivory' : 'border-beige bg-white/60'}`}>{s}</button>)}</div>
          {err && <p role="alert" className="mt-2 text-sm text-[#a3262e]">Please choose a size.</p>}
          {p.soldOut ? (sent ? <p className="mt-6 text-sm">Noted. We will email you when it returns.</p> :
            <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="mt-6 flex"><input required type="email" placeholder="Your email" aria-label="Email" className="min-w-0 flex-1 rounded-l-full border border-beige bg-white/60 px-4" /><button className="rounded-r-full bg-plum px-5 py-3 text-sm font-semibold text-ivory">Notify me</button></form>) :
            <div className="mt-6 flex gap-3">
              <div className="flex items-center rounded-full border border-beige bg-white/60"><button aria-label="Less" onClick={() => setQty(q => Math.max(1, q - 1))} className="h-12 w-10">−</button><span className="w-6 text-center text-sm" aria-live="polite">{qty}</span><button aria-label="More" onClick={() => setQty(q => q + 1)} className="h-12 w-10">+</button></div>
              <button onClick={add} className="flex-1 rounded-full bg-plum py-3.5 text-sm font-semibold text-ivory">Add to Bag</button></div>}
          <p className="mt-4 text-sm">{p.delivery}</p>
          <div className="mt-6"><Acc t="Fabric & care" open>{p.fabric}. {p.care}</Acc><Acc t="Delivery & returns">Free delivery over ₹2,999, otherwise ₹99. Details of returns are in our policies.</Acc><Acc t="Worn (the lookbook)">See this piece on the model in the gallery above. More lookbook images arrive with each chapter.</Acc></div>
          <a href={wa} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-sage px-5 py-2.5 text-sm font-semibold">Not sure? Ask us on WhatsApp</a>
        </div>
      </div>
      <section className="mt-20"><h2 className="text-3xl md:text-4xl">Worn with</h2><ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{more.map(m => <ProductCard key={m.id} p={m} />)}</ul></section>
      {!p.soldOut && <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-beige bg-ivory p-3 lg:hidden"><div className="text-sm"><p className="font-medium">{p.name}</p><p>{inr(p.price)}</p></div><button onClick={add} className="ml-auto rounded-full bg-plum px-8 py-3 text-sm font-semibold text-ivory">Add to Bag</button></div>}
      <AnimatePresence>{added && <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="fixed right-5 top-36 z-50 rounded-2xl bg-plum p-4 text-sm text-ivory shadow-xl">Added to your Bag. <Link to="/bag" className="ml-2 underline">View bag</Link><button onClick={() => { setAdded(false); setLovedOpen(false) }} aria-label="Dismiss" className="ml-3">✕</button></motion.div>}</AnimatePresence>
      {guide && <div role="dialog" aria-modal="true" aria-label="Size guide" className="fixed inset-0 z-50 grid place-items-center bg-plum/50 p-4" onClick={() => setGuide(false)}><div onClick={e => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-ivory p-6"><h2 className="text-2xl">Size guide</h2>
        <table className="mt-4 w-full text-sm"><thead><tr className="text-left"><th>Size</th><th>Bust (in)</th><th>Waist (in)</th></tr></thead><tbody>{[['XS', 32, 26], ['S', 34, 28], ['M', 36, 30], ['L', 38, 32], ['XL', 40, 34]].map(r => <tr key={r[0]} className="border-t border-beige">{r.map((c, i) => <td key={i} className="py-2">{c}</td>)}</tr>)}</tbody></table>
        <button onClick={() => setGuide(false)} className="mt-5 underline">Close</button></div></div>}
    </div>)
}
