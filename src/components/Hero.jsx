import { useEffect, useState } from 'react'
import profilePhoto from '../assets/profile.png'

const ROLES = ['Full Stack Developer', 'Backend Engineer', 'Laravel & React Dev', 'API Architect']

export default function Hero({ dark, photo }) {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const target = ROLES[roleIdx]
    let timeout
    if (typing) {
      if (displayed.length < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
      } else {
        timeout = setTimeout(() => {
          setRoleIdx(i => (i + 1) % ROLES.length)
          setTyping(true)
        }, 250)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIdx])

  const subtle = dark ? 'text-white/50' : 'text-black/50'
  const border = dark ? 'border-white/15' : 'border-black/15'

  return (
    <section className="flex flex-col-reverse items-center gap-12 md:flex-row md:items-start md:justify-between">

      {/* ── Left: text content ── */}
      <div className="flex-1">
        {/* Availability badge */}
        <div className={`anim-fade-in mb-8 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${border} ${subtle}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-green-500 anim-float" />
          Available for work
        </div>

        <h1 className="anim-fade-up mb-4 text-5xl font-bold tracking-tight md:text-7xl">
          Gelana
        </h1>

        {/* Typewriter */}
        <div className={`anim-fade-up d-200 mb-6 flex items-center gap-1 text-xl font-light md:text-2xl ${subtle}`}>
          <span>{displayed}</span>
          <span className={`cursor-blink inline-block h-6 w-0.5 ${dark ? 'bg-white/70' : 'bg-black/70'}`} />
        </div>

        <p className={`anim-fade-up d-300 max-w-md text-base leading-relaxed ${subtle}`}>
          I build reliable backend systems and clean frontends. Focused on Laravel APIs,
          React interfaces, and practical machine learning integrations.
        </p>

        <div className="anim-fade-up d-400 mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-all duration-200
              ${dark
                ? 'border-white bg-white text-black hover:bg-transparent hover:text-white'
                : 'border-black bg-black text-white hover:bg-transparent hover:text-black'}`}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-all duration-200
              ${dark
                ? 'border-white/30 text-white/70 hover:border-white hover:text-white'
                : 'border-black/30 text-black/60 hover:border-black hover:text-black'}`}
          >
            Get in Touch
          </a>
        </div>

        {/* Stats */}
        <div className={`anim-fade-up d-500 mt-16 flex gap-10 border-t pt-10 ${dark ? 'border-white/10' : 'border-black/10'}`}>
          {[['3+', 'Years Experience'], ['10+', 'Projects Built'], ['5+', 'Technologies']].map(([num, label]) => (
            <div key={label}>
              <p className="text-2xl font-bold">{num}</p>
              <p className={`text-xs ${subtle}`}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right: photo ── */}
      <div className="anim-fade-in d-300 shrink-0">
        <div className={`relative h-56 w-56 overflow-hidden rounded-2xl border md:h-72 md:w-72
          ${dark ? 'border-white/15' : 'border-black/12'}`}>
          <img
            src={photo || profilePhoto}
            alt="Profile photo"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

    </section>
  )
}
