function SectionHeading({ title, dark }) {
  return (
    <div className="mb-12">
      <p className={`anim-slide-r mb-2 text-xs font-semibold tracking-[0.2em] uppercase
        ${dark ? 'text-white/40' : 'text-black/40'}`}>
        {title}
      </p>
      <div className={`anim-line h-px w-12 ${dark ? 'bg-white' : 'bg-black'}`} />
    </div>
  )
}

export default SectionHeading
