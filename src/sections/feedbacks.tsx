import { Reveal, SectionHeading } from "@/components/site"
import { Marquee } from "@/components/ui"
import { feedbacks } from "@/content"
import { asset } from "@/lib/asset"

function FeedbackCard({ src }: { src: string }) {
  return (
    <figure className="h-28 w-[9.5rem] shrink-0 overflow-hidden rounded-xl border border-ink/10 bg-surface shadow-sticker-sm sm:h-32 sm:w-[11rem]">
      <img
        src={asset(src)}
        alt={feedbacks.imageAlt}
        className="h-full w-full object-cover object-center"
        loading="lazy"
      />
    </figure>
  )
}

/** Prints de feedbacks de clientes em faixa rolante. */
export function Feedbacks() {
  return (
    <section
      id="feedbacks"
      aria-labelledby="feedbacks-title"
      className="relative overflow-hidden py-14 md:py-16"
    >
      <div className="relative mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            id="feedbacks-title"
            eyebrow={feedbacks.eyebrow}
            title={feedbacks.title}
            titleClassName="text-3xl md:text-5xl"
          />
        </Reveal>
      </div>

      <Reveal className="relative mt-8">
        <Marquee
          pauseOnHover
          repeat={3}
          className="px-0 pt-1 pb-3 [--duration:50s] [--gap:0.75rem]"
        >
          {feedbacks.images.map((src) => (
            <FeedbackCard key={src} src={src} />
          ))}
        </Marquee>

        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-paper via-paper/80 to-transparent md:w-16"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-paper via-paper/80 to-transparent md:w-16"
          aria-hidden
        />
      </Reveal>
    </section>
  )
}
