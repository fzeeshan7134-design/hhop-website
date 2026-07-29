import Reveal from './Reveal'

function Card({ as: Element = 'article', children, className = '', delay = 0 }) {
  return (
    <Reveal
      as={Element}
      className={`rounded-3xl border border-cocoa/10 bg-white/70 p-6 shadow-[0_12px_32px_rgba(61,40,31,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(61,40,31,0.1)] ${className}`}
      delay={delay}
    >
      {children}
    </Reveal>
  )
}

export default Card
