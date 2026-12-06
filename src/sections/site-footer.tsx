import { footerLogoAlt } from "@/content"
import { asset } from "@/lib/asset"

const year = new Date().getFullYear()

/** Rodapé com o logo e o ano. */
export function SiteFooter() {
  return (
    <footer className="section-band px-6 py-8 text-base text-ink-muted md:px-10">
      <p className="mx-auto flex max-w-5xl items-center justify-center gap-4">
        <img
          src={asset("/images/logo-letz-studio-branco.png")}
          alt={footerLogoAlt}
          width={640}
          height={333}
          className="h-12 w-auto"
        />
        {/* O HTML pré-renderizado traz o ano do build; na virada do ano o cliente pode divergir. */}
        <span suppressHydrationWarning className="text-sm font-semibold tracking-[0.14em] text-ink/80">
          {year}
        </span>
      </p>
    </footer>
  )
}
