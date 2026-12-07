import { Link, useSearchParams } from 'react-router-dom'
import { products, categories, occasions } from '../data/products.js'
import { inr } from '../lib/api.js'
import { useSEO } from '../lib/seo.js'
import Heart from '../components/Heart.jsx'
import ProductImage from '../components/ProductImage.jsx'
const prices = { '': [0, 1e9], 'u3': [0, 3000], 'm': [3000, 5000], 'o5': [5000, 1e9] }
export default function Wardrobe() {
  const [sp, setSp] = useSearchParams(); const g = k => sp.get(k) || ''
  useSEO(g('cat') || 'The Wardrobe', 'Shop sarees, kurtas, dresses and everyday pieces from Yalora.')
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n) }
  const [lo, hi] = prices[g('price')] || prices['']
  const list = products.filter(p => (!g('cat') || p.category === g('cat')) && (!g('occ') || p.occasion === g('occ')) && (!g('size') || p.sizes.includes(g('size'))) && p.price >= lo && p.price <= hi && (!g('new') || p.justIn) && (!g('q') || p.name.toLowerCase().includes(g('q').toLowerCase())))
  const Sel = ({ k, label, opts }) => <label className="text-sm">{label}
    <select value={g(k)} onChange={e => set(k, e.target.value)} className="mt-1 block rounded-full border border-beige bg-white/60 px-3 py-2">
      <option value="">All</option>{opts.map(o => Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>)}</select></label>
  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <h1 className="text-5xl">{g('cat') || 'The Wardrobe'}</h1>
      <div className="mt-8 flex flex-wrap items-end gap-4">
        <Sel k="cat" label="Category" opts={categories} /><Sel k="occ" label="Choose your day" opts={occasions} />
        <Sel k="size" label="Size" opts={['XS', 'S', 'M', 'L', 'XL']} /><Sel k="price" label="Price" opts={[['u3', 'Under ₹3,000'], ['m', '₹3,000–5,000'], ['o5', 'Over ₹5,000']]} />
        <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" checked={!!g('new')} onChange={e => set('new', e.target.checked ? '1' : '')} />Just In</label>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
        {list.map(p => <li key={p.id} className="relative"><Heart id={p.id} className="absolute right-2 top-2 z-10" />
          <Link to={`/wardrobe/${p.slug}`}><ProductImage p={p} className="aspect-[3/4]" />
            <p className="mt-3 text-sm font-medium">{p.name}{p.justIn && <span className="ml-2 rounded-full bg-sage/60 px-2 py-0.5 text-[10px]">Just In</span>}</p>
            <p className="text-sm">{p.soldOut ? 'Sold out' : inr(p.price)}</p></Link></li>)}
      </ul>
      {!list.length && <p className="mt-10">Nothing matches yet. Try clearing a filter.</p>}
    </div>)
}
