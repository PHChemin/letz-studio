import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type TicketProps = {
  /** Corpo do ingresso. */
  children: ReactNode
  /** Canhoto destacável: à direita no desktop, embaixo no mobile. */
  stub?: ReactNode
  className?: string
  bodyClassName?: string
  stubClassName?: string
}

/**
 * Ingresso de papel com picote, como o da arte do curso. Os recortes
 * semicirculares saem de máscaras CSS (`.ticket-*` em main.css), então o fundo
 * da página aparece por eles; a sombra rosa segue o recorte.
 */
export function Ticket({ children, stub, className, bodyClassName, stubClassName }: TicketProps) {
  return (
    <div className={cn("ticket", className)}>
      <div className={cn("ticket-body", stub && "ticket-body-cut", bodyClassName)}>{children}</div>
      {stub ? <div className={cn("ticket-stub", stubClassName)}>{stub}</div> : null}
    </div>
  )
}
