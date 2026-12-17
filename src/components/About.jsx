
import { GraduationCap, Heart, Target } from 'lucide-react'
import { about } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function About() {
  return (
    <Section id="about" eyebrow="GET TO KNOW ME" title="About Me">
      <div className="grid gap-6 md:grid-cols-3">

        <Reveal className="md:col-span-1">
          <div className="h-full rounded-2xl border border-white/10 bg-[#1a1a1a] p-6">
            <p className="text-base leading-8 text-gray-400">
              {about.summary}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="h-full rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 transition hover:border-white/30">
            <GraduationCap size={27} className="text-gray-300" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              Education
            </h3>

            {about.education.map((e) => (
              <div key={e.degree} className="mt-4 space-y-2 text-sm">
                <p className="font-medium text-gray-200">{e.degree}</p>
                <p className="text-gray-400">{e.school}</p>
                <p className="text-gray-500">{e.period}</p>
              </div>
            ))}

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-sm text-gray-400">Current CGPA</p>
              <p className="mt-1 text-2xl font-semibold text-white">8.3</p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6">
          <Reveal delay={200}>
            <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 transition hover:border-white/30">
              <Heart size={25} className="text-gray-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                Interests
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {about.interests.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 transition hover:border-white/30">
              <Target size={25} className="text-gray-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                Career Goal
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                {about.goal}
              </p>
            </div>
          </Reveal>
        </div>

      </div>
    </Section>
  )
}
