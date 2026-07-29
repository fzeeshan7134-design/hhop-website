import Reveal from './Reveal'

function SectionTitle({
  align = 'left',
  className = '',
  description,
  eyebrow,
  title,
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <Reveal className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold tracking-[0.18em] text-terracotta uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl leading-tight tracking-tight text-espresso sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-8 text-cocoa/70">{description}</p>
      )}
    </Reveal>
  )
}

export default SectionTitle
