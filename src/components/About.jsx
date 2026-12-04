import SectionHeading from './SectionHeading'

export default function About({ dark }) {
  const subtle = dark ? 'text-white/60' : 'text-black/55'
  const tag = dark
    ? 'border-white/15 text-white/60'
    : 'border-black/15 text-black/55'

  const tags = [
    'Laravel', 'PHP', 'React', 'Next.js', 'TypeScript',
    'Node.js', 'Express.js', 'Prisma', 'MySQL', 'PostgreSQL',
    'Tailwind CSS', 'Docker', 'Python',
  ]

  return (
    <section>
      <SectionHeading title="About" dark={dark} />
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="anim-fade-up mb-5 text-3xl font-bold leading-tight md:text-4xl">
            Backend-first engineer,<br />full-stack capable.
          </h2>
          <p className={`anim-fade-up d-200 text-base leading-relaxed ${subtle}`}>
            I focus on backend engineering with Laravel and API development, building reliable
            services that power real-world systems. Alongside full-stack work, I enjoy solving
            practical problems with Python and exploring machine learning workflows for
            data-driven features.
          </p>
        </div>
        <div className="anim-fade-up d-300">
          <p className={`mb-4 text-xs font-semibold tracking-widest uppercase ${subtle}`}>
            Core Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((t, i) => (
              <span
                key={t}
                className={`anim-card rounded-full border px-3 py-1 text-xs font-medium ${tag}`}
                style={{ '--d': `${i * 50}ms` }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
