import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { viewLooks } from '../data/products.js'
import { inr } from '../lib/api.js'
import { useStore } from '../lib/store.jsx'
export default function LookViewer() {
  const [n, setN] = useState(0); const [added, setAdded] = useState({}); const { addToBag } = useStore()
  const look = viewLooks[n]; const sub = look.pieces.reduce((s, p) => s + p.price, 0); const off = Math.round(sub * .1)
  const add = p => { addToBag(p.id, 'M', { name: p.name, price: p.price, images: [look.image], color: '#D4C0AC' }); setAdded(a => ({ ...a, [p.id]: true })) }
  const claim = () => { look.pieces.forEach(p => addToBag(p.id, 'M', { name: p.name, price: Math.round(p.price * .9), images: [look.image], color: '#D4C0AC' })); setAdded(a => ({ ...a, ...Object.fromEntries(look.pieces.map(p => [p.id, true])) })) }
  return (
    <section className="mx-auto max-w-7xl px-5">
      <h2 className="text-4xl md:text-5xl">Wear the whole look.</h2><p className="mt-2">Tap a marker to add that piece, or claim the whole fit.</p>
      <div className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-b from-white to-beige/40 p-6 md:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_360px_340px]">
          <AnimatePresence mode="wait"><motion.div key={look.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="lg:self-start">
            <p className="text-xs">Look 0{look.id}</p><h3 className="font-display text-5xl italic leading-none md:text-7xl">{look.title}</h3><p className="mt-3 text-sm">{look.note}</p></motion.div></AnimatePresence>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px]" style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait"><motion.div key={look.id} initial={{ opacity: 0, rotateY: -35, scale: .92 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0, rotateY: 35, scale: .92 }} transition={{ duration: .55 }} className="absolute inset-0">
              <img src={`/images/${look.image}.jpg`} alt={look.title} className="h-full w-full rounded-2xl object-cover object-top shadow-2xl" />
              {look.pieces.map((p, i) => <button key={p.id} onClick={() => add(p)} aria-label={`Add ${p.name}`} style={{ left: p.x + '%', top: p.y + '%' }} className="group absolute -translate-x-1/2 -translate-y-1/2">
                <motion.span animate={{ scale: [1, 1.9], opacity: [.6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute inset-0 rounded bg-plum" />
                <span className={`relative grid h-8 w-8 place-items-center rounded text-[11px] font-semibold ${added[p.id] ? 'bg-sage text-plum' : 'bg-plum text-ivory'}`}>{added[p.id] ? '✓' : '0' + (i + 1)}</span>
                <span className="pointer-events-none absolute left-10 top-1 hidden whitespace-nowrap rounded bg-white px-2 py-1 text-xs shadow group-hover:block">{p.name}</span></button>)}
            </motion.div></AnimatePresence>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-center font-display text-xl">Yalora</p><p className="text-center text-[11px] tracking-widest">IN THIS FIT</p>
            <ul className="mt-4 divide-y divide-beige/60 text-sm">{look.pieces.map((p, i) => <li key={p.id} className="flex items-center justify-between gap-2 py-3"><div><p>0{i + 1} {p.name}</p><p className="text-xs text-plum/60">{p.type}</p></div>
              <span>{inr(p.price)}</span><button onClick={() => add(p)} className="rounded border border-plum px-2 py-1 text-xs">{added[p.id] ? 'Added' : 'Add'}</button></li>)}</ul>
            <dl className="mt-3 space-y-1 border-t border-beige/60 pt-3 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{inr(sub)}</dd></div><div className="flex justify-between"><dt>Whole fit −10%</dt><dd>−{inr(off)}</dd></div>
              <div className="flex items-end justify-between pt-1"><dt>Total</dt><dd className="font-display text-3xl">{inr(sub - off)}</dd></div></dl>
            <button onClick={claim} className="mt-4 w-full rounded-lg bg-plum py-3 text-sm font-semibold text-ivory">Claim whole fit →</button>
            <div aria-hidden className="mt-4 h-8" style={{ background: 'repeating-linear-gradient(90deg,#401c36 0 2px,transparent 2px 5px,#401c36 5px 6px,transparent 6px 10px)' }} />
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Looks">{viewLooks.map((l, i) => <button key={l.id} role="tab" aria-selected={i === n} onClick={() => setN(i)} className={`flex items-center gap-2 rounded-full p-1 pr-4 text-sm transition-all ${i === n ? 'bg-plum text-ivory' : 'bg-white/70'}`}>
          <img src={`/images/${l.image}.jpg`} alt="" className="h-9 w-9 rounded-full object-cover object-top" />0{l.id}</button>)}</div>
      </div></section>)
}
