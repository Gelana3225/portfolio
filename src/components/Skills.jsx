import SectionHeading from './SectionHeading'

const skillGroups = [
  { category: 'Frontend',  items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Tailwind CSS', 'HTML', 'CSS'] },
  { category: 'Backend',   items: ['Laravel', 'PHP', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'Zod'] },
  { category: 'Database',  items: ['MySQL', 'PostgreSQL', 'Prisma ORM', 'Query Optimization'] },
  { category: 'Tools',     items: ['Docker', 'Git', 'GitHub Actions', 'Linux'] },
  { category: 'ML / Data', items: ['Python', 'Pandas', 'scikit-learn'] },
]

export default function Skills({ dark }) {
  const subtle = dark ? 'text-white/50' : 'text-black/50'
  const tag = dark
    ? 'border-white/12 text-white/60 hover:border-white/35 hover:text-white'
    : 'border-black/12 text-black/55 hover:border-black/35 hover:text-black'

  return (
    <section>
      <SectionHeading title="Technologies" dark={dark} />
      <h2 className="anim-fade-up mb-10 text-3xl font-bold md:text-4xl">Tech Stack</h2>
      <div className="space-y-8">
        {skillGroups.map((group, gi) => (
          <div key={group.category} className="anim-card" style={{ '--d': `${gi * 80}ms` }}>
            <p className={`mb-3 text-xs font-semibold tracking-[0.18em] uppercase ${subtle}`}>
              {group.category}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, ii) => (
                <span
                  key={item}
                  className={`anim-card cursor-default rounded-full border px-3 py-1 text-sm
                    transition-all duration-200 ${tag}`}
                  style={{ '--d': `${gi * 80 + ii * 40}ms` }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
