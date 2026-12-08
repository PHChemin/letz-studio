import { useEffect, useRef, useState } from "react"

import { Sparkle } from "@/components/handmade/sparkle"
import { Marquee } from "@/components/ui/marquee"
import { cn } from "@/lib/utils"

type MarqueeTapeProps = {
  /** Frases que passam na fita, separadas por estrelinhas. */
  items: readonly string[]
  /** Destino do clique (âncora da página ou URL). */
  href: string
  /** Nome acessível do link: a fita animada fica fora da leitura. */
  label: string
  className?: string
}

/**
 * Fita rosa inclinada, como fita adesiva de scrapbook, com texto passando.
 * A fita inteira é um link. Pausa no hover, fora da tela e com reduced motion
 * (o `Marquee` já desliga a animação em `motion-reduce`).
 */
export function MarqueeTape({ items, href, label, className }: MarqueeTapeProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [onScreen, setOnScreen] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      ref={ref}
      href={href}
      className={cn(
        "relative z-10 -mx-4 block w-[calc(100%+2rem)] -rotate-[1.5deg] border-y-2 border-charcoal bg-accent text-charcoal shadow-pop transition-colors duration-(--duration-fast) hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
        !onScreen && "[&_.animate-marquee]:[animation-play-state:paused]",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <Marquee pauseOnHover repeat={6} aria-hidden className="p-0 py-3 [--duration:32s] [--gap:2rem]">
        {items.map((item, i) => (
          <span
            // Frases podem se repetir de propósito; a posição desempata a chave.
            key={`${i}-${item}`}
            className="flex items-center gap-(--gap) font-display text-xl whitespace-nowrap uppercase md:text-2xl"
          >
            {item}
            <Sparkle className="size-4 animate-none text-charcoal" />
          </span>
        ))}
      </Marquee>
    </a>
  )
}
