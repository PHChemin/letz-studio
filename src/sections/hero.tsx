import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight, GraduationCap, Pause, Play } from "lucide-react"
import { Link } from "react-router-dom"

import { OutlineCta, PrimaryCtaContent, Reveal, WhatsAppCta, primaryCtaClass } from "@/components/site"
import { hero } from "@/content"
import { usePrefersReducedMotion } from "@/hooks"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 7000
const SLIDE_COUNT = 2

type SlideProps = {
  index: number
  /** Arte 16:9 (1920×1080), usada a partir de 1024px. */
  desktop: string
  /** Arte 4:5 (1080×1350), usada abaixo de 1024px. */
  mobile: string
  alt: string
  priority?: boolean
  /** Escurece a esquerda da arte para dar contraste ao texto do slide. */
  overlay?: boolean
  /** Texto acima dos botões (opcional). */
  text?: ReactNode
  /** Linha de botões; o primeiro é o botão principal. */
  ctas: ReactNode
  /** Rota do site: torna o banner inteiro clicável (o botão principal leva ao mesmo lugar). */
  to?: string
}

/**
 * Slide do carrossel. Regra comum a todos os banners:
 * - a arte ocupa o slide inteiro (cover, ancorada à esquerda no desktop) e a base se funde ao fundo;
 * - a linha de botões começa a 62% da altura (nunca acima de 25rem, para o texto não
 *   encostar no cabeçalho em telas baixas), alinhada à esquerda da coluna de conteúdo;
 * - o texto, quando houver, fica logo acima dos botões.
 */
function Slide({ index, desktop, mobile, alt, priority, overlay, text, ctas, to }: SlideProps) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} ${hero.slideOf} ${SLIDE_COUNT}`}
      className="relative h-[100svh] min-h-[34rem] min-w-0 shrink-0 grow-0 basis-full"
    >
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_72%,transparent)]">
        <picture>
          <source media="(min-width: 64rem)" srcSet={asset(desktop)} width={1920} height={1080} />
          <img
            src={asset(mobile)}
            alt={alt}
            width={1080}
            height={1350}
            fetchPriority={priority ? "high" : "auto"}
            className="absolute inset-0 h-full w-full object-cover lg:object-left"
          />
        </picture>
        {overlay ? (
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/82 to-paper/60 sm:via-paper/70 sm:to-paper/30 lg:from-paper/55 lg:via-paper/18 lg:to-transparent"
          />
        ) : null}
      </div>

      {/* Clique em qualquer ponto do banner, para mouse e toque. Teclado e leitor de tela usam o botão principal. */}
      {to ? <Link to={to} tabIndex={-1} aria-hidden className="absolute inset-0" /> : null}

      <div
        className={cn(
          "relative mx-auto h-full max-w-5xl px-6 md:px-10 lg:pl-24 xl:pl-10",
          // Com o banner clicável, só os botões capturam o clique; o resto passa para o link do fundo.
          to && "pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto",
        )}
      >
        <div className="relative h-full">
          {text ? <div className="absolute inset-x-0 bottom-[calc(100%-max(62%,25rem))] pb-10">{text}</div> : null}
          <div className="absolute inset-x-0 top-[max(62%,25rem)]">{ctas}</div>
        </div>
      </div>
    </div>
  )
}

/** Banner do curso: a arte traz o título; o botão leva à página do curso. */
function CourseSlide() {
  return (
    <Slide
      index={0}
      desktop={hero.course.imageDesktop}
      mobile={hero.course.imageMobile}
      alt={hero.course.imageAlt}
      priority
      to="/curso"
      ctas={
        <Reveal>
          <Link to="/curso" className={primaryCtaClass("lg")}>
            <PrimaryCtaContent icon={<GraduationCap />} label={hero.course.cta} />
          </Link>
        </Reveal>
      }
    />
  )
}

/** Banner do estúdio: crachá da Leticia ao fundo, headline, frase de assinatura e CTAs. */
function StudioSlide() {
  return (
    <Slide
      index={1}
      desktop={hero.studio.imageDesktop}
      mobile={hero.studio.imageMobile}
      alt=""
      overlay
      text={
        <>
          <Reveal>
            <p className="mb-3 font-sans text-[0.7rem] font-semibold tracking-[0.16em] whitespace-nowrap text-ink/75 uppercase sm:text-sm sm:tracking-[0.28em]">
              {hero.kicker}
            </p>
          </Reveal>
          <Reveal index={1}>
            <h1 className="max-w-sm text-5xl leading-[1.05] break-words sm:max-w-md sm:text-6xl lg:max-w-xl lg:text-7xl lg:leading-[1.02]">
              {hero.headline.before} <span className="text-accent">{hero.headline.highlight}</span>.
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-6 max-w-lg font-accent text-3xl text-accent md:text-4xl">{hero.script}</p>
          </Reveal>
        </>
      }
      ctas={
        <Reveal index={3} className="flex flex-wrap gap-4">
          <WhatsAppCta />
          <OutlineCta href="#servicos">{hero.ctaServices}</OutlineCta>
        </Reveal>
      }
    />
  )
}

/** Pausa a troca automática quando o carrossel sai da tela ou a aba fica oculta. */
function useInView(ref: RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(true)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onChange)
    return () => document.removeEventListener("visibilitychange", onChange)
  }, [])

  return inView && visible
}

const controlButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-paper-deep/85 text-ink backdrop-blur-md transition hover:border-accent hover:text-accent"

/**
 * Primeiro viewport da home: carrossel com o banner do curso e o do estúdio.
 * Desliza no toque, troca sozinho a cada 7s (pausa no hover, no foco, fora da
 * tela e com reduced motion) e tem setas, bolinhas e botão de pausa.
 */
export function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const [emblaRef, api] = useEmblaCarousel({ loop: true, duration: reducedMotion ? 10 : 30 })
  const [selected, setSelected] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const onScreen = useInView(sectionRef)

  const autoplay = !reducedMotion && !userPaused
  const running = autoplay && !interacting && onScreen

  useEffect(() => {
    if (!api) return
    const onSelect = () => setSelected(api.selectedScrollSnap())
    onSelect()
    api.on("select", onSelect).on("reInit", onSelect)
    return () => {
      api.off("select", onSelect).off("reInit", onSelect)
    }
  }, [api])

  useEffect(() => {
    if (!api || !running) return
    let timer = window.setTimeout(advance, AUTOPLAY_MS)
    function advance() {
      api?.scrollNext()
    }
    // Qualquer troca (automática, seta, bolinha ou arraste) recomeça a contagem.
    const restart = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(advance, AUTOPLAY_MS)
    }
    const hold = () => window.clearTimeout(timer)
    api.on("select", restart).on("pointerDown", hold).on("pointerUp", restart)
    return () => {
      window.clearTimeout(timer)
      api.off("select", restart).off("pointerDown", hold).off("pointerUp", restart)
    }
  }, [api, running])

  const goTo = (index: number) => api?.scrollTo(index, reducedMotion)

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carrossel"
      aria-label={hero.label}
      className="relative overflow-hidden text-ink"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") api?.scrollPrev(reducedMotion)
        if (event.key === "ArrowRight") api?.scrollNext(reducedMotion)
      }}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y" aria-live={running ? "off" : "polite"}>
          <CourseSlide />
          <StudioSlide />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3 lg:static">
        <button
          type="button"
          onClick={() => api?.scrollPrev(reducedMotion)}
          aria-label={hero.controls.prev}
          className={cn(controlButton, "lg:absolute lg:top-1/2 lg:left-6 lg:-translate-y-1/2 lg:size-12")}
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>

        <div className="flex items-center gap-1 rounded-full border border-ink/10 bg-paper-deep/85 px-2 py-1 backdrop-blur-md lg:absolute lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2">
          {Array.from({ length: SLIDE_COUNT }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${hero.controls.goTo} ${i + 1}`}
              aria-current={selected === i ? "true" : undefined}
              className="group flex size-7 items-center justify-center"
            >
              <span
                className={cn(
                  "block h-2.5 rounded-full transition-all duration-(--duration-base) ease-out-soft",
                  selected === i ? "w-6 bg-accent" : "w-2.5 bg-ink/30 group-hover:bg-ink/60",
                )}
              />
            </button>
          ))}
          {reducedMotion ? null : (
            <button
              type="button"
              onClick={() => setUserPaused((paused) => !paused)}
              aria-label={userPaused ? hero.controls.play : hero.controls.pause}
              className="ml-1 flex size-7 items-center justify-center rounded-full text-ink/70 transition hover:text-accent"
            >
              {userPaused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => api?.scrollNext(reducedMotion)}
          aria-label={hero.controls.next}
          className={cn(controlButton, "lg:absolute lg:top-1/2 lg:right-6 lg:-translate-y-1/2 lg:size-12")}
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </section>
  )
}
