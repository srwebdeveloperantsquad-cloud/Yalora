import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { products, categories, occasions } from '../data/products.js'
import { slugify } from '../lib/api.js'
import { useSEO } from '../lib/seo.js'
import ProductCard from '../components/ProductCard.jsx'
const hero = { 'Festive Wear': ['anarkali-2', 'Silk, net and gold work for the big days.'], Sarees: ['saree-detail', 'Drapes with a hand-worked edge.'], 'Kurtas & Sets': ['navy-set', 'Tailored sets, embroidered by hand.'], Dresses: ['plum-dress', 'Pieces that move when you do.'], 'Everyday Wear': ['sage-dress', 'Soft, easy and made for long days.'], Tops: ['aubergine-set', 'The finishing piece.'], '': ['lehenga-peach', 'Everything in The Wardrobe, in one place.'] }
const price = { u3: [0, 3000, 'Under ₹3,000'], m: [3000, 5000, '₹3,000–5,000'], o5: [5000, 1e9, 'Over ₹5,000'] }
const sorts = [['', 'Featured'], ['new', 'Just in'], ['low', 'Price: low to high'], ['high', 'Price: high to low']]
const Chip = ({ on, children, ...r }) => <button aria-pressed={on} {...r} className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${on ? 'border-plum bg-plum text-ivory' : 'border-beige bg-white/60'}`}>{children}</button>
function Filters({ cat, setCat, g, set }) {
  const tog = (k, v) => set(k, g(k) === v ? '' : v)
  return (<div className="space-y-7 text-sm">
    <div><p className="mb-2 font-semibold">Category</p><ul className="space-y-1.5">{[['', 'All pieces'], ...categories.map(c => [c, c])].map(([v, l]) => <li key={l}><button onClick={() => setCat(v)} aria-pressed={cat === v} className={cat === v ? 'font-semibold underline underline-offset-4' : 'hover:underline'}>{l}</button></li>)}</ul></div>
    <div><p className="mb-2 font-semibold">Choose your day</p><div className="flex flex-wrap gap-2">{occasions.map(o => <Chip key={o} on={g('occ') === o} onClick={() => tog('occ', o)}>{o}</Chip>)}</div></div>
    <div><p className="mb-2 font-semibold">Size</p><div className="flex flex-wrap gap-2">{['XS', 'S', 'M', 'L', 'XL'].map(s => <Chip key={s} on={g('size') === s} onClick={() => tog('size', s)}>{s}</Chip>)}</div></div>
    <div><p className="mb-2 font-semibold">Price</p><div className="flex flex-wrap gap-2">{Object.entries(price).map(([k, v]) => <Chip key={k} on={g('price') === k} onClick={() => tog('price', k)}>{v[2]}</Chip>)}</div></div>
    <label className="flex items-center gap-2"><input type="checkbox" checked={!!g('new')} onChange={e => set('new', e.target.checked ? '1' : '')} />Just In</label></div>)
}
export default function Collection() {
  const { cat: slug } = useParams(); const [sp, setSp] = useSearchParams(); const nav = useNavigate(); const [open, setOpen] = useState(false)
  const cat = categories.find(c => slugify(c) === slug) || sp.get('cat') || ''
  const g = k => sp.get(k) || ''
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }) }
  const setCat = c => { const n = new URLSearchParams(sp); n.delete('cat'); nav({ pathname: c ? `/collections/${slugify(c)}` : '/wardrobe', search: n.toString() }) }
  const [img, line] = hero[cat] || hero['']
  useSEO(cat || 'The Wardrobe', `${line} Shop ${cat || 'the full wardrobe'} at Yalora.`)
  const [lo, hi] = price[g('price')] || [0, 1e9]
  let list = products.filter(p => {
    const matchesCategory = cat === 'Everyday Wear'
      ? p.occasion === 'Everyday'
      : (!cat || p.category === cat)
    return matchesCategory && (!g('occ') || p.occasion === g('occ')) && (!g('size') || p.sizes.includes(g('size'))) && p.price >= lo && p.price < hi && (!g('new') || p.justIn) && (!g('q') || p.name.toLowerCase().includes(g('q').toLowerCase()))
  })
  const so = g('sort'); list = [...list].sort((a, b) => so === 'low' ? a.price - b.price : so === 'high' ? b.price - a.price : so === 'new' ? +b.justIn - +a.justIn : 0)
  const chips = [['occ', g('occ')], ['size', g('size') && 'Size ' + g('size')], ['price', price[g('price')]?.[2]], ['new', g('new') && 'Just in'], ['q', g('q') && `“${g('q')}”`]].filter(c => c[1])
  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-6">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs"><Link to="/">Home</Link> / <Link to="/wardrobe">The Wardrobe</Link>{cat && <> / {cat}</>}</nav>
      <div className="relative overflow-hidden rounded-3xl bg-plum text-ivory">
        <img src={`/images/${img}.jpg`} alt="" className="absolute right-0 top-0 h-full w-3/5 object-cover object-top opacity-80 [mask-image:linear-gradient(to_right,transparent,#000_50%)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_50%)]" />
        <div className="relative px-6 py-12 md:px-12 md:py-16"><h1 className="text-4xl md:text-6xl">{cat || 'The Wardrobe'}</h1><p className="mt-3 max-w-xs text-ivory/85 md:max-w-sm">{line}</p></div>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block"><Filters {...{ cat, setCat, g, set }} /></aside>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
            <div className="flex items-center gap-3"><button onClick={() => setOpen(true)} className="rounded-full border border-plum px-4 py-2 text-sm lg:hidden">Filters</button>
              <label className="text-sm">Sort <select value={so} onChange={e => set('sort', e.target.value)} className="ml-1 rounded-full border border-beige bg-white/60 px-3 py-2">{sorts.map(([v, l]) => <option key={l} value={v}>{l}</option>)}</select></label></div>
          </div>
          {chips.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{chips.map(([k, l]) => <button key={k} onClick={() => set(k, '')} className="rounded-full bg-blush px-3 py-1 text-xs">{l} ✕</button>)}</div>}
          {list.length ? <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">{list.map(p => <ProductCard key={p.id} p={p} />)}</ul>
            : <div className="mt-16 text-center"><p className="font-display text-3xl">Nothing matches yet.</p><button onClick={() => nav('/wardrobe')} className="mt-4 underline">Clear filters</button></div>}
        </div>
      </div>
      <AnimatePresence>{open && <><motion.div className="fixed inset-0 z-50 bg-plum/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
        <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: .35 }} className="fixed right-0 top-0 z-50 h-full w-full max-w-sm overflow-y-auto bg-ivory p-6">
          <div className="mb-6 flex items-center justify-between"><h2 className="text-2xl">Filters</h2><button onClick={() => setOpen(false)} aria-label="Close">✕</button></div>
          <Filters {...{ cat, setCat, g, set }} /><button onClick={() => setOpen(false)} className="mt-8 w-full rounded-full bg-plum py-3 text-sm font-semibold text-ivory">Show {list.length} pieces</button></motion.aside></>}</AnimatePresence>
    </div>)
}
