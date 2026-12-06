import { Mail } from "lucide-react"

import {
  BehanceIcon,
  InstagramIcon,
  OutlineCta,
  Reveal,
  SectionHeading,
  WhatsAppCta,
} from "@/components/site"
import { Particles, ShimmerButton } from "@/components/ui"
import { contact } from "@/content"
import { brandColor } from "@/lib/theme"
import { links } from "@/site.config"

const outlineClass = "border-ink/25 bg-paper/70 backdrop-blur-sm"

/** Fechamento: pré-briefing, WhatsApp e demais canais. */
export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="section-band overflow-hidden"
    >
      <Particles
        className="absolute inset-0"
        quantity={48}
        ease={70}
        color={brandColor}
        size={0.45}
        staticity={40}
      />

      <div className="section-pad relative mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading
            id="contato-title"
            eyebrow={contact.eyebrow}
            title={contact.title}
            intro={contact.intro}
            introClassName="mt-5 leading-relaxed"
          />
        </Reveal>

        <Reveal index={1}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ShimmerButton
              as="a"
              href={links.briefing}
              target="_blank"
              rel="noopener noreferrer"
              background={brandColor}
              shimmerColor="#fffafa"
              className="border-accent px-7 py-3.5 text-base font-semibold text-charcoal shadow-pop"
            >
              {contact.briefing}
              <span className="sr-only"> (abre em nova aba)</span>
            </ShimmerButton>

            <WhatsAppCta size="md" label={contact.whatsapp} />

            <OutlineCta
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              className={outlineClass}
            >
              <InstagramIcon className="size-4" />
              Instagram
              <span className="sr-only"> (abre em nova aba)</span>
            </OutlineCta>
            <OutlineCta
              href={links.behance}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              className={outlineClass}
            >
              <BehanceIcon className="size-4" />
              Behance
              <span className="sr-only"> (abre em nova aba)</span>
            </OutlineCta>
            <OutlineCta href={links.email} size="md" className={outlineClass}>
              <Mail className="size-4" aria-hidden />
              {contact.email}
            </OutlineCta>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
