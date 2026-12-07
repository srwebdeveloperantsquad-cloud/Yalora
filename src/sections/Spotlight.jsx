import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { getById, inr } from '../lib/api.js'
import { useStore } from '../lib/store.jsx'
import Heart from '../components/Heart.jsx'
const ids = [1, 4, 6, 3], tone = { 1: 'Midnight', 4: 'Crimson', 6: 'Aubergine', 3: 'Sage' }
export default function Spotlight() {
  const [k, setK] = useState(0); const [size, setSize] = useState('M'); const { addToBag } = useStore()
  const p = getById(ids[k]); const sec = useRef(null)
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start end', 'end start'] }); const wx = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const mx = useMotionValue(0), my = useMotionValue(0)
  const ry = useSpring(useTransform(mx, [-.5, .5], [-6, 6]), { stiffness: 120, damping: 14 }); const rx = useSpring(useTransform(my, [-.5, .5], [3, -3]), { stiffness: 120, damping: 14 })
  const step = d => setK((k + d + ids.length) % ids.length)
  return (
    <section ref={sec} className="mx-auto max-w-7xl px-5">
      <div className="grid overflow-hidden rounded-3xl bg-blush/50 lg:grid-cols-[110px_1fr_400px]">
        <div className="no-scrollbar flex gap-3 overflow-x-auto p-4 lg:flex-col lg:p-6">
          <p className="hidden font-display text-xl italic lg:block">Change look ↓</p>
          {ids.map((id, n) => { const q = getById(id); return <button key={id} onClick={() => setK(n)} aria-label={q.name} aria-pressed={n === k} className={`h-28 w-20 shrink-0 overflow-hidden rounded-lg transition-all ${n === k ? 'ring-2 ring-plum' : 'opacity-60'}`}><img src={`/images/${q.images[0]}.jpg`} alt="" className="h-full w-full object-cover object-top" /></button> })}
        </div>
        <div className="relative h-[520px] md:h-[620px]" style={{ perspective: 1000 }} onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5) }} onMouseLeave={() => { mx.set(0); my.set(0) }}>
          <motion.span style={{ x: wx, color: p.color }} aria-hidden className="pointer-events-none absolute left-0 top-16 select-none whitespace-nowrap font-display text-[7rem] italic leading-none md:text-[12rem]"><AnimatePresence mode="wait"><motion.span key={p.id} className="block" initial={{ opacity: 0 }} animate={{ opacity: .2 }} exit={{ opacity: 0 }} transition={{ duration: .4 }}>{tone[p.id]}</motion.span></AnimatePresence></motion.span>
          <div className="absolute left-1/2 top-16 h-[300px] w-[300px] -translate-x-1/2 rounded-full sm:h-[460px] sm:w-[460px] border border-plum/20" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 flex h-[90%] justify-center"><AnimatePresence mode="wait"><motion.div key={p.id} initial={{ opacity: 0, rotateY: -35, scale: .92 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0, rotateY: 35, scale: .92 }} transition={{ duration: .55 }} style={{ transformPerspective: 1200 }} className="aspect-[4/5] h-full max-w-[84%]">
            <motion.img src={`/images/${p.images[0]}.jpg`} alt={p.name} style={{ rotateY: ry, rotateX: rx, transformPerspective: 1000 }} className="h-full w-full rounded-t-[999px] object-cover object-top shadow-2xl" /></motion.div></AnimatePresence></div>
          {[[-1, '‹', 'left-6'], [1, '›', 'right-6']].map(([d, c, pos]) => <button key={d} onClick={() => step(d)} aria-label={d < 0 ? 'Previous look' : 'Next look'} className={`absolute top-1/2 ${pos} grid h-11 w-11 place-items-center rounded-full bg-white/85 text-xl`}>{c}</button>)}
          <Link to={`/wardrobe/${p.slug}`} className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/90 py-2 pl-2 pr-5 text-sm shadow"><span className="grid h-9 w-9 place-items-center rounded-full bg-plum text-ivory">▶</span>Watch lookbook</Link>
        </div>
        <div className="p-6 md:p-8">
          <Link to="/wardrobe" className="block text-right text-xs font-semibold">Shop all →</Link>
          <AnimatePresence mode="wait"><motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}>
            <h2 className="mt-3 text-4xl uppercase md:text-5xl leading-[1.05]">{p.name}</h2><p className="mt-4 font-display text-3xl">{inr(p.price)}</p>
            <p className="mt-4 leading-relaxed">{p.cloth} Wear it together, or break it apart.</p>
            <ul className="mt-5 grid grid-cols-3 gap-3 text-xs">{[p.fabric, 'Hand finished', 'Made in Coimbatore'].map(t => <li key={t} className="flex items-start gap-2"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/80">✦</span>{t}</li>)}</ul></motion.div></AnimatePresence>
          <p className="mt-7 text-xs font-semibold">Select size</p>
          <div className="mt-2 flex gap-2">{p.sizes.map(s => <button key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={`h-11 w-11 rounded-md border text-sm ${size === s ? 'bg-plum text-ivory' : 'border-beige bg-white/60'}`}>{s}</button>)}</div>
          <p className="mt-5 text-xs font-semibold">Select colour · {tone[p.id]}</p>
          <div className="mt-2 flex gap-3">{ids.map((id, n) => <button key={id} onClick={() => setK(n)} aria-label={tone[id]} className={`h-9 w-9 rounded-md ${n === k ? 'ring-2 ring-plum ring-offset-2 ring-offset-blush' : ''}`} style={{ background: getById(id).color }} />)}</div>
          <div className="mt-7 flex gap-3"><button disabled={p.soldOut} onClick={() => addToBag(p.id, size)} className="flex-1 rounded-full bg-plum py-3.5 text-sm font-semibold text-ivory disabled:opacity-40">{p.soldOut ? 'Sold out' : 'Add to Bag'}</button>
            <Heart id={p.id} className="grid h-12 w-12 place-items-center rounded-full border border-plum" /></div>
        </div>
      </div></section>)
}
