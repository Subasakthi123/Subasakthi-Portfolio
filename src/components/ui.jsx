
import { useEffect, useRef, useState } from 'react'

// Fade-up animation on scroll
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    io.observe(element)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`${seen ? 'animate-fadeUp' : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}

// Reusable Section
export function Section({ id, title, eyebrow, children }) {
  return (
    <section
      id={id}
      className="mx-auto max-w-6xl px-5 py-20"
    >
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          {eyebrow}
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>

        <div className="mt-4 h-[2px] w-12 rounded-full bg-gray-500" />
      </Reveal>

      <div className="mt-10">
        {children}
      </div>
    </section>
  )
}

// Reusable Link Button
export function LinkButton({
  href,
  icon: Icon,
  children,
  primary
}) {
  const cls = primary
    ? 'inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-gray-300'
    : 'inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-gray-200 transition hover:border-white/40 hover:bg-white/10'

  if (!href) {
    return (
      <span
        className={`${cls} cursor-not-allowed opacity-50`}
        title="Coming soon"
      >
        <Icon size={16} />
        {children} · Soon
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
    >
      <Icon size={16} />
      {children}
    </a>
  )
}
