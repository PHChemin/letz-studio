/**
 * Identidade, contato e SEO do site — fonte única.
 *
 * Lido pelo app (header, CTAs, rodapé) e pelo plugin `scripts/seo-plugin.ts`,
 * que gera as metas do <head>, o JSON-LD, o robots.txt e o sitemap.xml.
 *
 * Este arquivo é importado pelo `vite.config.ts` (Node): sem alias `@/` e sem
 * importar código do app aqui.
 */

export type SchemaType =
  | "LocalBusiness"
  | "ProfessionalService"
  | "Person"
  | "Organization"
  | "Store"
  | "EducationalOrganization"
  | (string & {})

export type SiteConfig = {
  /** Nome da marca como o cliente quer ser buscado. */
  name: string
  /** URL canônica final, com protocolo e barra no fim. */
  url: string
  /** `<title>` da home: "Marca · o que faz (+ cidade)". 50–60 caracteres. */
  title: string
  /** Meta description: benefício + serviço + onde + convite. 140–160 caracteres. */
  description: string
  lang: string
  /** Formato Open Graph (`pt_BR`). */
  locale: string
  /** Cor da barra do navegador no mobile (igual ao fundo do topo). */
  themeColor: string
  /** Caminho em `public/` — PNG ou JPG 1200×630. */
  ogImage: string
  ogImageAlt: string
  /** Tipo schema.org mais específico que descreve o negócio. Ver a skill `seo`. */
  schemaType: SchemaType
  contact: {
    /** DDI + DDD + número, só dígitos. */
    whatsapp: string
    whatsappMessage: string
    email: string
    phone?: string
  }
  /** Perfis oficiais (viram `sameAs` no JSON-LD). */
  social: {
    instagram?: string
    facebook?: string
    linkedin?: string
    youtube?: string
    tiktok?: string
    googleBusiness?: string
    behance?: string
    pinterest?: string
  }
  /** Endereço físico. Deixe `undefined` para negócio só online. */
  address?: {
    street: string
    locality: string
    region: string
    postalCode: string
    country: string
  }
  /** Cidades/regiões atendidas (SEO local). */
  areaServed?: string[]
  /** Horário em formato schema.org: "Mo-Fr 09:00-18:00". */
  openingHours?: string[]
  priceRange?: string
  /** Temas que a marca domina (vira `knowsAbout`). */
  knowsAbout?: string[]
  /** Liberar crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…) no robots.txt. */
  allowAiCrawlers: boolean
}

export const site: SiteConfig = {
  name: "Letz Studio",
  url: "https://www.letzdesignstudio.com.br/",
  title: "Letz Studio · Design gráfico e identidade visual",
  description:
    "Design gráfico por Leticia Silva: identidade visual, posts para redes sociais, alinhamento visual e templates editáveis. Chame no WhatsApp.",
  lang: "pt-BR",
  locale: "pt_BR",
  themeColor: "#222222",
  ogImage: "/banner.png",
  ogImageAlt: "Letz Studio. Ajudo sua marca a ser lembrada.",
  schemaType: "ProfessionalService",
  contact: {
    whatsapp: "5542988179602",
    whatsappMessage: "Oi! Vim pelo site do Letz Studio.",
    email: "letzia.contato@outlook.com",
  },
  social: {
    instagram: "https://www.instagram.com/letz_studio/",
    behance: "https://www.behance.net/letciasilva166",
    pinterest: "https://www.pinterest.com/letzstudio/",
  },
  knowsAbout: [
    "Design gráfico",
    "Identidade visual",
    "Design para redes sociais",
    "Templates editáveis",
  ],
  allowAiCrawlers: true,
}

const whatsapp = (message: string) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`

export const links = {
  whatsapp: whatsapp(site.contact.whatsappMessage),
  whatsappCourse: whatsapp("Oi! Quero saber mais sobre o Curso de Design."),
  whatsappCourseRecorded: whatsapp("Oi! Quero ser avisada quando sair a versão gravada do Curso de Design."),
  whatsappIdentity: whatsapp("Oi! Quero saber mais sobre as suas Identidades Visuais."),
  whatsappPosts: whatsapp("Oi! Quero saber mais sobre Design para Posts."),
  whatsappAlignment: whatsapp("Oi! Quero saber mais sobre Alinhamento Visual."),
  whatsappCopys: whatsapp("Oi! Quero saber mais sobre Posts & Copys."),
  email: `mailto:${site.contact.email}`,
  instagram: site.social.instagram ?? "",
  behance: site.social.behance ?? "",
  pinterest: site.social.pinterest ?? "",
  courseForm: "https://forms.gle/4yDkzMALaXUfQLyo7",
  briefing:
    "https://docs.google.com/forms/d/e/1FAIpQLSd5Wj9tqRM8vnRtVc1dsAfVdlHtoffFA0yj1SwRaF9XS3fQvA/viewform",
  hotmartCreativePack: "https://pay.hotmart.com/B108516633P",
} as const
