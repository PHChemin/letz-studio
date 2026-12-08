import { SelectionBox } from "@/components/handmade"
import { BehanceIcon, OutlineCta, Reveal } from "@/components/site"
import { coursePage } from "@/content"
import { asset } from "@/lib/asset"
import { links } from "@/site.config"

const { teacher } = coursePage

/** Quem dá as aulas: retrato selecionado como camada e apresentação curta. */
export function CourseTeacher() {
  return (
    <section id="professora" aria-labelledby="professora-title" className="section-pad scroll-mt-20">
      <div className="mx-auto grid max-w-5xl gap-14 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16">
        <Reveal className="mx-auto w-full max-w-sm pt-6 md:max-w-none">
          <SelectionBox tag="Leticia.jpg" className="block">
            <img
              src={asset("/images/portrait.jpg")}
              alt={teacher.portraitAlt}
              className="aspect-[4/5] w-full rounded-sm object-cover"
              loading="lazy"
              width={800}
              height={1000}
            />
          </SelectionBox>
        </Reveal>

        <Reveal index={1}>
          <p className="font-sans text-sm font-semibold tracking-[0.28em] text-accent uppercase">{teacher.eyebrow}</p>
          <h2 id="professora-title" className="mt-3 text-4xl md:text-6xl">
            {teacher.title}
          </h2>
          {teacher.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg leading-relaxed text-ink-muted md:text-xl">
              {paragraph}
            </p>
          ))}
          <p className="mt-6 font-accent text-3xl text-accent md:text-4xl">{teacher.script}</p>
          <OutlineCta href={links.behance} target="_blank" rel="noopener noreferrer" size="md" className="mt-8">
            <BehanceIcon className="size-4" />
            {teacher.portfolio}
            <span className="sr-only"> (abre em nova aba)</span>
          </OutlineCta>
        </Reveal>
      </div>
    </section>
  )
}
