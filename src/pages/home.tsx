import { ClickEffects } from "@/components/handmade"
import { SectionBreak, SiteHeader, WhatsAppCta } from "@/components/site"
import { header, nav, skipLink } from "@/content"
import { asset } from "@/lib/asset"
import { brandColor } from "@/lib/theme"
import {
  About,
  Contact,
  Feedbacks,
  Hero,
  Products,
  Services,
  SiteFooter,
  Works,
} from "@/sections"
import { site } from "@/site.config"

/** Home: só compõe seções. Cada seção vive em `src/sections/`. */
export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-charcoal"
      >
        {skipLink}
      </a>

      <ClickEffects color={brandColor} effectSize={72} duration={0.45} />

      <SiteHeader
        brand={
          <img
            src={asset("/images/logo-nav.png")}
            alt={site.name}
            className="h-9 w-auto md:h-10"
            width={120}
            height={56}
          />
        }
        brandLabel={header.homeLabel}
        links={nav}
        menuLabel={header.menuLabel}
        menuDescription={header.menuDescription}
        cta={<WhatsAppCta size="md" className="w-full" />}
      />

      <main id="conteudo" className="overflow-x-clip">
        <Hero />
        <SectionBreak />
        <Services />
        <Products />
        <About />
        <Works />
        <Feedbacks />
        <Contact />
      </main>

      <SiteFooter />
    </>
  )
}
