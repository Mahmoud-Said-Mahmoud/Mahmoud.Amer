import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import Logo from './Logo.jsx'
import OpenCursor from './OpenCursor.jsx'
import { chapters, firstLesson, jobs, lessons, links, projects, road, skills, study } from './data.js'
import me from './assets/me.webp'

gsap.registerPlugin(ScrollTrigger, SplitText)

const MOTION = '(prefers-reduced-motion: no-preference)'
const by = Object.fromEntries(chapters.map((c) => [c.id, c]))

// Chapter name in handwriting, then the headline.
function Title({ id, children }) {
  return (
    <div className="title">
      <p className="chap">{by[id].name}</p>
      <h2 className="split">{children}</h2>
    </div>
  )
}

// A word with a line drawn under it by hand.
function Mark({ children }) {
  return (
    <span className="mark">
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path className="stroke" d="M3 9 C40 3 74 12 112 6 S172 4 197 8" /></svg>
    </span>
  )
}

// A note in handwriting, with a mark that draws itself.
function Note({ children, className = '', d, box = '0 0 100 60' }) {
  return (
    <p className={'note ' + className}>
      <span>{children}</span>
      <svg viewBox={box} aria-hidden="true"><path className="ink" pathLength="1000" d={d} /></svg>
    </p>
  )
}

export default function App() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add({ move: MOTION, wide: '(min-width: 900px) and (not (pointer: coarse))' }, (ctx) => {
      const { move, wide } = ctx.conditions
      if (!move) return
      const $ = gsap.utils.toArray

      // Opening
      gsap.from('.hello > *', { y: 36, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out' })
      gsap.fromTo('h1 .mark svg', { clipPath: 'inset(-60% 100% -60% -5%)' }, { clipPath: 'inset(-60% -5% -60% -5%)', duration: 1.1, delay: 0.7, ease: 'power2.inOut' })
      $('.chap').forEach((c) => gsap.from(c, { opacity: 0, rotation: -7, x: -16, duration: 0.7, ease: 'back.out(2)', scrollTrigger: { trigger: c, start: 'top 90%' } }))
      gsap.from('.photo', { y: 60, opacity: 0, duration: 1.4, ease: 'power3.out' })
      gsap.fromTo('.photo img', { scale: 1.16 }, { scale: 1.02, duration: 1.8, ease: 'power3.out' })
      gsap.to('.photo img', { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

      // Headlines rise line by line.
      const splits = $('.split').map((h) => SplitText.create(h, {
        type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
        onSplit: (s) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 86%' } }).from(s.lines, { yPercent: 110, duration: 1, stagger: 0.1, ease: 'power3.out' })
          const ink = h.querySelectorAll('.mark svg')
          if (ink.length) tl.fromTo(ink, { clipPath: 'inset(-60% 100% -60% -5%)' }, { clipPath: 'inset(-60% -5% -60% -5%)', duration: 0.9, ease: 'power2.inOut' }, 0.6)
          return tl
        },
      }))

      // Handwritten marks.
      $('.note').forEach((n) => {
        const ink = n.querySelector('.ink')
        const tl = gsap.timeline({ delay: n.closest('.hero') ? 1.1 : 0, scrollTrigger: { trigger: n, start: n.closest('.hero') ? 'top 130%' : 'top 85%' } })
          .from(n.querySelector('span'), { opacity: 0, rotation: -9, scale: 0.85, duration: 0.5, ease: 'back.out(2)' })
        if (ink) tl.fromTo(ink, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 0.15)
      })

      // On a computer the plan is a straight line and life draws its own.
      // On phones and tablets it is one straight line down the page.
      const line = wide ? '.map .real' : '.map .realm'
      const tl = gsap.timeline({ scrollTrigger: wide
        ? { trigger: '.plan', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
        : { trigger: '.map', start: 'top 65%', end: 'bottom 60%', scrub: 0.6 } })
      tl.fromTo(line, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1, ease: 'none' })
      $('.stop').forEach((s, i) => {
        const at = wide ? road[i].at : i / (road.length - 1)
        tl.fromTo(s, { opacity: 0.25 }, { opacity: 1, duration: 0.05 }, Math.min(at, 0.94))
          .fromTo(s.querySelector('i'), { scale: 0.4 }, { scale: 1, duration: 0.06, ease: 'back.out(3)' }, Math.min(at, 0.94))
      })
      tl.to({}, { duration: 0.12 })

      // Pictures lift off the page as they arrive.
      $('.lift').forEach((c) => {
        gsap.from(c, { y: 70, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 88%' } })
      })
      $('.kit > div, .study > div').forEach((c, i) => gsap.from(c, { y: 36, opacity: 0, duration: 1, delay: (i % 4) * 0.08, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 90%' } }))
      $('.jobs > li').forEach((l) => {
        gsap.timeline({ scrollTrigger: { trigger: l, start: 'top 82%' } })
          .fromTo(l, { '--line': 0 }, { '--line': 1, duration: 1.1, ease: 'power2.inOut' })
          .from(l.children, { y: 26, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.15)
      })
      $('.bridge').forEach((b) => gsap.from(b, { opacity: 0, y: 30, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 88%' } }))
      return () => splits.forEach((s) => s.revert())
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])

  return (
    <div ref={root}>
      <Nav />
      <main>
        <section className="hero wrap" id="top">
          <div className="hello">
            <h1>Hi, I’m <Mark>Mahmoud.</Mark></h1>
            <p className="lead">I’m a front-end developer and communications engineer from Cairo. I build responsive websites with React, and I teach programming in Arabic on my channel, <a href={links.youtube}>undefine</a>.</p>
            <p className="acts">
              <a className="btn" href="#plan">Hear the story</a>
              <a className="btn soft" href={links.whatsapp}><Logo name="whatsapp" />WhatsApp me</a>
            </p>
          </div>
          <div className="side">
            <div className="photo"><img src={me} alt="Mahmoud Amer standing in a hallway in a light grey suit, smiling" width="1020" height="1356" /></div>
            <Note className="me" box="0 0 90 60" d="M8 52 C34 52 62 40 72 10 M58 22 L73 7 L83 26">this is not my work outfit</Note>
          </div>
        </section>

        <section className="plan" id="plan">
          <div className="hold">
            <div className="wrap">
              <Title id="plan">I planned to be an engineer. Then I found <Mark>the web.</Mark></Title>
              <div className="map">
                <svg className="wide" viewBox="0 0 1200 460" aria-hidden="true">
                  <path className="wish" d="M60 130 H1150" />
                  <path className="real" pathLength="1000" d="M60 130 H200 C310 130 310 330 420 330 C520 330 520 220 620 220 C720 220 720 390 820 390 C950 390 950 240 1080 240 H1160" />
                </svg>
                <svg className="tall" viewBox="0 0 60 600" preserveAspectRatio="none" aria-hidden="true">
                  <path className="wish" d="M30 0 V600" />
                  <path className="realm" pathLength="1000" d="M30 0 V600" />
                </svg>
                <p className="wishes note"><span>the plan: straight ahead</span></p>
                <Note className="truth" box="0 0 60 60" d="M8 6 C6 26 16 42 44 46 M32 34 L47 46 L32 56">what really happened</Note>
                <ol>
                  {road.map((s) => (
                    <li className={'stop' + (s.up ? ' up' : '')} key={s.year + s.text} style={{ '--x': s.x + '%', '--y': s.y + '%' }}>
                      <i /><b>{s.year}</b><span>{s.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="glove wrap" id="glove">
          <div>
            <Title id="glove">My glove can say <Mark>thank you.</Mark></Title>
            <p>My graduation project was a sign language recognition system written in C. You make a sign, and the device turns it into text or speech, to support people with hearing or speech impairments. It was graded Excellent.</p>
          </div>
          <div className="hands">
            {[['thank-you', '“Thank you”'], ['sorry', '“Sorry”']].map(([f, word]) => (
              <figure className="lift" key={f}>
                <picture>
                  <source media="(prefers-reduced-motion: reduce)" srcSet={`signs/${f}.jpg`} />
                  <img src={`signs/${f}.gif`} alt={'The smart glove signing ' + word} width="440" height="440" />
                </picture>
                <figcaption>{word}</figcaption>
              </figure>
            ))}
            <Note className="polite" box="0 0 90 60" d="M80 52 C60 50 30 44 14 12 M8 30 L13 10 L31 19">very polite glove</Note>
          </div>
        </section>
        <p className="bridge wrap">After that I taught in the lab, served in the army, and became a front{'\u2060-\u2060'}end developer.</p>

        <section className="pause" id="skills">
          <div className="wrap">
            <Title id="skills">What I <Mark>work with.</Mark></Title>
            <p>The tools I use to design and build.</p>
            <div className="kit">
              {skills.map((k) => (
                <div className={k.main ? 'main' : undefined} key={k.group}>
                  <h3>{k.group}</h3>
                  {k.main && <Note className="start" box="0 0 60 60" d="M52 8 C54 28 40 44 14 46 M27 33 L12 46 L27 57">it starts here</Note>}
                  <ul>{k.items.map(([w, logo]) => <li key={w}>{logo && <Logo name={logo} />}{w}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="work wrap" id="work">
          <Title id="work">Things I’ve <Mark>built.</Mark></Title>
          <p className="under">Two real products, used by real businesses.</p>
          {projects.map((p, i) => (
            <article className={'job-card lift' + (i % 2 ? ' flip' : '')} key={p.name}>
              <a href={p.url} tabIndex="-1" aria-hidden="true"><img src={p.image} alt="" width="1100" height="687" /></a>
              <div>
                <Note className="tag" box="0 0 60 40" d="M56 32 C40 34 20 30 8 12 M4 27 L7 10 L23 16">{p.note}</Note>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <ul className="stack">{p.stack.map(([w, logo]) => <li key={w}>{logo && <Logo name={logo} />}{w}</li>)}</ul>
                <p><a className="btn" href={p.url}>{p.action}</a></p>
              </div>
            </article>
          ))}
        </section>
        <section className="record" id="record">
          <div className="wrap">
            <Title id="record">Where I’ve worked <Mark>and studied.</Mark></Title>
            <ol className="jobs">
              {jobs.map((job) => (
                <li key={job.role}>
                  <p className="when">{job.when}</p>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="place">{job.place}</p>
                  </div>
                  <ul>{job.did.map((d) => <li key={d}>{d}</li>)}</ul>
                </li>
              ))}
            </ol>
            <div className="study">
              {study.map((b) => (
                <div key={b.title}>
                  <h3>{b.title}</h3>
                  <dl>{b.list.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="teach" id="teach">
          <div className="wrap">
            <div className="two">
              <div>
                <Title id="teach">I teach what I know, <Mark>in Arabic.</Mark></Title>
                <p>My channel has complete, free courses in Arabic: web development, UI/UX design, and the tools every programmer needs. You don’t need any experience. Start with the first video and follow along.</p>
                <p className="acts"><a className="btn" href={links.youtube}><Logo name="youtube" />Start with me</a></p>
              </div>
              <div className="tv">
                <a className="lift" href={firstLesson.url}><img src={firstLesson.image} alt={'Video lesson: ' + firstLesson.title} width="640" height="360" /></a>
                <Note className="free" box="0 0 60 60" d="M52 52 C34 50 14 40 10 10 M2 24 L10 7 L23 20">grab a tea first</Note>
              </div>
            </div>
            <ul>
              {lessons.map((l) => <li className="lift" key={l.url}><a href={l.url}><img src={l.image} alt="" width="640" height="360" /><span>{l.title}</span></a></li>)}
            </ul>
          </div>
        </section>

        <section className="talk wrap" id="talk">
          <div>
            <p className="chap">{by.talk.name}</p>
            <h2 className="split">You know my story. Tell me <Mark>yours.</Mark></h2>
            <p>A front-end role, a website idea, or just a programming question. Send it.</p>
            <p className="acts">
              <a className="btn" href={links.whatsapp}><Logo name="whatsapp" />Message me on WhatsApp</a>
              <a href={'mailto:' + links.email}>{links.email}</a>
            </p>
            <a className="phone" href={'tel:+2' + links.phone} aria-label={'Call me on ' + links.phone}>{links.phone}</a>
            <Note className="shy" box="0 0 60 60" d="M52 54 C28 52 12 36 14 8 M3 21 L14 6 L26 20">don’t be shy</Note>
          </div>
        </section>
      </main>
      <Footer />
      <OpenCursor />
    </div>
  )
}
