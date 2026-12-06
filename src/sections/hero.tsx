import { OutlineCta, Reveal, WhatsAppCta } from "@/components/site"
import { hero } from "@/content"
import { asset } from "@/lib/asset"

/** Primeiro viewport: marca, headline, frase de assinatura e CTAs. */
export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden text-ink">
      <div
        aria-hidden
        className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_72%,transparent)]"
      >
        <img
          src={asset("/banner.png")}
          alt=""
          className="h-full w-full object-cover object-[78%_center] lg:object-left"
          width={1920}
          height={1080}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/82 to-paper/60 sm:via-paper/70 sm:to-paper/30 lg:from-paper/55 lg:via-paper/18 lg:to-transparent" />
      </div>
      <div className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center px-6 pt-24 pb-16 md:px-10 md:pt-28 md:pb-20">
        <Reveal>
          <p className="mb-3 font-sans text-[0.7rem] font-semibold tracking-[0.16em] whitespace-nowrap text-ink/75 uppercase sm:text-sm sm:tracking-[0.28em]">
            {hero.kicker}
          </p>
        </Reveal>
        <Reveal index={1}>
          <h1 className="max-w-sm text-5xl leading-[1.05] break-words sm:max-w-md sm:text-6xl lg:max-w-xl lg:text-7xl lg:leading-[1.02]">
            {hero.headline.before}{" "}
            <span className="text-accent">{hero.headline.highlight}</span>.
          </h1>
        </Reveal>
        <Reveal index={2}>
          <p className="mt-6 max-w-lg font-script text-3xl text-accent md:text-4xl">
            {hero.script}
          </p>
        </Reveal>
        <Reveal index={3}>
          <div className="mt-10 flex flex-wrap gap-4">
            <WhatsAppCta />
            <OutlineCta href="#servicos">{hero.ctaServices}</OutlineCta>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
