import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading'

const blogPosts = [
  {
    tag: 'Backend',
    title: 'Building Stable Laravel APIs',
    excerpt: 'How I structure authentication, validation, and error handling for long-term maintainability.',
    date: 'May 2025',
    readTime: '4 min read',
    content: [
      'A reliable API starts long before writing controller logic. I separate request validation into dedicated Form Request classes so controllers stay focused on orchestration and domain rules.',
      'For authentication and authorization, consistent token handling combined with Laravel Policies prevents subtle permission leaks as endpoints grow. Every protected resource verifies ownership or role boundaries explicitly.',
      'Finally, standardizing JSON error responses and HTTP status codes across all endpoints makes frontend integration predictable and speeds up debugging in production.',
    ],
  },
  {
    tag: 'Performance',
    title: 'From SQL Bottlenecks to Fast Queries',
    excerpt: 'A practical process to profile slow endpoints and improve relational query performance.',
    date: 'Apr 2025',
    readTime: '5 min read',
    content: [
      'Most backend slowdowns trace back to N+1 queries, missing composite indexes, or fetching unnecessary columns on high-traffic endpoints.',
      'My workflow starts by measuring query counts and execution time under realistic dataset sizes, then inspecting execution plans with EXPLAIN to locate full table scans.',
      'Combining targeted indexing, eager loading, and selective pagination regularly cuts endpoint response times from hundreds of milliseconds down to single-digit database queries.',
    ],
  },
  {
    tag: 'Frontend',
    title: 'React Frontend Patterns I Reuse',
    excerpt: 'Reusable component patterns for scalable UIs with predictable data flow.',
    date: 'Mar 2025',
    readTime: '4 min read',
    content: [
      'Clean React code relies on keeping state as close as possible to where it is used and splitting presentational components from data-fetching logic.',
      'By designing small, composable UI primitives with consistent props and clear empty, loading, and error states, new features can be assembled quickly without duplicating markup.',
      'Pairing predictable component boundaries with utility-first Tailwind styling keeps interfaces responsive and easy to evolve across projects.',
    ],
  },
]

export default function Blog({ dark }) {
  const [activePost, setActivePost] = useState(null)

  useEffect(() => {
    if (!activePost) return
    const onKeyDown = e => {
      if (e.key === 'Escape') setActivePost(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePost])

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
            <button
              type="button"
              onClick={() => setActivePost(post)}
              className={`mt-5 self-start cursor-pointer text-xs font-semibold tracking-widest uppercase transition-opacity
                opacity-50 hover:opacity-100 ${dark ? 'text-white' : 'text-black'}`}
            >
              Read More →
            </button>
          </article>
        ))}
      </div>

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
        >
          <div
            className={`w-full max-w-xl rounded-2xl border p-6 shadow-2xl md:p-8
              ${dark ? 'border-white/15 bg-neutral-950 text-white' : 'border-black/15 bg-white text-black'}`}
            onClick={e => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className={`text-xs font-semibold tracking-widest uppercase ${subtle}`}>
                {activePost.tag} · {activePost.date} · {activePost.readTime}
              </span>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors
                  ${dark
                    ? 'border-white/20 text-white/70 hover:border-white/50 hover:text-white'
                    : 'border-black/20 text-black/60 hover:border-black/50 hover:text-black'}`}
              >
                ESC
              </button>
            </div>
            <h3 id="blog-modal-title" className="mb-5 text-2xl font-bold leading-snug">
              {activePost.title}
            </h3>
            <div className={`space-y-4 text-sm leading-relaxed ${dark ? 'text-white/75' : 'text-black/75'}`}>
              {activePost.content.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
