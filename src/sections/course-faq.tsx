import { Plus } from "lucide-react"

import { Reveal, SectionHeading } from "@/components/site"
import { coursePage } from "@/content"

const { faq } = coursePage

/**
 * Perguntas frequentes em `<details>`: as respostas saem no HTML pré-renderizado
 * e abrem sem JS.
 */
export function CourseFaq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="section-band section-pad scroll-mt-20">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading id="duvidas-title" eyebrow={faq.eyebrow} title={faq.title} />
        </Reveal>

        <Reveal index={1} className="mt-10 border-t border-ink/10">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-b border-ink/10">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink transition-colors duration-(--duration-fast) hover:text-accent md:text-xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink/15 text-accent transition-transform duration-(--duration-base) ease-out-soft group-open:rotate-45 group-open:border-accent"
                >
                  <Plus className="size-4" strokeWidth={2.5} />
                </span>
              </summary>
              <p className="max-w-2xl pr-14 pb-6 text-base leading-relaxed text-ink-muted md:text-lg">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
