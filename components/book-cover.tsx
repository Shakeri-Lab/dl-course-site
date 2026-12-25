import Image from "next/image"
import { withBasePath } from "@/lib/base-path"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function BookCover({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={withBasePath("/images/book-cover.webp")}
      alt={`Cover of ${siteConfig.courseBook.name} by ${siteConfig.instructor.name}`}
      width={720}
      height={960}
      priority={priority}
      className={cn("h-auto rounded-md shadow-[0_24px_48px_-20px_rgba(0,20,60,0.6)] ring-1 ring-black/10 dark:ring-white/15", className)}
    />
  )
}
