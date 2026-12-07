import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { products } from '../data/products.js'
import { inr } from '../lib/api.js'
import { useStore } from '../lib/store.jsx'
const tabs = ['All', 'Festive Wear', 'Kurtas & Sets', 'Dresses', 'Sarees']
const hue = { 1: 'Midnight', 2: 'Rani pink', 3: 'Sage', 4: 'Crimson', 5: 'Noir', 6: 'Aubergine', 7: 'Marigold', 8: 'Plum' }
const Hanger = ({ className = '' }) => <svg viewBox="0 0 80 46" className={`text-[#8c6624] ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M40 3a5 5 0 1 1 5 5c-3 1-5 3-5 8" /><path d="M40 16 5 37c-2 1-1 4 1 4h68c2 0 3-3 1-4L40 16z" /></svg>
function Hung({ p, i, open }) {
  return (
    <motion.div role="button" tabIndex={0} aria-label={`View ${p.name}`} onTap={open} onKeyDown={e => e.key === 'Enter' && open()} style={{ transformOrigin: '50% 0%' }}
      animate={{ rotate: [0, 1.4, -1.2, 0] }} transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * .35 }} className="group w-44 shrink-0 cursor-pointer outline-offset-4 sm:w-52">
      <Hanger className="mx-auto h-11 w-20" />
      <div className="relative -mt-1 aspect-[3/4] overflow-hidden rounded-2xl shadow-xl transition-transform duration-300 group-hover:-translate-y-1" style={{ background: p.color }}>
        <img src={`/images/${p.images[0]}.jpg`} alt="" draggable={false} className="h-full w-full object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum/85 to-transparent p-3 pt-8 text-xs text-ivory"><p className="font-medium">{p.name}</p><p>{inr(p.price)}</p></div>
      </div>
    </motion.div>)
}
export default function Showroom() {
  const { addToBag } = useStore()
  const [tab, setTab] = useState('All'), [sel, setSel] = useState(null), [dir, setDir] = useState(1), [hint, setHint] = useState(true)
  const [size, setSize] = useState('M'), [qty, setQty] = useState(1), [added, setAdded] = useState(false), [limit, setLimit] = useState(0)
  const wrap = useRef(null), track = useRef(null)
  const list = tab === 'All' ? products : products.filter(p => p.category === tab), n = list.length
  useEffect(() => { const m = () => wrap.current && track.current && setLimit(Math.min(0, wrap.current.clientWidth - track.current.scrollWidth)); m(); const ro = new ResizeObserver(m); ro.observe(wrap.current); ro.observe(track.current); return () => ro.disconnect() }, [tab])
  const go = d => { setDir(d); setSel(s => (s + d + n) % n); setSize('M'); setQty(1) }
  const close = () => setSel(null)
  useEffect(() => { if (sel === null) return; const k = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [sel, n])
  useEffect(() => { if (!added) return; const t = setTimeout(() => setAdded(false), 1600); return () => clearTimeout(t) }, [added])
  const p = sel !== null ? list[sel] : null
  return (
    <section className="mx-auto max-w-7xl px-5" aria-label="The Showroom">
      <div className="relative h-[620px] overflow-hidden rounded-3xl bg-gradient-to-b from-[#f3e6dc] to-[#e5cfc2] md:h-[660px]">
        <img src="/images/showroom.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,238,205,.75),transparent_60%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#cfae9f]/70 to-transparent" />
        <div className="relative z-10 pt-8 text-center"><h2 className="text-4xl npm md:text-6xl">The Wardrobe</h2><p className="mt-2 text-sm">Walk the rail. Tap a piece to bring it forward.</p></div>
        <div aria-hidden className="absolute inset-x-0 top-[170px] z-10 h-2 bg-gradient-to-b from-[#e2c386] via-[#b58a3c] to-[#8c6624] shadow-md md:top-[188px]" />
        <div ref={wrap} role="region" aria-label="Showroom rail" className="absolute inset-x-0 top-[162px] z-20 md:top-[180px]">
          <motion.div key={tab} ref={track} drag="x" dragConstraints={{ left: limit, right: 0 }} dragElastic={.12} onDragStart={() => setHint(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex w-max cursor-grab gap-6 px-6 active:cursor-grabbing md:gap-10 md:px-10">
            {list.map((q, i) => <Hung key={q.id} p={q} i={i} open={() => { setDir(1); setSel(i); setSize('M'); setQty(1) }} />)}
          </motion.div>
        </div>
        {hint && limit < 0 && <p className="pointer-events-none absolute bottom-20 left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/80 px-4 py-2 text-xs">← Drag the rail →</p>}
        <div className="absolute bottom-4 left-1/2 z-20 flex max-w-[94%] -translate-x-1/2 gap-1 overflow-x-auto rounded-full bg-white/70 p-1.5 text-sm backdrop-blur no-scrollbar" role="tablist">
          {tabs.map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-full px-4 py-2 transition-colors ${tab === t ? 'bg-plum text-ivory' : ''}`}>{t === 'All' ? 'All pieces' : t}</button>)}
        </div>

        <AnimatePresence>{p && <motion.div key="open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 overflow-y-auto">
          <button aria-label="Close" onClick={close} className="fixed-none absolute inset-0 h-full min-h-full w-full bg-[#f3e6dc]/60 backdrop-blur-sm" tabIndex={-1} />
          <div className="relative mx-auto grid min-h-full max-w-5xl pb-6 lg:grid-cols-[1fr_370px] lg:items-start lg:pb-0">
            <div className="relative flex min-h-[380px] items-start justify-center lg:min-h-[640px]">
              {n > 2 && [-1, 1].map(d => { const q = list[(sel + d + n) % n]; return <button key={d} aria-label={`Show ${q.name}`} onClick={() => go(d)} className="absolute top-24 hidden md:block" style={{ [d < 0 ? 'left' : 'right']: '3%' }}>
                <img src={`/images/${q.images[0]}.jpg`} alt="" className="h-52 w-36 rounded-xl object-cover object-top opacity-50 blur-[2px]" /></button> })}
              {[[-1, '‹', 'left-3 md:left-[22%]'], [1, '›', 'right-3 md:right-[22%]']].map(([d, c, pos]) => <button key={d} onClick={() => go(d)} aria-label={d < 0 ? 'Previous piece' : 'Next piece'} className={`absolute top-48 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-xl shadow ${pos}`}>{c}</button>)}
              <AnimatePresence mode="wait" custom={dir}><motion.div key={p.id} initial={{ opacity: 0, x: dir * 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -dir * 50 }} transition={{ duration: .45, ease: [.22, 1, .36, 1] }} className="flex flex-col items-center">
                <div className="h-10 w-px bg-[#8c6624]" /><Hanger className="h-14 w-24" />
                <div className="-mt-1 aspect-[3/4] w-52 overflow-hidden rounded-2xl shadow-2xl sm:w-60 lg:w-72" style={{ background: p.color }}><img src={`/images/${p.images[0]}.jpg`} alt={p.name} className="h-full w-full object-cover object-top" /></div>
              </motion.div></AnimatePresence>
            </div>
            <motion.aside key={p.id} initial={{ y: -70, opacity: 0, rotate: -2 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }} style={{ transformOrigin: '50% 0' }} className="relative mx-auto mt-4 w-full max-w-[370px] px-4 drop-shadow-2xl lg:mt-0 lg:px-0">
              <div className="absolute -top-20 left-1/2 h-20 w-px bg-[#8c6624]" />
              <div className="bg-white p-6 pt-10" style={{ clipPath: 'polygon(0 12%, 8% 0, 92% 0, 100% 12%, 100% 100%, 0 100%)' }}>
                <span aria-hidden className="absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#b58a3c]" />
                <div className="flex items-start justify-between"><p className="text-xs tracking-[.2em]">{p.category.toUpperCase()}</p><button onClick={close} aria-label="Close" autoFocus>✕</button></div>
                <h3 className="mt-3 text-2xl leading-snug">{p.name}</h3>
                <div className="mt-2 flex items-center justify-between"><p className="font-display text-2xl italic">{inr(p.price)}</p><p className="flex items-center gap-2 text-sm"><i className="h-4 w-4 rounded-full border border-beige" style={{ background: p.color }} />{hue[p.id]}</p></div>
                <hr className="my-4 border-dotted border-beige" />
                <p className="text-sm font-medium">Size</p>
                <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">{p.sizes.map(s => <button key={s} role="radio" aria-checked={size === s} onClick={() => setSize(s)} className={`h-10 w-10 rounded-full border text-xs ${size === s ? 'border-plum bg-plum text-ivory' : 'border-beige'}`}>{s}</button>)}</div>
                <div className="mt-4 flex items-center justify-between text-sm"><span className="font-medium">Quantity</span><div className="flex items-center rounded-full border border-beige"><button aria-label="Less" onClick={() => setQty(q => Math.max(1, q - 1))} className="h-9 w-9">−</button><span className="w-6 text-center">{qty}</span><button aria-label="More" onClick={() => setQty(q => q + 1)} className="h-9 w-9">+</button></div></div>
                <button disabled={p.soldOut} onClick={() => { addToBag(p.id, size, undefined, qty); setAdded(true) }} className="mt-5 w-full rounded-full bg-plum py-3.5 text-sm font-semibold text-ivory disabled:opacity-40">{p.soldOut ? 'Sold out' : added ? 'Added to bag ✓' : `Add to bag · ${inr(p.price * qty)}`}</button>
                <Link to={`/wardrobe/${p.slug}`} className="mt-3 block text-center text-xs underline">View full details</Link>
                <div className="mt-4 flex items-center justify-between border-t border-dotted border-beige pt-3 text-xs"><span>YAL-{p.category.slice(0, 2).toUpperCase()}-{100 + p.id}</span><span aria-hidden className="h-6 w-24" style={{ background: 'repeating-linear-gradient(90deg,#401c36 0 2px,transparent 2px 4px,#401c36 4px 5px,transparent 5px 8px)' }} /></div>
              </div>
            </motion.aside>
          </div>
        </motion.div>}</AnimatePresence>
      </div>
    </section>)
}
