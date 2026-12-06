import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom"
import { MotionConfig } from "motion/react"

import App from "./App"

/** Rotas pré-renderizadas no build (scripts/prerender.mjs). */
export const routes = ["/", "/curso"]

/** Usado só no build. Mesma árvore do main.tsx. */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </MotionConfig>
    </StrictMode>,
  )
}
