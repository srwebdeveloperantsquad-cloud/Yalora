import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="mt-28 bg-plum text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">Craft you can live in.</p>
          <form className="mt-6 flex max-w-sm" onSubmit={e => { e.preventDefault(); e.target.reset() }}>
            <input type="email" required placeholder="Your email" aria-label="Email" className="flex-1 rounded-l-full bg-ivory/10 px-4 py-2.5 placeholder:text-ivory/60 outline-none" />
            <button className="rounded-r-full bg-blush px-5 text-sm font-semibold text-plum">Sign up</button>
          </form>
        </div>
        <ul className="space-y-2 text-sm"><li className="font-semibold">Help</li>
          <li><Link to="/contact">Size guide</Link></li><li><Link to="/contact">Shipping & returns</Link></li><li><Link to="/contact">Privacy policy</Link></li><li><Link to="/contact">Terms</Link></li></ul>
        <ul className="space-y-2 text-sm"><li className="font-semibold">Yalora</li>
          <li><Link to="/the-house">The House</Link></li><li><Link to="/wardrobe">The Wardrobe</Link></li><li><Link to="/journals">Her Journals</Link></li><li><Link to="/contact">Coimbatore</Link></li></ul>
      </div>
      <p className="border-t border-ivory/15 py-4 text-center text-xs text-ivory/70">© {new Date().getFullYear()} Yalora™</p>
    </footer>)
}
