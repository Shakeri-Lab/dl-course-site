import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cardClasses, iconClasses } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** Page frame shared by Start Here, Course Book, Resources, Setup, and FAQ. */
export function PageShell({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <div className="relative min-h-screen pb-20">
      <div className="mx-auto w-full max-w-4xl px-4 pb-12 pt-8 sm:px-6 sm:pt-10">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">{title}</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{intro}</p>
        <div className="mt-8 space-y-8">{children}</div>
      </div>
    </div>
  )
}

/** One titled card. The title is an h2 so screen readers can jump between sections. */
export function SectionCard({
  id,
  title,
  icon: Icon,
  aside,
  className,
  children,
}: {
  id?: string
  title: string
  icon?: LucideIcon
  aside?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <Card id={id} className={cn("module-anchor", cardClasses)}>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-xl dark:text-white">
            {Icon && <Icon className={iconClasses} aria-hidden="true" />}
            {title}
          </CardTitle>
          {aside}
        </div>
      </CardHeader>
      <CardContent className={cn("space-y-4 text-slate-600 dark:text-slate-300", className)}>{children}</CardContent>
    </Card>
  )
}

/** Renders `code` spans written with backticks in plain strings. */
export function InlineCode({ text }: { text: string }) {
  return (
    <>
      {text.split(/`([^`]+)`/).map((part, i) =>
        i % 2 === 1 ? (
          <code
            key={i}
            className="break-words rounded bg-[#002862]/[0.07] px-1.5 py-0.5 font-mono text-[0.88em] text-slate-800 dark:bg-white/10 dark:text-slate-100"
          >
            {part}
          </code>
        ) : (
          part
        )
      )}
    </>
  )
}
