import { CourseIcon, Reveal, SectionHeading } from "@/components/site"
import { coursePage } from "@/content"

const { learn } = coursePage

/** Habilidades que a aluna leva do curso, em lista tipográfica com ícones. */
export function CourseLearn() {
  return (
    <section id="aprender" aria-labelledby="aprender-title" className="section-pad scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="aprender-title" eyebrow={learn.eyebrow} title={learn.title} />
        </Reveal>

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {learn.items.map((item, i) => (
            <Reveal as="li" key={item.title} index={i % 3}>
              <CourseIcon name={item.icon} />
              <h3 className="mt-4 text-2xl">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted md:text-lg">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
