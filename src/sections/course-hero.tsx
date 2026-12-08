import { LayoutTemplate, Palette, Shapes, Type, Upload } from "lucide-react"

import { SelectionBox, Sparkle, Ticket } from "@/components/handmade"
import { OutlineCta, Reveal, WhatsAppCta } from "@/components/site"
import { coursePage } from "@/content"
import { links } from "@/site.config"

const { hero } = coursePage

const railTools = [
  { icon: LayoutTemplate, label: "Modelos" },
  { icon: Shapes, label: "Elementos" },
  { icon: Type, label: "Texto" },
  { icon: Palette, label: "Marca" },
  { icon: Upload, label: "Uploads" },
]

/** Barra de ferramentas de editor na borda esquerda (desktop). Decorativa. */
function EditorRail() {
  return (
    <div
      aria-hidden
      className="absolute top-1/2 left-6 hidden -translate-y-1/2 flex-col gap-6 border-r border-ink/8 pr-5 text-ink/30 xl:flex"
    >
      {railTools.map(({ icon: Icon, label }) => (
        <span key={label} className="flex flex-col items-center gap-1.5 text-[0.6rem] font-medium">
          <Icon className="size-5" strokeWidth={1.6} />
          {label}
        </span>
      ))}
    </div>
  )
}

/** Primeiro viewport do curso: o título como peça em edição, promessa e CTA. */
export function CourseHero() {
  return (
    <section aria-labelledby="curso-title" className="relative overflow-hidden">
      <EditorRail />

      <Sparkle className="absolute top-28 right-[8%] size-7 md:top-32 md:size-9" />
      <Sparkle className="absolute top-40 right-[16%] size-4 md:top-48 md:size-5" delay={1.2} />
      <Sparkle className="absolute bottom-[14%] left-[46%] hidden size-6 lg:block" delay={2.1} />

      <div className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-5xl content-center gap-10 px-6 pt-12 pb-16 md:px-10 lg:pt-28 lg:pb-8 lg:grid-cols-[1.05fr_1fr] lg:items-end lg:gap-12">
        <div>
          <Reveal>
            <p className="font-sans text-[0.7rem] font-semibold tracking-[0.2em] text-ink/75 uppercase sm:text-sm sm:tracking-[0.28em]">
              {hero.kicker}
            </p>
          </Reveal>

          <h1 id="curso-title" className="mt-8 leading-none">
            <span className="block font-accent text-4xl text-ink md:text-5xl">{hero.script}</span>
            <SelectionBox
              tag={hero.wordTag}
              className="mt-8 text-[clamp(4rem,21vw,8.25rem)] leading-[0.86] text-accent"
            >
              {hero.word}
            </SelectionBox>
            <span className="mt-2 block text-[clamp(3rem,15vw,5.75rem)] leading-[0.95]">
              {hero.tail}
            </span>
            <span className="sr-only"> {hero.srTail}</span>
          </h1>

          <div aria-hidden className="mt-5 inline-block -rotate-[5deg] md:mt-4 md:ml-[42%]">
            <Ticket bodyClassName="px-5 py-1.5 font-sans text-xl font-bold tracking-wide uppercase md:text-2xl">
              {hero.ticket}
            </Ticket>
          </div>
        </div>

        <Reveal index={1} className="lg:pb-4">
          <p className="max-w-md text-lg leading-relaxed text-ink-muted md:text-xl">{hero.lead}</p>

          <ul className="mt-6 space-y-2.5">
            {hero.points.map((point, i) => (
              <li key={point} className="flex items-center gap-3 font-medium text-ink">
                <Sparkle className="size-4 shrink-0" delay={i * 0.8} />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <WhatsAppCta href={links.whatsappCourse} label={hero.cta} />
            <OutlineCta href="#programa">{hero.ctaProgram}</OutlineCta>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
