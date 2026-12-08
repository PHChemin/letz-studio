import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

type SparkleProps = {
  className?: string
  /** Defasagem do brilho, em segundos (dessincroniza estrelas vizinhas). */
  delay?: number
}

/** Estrelinha de quatro pontas da arte da Letz, com brilho lento. Decorativa. */
export function Sparkle({ className, delay = 0 }: SparkleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("sparkle text-accent", className)}
      style={{ "--sparkle-delay": `${-delay}s` } as CSSProperties}
    >
      <path
        fill="currentColor"
        d="M12 1.5c.6 4.6 1.9 7.6 3.6 8.9 1.4 1 3.6 1.5 6.9 1.6-3.3.2-5.5.7-6.9 1.7-1.7 1.3-3 4.3-3.6 8.8-.6-4.5-1.9-7.5-3.6-8.8-1.4-1-3.6-1.5-6.9-1.7 3.3-.1 5.5-.6 6.9-1.6C10.1 9.1 11.4 6.1 12 1.5Z"
      />
    </svg>
  )
}
