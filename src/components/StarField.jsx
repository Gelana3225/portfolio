function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

const DARK_TINTS = ['#ffffff', '#ffffff', '#dbeafe', '#e0e7ff', '#fef3c7']
const LIGHT_TINTS = ['#334155', '#475569', '#4f46e5', '#0284c7']

const STARS = Array.from({ length: 125 }, (_, i) => {
  const r1 = seeded(i + 1)
  const r2 = seeded(i + 201)
  const r3 = seeded(i + 401)
  const r4 = seeded(i + 601)
  const r5 = seeded(i + 801)

  const tier = i < 14 ? 'bright' : i < 62 ? 'twinkle' : 'dust'
  const size = tier === 'bright' ? 2.8 + r3 * 1.2 : tier === 'twinkle' ? 1.8 + r3 * 1 : 1 + r3 * 0.6

  return {
    id: i,
    tier,
    left: `${(r1 * 98 + 1).toFixed(2)}%`,
    top: `${(r2 * 94 + 2).toFixed(2)}%`,
    size: `${size.toFixed(1)}px`,
    minOpacity: (0.2 + r4 * 0.25).toFixed(2),
    maxOpacity: (tier === 'bright' ? 0.95 : 0.7 + r4 * 0.25).toFixed(2),
    duration: `${(2.8 + r5 * 3.8).toFixed(2)}s`,
    delay: `${(r4 * 4.5).toFixed(2)}s`,
    darkColor: DARK_TINTS[i % DARK_TINTS.length],
    lightColor: LIGHT_TINTS[i % LIGHT_TINTS.length],
  }
})

export default function StarField({ dark }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
      {/* Subtle deep-space radial nebula glow */}
      <div
        className="absolute inset-0"
        style={{
          background: dark
            ? 'radial-gradient(ellipse 65% 55% at 72% 40%, rgba(56, 189, 248, 0.11), transparent 70%), radial-gradient(ellipse 55% 50% at 22% 55%, rgba(99, 102, 241, 0.10), transparent 70%)'
            : 'radial-gradient(ellipse 65% 55% at 72% 40%, rgba(14, 165, 233, 0.08), transparent 70%), radial-gradient(ellipse 55% 50% at 22% 55%, rgba(99, 102, 241, 0.07), transparent 70%)',
        }}
      />

      {/* Multi-layer starfield */}
      {STARS.map(star => {
        const color = dark ? star.darkColor : star.lightColor
        const isStatic = star.tier === 'dust'
        const glow =
          star.tier === 'bright'
            ? dark
              ? `0 0 8px 1px ${color}`
              : `0 0 6px rgba(79, 70, 229, 0.35)`
            : undefined

        return (
          <span
            key={star.id}
            className={`absolute rounded-full ${isStatic ? '' : 'star-twinkle'}`}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              backgroundColor: color,
              opacity: isStatic ? (dark ? star.minOpacity : 0.35) : undefined,
              boxShadow: glow,
              '--star-min': dark ? star.minOpacity : '0.18',
              '--star-max': dark ? star.maxOpacity : '0.65',
              '--twinkle-dur': star.duration,
              '--twinkle-delay': star.delay,
            }}
          />
        )
      })}

      {/* Subtle shooting stars */}
      <span
        className="shooting-star absolute h-[1.5px] w-24 rounded-full"
        style={{
          top: '14%',
          left: '82%',
          background: dark
            ? 'linear-gradient(90deg, rgba(255,255,255,0.95), rgba(186,230,253,0.4), transparent)'
            : 'linear-gradient(90deg, rgba(79,70,229,0.55), transparent)',
          '--shoot-dur': '11s',
          '--shoot-delay': '1.5s',
        }}
      />
      <span
        className="shooting-star absolute h-[1.5px] w-20 rounded-full"
        style={{
          top: '28%',
          left: '52%',
          background: dark
            ? 'linear-gradient(90deg, rgba(255,255,255,0.85), rgba(199,210,254,0.35), transparent)'
            : 'linear-gradient(90deg, rgba(2,132,199,0.45), transparent)',
          '--shoot-dur': '16s',
          '--shoot-delay': '7s',
        }}
      />

      {/* Smooth edge fade into next section */}
      <div
        className={`absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent
          ${dark ? 'to-black' : 'to-white'}`}
      />
    </div>
  )
}
