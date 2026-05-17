import SectionHeading from './SectionHeading'

const capabilities = [
  { num: '01', title: 'API Design', body: 'Design and build secure, well-documented Laravel APIs for production systems.' },
  { num: '02', title: 'Frontend Dev', body: 'Develop modern React frontends with clean component architecture and state management.' },
  { num: '03', title: 'DB Optimization', body: 'Optimize SQL queries and database schemas for performance at scale.' },
  { num: '04', title: 'DevOps', body: 'Containerize and ship full-stack apps using Docker and GitHub CI/CD workflows.' },
]

export default function WhatICanDo({ dark }) {
  const subtle = dark ? 'text-white/55' : 'text-black/55'
  const card = dark
    ? 'border-white/10 hover:border-white/25'
    : 'border-black/10 hover:border-black/25'

  return (
    <section>
      <SectionHeading title="Services" dark={dark} />
      <h2 className="anim-fade-up mb-10 text-3xl font-bold md:text-4xl">What I Can Do</h2>
      <div className="grid gap-px border rounded-2xl overflow-hidden
        border-white/10 md:grid-cols-2"
        style={{ borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
        {capabilities.map((item, i) => (
          <div
            key={item.num}
            className={`anim-card group p-8 transition-colors duration-200
              ${dark ? 'bg-black hover:bg-white/4' : 'bg-white hover:bg-black/3'}`}
            style={{ '--d': `${i * 80}ms` }}
          >
            <p className={`mb-3 text-xs font-semibold tracking-widest ${subtle}`}>{item.num}</p>
            <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
            <p className={`text-sm leading-relaxed ${subtle}`}>{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
