import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { getById, inr } from '../lib/api.js'
import { useStore } from '../lib/store.jsx'
import ProductImage from '../components/ProductImage.jsx'
export default function EveningEdit() {
  const sec = useRef(null), track = useRef(null); const { addToBag } = useStore()
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']); const rot = useTransform(scrollYProgress, [0, .5, 1], [14, 0, -14])
  const items = [5, 6, 8, 1, 2, 4].map(getById)
  const badge = p => p.soldOut ? 'Sold out' : p.justIn ? 'Just in' : p.price > 9000 ? 'Limited' : null
  return (
    <section ref={sec} className="mx-auto max-w-7xl px-5">
      <div className="relative overflow-hidden rounded-3xl bg-plum text-ivory">
        <motion.img style={{ y: bgY }} src="/images/satin.jpg" alt="" className="absolute inset-0 h-[120%] w-full object-cover opacity-70" />
        <div className="relative grid gap-8 p-6 md:grid-cols-[320px_1fr] md:p-10" style={{ perspective: 1200 }}>
          <motion.div style={{ rotateY: rot }} className="relative h-[460px] overflow-hidden rounded-2xl shadow-2xl md:h-[520px]">
            <img src="/images/aubergine-set.jpg" alt="Aubergine one-shoulder set" className="h-full w-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between"><p className="font-display text-3xl leading-tight">View the<br />collection</p>
              <Link to="/wardrobe?occ=Evening" aria-label="View the evening collection" className="grid h-12 w-12 place-items-center bg-ivory text-plum">↗</Link></div>
          </motion.div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><p className="flex items-center gap-2 text-xs font-semibold tracking-widest"><i className="h-2 w-2 rounded-full bg-blush" />After dark</p>
                <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl">The Evening Edit</h2>
                <p className="mt-4 max-w-md text-ivory/80">Organza that catches the candlelight, crepe that falls like water. For the nights you will still be talking about in the morning.</p></div>
              <div className="flex gap-2">{[[-1, '←'], [1, '→']].map(([d, c]) => <button key={d} aria-label={d < 0 ? 'Previous' : 'Next'} onClick={() => track.current.scrollBy({ left: d * 300, behavior: 'smooth' })} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40 hover:bg-ivory hover:text-plum">{c}</button>)}</div>
            </div>
            <ul ref={track} className="no-scrollbar mt-8 flex snap-x gap-4 overflow-x-auto pb-2">
              {items.map(p => <motion.li key={p.id} whileHover={{ rotateY: -8, y: -8 }} style={{ transformPerspective: 900 }} className="w-56 shrink-0 snap-start rounded-2xl bg-ivory p-2 text-plum">
                <Link to={`/wardrobe/${p.slug}`} className="relative block"><ProductImage p={p} className="aspect-[3/4] rounded-xl" />
                  {badge(p) && <span className="absolute left-2 top-2 rounded-full bg-blush px-3 py-1 text-[11px] font-semibold">{badge(p)}</span>}</Link>
                <div className="px-1 pb-1 pt-3"><p className="font-medium leading-snug">{p.name}</p><p className="text-xs text-plum/70">{p.fabric}</p>
                  <div className="mt-2 flex items-center justify-between"><span>{inr(p.price)}</span>
                    <button disabled={p.soldOut} onClick={() => addToBag(p.id, 'M')} className="rounded-full border border-plum px-3 py-1 text-xs font-semibold hover:bg-plum hover:text-ivory disabled:opacity-40">Add</button></div></div></motion.li>)}
            </ul>
          </div>
        </div>
      </div></section>)
}
