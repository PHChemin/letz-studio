import { Link } from "react-router-dom"

import { coursePage } from "@/content"

/** Rota `/curso`: espaço reservado para a landing do curso. */
export default function CoursePage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center text-ink">
      <p className="font-sans text-sm font-semibold tracking-[0.28em] text-accent uppercase">
        {coursePage.eyebrow}
      </p>
      <h1 className="mt-4 max-w-xl font-display text-4xl md:text-5xl">{coursePage.title}</h1>
      <p className="mt-4 max-w-md text-lg text-ink-muted">{coursePage.text}</p>
      <Link
        to="/"
        className="mt-10 inline-flex min-h-11 items-center rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-charcoal shadow-pop transition hover:bg-accent-hover"
      >
        {coursePage.back}
      </Link>
    </main>
  )
}
