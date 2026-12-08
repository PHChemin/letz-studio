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
  homeLabel: "Letz Studio, página inicial",
} as const

/** Topo da home: carrossel com o banner do curso e o banner do estúdio. */
export const hero = {
  label: "Destaques do Letz Studio",
  slideOf: "de",
  controls: {
    prev: "Banner anterior",
    next: "Próximo banner",
    pause: "Pausar troca automática",
    play: "Retomar troca automática",
    goTo: "Ir para o banner",
  },
  kicker: "Letz Studio · Graphic designer",
  course: {
    imageDesktop: "/images/hero/curso-desktop.webp",
    imageMobile: "/images/hero/curso-mobile.webp",
    imageAlt: "Curso particular de Design gráfico para redes sociais. Se interessa em saber mais informações sobre?",
    cta: "Saber mais",
  },
  studio: {
    imageDesktop: "/images/hero/letz-desktop.webp",
    imageMobile: "/images/hero/letz-mobile.webp",
  },
  headline: { before: "Ajudo sua marca a ser", highlight: "lembrada" },
  script: "Cada detalhe importa!",
  ctaServices: "Ver serviços",
} as const

export const services = {
  eyebrow: "Serviços",
  title: "O que eu crio",
  intro: "Do feed à identidade. Me chama pra montarmos o que faz sentido pra você.",
  cardLabel: "Serviço",
  behanceCta: "Ver no Behance",
  items: [
    {
      id: "servico-posts",
      title: "Design para Posts",
      lead: "Crie um feed",
      highlight: "altamente estético",
      tail: "com planos sob medida. Carrosséis, estáticos e stories alinhados à sua marca.",
      image: "/images/design-posts.png",
      imageAlt: "Arte de posts para Instagram do serviço Design para Posts",
      cta: "Quero saber mais",
      link: "whatsappPosts",
    },
    {
      id: "servico-identidade",
      title: "Identidade Visual",
      lead: "Marcas fortes e memoráveis, do",
      highlight: "logo às aplicações",
      tail: "no Instagram, com personalidade e consistência.",
      image: "/images/identidade-visual.png",
      imageAlt: "Identidade visual aplicada em notebook, caderno e cartões",
      cta: "Quero minha identidade",
      link: "whatsappIdentity",
    },
    {
      id: "servico-curso",
      label: "Curso",
      title: "Curso de Design",
      lead: "Aulas ao vivo de",
      highlight: "design para redes sociais",
      tail: "no Canva e no Affinity. Você aprende fazendo, comigo do lado.",
      image: "/images/curso-design.png",
      imageAlt: "Notebook com a arte do Curso particular de Design gráfico para redes sociais",
      cta: "Conhecer o curso",
      path: "/curso",
      secondaryCta: "Tirar dúvidas",
      secondaryLink: "whatsappCourse",
    },
  ],
} as const

export const products = {
  eyebrow: "Produtos",
  title: "Templates editáveis",
  intro: "Modelos prontos no Canva para personalizar e adaptar à sua identidade. Disponível na Hotmart.",
  pack: {
    id: "creative-pack",
    badge: "Kit único · 28 templates",
    title: "Creative Pack",
    text: "Templates para designers e social medias, nicho de maquiagem e lash designer. Modelos prontos para editar e personalizar, que servem de inspiração e se adaptam à sua identidade visual.",
    image: "/images/templates/creative-pack.jpg",
    imageAlt: "Creative Pack: templates para maquiagem e lash designer",
    cta: "Comprar na Hotmart →",
  },
} as const

export const about = {
  eyebrow: "Sobre",
  title: "Oi, eu sou a Leticia",
  portraitAlt: "Leticia Silva, do Letz Studio",
  paragraphs: [
    "Designer gráfica especializada em artes para redes sociais e identidade visual. Meu foco é criar marcas que se comuniquem de forma autêntica, estratégica e marcante.",
    "Trabalho alinhando estética e propósito, traduzindo ideias em posts e identidades fortes e memoráveis. Feito com muito",
  ],
  networksLabel: "Portfólio e redes",
  pinterestLabel: "Pinterest Letz Studio",
  instagramLabel: "Instagram @letz_studio",
} as const

export const works = {
  eyebrow: "Trabalhos",
  title: "Feitos com muito ♥",
  intro:
    "Identidades visuais, alinhamentos e posts. O portfólio completo, com todos os projetos organizados, está no Behance.",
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
    "Quer fechar um orçamento? Responde o pré-briefing e, se ficar com qualquer dúvida, me chama no WhatsApp.",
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
  imageAlt: "Curso particular de Design gráfico para redes sociais do Letz Studio",
  enroll: "Quero me inscrever",
  questions: "Tirar dúvidas",
} as const

/**
 * Página `/curso`. Roteiro do que vai em cada bloco: `docs/CURSO_CONTEUDO.md`.
 */
export const coursePage = {
  nav: [
    { href: "#programa", id: "programa", label: "As 9 aulas" },
    { href: "#formato", id: "formato", label: "Formato" },
    { href: "#investimento", id: "investimento", label: "Investimento" },
    { href: "#duvidas", id: "duvidas", label: "Dúvidas" },
  ],
  menuDescription: "Curso particular de design",
  ctaShort: "Quero minha vaga",

  /** Fita que passa embaixo do topo. Em época de promoção, troque as frases (ex.: "Promoção"). */
  tape: {
    label: "Vagas abertas. Ver o investimento",
    items: ["Vagas abertas", "Curso particular de design", "Vagas abertas", "Aulas ao vivo"],
  },

  hero: {
    kicker: "Curso particular · Letz Studio",
    script: "Curso particular de",
    word: "Design",
    wordTag: "Título · Bagelow",
    tail: "gráfico",
    ticket: "Redes sociais",
    srTail: "para redes sociais",
    lead: "Aulas ao vivo de design para redes sociais, no Canva e no Affinity. Eu mostro fazendo e depois acompanho você criando o seu.",
    points: ["9 aulas ao vivo de 1h10", "Projeto final para o portfólio", "Certificado de conclusão"],
    cta: "Quero minha vaga",
    ctaProgram: "Ver as 9 aulas",
  },

  learn: {
    eyebrow: "O que você aprende",
    title: "Você sai sabendo",
    items: [
      { icon: "layout", title: "Composição", text: "Onde colocar cada coisa no post pra ele ficar bonito e fácil de ler." },
      { icon: "type", title: "Tipografia e cor", text: "Escolher fontes e cores que combinam entre si e com a marca." },
      { icon: "palette", title: "Identidade visual", text: "Montar a paleta e o par de fontes de uma marca e usar em todos os posts." },
      { icon: "layers", title: "Formatos de post", text: "O tamanho certo de cada formato e como contar uma história num carrossel." },
      { icon: "pencil", title: "Canva e Affinity", text: "Tratar a imagem no Affinity e montar a peça no Canva." },
      { icon: "folder", title: "Portfólio e preço", text: "Montar o seu portfólio e saber quanto cobrar pelos seus posts." },
    ],
  },

  modules: {
    eyebrow: "Programa",
    title: "As 9 aulas",
    intro: "Começa pelo básico e termina com um projeto todo seu.",
    moduleLabel: "Etapa",
    lessonLabel: "Aula",
    items: [
      {
        title: "Fundamentos",
        lessons: ["Fundamentos de Design", "Canva na prática", "Posts para Redes Sociais"],
      },
      {
        title: "Aprofundamento",
        lessons: ["Composição e Identidade Visual", "Técnicas Avançadas", "Affinity x Canva"],
      },
      {
        title: "Projetos e mercado",
        lessons: ["Projeto Guiado", "Projeto Final (Autoral)", "Revisão, Portfólio e Mercado"],
      },
    ],
  },

  format: {
    eyebrow: "Formato",
    title: "Como são as aulas",
    intro: "Primeiro eu faço junto com você, mostrando cada passo. Depois é a sua vez, e eu acompanho de perto enquanto você cria.",
    live: {
      badge: "Agora",
      title: "Aulas ao vivo",
      items: ["9 aulas de 1h10", "Mais prática do que teoria", "Certificado no final"],
    },
    recorded: {
      badge: "Em breve",
      title: "Versão gravada",
      text: "O curso também vai ter uma versão com aulas gravadas.",
      cta: "Quero ser avisada",
    },
  },

  includes: {
    eyebrow: "O que está incluso",
    title: "O que você recebe",
    items: [
      { icon: "video", title: "9 aulas ao vivo", text: "Do básico ao seu projeto final." },
      { icon: "message", title: "Acompanhamento", text: "Eu fico do seu lado enquanto você cria cada peça, do começo ao fim." },
      { icon: "folder", title: "Material de apoio", text: "Pra você consultar depois das aulas." },
      { icon: "pencil", title: "Projeto guiado", text: "Eu te passo um briefing e você executa com a minha ajuda." },
      { icon: "layout", title: "Projeto final", text: "Um projeto autoral pra abrir o seu portfólio." },
      { icon: "award", title: "Certificado", text: "Entregue na última aula." },
    ],
  },

  pricing: {
    eyebrow: "Investimento",
    title: "Sua vaga no curso",
    ticketLabel: "Curso particular",
    ticketTitle: "Design para redes sociais",
    ticketItems: ["9 aulas ao vivo de 1h10", "Acompanhamento nas aulas", "Material de apoio", "Certificado de conclusão"],
    ticketFooter: "Vaga individual",
    stubLabel: "Investimento",
    installments: "4x de",
    installmentValue: "R$ 140,00",
    cashLabel: "ou à vista no PIX",
    cashValue: "R$ 490,00",
    cta: "Quero minha vaga",
    note: "A gente combina pagamento e horários no WhatsApp.",
  },

  teacher: {
    eyebrow: "Quem ensina",
    title: "Oi, eu sou a Leticia",
    portraitAlt: "Leticia Silva, designer gráfica e professora do curso",
    paragraphs: [
      "Sou designer gráfica e crio identidade visual e posts pra marcas aqui no Letz Studio.",
      "Eu comecei a dar aulas porque percebi que as minhas alunas não precisavam aprender só Canva ou Affinity. Elas precisavam aprender a pensar como designer. No curso eu ensino do mesmo jeito que trabalho com as minhas clientes.",
    ],
    script: "Cada detalhe importa!",
    portfolio: "Ver meu portfólio",
  },

  faq: {
    eyebrow: "Dúvidas",
    title: "Perguntas frequentes",
    items: [
      {
        q: "Quantas aulas são?",
        a: "São 9 aulas ao vivo, cada uma com 1h10. Dá tempo de ver o conteúdo e você já colocar a mão na massa comigo ✨",
      },
      {
        q: "Preciso saber design antes?",
        a: "Não precisa, pode vir do zero 🫶🏻 A primeira aula é só de fundamentos e eu vou no seu ritmo.",
      },
      {
        q: "O curso ensina Canva ou Affinity?",
        a: "Os dois 💻 Tem uma aula só de Canva e outra em que você trata a imagem no Affinity e monta a peça no Canva. Assim você aprende quando usar cada um.",
      },
      {
        q: "As aulas são gravadas?",
        a: "Por enquanto não, elas são ao vivo comigo. Mas a versão gravada já está nos planos, e se quiser ser avisada é só me chamar.",
      },
      {
        q: "Vou sair com portfólio?",
        a: "Vaiii 🥹 Você faz um projeto final todo seu e na última aula eu te ajudo a montar o seu portfólio.",
      },
      {
        q: "Vou aprender a cobrar pelos meus posts?",
        a: "Simmm. Na última aula a gente conversa sobre precificação e sobre como se posicionar no mercado 💗",
      },
      {
        q: "Como faço para me inscrever?",
        a: "É só me chamar no WhatsApp pelo botão aqui da página 💌 Lá eu te explico tudo e a gente combina os horários e o pagamento.",
      },
    ],
  },

  closing: {
    title: "Pronta para pensar como designer?",
    text: "Me chama no WhatsApp que eu tiro suas dúvidas e a gente combina o começo das aulas.",
    cta: "Chamar no WhatsApp",
    back: "Conhecer o Letz Studio",
  },
} as const

export const skipLink = "Ir para o conteúdo"
export const footerLogoAlt = "Letz Studio"
