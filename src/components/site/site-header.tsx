import { useEffect, useRef, useState, type ReactNode } from "react"
import { Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { useActiveSection } from "@/hooks/use-active-section"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export type SiteNavItem = {
  href: string
  id: string
  label: string
}

type SiteHeaderProps = {
  /** Conteúdo do link da marca (logo ou nome). */
  brand: ReactNode
  brandHref?: string
  brandLabel?: string
  links: readonly SiteNavItem[]
  cta?: ReactNode
  /** Esconde a barra ao rolar para baixo e mostra de novo ao subir. */
  hideOnScroll?: boolean
  menuLabel?: string
  menuDescription?: string
}

function useScrollHidden(enabled: boolean) {
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    if (!enabled) return
    lastY.current = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY.current
      if (y < 48) setHidden(false)
      else if (delta > 6) setHidden(true)
      else if (delta < -6) setHidden(false)
      lastY.current = y
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [enabled])

  return enabled && hidden
}

/** Barra flutuante: logo, dock de navegação (desktop) e menu em Sheet (mobile). */
export function SiteHeader({
  brand,
  brandHref = "/",
  brandLabel,
  links,
  cta,
  hideOnScroll = true,
  menuLabel = "Menu",
  menuDescription,
}: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(links.map((item) => item.id))
  const hidden = useScrollHidden(hideOnScroll)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div
        className={cn(
          "mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-6 pt-5 transition-all duration-300 ease-out md:gap-4 md:px-10 md:pt-6",
          hidden
            ? "pointer-events-none -translate-y-4 opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100",
        )}
      >
        <a
          href={brandHref}
          className="inline-flex h-12 min-w-0 shrink items-center rounded-full border border-ink/10 bg-paper-deep/85 px-3 backdrop-blur-md transition hover:border-ink/20"
          aria-label={brandLabel}
        >
          {brand}
        </a>

        <nav
          className="hidden h-12 items-center gap-0.5 rounded-full border border-ink/10 bg-paper-deep/85 px-1.5 backdrop-blur-md md:flex"
          aria-label="Navegação principal"
        >
          {links.map(({ href, id, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                active === id ? "text-accent" : "text-ink/65 hover:text-ink",
              )}
            >
              {label}
            </a>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full border border-ink/10 bg-paper-deep/85 px-4 text-base font-medium text-ink backdrop-blur-md transition hover:border-ink/20 hover:text-accent md:hidden"
            aria-label="Abrir menu"
          >
            <Menu className="size-4" aria-hidden />
            {menuLabel}
          </SheetTrigger>

          <SheetContent
            side="right"
            className="pointer-events-auto w-[min(100%,20rem)] border-l border-ink/10 bg-paper-deep text-ink sm:max-w-sm"
          >
            <SheetHeader className="border-b border-ink/8 px-5 pt-2 pb-4">
              <SheetTitle className="font-display text-2xl text-ink">{menuLabel}</SheetTitle>
              <SheetDescription className="font-script text-xl text-accent">
                {menuDescription}
              </SheetDescription>
            </SheetHeader>

            <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label="Navegação mobile">
              {links.map(({ href, id, label }) => (
                <SheetClose asChild key={href}>
                  <a
                    href={href}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "rounded-xl px-4 py-3 text-lg font-medium transition",
                      active === id
                        ? "bg-surface text-accent"
                        : "text-ink/85 hover:bg-surface hover:text-accent",
                    )}
                  >
                    {label}
                  </a>
                </SheetClose>
              ))}
            </nav>

            {cta ? (
              <SheetFooter className="border-t border-ink/8 px-5">
                <SheetClose asChild>{cta}</SheetClose>
              </SheetFooter>
            ) : null}
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
