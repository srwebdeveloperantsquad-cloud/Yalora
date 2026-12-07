import { Link } from 'react-router-dom'
import { inr } from '../lib/api.js'
import Heart from './Heart.jsx'
export default function ProductCard({ p }) {
  const tag = p.soldOut ? 'Sold out' : p.justIn ? 'Just in' : null
  return (
    <li className="group relative">
      <Heart id={p.id} className="absolute right-2 top-2 z-10 grid h-9 w-9 place-items-center rounded-full bg-ivory/85" />
      <Link to={`/wardrobe/${p.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl" style={{ background: p.color }}>
          <img src={`/images/${p.images[0]}.jpg`} alt={p.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
          {p.images[1] && <img src={`/images/${p.images[1]}.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
          {tag && <span className="absolute left-2 top-2 rounded-full bg-blush px-3 py-1 text-[11px] font-semibold">{tag}</span>}
        </div>
        <p className="mt-3 text-sm font-medium">{p.name}</p><p className="text-sm text-plum/80">{inr(p.price)}</p>
      </Link>
    </li>)
}
