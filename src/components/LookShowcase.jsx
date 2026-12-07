import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { looks } from '../data/products.js'
import { getById, inr } from '../lib/api.js'
import { useStore } from '../lib/store.jsx'
import Heart from './Heart.jsx'
import ProductImage from './ProductImage.jsx'
// Scroll: the next look comes to the front on the left; its pieces appear with Add to Bag.
export default function LookShowcase() {
  const ref = useRef(null); const [active, setActive] = useState(0); const { addToBag } = useStore()
  useEffect(() => {
    const on = () => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const t = r.height - window.innerHeight; const k = t > 0 ? Math.floor(Math.min(Math.max(-r.top / t, 0), .999) * looks.length) : 0; setActive(Number.isFinite(k) ? k : 0) }
    on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  const look = looks[active] || looks[0]
  return (
    <section ref={ref} style={{ height: `${looks.length * 85}vh` }} aria-label="Looks" className="mx-auto max-w-7xl px-5">
      <div className="sticky top-[132px] grid h-[calc(100vh-152px)] min-h-[520px] grid-rows-[1fr_auto] overflow-hidden rounded-3xl bg-gradient-to-br from-white/70 to-blush/60 md:grid-cols-[320px_1fr] md:grid-rows-none">
        <div className="relative order-1 overflow-hidden md:order-2">
          <div className="absolute left-6 top-6 z-20 max-w-[14rem]"><p className="font-display text-2xl">Worn this way</p><p className="mt-1 text-sm">{look.note}</p></div>
          {looks.map((l, i) => { const d = i - active
            return <div key={l.id} aria-hidden={d !== 0} className="absolute bottom-0 top-24 w-[56%] max-w-sm transition-all duration-700 ease-out md:w-[44%]"
              style={{ left: `${d === 0 ? 22 : 22 + d * 18}%`, transform: `scale(${d === 0 ? 1 : .82})`, transformOrigin: 'bottom', filter: d === 0 ? 'none' : `blur(${Math.min(Math.abs(d), 3) * 3}px)`, opacity: d < 0 ? 0 : d === 0 ? 1 : .6, zIndex: 10 - Math.abs(d) }}>
              <img src={`/images/${l.image}.jpg`} alt={l.title} className="h-full w-full rounded-t-[999px] object-cover object-top shadow-xl" /></div> })}
          <div className="absolute bottom-4 left-6 z-20"><p className="font-display text-3xl">{look.title}</p><Link to="/wardrobe" className="text-xs underline">Shop the look</Link></div>
        </div>
        <aside className="no-scrollbar order-2 flex gap-3 overflow-x-auto bg-white/70 p-3 md:order-1 md:flex-col md:overflow-y-auto md:p-4">
          {look.items.map(id => { const p = getById(id); return (
            <div key={id} className="relative w-44 shrink-0 rounded-2xl bg-white p-2 md:w-auto md:p-3">
              <Heart id={id} className="absolute left-4 top-4 z-10 md:left-5 md:top-5" />
              <Link to={`/wardrobe/${p.slug}`}><ProductImage p={p} className="h-24 w-full rounded-xl md:h-52" /></Link>
              <div className="mt-2 flex items-end justify-between gap-2 text-xs"><div className="min-w-0"><p className="truncate font-semibold">{p.name}</p><p>{inr(p.price)}</p></div>
                <button onClick={() => addToBag(p.id, 'M')} disabled={p.soldOut} aria-label={`Add ${p.name} to bag`} className="shrink-0 rounded-full border border-plum px-3 py-1.5 font-semibold hover:bg-plum hover:text-ivory disabled:opacity-40">{p.soldOut ? 'Sold' : 'Add +'}</button></div>
            </div>) })}
        </aside>
      </div>
    </section>)
}
