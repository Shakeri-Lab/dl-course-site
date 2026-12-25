import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { BookCover } from "@/components/book-cover"
import { siteConfig } from "@/lib/site-config"
import { cardClasses, primaryPillClasses, secondaryPillClasses } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** Course-book promotion for the home page. */
export function BookFeature() {
  const book = siteConfig.courseBook
  return (
    <section
      aria-labelledby="course-book"
      className={cn("flex flex-col items-center gap-6 rounded-2xl p-6 sm:flex-row sm:gap-8 sm:p-8", cardClasses)}
    >
      <Link href="/book" className="shrink-0" tabIndex={-1} aria-hidden="true">
        <BookCover className="w-36 sm:w-44" priority />
      </Link>
      <div className="text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4B1E] dark:text-[#F9C27A]">The course book</p>
        <h2 id="course-book" className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">
          {book.name}
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">{book.pitch}</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <a href={book.url} target="_blank" rel="noopener noreferrer" className={primaryPillClasses}>
            Read online
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href="/book" className={secondaryPillClasses}>
            About the book
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{book.printStatus}.</p>
      </div>
    </section>
  )
}
