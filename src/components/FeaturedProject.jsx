import { motion } from 'framer-motion'
import { Check, ExternalLink, Star } from 'lucide-react'

export default function FeaturedProject({ project }) {
  const {
    title,
    subtitle,
    description,
    highlights = [],
    icon: Icon,
    tags,
    link,
    linkLabel = 'Ver proyecto',
  } = project

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl bg-blue-gradient p-px shadow-glow"
    >
      <div className="relative grid overflow-hidden rounded-[23px] bg-ink-800 lg:grid-cols-[1fr_1.3fr]">
        {/* Visual */}
        <div className="relative flex min-h-56 items-center justify-center overflow-hidden border-b border-white/5 bg-ink-900 bg-[radial-gradient(ellipse_at_30%_20%,rgba(59,130,246,0.4),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgba(34,211,238,0.28),transparent_55%)] lg:border-b-0 lg:border-r">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
          {Icon && (
            <Icon
              className="relative h-24 w-24 text-accent-sky drop-shadow-[0_0_24px_rgba(34,211,238,0.5)]"
              strokeWidth={1.1}
              aria-hidden="true"
            />
          )}
        </div>

        {/* Contenido */}
        <div className="flex flex-col gap-5 p-8 sm:p-10">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-1 text-xs font-medium text-accent-cyan">
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              Proyecto destacado
            </span>
            <h3 className="text-3xl font-semibold tracking-tight text-white">
              {title}
            </h3>
            {subtitle && (
              <p className="text-lg font-medium text-accent-sky">{subtitle}</p>
            )}
          </div>

          <p className="leading-relaxed text-zinc-400">{description}</p>

          {highlights.length > 0 && (
            <ul className="grid gap-2 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-zinc-300">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}

          <ul className="flex flex-wrap gap-2" aria-label="Tecnologías usadas">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-accent-electric/30 bg-accent-electric/10 px-3 py-1 text-xs font-medium text-accent-sky"
              >
                {tag}
              </li>
            ))}
          </ul>

          {link && (
            <div className="pt-2">
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent-electric px-6 text-base font-medium text-white transition hover:bg-accent-sky hover:shadow-glow active:bg-accent-sapphire"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {linkLabel}
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
