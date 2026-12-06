import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { MotionConfig } from "motion/react"

import App from "./App"
import "./styles/main.css"

const root = document.getElementById("root")
if (!root) throw new Error("Root element not found")

/** `base` pode ser `/` ou `/repo/`; o router recebe sem a barra final. */
const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || undefined

const app = (
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={basename}>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>
)

// Build: o HTML já vem pré-renderizado (scripts/prerender.mjs) → hidrata.
// Dev e 404.html: #root vazio → renderiza do zero.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
