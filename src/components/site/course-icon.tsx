import {
  Award,
  Download,
  Folder,
  Layers,
  LayoutTemplate,
  MessageCircle,
  Palette,
  PencilLine,
  Sparkles,
  Type,
  Video,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

const icons = {
  award: Award,
  download: Download,
  folder: Folder,
  layers: Layers,
  layout: LayoutTemplate,
  message: MessageCircle,
  palette: Palette,
  pencil: PencilLine,
  sparkles: Sparkles,
  type: Type,
  video: Video,
} satisfies Record<string, LucideIcon>

export type CourseIconName = keyof typeof icons

/** Ícone de item do curso dentro de um quadrado de ferramenta de editor. */
export function CourseIcon({ name, className }: { name: CourseIconName; className?: string }) {
  const Icon = icons[name]
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-accent/40 bg-paper text-accent",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={2} />
    </span>
  )
}
