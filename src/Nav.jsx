import Logo from './Logo.jsx'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { links } from './data.js'
import head from './assets/head.webp'

const items = [['plan', 'Story'], ['skills', 'Skills'], ['work', 'Work'], ['record', 'Experience'], ['teach', 'Channel']]
// Chapters without their own link light up the one before them.
const owner = { plan: 'plan', glove: 'plan', skills: 'skills', work: 'work', record: 'record', teach: 'teach' }

export default function Nav() {
  const bar = useRef(null)
  const pill = useRef(null)
  const sheet = useRef(null)
  const toggle = useRef(null)
  const [now, setNow] = useState(null)
  const [open, setOpen] = useState(false)

  useLayoutEffect(() => {
    const spies = Object.keys(owner).map((id) =>
      ScrollTrigger.create({ trigger: '#' + id, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive ? setNow(owner[id]) : setNow((n) => (n === owner[id] ? null : n)) })
    )
    // Steps aside while reading down, comes back when scrolling up.
    const hide = gsap.quickTo(bar.current, 'yPercent', { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.4, ease: 'power3' })
    const dir = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => hide(s.direction === 1 && s.scroll() > 500 && !bar.current.contains(document.activeElement) ? -170 : 0) })
    return () => [...spies, dir].forEach((t) => t.kill())
  }, [])

  // The highlight slides to the current section.
  useLayoutEffect(() => {
    const a = now && bar.current.querySelector(`[data-id="${now}"]`)
    const quick = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.45
    const move = () => a ? gsap.to(pill.current, { x: a.offsetLeft, width: a.offsetWidth, opacity: 1, duration: quick, ease: 'power3.out' }) : gsap.to(pill.current, { opacity: 0, duration: quick / 2 })
    move()
    addEventListener('resize', move)
    return () => removeEventListener('resize', move)
  }, [now])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const key = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    addEventListener('keydown', key)
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) gsap.from(sheet.current.querySelectorAll('a'), { y: 40, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out' })
    return () => removeEventListener('keydown', key)
  }, [open])

  return (
    <>
      <header className="bar" ref={bar}>
        <a className="who" href="#top" onClick={() => setOpen(false)}><img src={head} alt="" width="200" height="200" />Mahmoud Amer</a>
        <nav aria-label="Main">
          <span className="pill" ref={pill} aria-hidden="true" />
          {items.map(([id, name]) => <a key={id} data-id={id} href={'#' + id} aria-current={now === id ? 'true' : undefined}>{name}</a>)}
        </nav>
        <a className="btn say" href="#talk">Let’s talk</a>
        <button className="burger" type="button" ref={toggle} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
        </button>
      </header>
      <div className="sheet" id="menu" ref={sheet} hidden={!open}>
        <nav aria-label="Menu">{[...items, ['talk', 'Let’s talk']].map(([id, name]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{name}</a>)}</nav>
        <a href={links.whatsapp}><Logo name="whatsapp" />WhatsApp</a>
      </div>
    </>
  )
}
