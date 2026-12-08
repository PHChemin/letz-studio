import { Check, Play } from "lucide-react"

import { OutlineCta, Reveal, SectionHeading } from "@/components/site"
import { coursePage } from "@/content"
import { links } from "@/site.config"

const { format } = coursePage

/** Formato do curso: aulas ao vivo hoje e a versão gravada que vem depois. */
export function CourseFormat() {
  return (
    <section id="formato" aria-labelledby="formato-title" className="section-pad scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="formato-title" eyebrow={format.eyebrow} title={format.title} intro={format.intro} />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
          <Reveal className="rounded-[1.75rem] border-2 border-accent bg-surface p-7 shadow-pop md:p-9">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-[0.2em] text-charcoal uppercase">
              <span aria-hidden className="size-2 rounded-full bg-charcoal motion-safe:animate-pulse" />
              {format.live.badge}
            </p>
            <h3 className="mt-5 text-3xl md:text-4xl">{format.live.title}</h3>
            <ul className="mt-6 space-y-3.5">
              {format.live.items.map((item) => (
                <li key={item} className="flex gap-3 text-lg text-ink">
                  <Check className="mt-1 size-5 shrink-0 text-accent" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={1} className="slot-empty flex flex-col rounded-[1.75rem] p-7 md:p-9">
            <div className="flex items-start justify-between gap-4">
              <p className="inline-flex rounded-full border-2 border-ink/25 px-3 py-1 text-xs font-bold tracking-[0.2em] text-ink-muted uppercase">
                {format.recorded.badge}
              </p>
              <span
                aria-hidden
                className="flex size-14 items-center justify-center rounded-full border-2 border-dashed border-accent/50 text-accent"
              >
                <Play className="ml-0.5 size-5" fill="currentColor" />
              </span>
            </div>
            <h3 className="mt-5 text-3xl text-ink/90 md:text-4xl">{format.recorded.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">{format.recorded.text}</p>
            <OutlineCta
              href={links.whatsappCourseRecorded}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              className="mt-8 self-start"
            >
              {format.recorded.cta}
              <span className="sr-only"> (abre em nova aba)</span>
            </OutlineCta>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
