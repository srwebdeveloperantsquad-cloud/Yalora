import { Link } from 'react-router-dom'
import { useStore } from '../lib/store.jsx'
import { getById, inr } from '../lib/api.js'
import { useSEO } from '../lib/seo.js'
import ProductImage from '../components/ProductImage.jsx'
const Page = ({ title, desc, children }) => { useSEO(title, desc); return <div className="mx-auto max-w-3xl px-5 py-16"><h1 className="text-5xl">{title}</h1><div className="mt-8 space-y-5 leading-relaxed">{children}</div></div> }
// Feature flags: hide sections until content is ready (per the architecture)
const FLAGS = { chapterLive: false, journalPosts: 0 }
export const Chapters = () => <Page title="New Chapters" desc="Live and past chapters from Yalora.">
  {FLAGS.chapterLive ? <><h2 className="text-2xl">Live Chapters</h2><h2 className="text-2xl">Past Chapters</h2></> : <p>No chapter is live right now. Check back soon. (This page stays out of the menu until one opens.)</p>}</Page>
export const House = () => <Page title="The House" desc="The name, beliefs and making behind Yalora.">
  {['The Name', 'What We Believe', 'Where It’s Made', 'The Makers'].map(h => <section key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2">Story to come.</p></section>)}</Page>
export const Journals = () => <Page title="Her Journals" desc="Stories on craft, wearing and evolution.">
  {FLAGS.journalPosts < 4 ? <p>Her Journals opens once the first four posts are ready.</p> : ['Evolution', 'Craft', 'Wearing', 'Voices'].map(c => <h2 key={c} className="text-2xl">{c}</h2>)}</Page>
export const Contact = () => <Page title="Contact" desc="Reach Yalora in Coimbatore by form or WhatsApp.">
  <form className="space-y-3" onSubmit={e => { e.preventDefault(); e.target.reset() }}>
    {['Name', 'Email'].map(f => <input key={f} required placeholder={f} aria-label={f} className="w-full rounded-full border border-beige bg-white/60 px-4 py-3" />)}
    <textarea required placeholder="Message" aria-label="Message" rows="4" className="w-full rounded-3xl border border-beige bg-white/60 px-4 py-3" />
    <button className="rounded-full bg-plum px-7 py-3 text-sm font-semibold text-ivory">Send message</button></form>
  <a className="underline" href={`https://wa.me/${import.meta.env.VITE_WHATSAPP || ''}`}>Chat on WhatsApp</a>
  <address className="not-italic">Yalora, Coimbatore, Tamil Nadu, India</address></Page>
export function Account() {
  const { orders } = useStore(); useSEO('Your Yalora')
  return <div className="mx-auto max-w-4xl px-5 py-16"><h1 className="text-5xl">Your Yalora</h1>
    <section className="mt-10"><h2 className="text-2xl">Orders</h2>
      {!orders.length ? <p className="mt-3">No orders yet. <Link to="/wardrobe" className="underline">Browse The Wardrobe</Link></p> :
        <ul className="mt-4 space-y-3">{orders.map(o => <li key={o.id}><Link to={`/thank-you/${o.id}`} className="flex items-center gap-4 rounded-2xl border border-beige bg-white/60 p-4 text-sm"><div className="flex -space-x-3">{o.items.slice(0, 3).map((p, i) => <ProductImage key={i} p={p} className="h-12 w-10 rounded-md border-2 border-ivory" />)}</div><div className="flex-1"><p className="font-medium">{o.id}</p><p className="text-plum/70">{new Date(o.date).toLocaleDateString('en-IN')} · {o.items.length} items</p></div><p>{inr(o.total)}</p></Link></li>)}</ul>}</section>
    <section className="mt-10 grid gap-4 md:grid-cols-2">{[['Addresses', orders[0] ? `${orders[0].address.line1}, ${orders[0].address.city}` : 'Saved addresses appear here.'], ['Details', orders[0] ? `${orders[0].address.name} · ${orders[0].address.email}` : 'Sign-in arrives with the backend.']].map(([t, d]) => <div key={t} className="rounded-2xl border border-beige p-5"><h2 className="text-xl">{t}</h2><p className="mt-2 text-sm">{d}</p></div>)}</section></div>
}
export const NotFound = () => <Page title="Page not found"><Link to="/" className="underline">Back to Home</Link></Page>
