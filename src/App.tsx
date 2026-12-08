import { Navigate, Route, Routes } from "react-router-dom"

import { useScrollToTopOnNavigate } from "@/hooks"
import CoursePage from "@/pages/course"
import HomePage from "@/pages/home"

/** Rotas do site. Cada página compõe as próprias seções. */
export default function App() {
  useScrollToTopOnNavigate()

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/curso" element={<CoursePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
