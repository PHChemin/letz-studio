import { ClickEffects } from "@/components/handmade"
import { MarqueeTape, SiteHeader, WhatsAppCta } from "@/components/site"
import { coursePage, header, skipLink } from "@/content"
import { asset } from "@/lib/asset"
import { brandColor } from "@/lib/theme"
import {
  CourseClosing,
  CourseFaq,
  CourseFormat,
  CourseHero,
  CourseIncludes,
  CourseLearn,
  CourseModules,
  CoursePricing,
  CourseTeacher,
  SiteFooter,
} from "@/sections"
import { links, site } from "@/site.config"

const tape = { items: coursePage.tape.items, href: "#investimento", label: coursePage.tape.label }

/** Rota `/curso`: landing do curso particular de design. Só compõe seções. */
export default function CoursePage() {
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
        brandHref={import.meta.env.BASE_URL}
        brandLabel={header.homeLabel}
        links={coursePage.nav}
        menuLabel={header.menuLabel}
        menuDescription={coursePage.menuDescription}
        cta={<WhatsAppCta size="md" href={links.whatsappCourse} label={coursePage.ctaShort} className="w-full" />}
      />

      <main id="conteudo" className="overflow-x-clip">
        {/* A fita fica no primeiro viewport: logo abaixo do menu no celular e tablet, no pé do topo no desktop. */}
        <MarqueeTape {...tape} className="mt-24 lg:hidden" />
        <CourseHero />
        <MarqueeTape {...tape} className="hidden lg:block" />
        <CourseLearn />
        <CourseModules />
        <CourseFormat />
        <CourseIncludes />
        <CoursePricing />
        <CourseTeacher />
        <CourseFaq />
        <CourseClosing />
      </main>

      <SiteFooter />
    </>
  )
}
