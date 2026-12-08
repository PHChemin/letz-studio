import type { ReactElement, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type PrimaryCtaSize = "md" | "lg"

/** Classes do botão principal do site: rosa, sombra "pop", anéis pulsando e leve flutuação (`.cta-primary`). */
export function primaryCtaClass(size: PrimaryCtaSize = "lg", className?: string) {
  return cn(
    "cta-primary group relative inline-flex max-w-full items-center justify-center gap-2.5 rounded-full border-2 border-transparent bg-accent font-semibold text-charcoal",
    size === "lg" ? "min-h-11 px-7 py-3.5 text-base" : "h-11 px-5 text-sm",
    className,
  )
}

type PrimaryCtaContentProps = {
  /** Ícone à esquerda; recebe a animação `.cta-primary-icon`. Ex.: `<GraduationCap />`. */
  icon: ReactElement<{ className?: string }>
  label: ReactNode
}

/** Miolo do botão principal: anéis, ícone animado à esquerda e rótulo. Usar dentro de `primaryCtaClass`. */
export function PrimaryCtaContent({ icon, label }: PrimaryCtaContentProps) {
  return (
    <>
      <span className="cta-primary-ping" aria-hidden />
      <span className="cta-primary-ping cta-primary-ping-delay" aria-hidden />
      <span className="relative z-10 inline-flex min-w-0 items-center gap-2.5">
        <span className="cta-primary-icon inline-flex shrink-0 [&>svg]:size-4" aria-hidden>
          {icon}
        </span>
        <span className="truncate">{label}</span>
      </span>
    </>
  )
}
