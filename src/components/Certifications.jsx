
import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="LEARNING & ACHIEVEMENTS"
      title="Certifications"
    >
      {certifications.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/30">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Award size={24} className="text-gray-300" />
                </div>

                <h3 className="mt-5 font-semibold leading-6 text-white">
                  {c.title}
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  {c.issuer}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {c.year}
                </p>

                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gray-200 transition hover:text-white"
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </a>
                )}

              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#1a1a1a] px-6 py-12 text-center">
          <Award size={32} className="mx-auto text-gray-500" />
          <p className="mt-4 font-medium text-gray-300">
            Certifications will be updated soon.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Professional certifications and achievements.
          </p>
        </div>
      )}
    </Section>
  )
}
