import { Navigate, Route, Routes } from "react-router-dom"

import CoursePage from "@/pages/course"
import HomePage from "@/pages/home"

/** Rotas do site. Cada página compõe as próprias seções. */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/curso" element={<CoursePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
