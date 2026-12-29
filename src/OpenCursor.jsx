import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

// Over a project picture the mouse turns into a circle that says "open".
// Everywhere else, and on touch screens, the normal cursor stays.
export default function OpenCursor() {
  const circle = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(hover: hover) and (pointer: fine)', () => {
      const x = gsap.quickTo(circle.current, 'x', { duration: 0.18, ease: 'power3.out' })
      const y = gsap.quickTo(circle.current, 'y', { duration: 0.18, ease: 'power3.out' })
      let last = null
      let showing = false

      const check = (el) => {
        const over = Boolean(el?.closest?.('.job-card > a'))
        // Start under the mouse instead of flying in from the last place.
        if (over && !showing) { x(last.clientX, last.clientX); y(last.clientY, last.clientY) }
        showing = over
        setOn(over)
      }
      const move = (e) => {
        if (e.pointerType === 'touch') return
        last = e
        check(e.target)
        if (showing) { x(e.clientX); y(e.clientY) }
      }
      // The page moves under a still mouse when scrolling.
      const scroll = () => last && check(document.elementFromPoint(last.clientX, last.clientY))
      const leave = () => { last = null; showing = false; setOn(false) }

      window.addEventListener('pointermove', move)
      window.addEventListener('scroll', scroll, { passive: true })
      document.documentElement.addEventListener('pointerleave', leave)
      return () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('scroll', scroll)
        document.documentElement.removeEventListener('pointerleave', leave)
      }
    })
    return () => mm.revert()
  }, [])

  return <div className={'open-cursor' + (on ? ' on' : '')} ref={circle} aria-hidden="true"><span>open</span></div>
}
