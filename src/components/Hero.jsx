
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-20 pt-28 md:grid-cols-2"
    >
      {/* LEFT CONTENT */}
      <div className="animate-fadeUp">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          {profile.title}
        </span>

        <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
          Hi, I'm
          <span className="mt-2 block text-gray-400">
            {profile.name}
          </span>
        </h1>

        <p className="mt-5 text-xl font-medium text-gray-200 sm:text-2xl">
          {profile.tagline}
        </p>

        <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
          {profile.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-300"
          >
            Explore My Work
            <ArrowRight size={17} />
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-white/20 px-6 py-3 text-white transition hover:bg-white/10"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-9 flex items-center gap-4">
          {[
            [Github, profile.github, 'GitHub'],
            [Linkedin, profile.linkedin, 'LinkedIn'],
            [Mail, `mailto:${profile.email}`, 'Email'],
          ].map(([Icon, href, label]) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-gray-300 transition hover:border-white hover:bg-white hover:text-black"
            >
              <Icon size={19} />
            </a>
          ))}
        </div>
      </div>

      {/* RIGHT PROFILE IMAGE */}
      <div className="flex justify-center md:justify-end">
        <div className="relative">
          <div className="h-80 w-80 overflow-hidden rounded-full border-4 border-gray-600 bg-[#222222] shadow-2xl sm:h-[400px] sm:w-[400px]">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover object-center"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>

          
        </div>
      </div>
    </section>
  )
}
