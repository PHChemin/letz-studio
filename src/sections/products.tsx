import { Reveal, SectionHeading } from "@/components/site"
import { products } from "@/content"
import { asset } from "@/lib/asset"
import { links } from "@/site.config"

/** Vitrine do Creative Pack, com link de compra na Hotmart. */
export function Products() {
  const { pack } = products

  return (
    <section
      id="produtos"
      aria-labelledby="produtos-title"
      className="section-band section-pad overflow-x-clip"
    >
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url('${asset("/images/pattern-waves.png")}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading
            id="produtos-title"
            eyebrow={products.eyebrow}
            title={products.title}
            introClassName="max-w-3xl"
            intro={products.intro}
          />
        </Reveal>

        <Reveal className="mt-10">
          <article
            id={pack.id}
            className="scroll-mt-28 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-surface shadow-sticker-sm"
          >
            <div className="grid md:grid-cols-[minmax(0,18rem)_1fr] lg:grid-cols-[minmax(0,22rem)_1fr]">
              <div className="bg-charcoal">
                <img
                  src={asset(pack.image)}
                  alt={pack.imageAlt}
                  className="h-auto w-full object-cover"
                  loading="lazy"
                  width={1080}
                  height={1350}
                />
              </div>

              <div className="flex flex-col justify-center p-6 md:p-10">
                <p className="font-sans text-xs font-semibold tracking-[0.28em] text-accent uppercase">
                  {pack.badge}
                </p>
                <h3 className="mt-3 font-display text-3xl md:text-4xl">{pack.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">
                  {pack.text}
                </p>
                <div className="mt-8">
                  <a
                    href={links.hotmartCreativePack}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-charcoal shadow-pop transition hover:bg-accent-hover"
                  >
                    {pack.cta}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
