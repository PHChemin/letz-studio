import { useEffect, useRef } from "react"
import { useLocation, useNavigationType } from "react-router-dom"

/**
 * Ao trocar de página pelo roteador, começa do topo (ou da âncora, se o link
 * tiver `#`). O React Router mantém a rolagem da página anterior por padrão.
 * Ficam de fora a primeira renderização e o voltar/avançar do navegador
 * (POP): nesses casos o navegador restaura a posição anterior.
 */
export function useScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (navigationType === "POP") return
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    // "instant": o `scroll-behavior: smooth` do html animaria a página inteira subindo.
    if (target) target.scrollIntoView({ behavior: "instant" })
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [pathname, hash, navigationType])
}
