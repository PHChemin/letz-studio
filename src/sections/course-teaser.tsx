import { Reveal } from "@/components/site"
import { course } from "@/content"
import { asset } from "@/lib/asset"
import { links } from "@/site.config"

/** Chamada do curso. Fora da home enquanto o curso está pausado. */
export function CourseTeaser() {
  return (
    <section id="curso" aria-labelledby="curso-title" className="section-band section-pad relative">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal>
          <p className="font-sans text-sm font-semibold tracking-[0.28em] text-accent uppercase">
            {course.eyebrow}
          </p>
          <h2 id="curso-title" className="mt-3 text-4xl md:text-5xl">
            {course.title} <span className="text-accent">{course.titleHighlight}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted md:text-xl">{course.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={links.courseForm}
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-charcoal shadow-pop transition hover:bg-accent-hover"
              target="_blank"
              rel="noopener noreferrer"
            >
              {course.enroll}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a
              href={links.whatsappCourse}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-7 py-3.5 text-base font-semibold text-ink transition hover:bg-ink hover:text-charcoal"
              target="_blank"
              rel="noopener noreferrer"
            >
              {course.questions}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Reveal>

        <Reveal index={1}>
          <div className="overflow-hidden rounded-[2rem] bg-surface shadow-sticker-lg">
            <img
              src={asset(course.image)}
              alt={course.imageAlt}
              className="h-auto w-full"
              loading="lazy"
              width={1920}
              height={1080}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
