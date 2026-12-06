# Letz Studio

Landing do **Letz Studio** (design para social media) — **Vite + React + TypeScript + Tailwind CSS v4**, pré-renderizada no build, hospedagem via **GitHub Pages**.

- Site: [www.letzdesignstudio.com.br](https://www.letzdesignstudio.com.br)
- Instagram: [@letz_studio](https://www.instagram.com/letz_studio/)
- Rotas: `/` (home) · `/curso` (placeholder da landing do curso)

## Stack

| Camada | Escolha |
| --- | --- |
| UI | React 19 + TypeScript |
| Estilo | Tailwind v4 + tokens Letz / shadcn |
| Motion bank | Magic UI + Originkit + handmade |
| Build | Vite → `dist/` |
| Deploy | GitHub Actions → GitHub Pages |

```
código (React, Tailwind, deps)
        │
        ▼  vite build + pré-render (`/`, `/curso`) + 404.html
     dist/
        │
        ▼  Actions
  GitHub Pages
```

## Começar

```bash
npm install
npm run dev
```

Abra o endereço do terminal (geralmente `http://localhost:5173`).

## Docs

| Arquivo | Uso |
| --- | --- |
| [docs/CLIENT_BRIEF.md](docs/CLIENT_BRIEF.md) | Respostas do cliente |
| [docs/PRD.md](docs/PRD.md) | Requisitos |
| [docs/SDD.md](docs/SDD.md) | Arquitetura |
| [docs/UI_GUIDANCE.md](docs/UI_GUIDANCE.md) | Design |
| [docs/DEPLOY.md](docs/DEPLOY.md) | Pages e domínio |

## Personalizar

1. Brief / PRD (já preenchidos).
2. Tokens em `src/styles/main.css`.
3. Identidade, contatos e SEO: `src/site.config.ts`; textos: `src/content.ts`.
4. Home: `src/pages/home.tsx` + `src/sections/`. Curso: `src/pages/course.tsx`.
5. `npm run build` → `npm run preview`; `npm run shots` para prints em 390/1440px.

## Banco de componentes

Ver `src/components/README.md` (ui / animate-ui / originkit / handmade / site).

## Scripts

```bash
npm run dev       # desenvolvimento
npm run build     # gera dist/ pré-renderizado (+ robots, sitemap, 404.html)
npm run preview   # testa o build
npm run shots     # prints 390/1440 em .shots/ + erros do console
```

## Segurança / o que NÃO versionar

- `.env` / secrets
- `.originkit/`
- `node_modules/`, `dist/`
