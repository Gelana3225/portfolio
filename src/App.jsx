import { useState, useEffect } from 'react'
import About from './components/About'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import StarField from './components/StarField'
import TechOrbit from './components/TechOrbit'
import WhatICanDo from './components/WhatICanDo'

const NAV = ['Home', 'About', 'Projects', 'Contact']

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

export default function App() {
  const [dark, setDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const bg   = dark ? 'bg-black text-white'   : 'bg-white text-black'
  const nav  = dark
    ? `border-white/10 ${scrolled ? 'bg-black/90' : 'bg-black/60'}`
    : `border-black/10 ${scrolled ? 'bg-white/95' : 'bg-white/70'}`
  const divider = dark ? 'border-white/10' : 'border-black/10'

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bg}`}>

      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${nav}`}>
        <div className="mx-auto max-w-5xl px-6">

          {/* ── Desktop: single row ── */}
          <div className="hidden md:flex md:items-center md:justify-between md:py-4">
            {/* Logo */}
            <span className="text-sm font-bold tracking-widest uppercase">Gelana</span>

            {/* Nav links — centered */}
            <nav className="flex items-center gap-1">
              {NAV.map((label, i) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  className={`rounded-md px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200
                    ${dark
                      ? 'text-white/55 hover:text-white hover:bg-white/8'
                      : 'text-black/50 hover:text-black hover:bg-black/6'}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Toggle */}
            <button
              onClick={() => setDark(d => !d)}
              aria-label="Toggle theme"
              className={`rounded-full border p-2 transition-all duration-200
                ${dark
                  ? 'border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                  : 'border-black/20 text-black/50 hover:border-black/50 hover:text-black'}`}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>

          {/* ── Mobile: two rows ── */}
          <div className="md:hidden">
            <div className="flex items-center justify-between py-3">
              <span className="text-sm font-bold tracking-widest uppercase">Gelana</span>
              <button
                onClick={() => setDark(d => !d)}
                aria-label="Toggle theme"
                className={`rounded-full border p-2 transition-all duration-200
                  ${dark
                    ? 'border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                    : 'border-black/20 text-black/50 hover:border-black/50 hover:text-black'}`}
              >
                {dark ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
            <nav className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {NAV.map(label => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200
                    ${dark
                      ? 'text-white/55 hover:text-white hover:bg-white/8'
                      : 'text-black/50 hover:text-black hover:bg-black/6'}`}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

        </div>
      </header>

      {/* Page content */}
      <main>
        <section id="home" className="relative overflow-hidden pt-28">
          <StarField dark={dark} />
          <div className="relative z-10 mx-auto max-w-5xl px-6">
            <div className={`relative border-b py-28 ${divider}`}>
              <TechOrbit dark={dark} />
              <div className="relative z-10">
                <Hero dark={dark} />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6">
          <div className={`border-b ${divider}`}>
            <div id="about" className="py-20"><About dark={dark} /></div>
          </div>
          <div className={`border-b ${divider}`}>
            <div id="projects" className="py-20"><Projects dark={dark} /></div>
          </div>
          <div className={`border-b ${divider}`}>
            <div id="what-i-can-do" className="py-20"><WhatICanDo dark={dark} /></div>
          </div>
          <div className={`border-b ${divider}`}>
            <div id="technologies" className="py-20"><Skills dark={dark} /></div>
          </div>
          <div className={`border-b ${divider}`}>
            <div id="blog" className="py-20"><Blog dark={dark} /></div>
          </div>
          <div className="py-20">
            <div id="contact"><Contact dark={dark} /></div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`border-t py-8 text-center text-xs ${divider}
        ${dark ? 'text-white/30' : 'text-black/30'}`}>
        © {new Date().getFullYear()} Gelana · Built with React & Tailwind CSS
      </footer>
    </div>
  )
}
