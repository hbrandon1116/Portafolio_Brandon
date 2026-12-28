import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ExternalLink, Lock, Maximize2, X } from 'lucide-react'

// Proyecto para un negocio real: galería de capturas + qué se hizo.
export default function ClientProject({ project, reverse = false }) {
  const {
    title,
    business,
    description,
    highlights,
    images,
    tags,
    link,
    linkLabel = 'Ver proyecto',
    privateNote,
  } = project

  const [active, setActive] = useState(0)
  const dialog = useRef(null)
  const image = images[active]

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`grid items-center gap-8 lg:gap-12 ${
        reverse ? 'lg:grid-cols-[1fr_1.35fr]' : 'lg:grid-cols-[1.35fr_1fr]'
      }`}
    >
      {/* Galería */}
      <div className={`min-w-0 ${reverse ? 'lg:order-2' : ''}`}>
        <button
          type="button"
          onClick={() => dialog.current.showModal()}
          aria-label={`Ampliar imagen: ${image.alt}`}
          className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-800"
        >
          <img
            src={image.src}
            alt={image.alt}
            width="1700"
            height="1060"
            loading="lazy"
            className="block h-auto w-full"
          />
          <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-lg bg-ink-950/80 text-white transition group-hover:bg-accent-electric">
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>

        <ul className="mt-3 grid grid-cols-4 gap-3">
          {images.map(({ src, label }, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`block w-full overflow-hidden rounded-lg border text-left transition ${
                  i === active
                    ? 'border-accent-electric'
                    : 'border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  width="1700"
                  height="1060"
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <span className="block truncate px-2 py-1.5 text-xs text-zinc-300">
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Contenido */}
      <div className="min-w-0 space-y-5">
        <div className="space-y-2">
          <p className="font-medium text-accent-sky">{business}</p>
          <h3 className="text-3xl font-semibold tracking-tight text-white">
            {title}
          </h3>
        </div>

        <p className="leading-relaxed text-zinc-400">{description}</p>

        <ul className="space-y-2">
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
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent-electric px-6 text-base font-medium text-white transition hover:bg-accent-sky hover:shadow-glow active:bg-accent-sapphire"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            {linkLabel}
          </a>
        )}
        {privateNote && (
          <p className="flex gap-3 rounded-lg border border-white/10 bg-ink-800 p-4 text-sm text-zinc-300">
            <Lock
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-sky"
              aria-hidden="true"
            />
            {privateNote}
          </p>
        )}
      </div>

      {/* Imagen ampliada: se cierra con Esc, con el botón o tocando afuera */}
      <dialog
        ref={dialog}
        aria-label={image.alt}
        onClick={() => dialog.current.close()}
        className="m-auto w-[min(96vw,calc(92vh*1.6))] max-w-none overflow-visible rounded-xl bg-transparent p-0 backdrop:bg-black/85"
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="block h-auto w-full rounded-xl"
        />
        <button
          type="button"
          aria-label="Cerrar"
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-lg bg-ink-950/90 text-white transition hover:bg-accent-electric"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </dialog>
    </motion.article>
  )
}
