/**
 * Textos da página. Seções leem daqui; layout não carrega texto solto.
 * Identidade e contatos ficam em `src/site.config.ts`.
 */

export const nav = [
  { href: "#servicos", id: "servicos", label: "Serviços" },
  { href: "#produtos", id: "produtos", label: "Templates" },
  { href: "#sobre", id: "sobre", label: "Sobre" },
  { href: "#trabalhos", id: "trabalhos", label: "Trabalhos" },
  { href: "#feedbacks", id: "feedbacks", label: "Feedbacks" },
  { href: "#contato", id: "contato", label: "Contato" },
] as const

export const header = {
  menuLabel: "Menu",
  menuDescription: "Cada detalhe importa!",
  homeLabel: "Letz Studio — início",
} as const

export const hero = {
  kicker: "Letz Studio · Graphic designer",
  headline: { before: "Ajudo sua marca a ser", highlight: "lembrada" },
  script: "Cada detalhe importa!",
  ctaServices: "Ver serviços",
} as const

export const services = {
  eyebrow: "Serviços",
  title: "O que eu crio",
  intro: "Do feed à identidade — me chama pra montarmos o que faz sentido pra você.",
  cardLabel: "Serviço",
  behanceCta: "Ver no Behance",
  items: [
    {
      id: "servico-posts",
      title: "Design para Posts",
      lead: "Crie um feed",
      highlight: "altamente estético",
      tail: "com planos sob medida — carrosséis, estáticos e stories alinhados à sua marca.",
      image: "/images/design-posts.png",
      imageAlt: "Arte de posts para Instagram — Design para Posts",
      cta: "Quero saber mais",
      link: "whatsappPosts",
    },
    {
      id: "servico-identidade",
      title: "Identidade Visual",
      lead: "Marcas fortes e memoráveis — do",
      highlight: "logo às aplicações",
      tail: "no Instagram, com personalidade e consistência.",
      image: "/images/identidade-visual.png",
      imageAlt: "Identidade visual aplicada em notebook, caderno e cartões",
      cta: "Quero minha identidade",
      link: "whatsappIdentity",
    },
  ],
} as const

export const products = {
  eyebrow: "Produtos",
  title: "Templates editáveis",
  intro: "Modelos prontos no Canva — personalize e adapte à sua identidade. Disponível na Hotmart.",
  pack: {
    id: "creative-pack",
    badge: "Kit único · 28 templates",
    title: "Creative Pack",
    text: "Templates para designers e social medias, nicho de maquiagem e lash designer. Modelos prontos para editar e personalizar — materiais para utilizar como inspiração e adaptar à sua identidade visual.",
    image: "/images/templates/creative-pack.jpg",
    imageAlt: "Creative Pack — templates para maquiagem e lash designer",
    cta: "Comprar na Hotmart →",
  },
} as const

export const about = {
  eyebrow: "Sobre",
  title: "Oi, eu sou a Leticia",
  portraitAlt: "Leticia Silva — Letz Studio",
  paragraphs: [
    "Designer gráfica especializada em artes para redes sociais e identidade visual. Meu foco é criar marcas que se comuniquem de forma autêntica, estratégica e marcante.",
    "Trabalho alinhando estética e propósito — traduzindo ideias em posts e identidades fortes e memoráveis. Feito com muito",
  ],
  networksLabel: "Portfólio e redes",
  pinterestLabel: "Pinterest Letz Studio",
  instagramLabel: "Instagram @letz_studio",
} as const

export const works = {
  eyebrow: "Trabalhos",
  title: "Feitos com muito ♥",
  intro:
    "Identidades visuais, alinhamentos e posts. O portfólio completo — com todos os projetos organizados — está no Behance.",
  cta: "Ver portfólio no Behance",
  ctaHint: "Identidades visuais completas e organizadas",
} as const

export const feedbacks = {
  eyebrow: "Feedbacks",
  title: "O que as clientes dizem",
  imageAlt: "Feedback de cliente",
  images: [
    "/images/feedbacks/feedback-01-card.jpg",
    "/images/feedbacks/feedback-02-card.jpg",
    "/images/feedbacks/feedback-03-card.jpg",
    "/images/feedbacks/feedback-04-card.jpg",
    "/images/feedbacks/feedback-05-card.jpg",
    "/images/feedbacks/feedback-06-card.jpg",
    "/images/feedbacks/feedback-07-card.jpg",
  ],
} as const

export const contact = {
  eyebrow: "Contato",
  title: "Vamos criar juntas?",
  intro:
    "Quer fechar um orçamento? Responde o pré-briefing — e se ficar com qualquer dúvida, me chama no WhatsApp.",
  briefing: "Preencher pré-briefing",
  whatsapp: "WhatsApp",
  email: "E-mail",
} as const

export const course = {
  eyebrow: "Curso",
  title: "Curso Particular de Design para Redes Sociais da",
  titleHighlight: "Letz",
  text: "Aprenda a criar posts profissionais utilizando Canva e Affinity, mesmo começando do zero. As aulas são individuais, com acompanhamento, exercícios práticos, material de apoio e certificado de conclusão.",
  image: "/images/Curso.png",
  imageAlt: "Curso particular de Design gráfico para redes sociais — Letz Studio",
  enroll: "Quero me inscrever",
  questions: "Tirar dúvidas",
} as const

export const coursePage = {
  eyebrow: "Em breve",
  title: "Página do curso",
  text: "Esta rota (/curso) está pronta para receber o conteúdo da landing do curso.",
  back: "Voltar ao início",
} as const

export const skipLink = "Ir para o conteúdo"
export const footerLogoAlt = "Letz Studio"
