import { Eye } from "lucide-react"

import { CourseIcon, Reveal, SectionHeading } from "@/components/site"
import { coursePage } from "@/content"

const { includes } = coursePage

/** O que vem com a vaga, apresentado como o painel de camadas de um editor. */
export function CourseIncludes() {
  return (
    <section id="inclui" aria-labelledby="inclui-title" className="section-pad scroll-mt-20">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_1.35fr] lg:items-start">
        <Reveal className="lg:sticky lg:top-28">
          <SectionHeading id="inclui-title" eyebrow={includes.eyebrow} title={includes.title} />
        </Reveal>

        <Reveal index={1} className="overflow-hidden rounded-[1.5rem] border-2 border-ink/10 bg-surface shadow-sticker">
          <div
            aria-hidden
            className="flex items-center justify-between border-b border-ink/10 bg-paper-deep px-5 py-3 text-xs font-semibold tracking-[0.2em] text-ink-muted uppercase"
          >
            <span>Camadas</span>
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-ink/15" />
              <span className="size-2.5 rounded-full bg-ink/15" />
              <span className="size-2.5 rounded-full bg-accent" />
            </span>
          </div>
          <ul className="divide-y divide-ink/8">
            {includes.items.map((item) => (
              <li key={item.title} className="flex items-start gap-4 px-5 py-5 transition-colors duration-(--duration-fast) hover:bg-ink/[0.03] md:px-6">
                <CourseIcon name={item.icon} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans text-lg font-semibold tracking-normal">{item.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-ink-muted">{item.text}</p>
                </div>
                <Eye aria-hidden className="mt-3 hidden size-4 shrink-0 text-accent/70 sm:block" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
