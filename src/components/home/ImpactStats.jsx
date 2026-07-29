import Container from '../common/Container'
import { impactStatistics } from '../../data/home'

function ImpactStats() {
  return (
    <section className="border-y border-cocoa/10 bg-white/45 py-12 sm:py-16">
      <Container>
        <dl className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {impactStatistics.map((statistic) => (
            <div key={statistic.label}>
              <dt className="order-2 mt-2 text-sm font-semibold text-cocoa/65">{statistic.label}</dt>
              <dd className="font-display text-4xl tracking-tight text-terracotta sm:text-5xl">{statistic.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

export default ImpactStats
