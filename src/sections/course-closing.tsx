import { Sparkle } from "@/components/handmade"
import { OutlineCta, Reveal, WhatsAppCta } from "@/components/site"
import { coursePage } from "@/content"
import { links } from "@/site.config"

const { closing } = coursePage

/** Fechamento: último convite para o WhatsApp e volta para o site do estúdio. */
export function CourseClosing() {
  return (
    <section aria-labelledby="fechamento-title" className="section-pad relative overflow-hidden text-center">
      <Sparkle className="absolute top-16 left-[12%] size-6 md:size-8" />
      <Sparkle className="absolute right-[14%] bottom-20 size-5 md:size-7" delay={1.4} />

      <Reveal className="mx-auto max-w-3xl">
        <h2 id="fechamento-title" className="text-4xl leading-[1.05] md:text-6xl">
          {closing.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink-muted md:text-xl">{closing.text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <WhatsAppCta href={links.whatsappCourse} label={closing.cta} />
          <OutlineCta href={import.meta.env.BASE_URL}>{closing.back}</OutlineCta>
        </div>
      </Reveal>
    </section>
  )
}
