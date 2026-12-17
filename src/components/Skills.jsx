
import { Code2, Database, Brain, Wrench } from 'lucide-react'
import { skills } from '../data/portfolio'
import { Reveal, Section } from './ui'

const icons = [Code2, Brain, Database, Wrench]

export default function Skills() {
  return (
    <Section id="skills" eyebrow="TECHNICAL EXPERTISE" title="My Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((g, i) => {
          const Icon = icons[i % icons.length]

          return (
            <Reveal key={g.group} delay={i * 100}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/30">

                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Icon size={22} className="text-gray-300" />
                  </div>

                  <h3 className="font-semibold text-white">
                    {g.group}
                  </h3>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 transition hover:border-white/30 hover:bg-white/10"
                    >
                      {s}
                    </span>
                  ))}
                </div>

              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
