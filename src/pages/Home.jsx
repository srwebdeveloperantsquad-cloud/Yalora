import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import EveningEdit from '../sections/EveningEdit.jsx'
import Showroom from '../sections/Showroom.jsx'
import Spotlight from '../sections/Spotlight.jsx'
import LookViewer from '../sections/LookViewer.jsx'
import LatestTrends from '../sections/LatestTrends.jsx'
import LookShowcase from '../components/LookShowcase.jsx'
import { useSEO } from '../lib/seo.js'
const I = n => `/images/${n}.jpg`
const Wrap = ({ children, className = '' }) => <div className={`mx-auto max-w-7xl px-5 ${className}`}>{children}</div>
const days = [['Everyday', 'sage-dress-2', 'Linen and cotton for long days.'], ['Work', 'navy-set', 'Tailored, with a little embroidery.'], ['Festive', 'anarkali-2', 'Silk and net for the big occasions.'], ['Evening', 'noir-set', 'Black and gold after dark.']]
const closing = [['Craft', 'The House', '/the-house', 'lehenga-detail'], ['you can', 'New Chapters', '/new-chapters', 'plum-dress'], ['live in', 'The Wardrobe', '/wardrobe', 'sage-dress']]
export default function Home() {
  useSEO('', 'Yalora: thoughtfully crafted womenswear from Coimbatore. See how each piece is worn, then make it yours.')
  return (<>
    <div className="pt-6"><Hero /></div>

    <Wrap className="mt-24" >
      <section id="choose-your-day" className="scroll-mt-32">
        <h2 className="max-w-xl text-4xl md:text-5xl">Start with the day, not the dress.</h2>
        <p className="mt-3 max-w-md">Tell us where you are going. We will show you what to wear there.</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {days.map(([d, img, line]) => <li key={d}><Link to={`/wardrobe?occ=${d}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
            <img src={I(img)} alt={`${d} wear`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-ivory"><p className="font-display text-2xl">{d}</p><p className="text-xs text-ivory/85">{line}</p></div></Link></li>)}
        </ul>
      </section></Wrap>

    <div className="mt-28"><EveningEdit /></div>

    <Wrap className="mt-28">
      <section className="grid items-center gap-12 md:grid-cols-2">
        <img src={I('saree-detail')} alt="Hand-worked border on organza" loading="lazy" className="aspect-[4/5] w-full rounded-t-[999px] object-cover" />
        <div className="md:pl-8">
          {/* Placeholder poem: replace with the final 4 lines */}
          <p className="font-display text-3xl leading-[1.6] md:text-4xl">A thread begins in patient hands.<br />A cloth learns how you move.<br />A day is made of small things.<br />Wear the ones that stay.</p>
          <Link to="/the-house" className="mt-8 inline-block text-sm underline underline-offset-4">Read about The House</Link></div>
      </section></Wrap>

    <div className="mt-28"><LookShowcase /></div>
    <div className="mt-28"><Showroom /></div>
    <div className="mt-28"><Spotlight /></div>
    <div className="mt-28"><LookViewer /></div>
    <div className="mt-28"><LatestTrends /></div>

    <Wrap className="mt-28">
      <section className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
        <div className="relative">
          <img src={I('makers')} alt="A Yalora maker folding cloth" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
          <img src={I('lehenga-detail')} alt="Embroidered hem detail" loading="lazy" className="absolute -bottom-8 -right-4 hidden h-48 w-40 rounded-2xl border-4 border-ivory object-cover shadow-xl md:block" /></div>
        <div className="md:pl-10">
          <h2 className="text-4xl md:text-5xl">Made in Coimbatore, by hand.</h2>
          <p className="mt-5 max-w-lg leading-relaxed">Every piece starts with the cloth. We choose it for how it falls, how it breathes and how it ages, then work with local makers to finish it by hand.</p>
          <Link to="/the-house" className="mt-8 inline-block rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-ivory">Where it&rsquo;s made</Link></div>
      </section></Wrap>

    <Wrap className="mt-28">
      <section className="grid overflow-hidden rounded-3xl bg-blush md:grid-cols-2">
        <div className="p-10 md:p-14">
          <h2 className="text-4xl">Not sure? Ask us.</h2>
          <p className="mt-4 max-w-sm">Send a message on WhatsApp. Our stylist will help with size, fabric and what goes with what.</p>
          <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP || ''}`} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-ivory">Chat with a stylist</a></div>
        <img src={I('stylist')} alt="Two stylists reviewing a lookbook" loading="lazy" className="h-72 w-full object-cover md:h-full" />
      </section></Wrap>

    <Wrap className="mt-28">
      <section className="grid gap-4 md:grid-cols-3" aria-label="Craft, you can, live in">
        {closing.map(([w, l, to, img]) => <Link key={to} to={to} className="group relative block h-80 overflow-hidden rounded-2xl">
          <img src={I(img)} alt="" loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-plum/55" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-ivory"><p className="font-display text-5xl">{w}</p><p className="mt-3 text-sm underline underline-offset-4">{l}</p></div></Link>)}
      </section></Wrap></>)
}
