
import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { nav, profile } from '../data/portfolio'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    nav.forEach(([id]) => {
      const section = document.getElementById(id)
      if (section) io.observe(section)
    })

    return () => io.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#111111]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">

        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-white"
          onClick={() => setOpen(false)}
        >
          <span className="text-gray-400">S</span>ubasakthi
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`rounded-lg px-3 py-2 text-sm transition duration-300 ${
                active === id
                  ? 'bg-white/10 text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {profile.resume && (
            <a
              href={profile.resume}
              download
              className="hidden items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm text-gray-200 transition hover:border-white/40 hover:bg-white/10 sm:inline-flex"
            >
              <Download size={15} />
              Resume
            </a>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-white/15 p-2 text-gray-300 transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-white/10 bg-[#151515] px-5 py-3 lg:hidden">
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-3 text-sm transition ${
                active === id
                  ? 'bg-white/10 text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {label}
            </a>
          ))}

          {profile.resume && (
            <a
              href={profile.resume}
              download
              className="flex items-center gap-2 px-3 py-3 text-sm text-gray-300"
            >
              <Download size={15} />
              Download Resume
            </a>
          )}
        </nav>
      )}
    </header>
  )
}
