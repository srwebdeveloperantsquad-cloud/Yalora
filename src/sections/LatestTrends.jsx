import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { categories, products } from '../data/products.js'
const cards = [['anarkali-2', 'Festive Silks', 'Paisley borders & net', '/wardrobe?occ=Festive'], ['navy-set', 'The Co-ord', 'Tailored & embroidered', '/wardrobe?cat=Kurtas%20%26%20Sets'], ['sage-dress', 'Sunday Linen', 'Washed & easy', '/wardrobe?cat=Dresses'], ['aubergine-set', 'After Dark', 'Organza & gold', '/wardrobe?occ=Evening']]
export default function LatestTrends() {
  const sec = useRef(null); const [order, setOrder] = useState([0, 1, 2, 3])
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start end', 'end start'] })
  const hx = useTransform(scrollYProgress, [0, 1], [-80, 80]); const tilt = useTransform(scrollYProgress, [0, .5, 1], [18, 0, -10])
  const range = categories.map(c => [c, products.filter(p => p.category === c).length]).filter(r => r[1]).slice(0, 5)
  return (
    <section ref={sec} className="mx-auto max-w-7xl overflow-hidden px-5">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_380px_300px]">
        <div>
          <motion.h2 style={{ x: hx, textShadow: '5px 5px 0 #F4D9D7' }} className="font-sans text-6xl font-bold uppercase leading-[.88] tracking-tight sm:text-7xl lg:text-8xl">Latest<br />Trends</motion.h2>
          <Link to="/wardrobe?new=1" className="mt-8 inline-flex items-center gap-3 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-ivory">Discover now →</Link>
          <h3 className="mt-12 text-2xl">Stories behind the seams</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">Every piece starts as a swatch pinned to a wall in Coimbatore, then a pattern, a toile and a fitting. Weeks of choosing the one drape that falls right.</p>
        </div>
        <motion.div style={{ rotateY: tilt, transformPerspective: 1200 }} className="relative mx-auto h-[420px] w-[260px] sm:h-[440px] sm:w-[290px]">
          {order.slice(0, 3).map((ci, pos) => { const [img, t, s, to] = cards[ci]; return (
            <motion.div key={ci} drag={pos === 0 ? 'x' : false} dragSnapToOrigin onDragEnd={(_, { offset }) => Math.abs(offset.x) > 90 && setOrder(o => [...o.slice(1), o[0]])}
              animate={{ rotate: pos * 5 - 3, x: pos * 36, scale: 1 - pos * .05, rotateY: -pos * 10 }} transition={{ type: 'spring', stiffness: 160, damping: 20 }} style={{ zIndex: 3 - pos }} className={`absolute inset-0 overflow-hidden rounded-2xl shadow-2xl ${pos === 0 ? 'cursor-grab active:cursor-grabbing' : ''}`}>
              <img src={`/images/${img}.jpg`} alt={t} draggable={false} className="h-full w-full object-cover object-top" /><div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-ivory"><div><p className="font-display text-2xl italic">{t}</p><p className="text-xs">{s}</p></div>
                <Link to={to} aria-label={`Shop ${t}`} className="grid h-10 w-10 place-items-center rounded-full bg-ivory text-plum">↗</Link></div></motion.div>) })}
          <span aria-hidden className="absolute -right-4 top-1/3 z-10 grid h-16 w-16 place-items-center rounded-full bg-sage text-[10px] font-semibold">DRAG</span>
        </motion.div>
        <div><h3 className="text-3xl">Explore the Range</h3>
          <ul className="mt-5 divide-y divide-beige/60">{range.map(([c, n], i) => <li key={c}><Link to={`/wardrobe?cat=${encodeURIComponent(c)}`} className="flex items-center justify-between py-4 transition-all hover:pl-2"><span><span className="mr-4 text-xs text-plum/60">0{i + 1}</span>{c}</span><span className="text-sm text-plum/70">{n} {n === 1 ? 'style' : 'styles'}</span></Link></li>)}</ul></div>
      </div></section>)
}
