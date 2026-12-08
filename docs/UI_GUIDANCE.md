# UI Guidance

Diretrizes visuais para landings deste esqueleto. Leia junto com o `PRD.md` do cliente.

## Identidade Letz Studio (aplicada)

Fonte bruta: `public/identidade-visual/` · Assets web: `public/images/`

| Token | Valor |
| --- | --- |
| Display | Bagelow Display |
| Corpo | Outfit |
| Acento | Anaktoria (self-host em `public/fonts/`) |
| Fundo base (`paper`) | `#222222` (charcoal do banner) + textura de tecido |
| Faixa de seção (`section-band`) | charcoal mais fundo (~`#1b1b1b`) com costura tracejada |
| Cards (`surface`) | `#2a2a2a` |
| Texto (`ink`) | `#fffafa` (neve) · secundário `#bdb4b8` |
| Charcoal da marca (`charcoal`) | `#242424` — texto sobre rosa/neve |
| Accent (primária) | `#f39bc4` · sombra “pop” `#b9668e` |
| Clima | Escuro — charcoal + rosa suave, scrapbook / sticker |

O rosa choque `#fc549c` foi aposentado (stickers, logo e favicons já recoloridos).
Ritmo das seções: base → faixa → base… (Produtos, Trabalhos, Contato e rodapé são faixas).

Topo da home: carrossel de banners (`src/sections/hero.tsx`) com a altura da tela, troca a cada 7 s, com setas, bolinhas, pausa e arraste no toque. Regra comum a todos os banners:

- **Arte:** ocupa o slide inteiro (cover; ancorada à esquerda no desktop) e a base se funde ao fundo. 16:9 (1920×1080) a partir de 1024px e 4:5 (1080×1350) abaixo disso, em WebP em `public/images/hero/`. A arte deixa livre a área dos botões e do texto: coluna da esquerda, em torno de 62% da altura.
- **Botões:** a linha de botões começa a 62% da altura do slide (nunca acima de 25rem), alinhada à esquerda da coluna de conteúdo. O primeiro é sempre o botão principal (`PrimaryCta`), com ícone à esquerda.
- **Texto:** quando houver, fica logo acima dos botões.

| Banner | Arte | Texto e botões |
| --- | --- | --- |
| 1. Curso | `curso-desktop` / `curso-mobile` | Sem texto (o título está na arte). Botão "Saber mais" com ícone de capelo, para `/curso`. O banner inteiro também leva a `/curso` (clique e toque; o arraste do carrossel não dispara o link) |
| 2. Estúdio | `letz-desktop` (crachá à direita) / `letz-mobile`, com a esquerda escurecida para o texto | Kicker, headline, frase de assinatura; "Falar no WhatsApp" e "Ver serviços" |

Slots `#servico-1..3` e `#produto-1..3` aguardam conteúdo do cliente.

## Princípios (sempre)

1. **Uma composição no primeiro viewport** — marca + 1 headline + 1 frase + 1 grupo de CTA + visual dominante. Nada de dashboard.
2. **Marca em primeiro plano** — se remover o nav, ainda dá para saber de quem é o site.
3. **Hero full-bleed** — imagem/fundo de borda a borda; sem cards flutuando em cima do hero.
4. **Uma função por seção** — um título, uma frase de apoio. Sem frase de efeito no rodapé da seção.
5. **Poucos cards** — só se forem necessários para interação; serviços podem ser lista tipográfica.
6. **Movimento com intenção** — 2–3 animações leves no máximo (fade/entrada), não ruído.

## Tipografia

- Use fontes com personalidade (`@theme` em `src/styles/main.css`).
- Evite stacks default: Inter, Roboto, Arial, system-ui como face principal de marca.
- Display (títulos) ≠ corpo (parágrafos).

## Cor e clima

- Defina 4–6 tokens no `@theme`: ink, paper, accent, muted, surface…
- Alinhar à área do cliente (ex.: arquitetura ≠ food ≠ saúde).
- Evitar clichês: roxo/indigo genérico; cream + serif + terracotta “AI default”; glow; pills demais; multi-shadow.

## Conteúdo no hero

Permitido: marca, headline, uma frase, CTAs, imagem de fundo.  
Evitar no primeiro viewport: stats, agenda, endereço, badges flutuantes, listas de preços.

## Contato

Botões claros para WhatsApp / e-mail / rede. Sem formulário server-side neste stack.

## Checklist antes de entregar

- [ ] Tokens de cor/fonte ajustados ao cliente
- [ ] Imagens reais no lugar de placeholders
- [ ] Contraste legível (texto claro no hero escuro e vice-versa)
- [ ] Mobile: menu e CTAs usáveis com o polegar
- [ ] Sem overlay de “chips” decorativos no hero
