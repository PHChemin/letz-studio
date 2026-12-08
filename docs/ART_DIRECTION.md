# Direção de arte

Direção visual vigente do site. Preenchida pela skill `design-landing` **antes** de codar o visual e atualizada para o novo estado quando algo muda. Só o que vale hoje — sem alternativas nem histórico (skill `writing-docs`).

A home segue a identidade descrita em `docs/UI_GUIDANCE.md` (scrapbook, stickers, charcoal + rosa). Abaixo, a direção da página do curso.

## Página do curso (`/curso`)

### Premissas

- Público: iniciantes que querem criar posts para o próprio negócio ou começar a atender clientes como designer (a confirmar)
- Tom: próximo, primeira pessoa da Leticia, encorajador sem prometer milagre
- Formato: 9 aulas ao vivo de 1h10, com acompanhamento, material de apoio e certificado; Canva + Affinity; versão gravada em breve
- Conversão: WhatsApp (`links.whatsappCourse`); sem checkout

### Identidade

| Item | Valor |
| --- | --- |
| Display | Bagelow Display |
| Corpo | Outfit |
| Acento | Anaktoria (`public/fonts/`) |
| Cor da marca | `#f39bc4` |
| Cores de apoio | `#222222` fundo · `#fffafa` texto e papel do ingresso · `#b9668e` sombra e ícones sobre papel claro |
| Logo | `public/images/logo-nav.png`, `public/images/logo-letz-studio-branco.png` |

### Universo do tema

| Objetos | Materiais / texturas | Gestos / processos | Lugares / luz | Vocabulário |
| --- | --- | --- | --- | --- |
| Barra de ferramentas, caixa de seleção, painel de camadas, ingresso, estrelinhas | Tecido do banner, papel de ingresso, linha tracejada (costura e picote) | Selecionar, arrastar, alinhar, exportar | Tela do editor à noite, tema escuro | Camada, briefing, grid, paleta, carrossel, mockup |

**Clichê do segmento que o site evita:** página de curso com contagem regressiva, selos de "oferta" e gráfico de faturamento.

### Conceito

**Em uma frase:** a página é a mesa de trabalho de um editor de design, e a vaga no curso é um ingresso.

**Estrutura da página:** hero → fita "Vagas abertas" → o que aprende → as 9 aulas (3 etapas costuradas por linha tracejada, aulas numeradas de 01 a 09) → formato (ao vivo agora, gravado em breve) → o que está incluso (painel de camadas) → investimento (ingresso) → quem ensina → perguntas frequentes → fechamento.

**Primeiro viewport:** "Curso particular de" em Anaktoria, "Design" gigante em rosa dentro de uma caixa de seleção de editor com rótulo da camada, "gráfico" em neve e o ingresso "Redes sociais" inclinado; à direita, a promessa, três pontos-chave e o CTA de WhatsApp. Barra de ferramentas do editor na borda esquerda (desktop largo).

**Momento assinatura:** a caixa de seleção que se desenha em volta de "Design" ao abrir a página e o preço apresentado como ingresso destacável com picote, com o valor no PIX destacado em rosa claro.

**Movimento:** desenho da seleção no carregamento (CSS, 1,2 s), alças surgindo com leve mola, estrelinhas com brilho lento, entradas no scroll com `Reveal`.

**Componentes:**

| Peça | Papel |
| --- | --- |
| `SelectionBox` (handmade) | Seleção de editor em "Design" no hero e no retrato da Leticia |
| `Ticket` (handmade) | Ingresso do hero e cartão de preço |
| `Sparkle` (handmade) | Estrelinhas da arte do curso, decorativas |
| `MarqueeTape` (site) | Fita rosa inclinada com "Vagas abertas" passando, sempre no primeiro viewport (abaixo do menu no celular e tablet, no pé do topo no desktop); leva ao investimento |
| `CourseIcon` (site) | Ícones dos itens em quadrado de ferramenta |
| `<details>` nativo | Perguntas frequentes abertas sem JS e presentes no HTML |

**Heurísticas quebradas e por quê:** o hero não é full-bleed com imagem; a tipografia é a imagem, como na arte de divulgação do curso.

### Microcopy

| Lugar | Texto |
| --- | --- |
| CTA principal | Quero minha vaga |
| CTA do preço | Quero minha vaga |
| Fechamento | Chamar no WhatsApp |
