// Injeta o HTML de cada rota em dist/ depois do build.
// Crawlers (Google, IAs, previews de link) recebem o conteúdo sem executar JS;
// no navegador o React hidrata por cima (src/main.tsx).
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"

const dist = path.resolve("dist")
const ssrDir = path.join(dist, ".ssr")
const htmlPath = path.join(dist, "index.html")

const { render, routes } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href)
const template = await readFile(htmlPath, "utf8")

if (!template.includes("<!--app-html-->")) {
  throw new Error("[prerender] marcador <!--app-html--> não encontrado em dist/index.html")
}

// 404.html é o shell sem conteúdo: o GitHub Pages o serve em rotas desconhecidas
// e o React renderiza do zero (hidratar o HTML da home ali daria divergência).
await copyFile(htmlPath, path.join(dist, "404.html"))

/** Rotas além da home saem sem indexação e com canonical próprio. */
function forRoute(html, route) {
  if (route === "/") return html
  return html
    .replace(/<link rel="canonical" href="([^"]*)" \/>/, (_, url) => `<link rel="canonical" href="${new URL(route.slice(1) + "/", url).href}" />`)
    .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
}

for (const route of routes) {
  const html = forRoute(template.replace("<!--app-html-->", render(route)), route)
  const file = route === "/" ? htmlPath : path.join(dist, route.slice(1), "index.html")
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`[prerender] ${path.relative(process.cwd(), file)} (${(html.length / 1024).toFixed(1)} kB)`)
}

await rm(ssrDir, { recursive: true, force: true })
