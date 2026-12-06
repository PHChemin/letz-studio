import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  className?: string
  titleClassName?: string
  introClassName?: string
}

/** Eyebrow, título (h2) e frase de apoio no padrão das seções da Letz. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  className,
  titleClassName,
  introClassName,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="font-sans text-sm font-semibold tracking-[0.28em] text-accent uppercase">
        {eyebrow}
      </p>
      <h2 id={id} className={cn("mt-3 text-4xl md:text-6xl", titleClassName)}>
        {title}
      </h2>
      {intro ? (
        <p className={cn("mt-4 max-w-4xl text-lg text-ink-muted md:text-xl", introClassName)}>
          {intro}
        </p>
      ) : null}
    </div>
  )
}
