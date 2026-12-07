import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { slides } from '../data/hero.js'
const ease = [.22, 1, .36, 1]
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease } } }
export default function Hero() {
  const [[i, dir], set] = useState([0, 1]); const [hold, setHold] = useState(false)
  const go = d => set(([x]) => [(x + d + slides.length) % slides.length, d])
  useEffect(() => {
    if (hold) return
    const t = setInterval(() => go(1), 6500)
    return () => clearInterval(t)
  }, [hold, i])
  const s = slides[i]
  return (
    <section className="mx-auto max-w-7xl px-5" aria-roledescription="carousel" aria-label="Featured edits">
      <div className="relative h-[600px] overflow-hidden rounded-3xl md:h-[500px]" style={{ background: s.bg, color: s.fg, transition: 'background .8s, color .8s' }} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div key={i} custom={dir} className="absolute inset-0" style={{ background: s.bg }}
            variants={{ enter: d => ({ x: d * 100 + '%' }), center: { x: 0 }, exit: d => ({ x: -d * 35 + '%', opacity: 0 }) }}
            initial="enter" animate="center" exit="exit" transition={{ duration: 1, ease }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.15} onDragEnd={(_, { offset }) => offset.x < -80 ? go(1) : offset.x > 80 && go(-1)}>
            <motion.img src={`/images/${s.image}.jpg`} alt="" draggable={false} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease }}
              className="absolute right-0 top-0 h-[58%] w-full object-cover [-webkit-mask-image:linear-gradient(to_bottom,#000_55%,transparent)] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] md:inset-y-0 md:h-full md:w-[60%] md:[-webkit-mask-image:linear-gradient(to_right,transparent,#000_40%)] md:[mask-image:linear-gradient(to_right,transparent,#000_40%)]" style={{ objectPosition: s.pos }} />
            <motion.div variants={{ show: { transition: { staggerChildren: .12, delayChildren: .35 } } }} initial="hidden" animate="show" className="relative z-10 flex h-full max-w-xl flex-col justify-end px-6 pb-14 md:justify-center md:px-14 md:pb-0">
              <h1 className="text-4xl leading-[1.1] sm:text-5xl md:text-6xl">{s.lines.map((l, k) => <motion.span variants={item} key={k} className="block" dangerouslySetInnerHTML={{ __html: l }} />)}</h1>
              <motion.hr variants={item} className="my-5 w-10 border-current opacity-60" />
              <motion.p variants={item} className="max-w-[16rem] text-sm leading-relaxed md:text-base">{s.sub}</motion.p>
              <motion.div variants={item}><Link to={s.to} className="mt-7 inline-flex items-center gap-4 rounded-full bg-plum py-2 pl-6 pr-2 text-sm font-medium text-ivory">{s.cta}<span className="grid h-9 w-9 place-items-center rounded-full bg-ivory text-plum">→</span></Link></motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute right-6 top-6 z-20 flex gap-2">{[[-1, '‹', 'Previous'], [1, '›', 'Next']].map(([d, c, l]) => <button key={l} aria-label={l} onClick={() => go(d)} className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-lg text-plum">{c}</button>)}</div>
        <p className="absolute right-8 top-1/2 z-20 hidden w-44 -translate-y-1/2 text-sm md:block">Discover new arrivals, seasonal edits and styles that feel like you.<span className="mt-3 block w-10 border-t border-current opacity-60" /></p>
        <div className="absolute bottom-5 right-6 z-20 flex gap-2 md:right-8">{slides.map((_, k) => <button key={k} aria-label={`Slide ${k + 1}`} aria-current={k === i} onClick={() => set([k, k > i ? 1 : -1])} className={`h-2 rounded-full bg-current transition-all ${k === i ? 'w-6' : 'w-2 opacity-50'}`} />)}</div>
      </div></section>)
}
