
import { Briefcase } from 'lucide-react'
import { experience } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="PROFESSIONAL JOURNEY" title="Experience">
      <div className="relative space-y-7 border-l border-white/15 pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.role} delay={i * 100}>
            <div className="relative rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 transition duration-300 hover:border-white/30">

              <span className="absolute -left-[3.05rem] top-6 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#222222]">
                <Briefcase size={16} className="text-gray-300" />
              </span>

              <h3 className="text-lg font-semibold text-white">
                {e.role}
              </h3>

              <p className="mt-2 text-sm font-medium text-gray-300">
                {e.org}
              </p>

              {e.period && (
                <p className="mt-1 text-xs text-gray-500">
                  {e.period}
                </p>
              )}

              {e.points?.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-400">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}

            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
