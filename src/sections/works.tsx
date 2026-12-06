import { ArrowUpRight } from "lucide-react"

import { BehanceIcon, Reveal, SectionHeading } from "@/components/site"
import { works } from "@/content"
import { links } from "@/site.config"

/** Chamada para o portfólio completo no Behance. */
export function Works() {
  return (
    <section
      id="trabalhos"
      aria-labelledby="trabalhos-title"
      className="section-band section-pad overflow-x-clip"
    >
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading
            id="trabalhos-title"
            eyebrow={works.eyebrow}
            title={works.title}
            intro={works.intro}
          />
        </Reveal>

        <Reveal className="mt-8">
          <a
            href={links.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full max-w-xl items-center justify-between gap-4 rounded-full bg-ink px-5 py-4 text-charcoal shadow-sticker transition hover:bg-accent sm:px-6 sm:py-5"
          >
            <span className="inline-flex items-center gap-3.5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-charcoal text-ink sm:size-12">
                <BehanceIcon className="size-5 sm:size-6" />
              </span>
              <span className="text-left">
                <span className="block text-base font-semibold sm:text-lg">{works.cta}</span>
                <span className="mt-0.5 block text-sm font-normal text-charcoal/70">
                  {works.ctaHint}
                </span>
              </span>
            </span>
            <ArrowUpRight
              className="size-5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-6"
              aria-hidden
            />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
