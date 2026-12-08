# Página do curso: roteiro de conteúdo

Tudo o que aparece em `www.letzdesignstudio.com.br/curso`, na ordem da página. Os textos partem do que o curso oferece: 9 aulas ao vivo de 1h10, com acompanhamento, material de apoio e certificado, focadas em composição, alinhamento visual, direção criativa e projetos reais para o portfólio. Investimento: 4x de R$ 140,00 ou R$ 490,00 no PIX.

Os textos ficam em `src/content.ts`, no bloco `coursePage`. O link de WhatsApp do curso e a mensagem pronta ficam em `src/site.config.ts` (`whatsappCourse`).

## Tom

Voz da Leticia, como nas legendas do Instagram: primeira pessoa, "você", frases curtas, "pra" quando soa natural. Sem travessão, sem dois-pontos de efeito e sem frase de vendedor. Cada informação aparece uma vez, no lugar dela. Tudo o que a página promete precisa estar no plano das aulas.

As perguntas frequentes têm tom de conversa no WhatsApp: respostas carinhosas, às vezes com letra esticada ("Vaiii", "Simmm") e no máximo um emoji no fim da frase, do repertório dela (✨ 🫶🏻 💻 🥹 💗 💌).

## 1. Topo (hero)

O que o curso é, em uma olhada.

| Campo | O que escrever | Tamanho |
| --- | --- | --- |
| Frase de apoio (`lead`) | O que a aluna aprende, com quais ferramentas e em que formato | 1 frase, até ~200 caracteres |
| Pontos-chave (`points`) | 3 diferenciais curtos (formato, ferramentas, certificado…) | 3 itens de 2 a 4 palavras |
| Botão (`cta`) | Convite para chamar no WhatsApp | 2 a 4 palavras |

O título "Curso particular de Design gráfico · Redes sociais" segue a arte de divulgação do curso.

## 1b. Fita

Faixa rosa que passa embaixo do topo e leva ao investimento (`tape.items`). Frases curtas, em caixa alta na tela. Hoje: "Vagas abertas", "Curso particular de design", "Aulas ao vivo". Em época de promoção, basta trocar as frases (ex.: "Promoção").

## 2. O que você aprende

6 habilidades, cada uma com título (2 a 4 palavras) e uma frase. Ícones disponíveis: `layout`, `type`, `palette`, `layers`, `sparkles`, `download`, `video`, `message`, `pencil`, `folder`, `award`.

## 3. Programa

Os títulos das 9 aulas, em ordem, agrupados em 3 etapas de 3 aulas e ligados por uma linha tracejada; a numeração (Aula 01 a 09) é automática. Só o título aparece: a divisão interna de cada aula fica fora da página.

| Etapa | Aulas |
| --- | --- |
| Fundamentos | 1. Fundamentos de Design · 2. Canva na prática · 3. Posts para Redes Sociais |
| Aprofundamento | 4. Composição e Identidade Visual · 5. Técnicas Avançadas · 6. Affinity x Canva |
| Projetos e mercado | 7. Projeto Guiado · 8. Projeto Final (Autoral) · 9. Revisão, Portfólio e Mercado |

## 4. Formato

Dois cartões: as aulas ao vivo (o formato atual, com 3 pontos curtos) e a versão gravada (em breve), com botão de WhatsApp para a interessada pedir aviso do lançamento (`links.whatsappCourseRecorded`).

## 5. O que está incluso

Tudo o que vem com a vaga: aulas, suporte, materiais, bônus, certificado. 4 a 6 itens com título e uma frase. Se houver bônus, ele entra aqui.

## 6. Investimento

| Campo | O que escrever |
| --- | --- |
| Itens do ingresso (`ticketItems`) | Resumo do que a vaga inclui (4 itens curtos) |
| Parcelas (`installments`, `installmentValue`) | Número de parcelas e valor de cada uma |
| PIX (`cashLabel`, `cashValue`) | Valor à vista no PIX, em destaque no bloco rosa |
| Observação (`note`) | Como funciona pagamento e agenda; garantia, se houver |

## 7. Quem ensina

Apresentação da Leticia como professora: experiência, como trabalha, por que ensina. 2 parágrafos curtos. A foto atual é `public/images/portrait.jpg`; uma foto vertical (4:5) dando aula ou trabalhando funciona melhor.

## 8. Perguntas frequentes

5 a 8 perguntas que as interessadas fazem no WhatsApp, com respostas de 1 ou 2 frases. Temas comuns: nível necessário, formato das aulas, ferramentas e custo delas, duração, acesso aos materiais, pagamento, garantia, certificado.

## 9. Fechamento

Último convite para o WhatsApp: título curto, uma frase e o texto do botão.

## Pendências para publicar

- [ ] Formato dos encontros (online ou presencial, frequência)
- [ ] Respostas das perguntas frequentes
- [ ] Foto da seção "Quem ensina"
