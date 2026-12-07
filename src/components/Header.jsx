import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../lib/store.jsx'
import { categories } from '../data/products.js'
import { slugify } from '../lib/api.js'
const Ic = ({ d, c = 'h-5 w-5' }) => <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
export default function Header() {
  const { count, loved, setLovedOpen } = useStore(); const nav = useNavigate()
  const [menu, setMenu] = useState(false); const [cat, setCat] = useState(false); const [q, setQ] = useState('')
  const links = [['The Wardrobe', '/wardrobe'], ['The House', '/the-house'], ['Her Journals', '/journals'], ['Contact', '/contact'], ['Your Yalora', '/account']]
  return (<>
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center py-3">
          <div className="flex items-center gap-5 text-sm">
            <button onClick={() => setMenu(true)} aria-label="Open menu"><Ic d="M4 7h16M4 12h11M4 17h16" c="h-6 w-6" /></button>
            <Link to="/the-house" className="hidden sm:block">About</Link><Link to="/contact" className="hidden sm:block">FAQs</Link>
          </div>
          <Link to="/" aria-label="Yalora home" className="flex flex-col items-center"><img src="/images/logo.png" alt="Yalora" className="h-9" /><span className="mt-0.5 text-[11px]">Craft you can live in.</span></Link>
          <div className="flex items-center justify-end gap-4">
            <form onSubmit={e => { e.preventDefault(); nav(`/wardrobe?q=${encodeURIComponent(q)}`) }} className="hidden items-center rounded-full bg-white/70 px-4 py-2 md:flex">
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search.." aria-label="Search" className="w-24 bg-transparent text-sm outline-none placeholder:text-plum/60" />
              <button aria-label="Search"><Ic d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" /></button></form>
            <Link to="/account" aria-label="Your Yalora"><Ic d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6" /></Link>
            <Link to="/bag" aria-label={`Bag (${count})`} className="relative"><Ic d="M6 8h12l1 12H5L6 8zM9 8a3 3 0 0 1 6 0" />{count > 0 && <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-plum text-[10px] text-ivory">{count}</span>}</Link>
          </div>
        </div>
        <div className="flex items-center gap-2 pb-3">
          <div className="relative shrink-0">
            <button onClick={() => setCat(!cat)} aria-expanded={cat} className="flex w-36 items-center sm:w-44 justify-between rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-ivory">Categories<Ic d="M6 9l6 6 6-6" c="h-4 w-4" /></button>
            {cat && <ul className="absolute left-0 top-12 z-50 w-56 rounded-2xl bg-ivory p-2 shadow-xl">{categories.map(c => <li key={c}><Link onClick={() => setCat(false)} to={`/collections/${slugify(c)}`} className="block rounded-xl px-3 py-2 text-sm hover:bg-blush">{c}</Link></li>)}</ul>}
          </div>
          <nav className="no-scrollbar flex gap-2 overflow-x-auto" aria-label="Categories">{categories.map(c => <Link key={c} to={`/collections/${slugify(c)}`} className="whitespace-nowrap rounded-full bg-beige/30 px-4 py-2 text-sm transition-colors hover:bg-plum hover:text-ivory">{c}</Link>)}</nav>
        </div>
      </div>
    </header>
    <AnimatePresence>{menu && <>
      <motion.div className="fixed inset-0 z-50 bg-plum/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)} />
      <motion.aside className="fixed left-0 top-0 z-50 h-full w-80 bg-ivory p-8" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween', duration: .4 }}>
        <button onClick={() => setMenu(false)} aria-label="Close" className="mb-8">✕</button>
        <ul className="space-y-5 font-display text-3xl">{links.map(([l, t]) => <li key={t}><Link to={t} onClick={() => setMenu(false)}>{l}</Link></li>)}
          <li><button onClick={() => { setMenu(false); setLovedOpen(true) }}>Loved ({loved.length})</button></li></ul>
      </motion.aside></>}</AnimatePresence></>)
}
