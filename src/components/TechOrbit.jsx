const ORBIT_STACK = [
  {
    name: 'Laravel',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF2D20" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" className="h-5 w-5">
        <path d="M4 5.5 7.5 3.5 11 5.5v8l3.5-2V7.5L18 5.5l3.5 2v4L18 13.5v4l-7 4-7-4v-12Z" />
        <path d="M4 5.5 7.5 7.5 11 5.5M7.5 7.5v8l3.5 2 3.5-2M11 17.5v4M14.5 7.5 18 9.5l3.5-2M18 9.5v4" />
      </svg>
    ),
  },
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 16V8l7.8 10.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
        <path
          d="M6.8 11.5h4.8M9.2 11.5v6.8M17.8 12.6c-.5-.6-1.1-1-2-1-1.1 0-1.9.6-1.9 1.5 0 .9.7 1.3 1.9 1.7 1.1.3 1.9.7 1.9 1.7 0 1-.8 1.6-2 1.6-1 0-1.8-.4-2.2-1.1"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 24 24" fill="#06B6D4" className="h-5 w-5">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C13.39 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.46 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.46 12 7 12Z" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z"
          stroke="#5FA04E"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 9v4.5c0 1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8M16 9.8c-.4-.5-1-.8-1.7-.8-.9 0-1.6.5-1.6 1.3 0 .8.6 1.2 1.6 1.5 1 .3 1.7.7 1.7 1.6 0 .9-.7 1.5-1.8 1.5-.8 0-1.5-.3-1.9-.8"
          stroke="#5FA04E"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Prisma',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="1.6" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12.5 3 4 17l5.2 3.5L20 17.5 12.5 3Z" />
        <path d="M12.5 3 9.2 20.5" />
      </svg>
    ),
  },
  {
    name: 'MySQL',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" stroke="#00758F" strokeWidth="1.6" />
        <path d="M4.5 6.5v11c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-11" stroke="#00758F" strokeWidth="1.6" />
        <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" stroke="#F29111" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    icon: (
      <svg viewBox="0 0 24 24" fill="#2496ED" className="h-5 w-5">
        <rect x="4.5" y="9.5" width="2.5" height="2.2" rx="0.3" />
        <rect x="7.7" y="9.5" width="2.5" height="2.2" rx="0.3" />
        <rect x="10.9" y="9.5" width="2.5" height="2.2" rx="0.3" />
        <rect x="7.7" y="6.6" width="2.5" height="2.2" rx="0.3" />
        <rect x="10.9" y="6.6" width="2.5" height="2.2" rx="0.3" />
        <rect x="10.9" y="3.7" width="2.5" height="2.2" rx="0.3" />
        <path d="M2.5 12.8h14.2c1.1 0 2.3-.4 3-1.2.4.6.6 1.5.4 2.4-.3 1.4-1.2 2.4-2.3 2.9-1.5 1.8-4 2.8-7.2 2.8-4.8 0-8.1-2.5-8.1-6.9Z" />
      </svg>
    ),
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5">
        <path
          fill="#3776AB"
          d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.5H6.9S4.5 6.3 4.5 9.8c0 3.5 2.1 3.4 2.1 3.4h1.3v-1.7s-.1-2.1 2.1-2.1h3.6s2 .1 2-1.9V4.8S15.9 3 11.9 3Zm-1.8 1.2a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3Z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.5h5.1s2.4.3 2.4-3.2c0-3.5-2.1-3.4-2.1-3.4h-1.3v1.7s.1 2.1-2.1 2.1h-3.6s-2-.1-2 1.9v2.7S8.1 21 12.1 21Zm1.8-1.2a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3Z"
        />
      </svg>
    ),
  },
]

export default function TechOrbit({ dark }) {
  const tile = dark
    ? 'border-white/15 bg-white/[0.04] text-white/90 shadow-lg shadow-black/40'
    : 'border-black/12 bg-black/[0.03] text-black/80 shadow-lg shadow-black/5'

  const track = dark ? 'border-white/[0.08]' : 'border-black/[0.08]'
  const innerTrack = dark ? 'border-white/[0.04]' : 'border-black/[0.04]'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none
        ${dark ? 'opacity-30' : 'opacity-25'}`}
    >
      <div className="orbit-shell relative flex h-[340px] w-[340px] items-center justify-center md:h-[556px] md:w-[556px] lg:h-[670px] lg:w-[670px]">
        {/* Outer & inner orbital track guides */}
        <div
          className={`absolute rounded-full border border-dashed ${track}
            h-[280px] w-[280px] md:h-[480px] md:w-[480px] lg:h-[590px] lg:w-[590px]`}
        />
        <div
          className={`absolute rounded-full border ${innerTrack}
            h-[190px] w-[190px] md:h-[320px] md:w-[320px] lg:h-[390px] lg:w-[390px]`}
        />

        {/* Rotating orbit ring */}
        <div className="orbit-ring absolute inset-0">
          {ORBIT_STACK.map((item, i) => {
            const angle = (360 / ORBIT_STACK.length) * i
            return (
              <div
                key={item.name}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `rotate(${angle}deg) translateY(calc(-1 * var(--orbit-r))) rotate(-${angle}deg) translate(-50%, -50%)`,
                }}
              >
                <div className="orbit-item">
                  <div
                    className={`flex h-12 w-12 flex-col items-center justify-center rounded-2xl border
                      backdrop-blur-sm md:h-16 md:w-16 lg:h-[72px] lg:w-[72px] ${tile}`}
                  >
                    <span className="flex items-center justify-center [&>svg]:h-5 [&>svg]:w-5 md:[&>svg]:h-6 md:[&>svg]:w-6">
                      {item.icon}
                    </span>
                    <span className="mt-1 hidden text-[9px] font-semibold tracking-wide opacity-80 md:block">
                      {item.name}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
