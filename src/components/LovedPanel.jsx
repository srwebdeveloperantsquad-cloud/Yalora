import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { getById, inr } from '../lib/api.js'
import ProductImage from './ProductImage.jsx'
export default function LovedPanel() {
  const { loved, lovedOpen, setLovedOpen, toggleLoved } = useStore()
  return (<>
    <div onClick={() => setLovedOpen(false)} className={`fixed inset-0 z-50 bg-plum/40 transition-opacity ${lovedOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
    <aside aria-label="Loved" className={`fixed right-0 top-0 z-50 h-full w-full max-w-sm bg-ivory p-6 shadow-xl transition-transform duration-300 ${lovedOpen ? '' : 'translate-x-full'}`}>
      <div className="flex items-center justify-between"><h2 className="text-2xl">Loved</h2><button onClick={() => setLovedOpen(false)} aria-label="Close">✕</button></div>
      {loved.length === 0 && <p className="mt-8 text-sm">Tap the heart on any piece to keep it here. No account needed.</p>}
      <ul className="mt-6 space-y-4 overflow-y-auto">
        {loved.map(id => { const p = getById(id); return p && (
          <li key={id} className="flex gap-4"><ProductImage p={p} className="h-24 w-20 shrink-0" />
            <div className="text-sm"><Link to={`/wardrobe/${p.slug}`} onClick={() => setLovedOpen(false)} className="font-medium">{p.name}</Link><p>{inr(p.price)}</p>
              <button onClick={() => toggleLoved(id)} className="mt-2 underline">Remove</button></div></li>) })}
      </ul>
    </aside></>)
}
