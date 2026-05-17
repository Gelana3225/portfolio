import SectionHeading from './SectionHeading'

const blogPosts = [
  {
    tag: 'Backend',
    title: 'Building Stable Laravel APIs',
    excerpt: 'How I structure authentication, validation, and error handling for long-term maintainability.',
    date: 'May 2025',
  },
  {
    tag: 'Performance',
    title: 'From SQL Bottlenecks to Fast Queries',
    excerpt: 'A practical process to profile slow endpoints and improve relational query performance.',
    date: 'Apr 2025',
  },
  {
    tag: 'Frontend',
    title: 'React Frontend Patterns I Reuse',
    excerpt: 'Reusable component patterns for scalable UIs with predictable data flow.',
    date: 'Mar 2025',
  },
]

export default function Blog({ dark }) {
  const subtle = dark ? 'text-white/50' : 'text-black/50'
  const card = dark
    ? 'border-white/10 hover:border-white/25 bg-white/2'
    : 'border-black/10 hover:border-black/25 bg-black/1'

  return (
    <section>
      <SectionHeading title="Writing" dark={dark} />
      <h2 className="anim-fade-up mb-10 text-3xl font-bold md:text-4xl">Latest Posts</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {blogPosts.map((post, i) => (
          <article
            key={post.title}
            className={`anim-card group flex flex-col rounded-2xl border p-6 transition-all duration-300
              hover:-translate-y-1 ${card}`}
            style={{ '--d': `${i * 90}ms` }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className={`text-xs font-semibold tracking-widest uppercase ${subtle}`}>
                {post.tag}
              </span>
              <span className={`text-xs ${subtle}`}>{post.date}</span>
            </div>
            <h3 className="mb-3 text-base font-bold leading-snug">{post.title}</h3>
            <p className={`flex-1 text-sm leading-relaxed ${subtle}`}>{post.excerpt}</p>
            <a
              href="#blog"
              className={`mt-5 text-xs font-semibold tracking-widest uppercase transition-opacity
                opacity-50 hover:opacity-100 ${dark ? 'text-white' : 'text-black'}`}
            >
              Read More →
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
