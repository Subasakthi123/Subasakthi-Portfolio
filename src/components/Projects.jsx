
import { ExternalLink, Github, Code2 } from 'lucide-react'
import { projects } from '../data/portfolio'
import { LinkButton, Reveal, Section } from './ui'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="WHAT I'VE BUILT" title="Featured Projects">
      <div className="grid gap-7 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#1a1a1a] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-[#202020]">

              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Code2 size={23} className="text-gray-300" />
                </div>

                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                  {p.status}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold text-white">
                {p.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
                {p.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Technologies Used
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {p.github && (
                  <LinkButton href={p.github} icon={Github}>
                    GitHub
                  </LinkButton>
                )}

                {p.demo && (
                  <LinkButton href={p.demo} icon={ExternalLink} primary>
                    Live Demo
                  </LinkButton>
                )}
              </div>

            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
