import SectionHeading from './SectionHeading'

const capabilities = [
  {
    num: '01',
    title: 'Backend & APIs',
    body: 'Design and build secure, well-documented REST APIs with Laravel and Express.js for production systems.',
  },
  {
    num: '02',
    title: 'Frontend & SSR',
    body: 'Build modern, responsive interfaces with React, Next.js, TypeScript, and Tailwind CSS.',
  },
  {
    num: '03',
    title: 'Database & ORM',
    body: 'Design relational schemas and optimize SQL queries across MySQL, PostgreSQL, and Prisma ORM.',
  },
  {
    num: '04',
    title: 'Auth & Security',
    body: 'Implement role-based access control, Laravel Authentication, JWT auth, and schema validation with Zod.',
  },
  {
    num: '05',
    title: 'DevOps & Deployment',
    body: 'Containerize, configure, and ship full-stack apps with Docker, Linux servers, and GitHub Actions CI/CD.',
  },
  {
    num: '06',
    title: 'ML & Data Workflows',
    body: 'Build data processing pipelines and practical machine learning features with Python, Pandas, and scikit-learn.',
  },
]

export default function WhatICanDo({ dark }) {
  const subtle = dark ? 'text-white/55' : 'text-black/55'

  return (
    <section>
      <SectionHeading title="Services" dark={dark} />
      <h2 className="anim-fade-up mb-10 text-3xl font-bold md:text-4xl">What I Can Do</h2>
      <div
        className={`grid gap-px border rounded-2xl overflow-hidden md:grid-cols-2
          ${dark ? 'bg-white/8' : 'bg-black/8'}`}
        style={{ borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}
      >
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
