import { useEffect, useState } from 'react'
import { links } from './data.js'
import Logo from './Logo.jsx'
import wordmark from './assets/wordmark.png'

const places = [
  ['LinkedIn', links.linkedin, 'linkedin'],
  ['GitHub', links.github, 'github'],
  ['YouTube', links.youtube, 'youtube'],
  ['WhatsApp', links.whatsapp, 'whatsapp'],
]

// Date and time in Cairo, wherever the visitor is.
const cairo = (options) => new Date().toLocaleString('en-GB', { timeZone: 'Africa/Cairo', ...options })
const now = () =>
  cairo({ day: 'numeric', month: 'short', year: 'numeric' }) + ', ' +
  cairo({ hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase()

export default function Footer() {
  const [time, setTime] = useState(now)
  useEffect(() => {
    const t = setInterval(() => setTime(now()), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <footer>
      <div className="wrap">
        <div className="feet">
          <a href={links.youtube}><img src={wordmark} alt="undefine on YouTube" width="1400" height="382" /></a>
          <nav aria-label="Find me">
            {places.map(([name, url, logo]) => <a key={name} href={url} aria-label={name} title={name}><Logo name={logo} /></a>)}
          </nav>
        </div>
        <div className="last">
          <span>Mahmoud Amer</span>
          <span className="hand">{time}</span>
          <a href="#top">Back to the start</a>
        </div>
      </div>
    </footer>
  )
}
