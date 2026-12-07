import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { FREE_AT, inr, lineItem, totals, products } from '../lib/api.js'
import { useSEO } from '../lib/seo.js'
import ProductImage from '../components/ProductImage.jsx'
import ProductCard from '../components/ProductCard.jsx'
export default function Cart() {
  const { bag, setQty, removeFromBag } = useStore(); const t = totals(bag); useSEO('Your Bag', 'Review the pieces in your Yalora bag.')
  const left = FREE_AT - t.subtotal
  if (!bag.length) return <div className="mx-auto max-w-3xl px-5 py-24 text-center"><h1 className="text-5xl">Your Bag is empty.</h1><p className="mt-4">Start with the day you have ahead of you.</p><Link to="/wardrobe" className="mt-8 inline-block rounded-full bg-plum px-8 py-3.5 text-sm font-semibold text-ivory">Browse The Wardrobe</Link></div>
  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <h1 className="text-4xl md:text-5xl">Your Bag <span className="font-sans text-base">({bag.reduce((s, x) => s + x.qty, 0)})</span></h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="rounded-2xl bg-blush/60 p-4 text-sm">{left > 0 ? <>Add <b>{inr(left)}</b> more for free delivery.</> : 'You have free delivery.'}
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white"><div className="h-full bg-plum transition-all" style={{ width: `${Math.min(100, t.subtotal / FREE_AT * 100)}%` }} /></div></div>
          <ul className="mt-4 divide-y divide-beige/70">{bag.map(x => { const p = lineItem(x); return (
            <li key={x.id + x.size} className="flex gap-4 py-5">
              <ProductImage p={p} className="h-32 w-24 shrink-0 rounded-xl" />
              <div className="flex min-w-0 flex-1 flex-col justify-between text-sm">
                <div className="flex justify-between gap-3"><div><p className="font-medium">{p.slug ? <Link to={`/wardrobe/${p.slug}`}>{p.name}</Link> : p.name}</p><p className="text-plum/70">Size {x.size}</p></div><p>{inr(p.price * x.qty)}</p></div>
                <div className="flex items-center justify-between"><div className="flex items-center rounded-full border border-beige bg-white/60"><button aria-label="Less" onClick={() => setQty(x.id, x.size, x.qty - 1)} className="h-9 w-9">−</button><span className="w-6 text-center">{x.qty}</span><button aria-label="More" onClick={() => setQty(x.id, x.size, x.qty + 1)} className="h-9 w-9">+</button></div>
                  <button onClick={() => removeFromBag(x.id, x.size)} className="underline">Remove</button></div></div></li>) })}</ul>
        </div>
        <aside className="h-fit rounded-3xl bg-white/70 p-6 lg:sticky lg:top-36">
          <h2 className="text-2xl">Summary</h2>
          <dl className="mt-5 space-y-2 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{inr(t.subtotal)}</dd></div><div className="flex justify-between"><dt>Delivery</dt><dd>{t.delivery ? inr(t.delivery) : 'Free'}</dd></div>
            <div className="flex items-end justify-between border-t border-beige pt-3"><dt>Total</dt><dd className="font-display text-3xl">{inr(t.total)}</dd></div></dl>
          <p className="mt-1 text-xs text-plum/70">Inclusive of all taxes.</p>
          <Link to="/checkout" className="mt-6 block rounded-full bg-plum py-3.5 text-center text-sm font-semibold text-ivory">Checkout</Link>
          <Link to="/wardrobe" className="mt-3 block text-center text-sm underline">Continue shopping</Link>
        </aside>
      </div>
      <section className="mt-20"><h2 className="text-3xl">You may also love</h2><ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{products.filter(p => !bag.some(x => x.id === p.id)).slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}</ul></section>
    </div>)
}
