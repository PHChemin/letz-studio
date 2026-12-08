import { Link } from "react-router-dom"

import { LetzMagicCard, OutlineCta, Reveal, SectionHeading } from "@/components/site"
import { InteractiveHoverButton } from "@/components/ui"
import { services } from "@/content"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { links } from "@/site.config"

/**
 * Serviços em cards alternados com imagem. O botão principal abre o WhatsApp
 * do serviço (`link`) ou uma página do site (`path`); o secundário vai para o
 * Behance ou, quando definido, para `secondaryLink`.
 */
export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="section-pad relative overflow-x-clip"
    >
      <div className="relative mx-auto max-w-5xl min-w-0">
        <Reveal>
          <SectionHeading
            id="servicos-title"
            eyebrow={services.eyebrow}
            title={services.title}
            intro={services.intro}
          />
        </Reveal>

        <ul className="mt-12 flex list-none flex-col gap-6 p-0 md:gap-8">
          {services.items.map((service, i) => {
            const reverse = i % 2 === 1
            return (
              <Reveal key={service.id} as="li" id={service.id} className="scroll-mt-28">
                <LetzMagicCard
                  className="rounded-[1.75rem]"
                  contentClassName="grid gap-0 overflow-hidden p-0 md:grid-cols-2"
                >
                  <figure
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden bg-paper-deep md:aspect-auto md:min-h-[15rem]",
                      reverse && "md:order-2",
                    )}
                  >
                    <img
                      src={asset(service.image)}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </figure>

                  <div
                    className={cn(
                      "relative flex flex-col justify-center px-6 py-8 md:px-10 md:py-10",
                      reverse && "md:order-1",
                    )}
                  >
                    <p className="font-sans text-sm font-semibold tracking-[0.24em] text-accent uppercase">
                      {String(i + 1).padStart(2, "0")} · {"label" in service ? service.label : services.cardLabel}
                    </p>
                    <h3 className="mt-2 font-display text-3xl text-ink md:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">
                      {service.lead}{" "}
                      <strong className="font-semibold text-ink">{service.highlight}</strong>{" "}
                      {service.tail}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {"path" in service ? (
                        <InteractiveHoverButton
                          as={Link}
                          to={service.path}
                          className="border-accent/30 bg-paper text-ink"
                        >
                          {service.cta}
                        </InteractiveHoverButton>
                      ) : (
                        <InteractiveHoverButton
                          as="a"
                          href={links[service.link]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-accent/30 bg-paper text-ink"
                        >
                          {service.cta}
                          <span className="sr-only"> (abre em nova aba)</span>
                        </InteractiveHoverButton>
                      )}
                      <OutlineCta
                        href={"secondaryLink" in service ? links[service.secondaryLink] : links.behance}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="md"
                        animated={false}
                      >
                        {"secondaryCta" in service ? service.secondaryCta : services.behanceCta}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </OutlineCta>
                    </div>
                  </div>
                </LetzMagicCard>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
