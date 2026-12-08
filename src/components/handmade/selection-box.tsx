import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type SelectionBoxProps = {
  children: ReactNode
  /** Rótulo da camada, como no painel de um editor ("Título · Bagelow"). */
  tag?: string
  className?: string
}

const handles = [
  "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
  "top-0 right-0 translate-x-1/2 -translate-y-1/2",
  "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
  "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
] as const

/**
 * Moldura de seleção de editor de design (contorno, alças e rótulo da camada)
 * em volta de um trecho de texto. Desenha-se ao carregar (`.selection-box`
 * em main.css); a moldura é decorativa e fica fora da árvore de acessibilidade.
 */
export function SelectionBox({ children, tag, className }: SelectionBoxProps) {
  return (
    <span className={cn("selection-box relative inline-block", className)}>
      {children}
      <span aria-hidden className="selection-box-frame pointer-events-none absolute -inset-x-[0.06em] -top-[0.02em] -bottom-[0.06em]">
        {handles.map((pos) => (
          <span key={pos} className={cn("selection-box-handle absolute", pos)} />
        ))}
        {tag ? <span className="selection-box-tag absolute bottom-full left-0 mb-2">{tag}</span> : null}
      </span>
    </span>
  )
}
