import { Reveal, SectionHeading } from "@/components/site"
import { coursePage } from "@/content"

const { modules } = coursePage

/** Índice da primeira aula de cada etapa: as aulas são numeradas em sequência no curso todo. */
const firstLesson = modules.items.map((_, i) =>
  modules.items.slice(0, i).reduce((total, item) => total + item.lessons.length, 0),
)

/** Programa do curso: etapas em sequência, costuradas por uma linha tracejada, com aulas numeradas. */
export function CourseModules() {
  return (
    <section id="programa" aria-labelledby="programa-title" className="section-band section-pad scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="programa-title" eyebrow={modules.eyebrow} title={modules.title} intro={modules.intro} />
        </Reveal>

        <ol className="relative mt-14 space-y-6">
          <span aria-hidden className="stitch-y absolute top-6 bottom-6 left-[1.375rem] w-px" />
          {modules.items.map((module, i) => {
            const number = String(i + 1).padStart(2, "0")
            return (
              <Reveal as="li" key={module.title} className="relative grid grid-cols-[auto_1fr] gap-4 md:gap-6">
                <span
                  aria-hidden
                  className="relative mt-5 flex size-11 items-center justify-center rounded-full bg-accent font-display text-lg text-charcoal shadow-pop-sm"
                >
                  {number}
                </span>
                <div className="rounded-2xl border-2 border-ink/10 bg-surface p-6 transition-colors duration-(--duration-fast) hover:border-accent/50 md:grid md:grid-cols-[15rem_1fr] md:gap-8 md:p-8">
                  <div>
                    <p className="font-sans text-xs font-semibold tracking-[0.24em] text-accent uppercase">
                      {modules.moduleLabel} {number}
                    </p>
                    <h3 className="mt-2 text-2xl md:text-3xl">{module.title}</h3>
                  </div>
                  <ol className="mt-5 space-y-3 sm:space-y-2.5 md:mt-1" start={firstLesson[i] + 1}>
                    {module.lessons.map((lesson, j) => (
                      <li key={lesson} className="flex flex-col gap-0.5 text-base text-ink-muted sm:flex-row sm:items-baseline sm:gap-3 md:text-lg">
                        <span className="w-[4.5rem] shrink-0 font-sans text-xs font-semibold tracking-[0.18em] whitespace-nowrap text-accent uppercase">
                          {modules.lessonLabel} {String(firstLesson[i] + j + 1).padStart(2, "0")}
                        </span>
                        {lesson}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
