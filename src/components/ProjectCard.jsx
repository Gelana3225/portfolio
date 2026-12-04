export default function ProjectCard({ title, description, techStack, githubLink, liveDemoLink, isPrivate, index, dark }) {
  const techs = techStack.split(',').map(t => t.trim())
  const showFooter = Boolean(githubLink || isPrivate || liveDemoLink)

  const card = dark
    ? 'border-white/10 hover:border-white/30 bg-white/3'
    : 'border-black/10 hover:border-black/30 bg-black/2'

  const tag = dark
    ? 'border-white/15 text-white/50'
    : 'border-black/12 text-black/50'

  const subtle = dark ? 'text-white/55' : 'text-black/55'

  return (
    <article
      className={`anim-card group flex flex-col rounded-2xl border p-6 transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl ${card}
        ${dark ? 'hover:shadow-black/60' : 'hover:shadow-black/10'}`}
      style={{ '--d': `${index * 100}ms` }}
    >
      {/* Number */}
      <span className={`mb-4 text-xs font-semibold tracking-widest ${subtle}`}>
        {String(index + 1).padStart(2, '0')}
      </span>

      <h3 className="mb-3 text-lg font-bold leading-snug">{title}</h3>

      <p className={`mb-5 flex-1 text-sm leading-relaxed ${subtle}`}>{description}</p>

      {/* Tech tags */}
      <div className={`${showFooter ? 'mb-6' : ''} flex flex-wrap gap-1.5`}>
        {techs.map(t => (
          <span key={t} className={`rounded-full border px-2.5 py-0.5 text-xs ${tag}`}>{t}</span>
        ))}
      </div>

      {/* Footer */}
      {showFooter && (
        <div className={`flex items-center justify-between border-t pt-4
          ${dark ? 'border-white/10' : 'border-black/10'}`}>
          {githubLink ? (
            <a
              href={githubLink}
              target="_blank"
              rel="noreferrer"
              className={`text-xs font-semibold tracking-wide uppercase transition-opacity hover:opacity-100
                ${subtle} opacity-70`}
            >
              GitHub ↗
            </a>
          ) : isPrivate ? (
            <span className={`text-xs font-semibold tracking-wide uppercase ${subtle} opacity-50`}>
              Private Repo
            </span>
          ) : (
            <span />
          )}
          {liveDemoLink && (
            <a
              href={liveDemoLink}
              target="_blank"
              rel="noreferrer"
              className={`text-xs font-semibold tracking-wide uppercase transition-opacity hover:opacity-100
                ${subtle} opacity-70`}
            >
              Live Demo ↗
            </a>
          )}
        </div>
      )}
    </article>
  )
}
