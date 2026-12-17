import { ArrowUpRight } from 'lucide-react'
import { blog } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Blog() {
  return (
    <Section id="blog" eyebrow="Learning" title="Learning Journey & Blog">
      <div className="grid gap-6 md:grid-cols-2">
        {blog.map((b, i) => {
          const Tag = b.link ? 'a' : 'div'
          return (
            <Reveal key={b.title} delay={i * 80}>
              <Tag {...(b.link && { href: b.link, target: '_blank', rel: 'noreferrer' })} className="glass glass-hover block h-full p-6">
                <p className="text-xs text-violet-300">{b.date}</p>
                <h3 className="mt-1 flex items-center justify-between font-semibold text-white">{b.title}{b.link && <ArrowUpRight size={16} />}</h3>
                <p className="mt-2 text-sm text-slate-400">{b.summary}</p>
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
