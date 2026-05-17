import SectionHeading from './SectionHeading'

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.6 2.4 3.4 2.4.9 0 1.5-.3 1.8-.7.1-.6.4-1 .7-1.2-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11.3 11.3 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.9 1.2 2 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M3 5.5h18a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Zm0 2v.2l9 6.1 9-6.1v-.2H3Zm18 2.6-8.4 5.7a1 1 0 0 1-1.2 0L3 10.1V18h18v-7.9Z" />
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.25 2.36 4.25 5.43v6.31ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  )
}

const links = [
  { label: 'Email', value: 'gelogeti@gmail.com', href: 'mailto:gelogeti@gmail.com', Icon: MailIcon },
  { label: 'GitHub', value: 'github.com/Gelana3225', href: 'https://github.com/Gelana3225', Icon: GithubIcon },
  { label: 'LinkedIn', value: 'linkedin.com/in/gelana-zerihun-849859311', href: 'https://www.linkedin.com/in/gelana-zerihun-849859311', Icon: LinkedInIcon },
]

export default function Contact({ dark }) {
  const subtle = dark ? 'text-white/50' : 'text-black/50'
  const card = dark
    ? 'border-white/10 hover:border-white/30'
    : 'border-black/10 hover:border-black/30'

  return (
    <section>
      <SectionHeading title="Contact" dark={dark} />
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="anim-fade-up mb-5 text-3xl font-bold leading-tight md:text-4xl">
            Let's build<br />something together.
          </h2>
          <p className={`anim-fade-up d-200 max-w-sm text-base leading-relaxed ${subtle}`}>
            Open to full-time roles, freelance projects, and interesting collaborations.
            Reach out and let's talk.
          </p>
        </div>
        <div className="anim-fade-up d-300 space-y-3">
          {links.map(({ label, value, href, Icon }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              className={`anim-card flex items-center gap-4 rounded-xl border p-4 transition-all duration-200
                hover:-translate-x-1 ${card}`}
              style={{ '--d': `${i * 80}ms` }}
            >
              <span className={subtle}><Icon /></span>
              <div>
                <p className={`text-xs font-semibold tracking-widest uppercase ${subtle}`}>{label}</p>
                <p className="text-sm font-medium">{value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
