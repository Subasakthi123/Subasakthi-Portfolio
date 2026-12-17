
import { Download, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Contact() {
  const links = [
    [Mail, 'Email', profile.email, `mailto:${profile.email}`],
    [Linkedin, 'LinkedIn', 'Connect with me', profile.linkedin],
    [Github, 'GitHub', 'Explore my projects', profile.github],
  ]

  return (
    <Section id="contact" eyebrow="GET IN TOUCH" title="Let's Connect">
      <Reveal>
        <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 text-center sm:p-12">

          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            Have an opportunity or an idea?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            I'm open to internships, collaborations and opportunities
            to learn and grow in Artificial Intelligence and Data Science.
            Feel free to reach out!
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {links.map(([Icon, label, description, href]) => (
              <a
                key={label}
                href={href}
                target={label === 'Email' ? undefined : '_blank'}
                rel="noreferrer"
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.06]"
              >
                <Icon size={23} className="mx-auto text-gray-300 transition group-hover:text-white" />

                <p className="mt-3 font-semibold text-white">
                  {label}
                </p>

                <p className="mt-1 truncate text-xs text-gray-500">
                  {description}
                </p>

                <ArrowUpRight size={15} className="mx-auto mt-3 text-gray-500" />
              </a>
            ))}
          </div>

          {profile.resume && (
            <a
              href={profile.resume}
              download
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-300"
            >
              <Download size={17} />
              Download Resume
            </a>
          )}

        </div>
      </Reveal>
    </Section>
  )
}
