import { Check } from "lucide-react"

import { Sparkle, Ticket } from "@/components/handmade"
import { Reveal, SectionHeading, WhatsAppCta } from "@/components/site"
import { coursePage } from "@/content"
import { links, site } from "@/site.config"

const { pricing } = coursePage

/** Preço em destaque, como o ingresso da vaga no curso. */
export function CoursePricing() {
  return (
    <section id="investimento" aria-labelledby="investimento-title" className="section-band section-pad relative scroll-mt-20">
      <Sparkle className="absolute top-24 right-[10%] hidden size-8 md:block" />
      <Sparkle className="absolute bottom-24 left-[7%] hidden size-5 md:block" delay={1.6} />

      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <SectionHeading
            id="investimento-title"
            eyebrow={pricing.eyebrow}
            title={pricing.title}
          />
        </Reveal>

        <Reveal index={1} className="mx-auto mt-14 max-w-4xl">
          <Ticket
            className="md:rotate-[-1deg]"
            bodyClassName="flex flex-1 flex-col p-7 md:p-10"
            stubClassName="flex flex-col justify-center p-7 md:w-[22rem] md:p-9"
            stub={
              <>
                <p className="text-xs font-semibold tracking-[0.24em] text-charcoal/60 uppercase">
                  {pricing.stubLabel}
                </p>
                <p className="mt-3 text-lg font-medium">{pricing.installments}</p>
                <p className="font-display text-5xl leading-none whitespace-nowrap md:text-[3.25rem]">
                  {pricing.installmentValue}
                </p>
                <div className="mt-5 rounded-2xl bg-blush px-4 py-3.5">
                  <p className="text-sm font-semibold">{pricing.cashLabel}</p>
                  <p className="mt-1 font-display text-4xl leading-none whitespace-nowrap">{pricing.cashValue}</p>
                </div>
                <WhatsAppCta href={links.whatsappCourse} label={pricing.cta} className="mt-7 w-full" />
                <p className="mt-4 text-sm text-charcoal/60">{pricing.note}</p>
              </>
            }
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-charcoal/60 uppercase">{pricing.ticketLabel}</p>
            <h3 className="mt-2 text-3xl text-charcoal md:text-4xl">{pricing.ticketTitle}</h3>
            <ul className="mt-7 mb-2 grid gap-3.5 sm:grid-cols-2">
              {pricing.ticketItems.map((item) => (
                <li key={item} className="flex gap-2.5 text-base font-medium">
                  <Check className="mt-0.5 size-5 shrink-0 text-accent-deep" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-end justify-between gap-4 border-t border-dashed border-charcoal/20 pt-5 md:mt-auto">
              <span className="font-display text-2xl leading-none">{site.name}</span>
              <span className="text-xs font-semibold tracking-[0.24em] text-charcoal/60 uppercase">
                {pricing.ticketFooter}
              </span>
            </p>
          </Ticket>
        </Reveal>
      </div>
    </section>
  )
}
