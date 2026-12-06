import { BehanceIcon, InstagramIcon, PinterestIcon, Reveal } from "@/components/site"
import { about } from "@/content"
import { asset } from "@/lib/asset"
import { links } from "@/site.config"

const [intro, closing] = about.paragraphs

/** Apresentação da designer: retrato, texto e links de portfólio e redes. */
export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="section-pad relative overflow-x-clip"
    >
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal>
          <div className="relative mx-auto max-w-md md:max-w-none">
            <div className="aspect-square overflow-hidden rounded-[2rem] bg-accent shadow-[6px_6px_0_0_var(--color-accent)] md:shadow-sticker-lg">
              <img
                src={asset("/images/portrait.jpg")}
                alt={about.portraitAlt}
                className="h-full w-full object-cover"
                loading="lazy"
                width={800}
                height={800}
              />
            </div>
          </div>
        </Reveal>

        <Reveal index={1}>
          <p className="font-sans text-sm font-semibold tracking-[0.28em] text-accent uppercase">
            {about.eyebrow}
          </p>
          <h2 id="sobre-title" className="mt-3 text-4xl md:text-6xl">
            {about.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted md:text-xl">{intro}</p>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted md:text-xl">
            {closing}{" "}
            <span className="text-accent" aria-hidden>
              ♥
            </span>
            .
          </p>

          <nav
            aria-label={about.networksLabel}
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            <a
              href={links.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-ink pr-5 pl-1.5 text-sm font-semibold text-charcoal transition hover:bg-accent"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-charcoal text-ink">
                <BehanceIcon className="size-4" />
              </span>
              Behance
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a
              href={links.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${about.pinterestLabel} (abre em nova aba)`}
              className="inline-flex size-12 items-center justify-center rounded-full bg-ink text-charcoal transition hover:bg-accent"
            >
              <PinterestIcon className="size-5" />
            </a>
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${about.instagramLabel} (abre em nova aba)`}
              className="inline-flex size-12 items-center justify-center rounded-full bg-ink text-charcoal transition hover:bg-accent"
            >
              <InstagramIcon className="size-5" />
            </a>
          </nav>
        </Reveal>
      </div>
    </section>
  )
}
