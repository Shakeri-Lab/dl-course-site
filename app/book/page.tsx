import { ArrowRight, ExternalLink, FlaskConical, Layers, Quote, Users } from "lucide-react"
import Link from "next/link"
import { BookCover } from "@/components/book-cover"
import { SectionCard } from "@/components/page-shell"
import { BookJsonLd } from "@/components/structured-data"
import { pageMetadata } from "@/lib/metadata"
import { siteConfig } from "@/lib/site-config"
import { linkClasses, primaryPillClasses, secondaryPillClasses } from "@/lib/styles"

const book = siteConfig.courseBook

export const metadata = pageMetadata({
  title: `${book.name}, the course book`,
  description: book.pitch,
  path: "/book/",
  image: { url: "/images/book-social-card.png", alt: `${book.name}, by ${siteConfig.instructor.name}` },
})

const facts = ["23 chapters in five parts", "5 reference appendices", "26 runnable notebooks", "50+ interactive figures"]

// Wording follows the book's Preface.
const highlights = [
  {
    name: "One idea carries the whole book",
    detail: "Each architecture keeps the model before it and makes one more piece learnable, shared, or reused.",
  },
  {
    name: "The code you see is the code that ran",
    detail: "Figures and results come from the book's own source, in plain Python and PyTorch.",
  },
  {
    name: "Runs on a laptop",
    detail: "The teaching experiments are deliberately small and need only an ordinary CPU.",
  },
  {
    name: "Teaches you to audit",
    detail: "Read, predict, run, audit: the same five questions test your own code, a repository's, or an AI assistant's.",
  },
]

const parts = [
  { numeral: "I", name: "From Lines to Networks", learns: "intermediate representations", slug: "p1-lines-to-networks" },
  { numeral: "II", name: "Vision: Learning the Filters", learns: "detector weights", slug: "p2-vision" },
  { numeral: "III", name: "Sequences: Learning the Summary", learns: "the carried state update", slug: "p3-sequences" },
  { numeral: "IV", name: "Attention: Learning the Similarity", learns: "the comparison rule", slug: "p4-attention" },
  { numeral: "V", name: "The Pretrained Era: Learning What to Reuse", learns: "adaptation, a learned judge, and generation", slug: "p5-pretrained-era" },
]

export default function BookPage() {
  return (
    <div className="relative min-h-screen pb-20">
      <BookJsonLd />
      <div className="mx-auto w-full max-w-4xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
        <header className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
          <BookCover className="w-52 shrink-0 sm:w-64" priority />
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">{book.name}</h1>
            <p className="mt-2 text-lg font-medium text-[#8B4B1E] dark:text-[#F9C27A]">{book.subtitle}</p>
            <p className="mt-1 text-slate-500 dark:text-slate-400">by {siteConfig.instructor.name}</p>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{book.pitch}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a href={book.url} target="_blank" rel="noopener noreferrer" className={primaryPillClasses}>
                Read online
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link href="/start-here" className={secondaryPillClasses}>
                Take the course
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{book.printStatus}.</p>
          </div>
        </header>

        <ul className="mt-10 grid grid-cols-2 gap-3 text-center text-sm font-medium text-slate-700 dark:text-slate-200 md:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact} className="rounded-lg border border-slate-200/80 bg-white/60 px-3 py-3 dark:border-white/10 dark:bg-gray-800/60">
              {fact}
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-8">
          <SectionCard title="Why this book" icon={FlaskConical}>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.name}>
                  <dt className="font-semibold text-slate-800 dark:text-slate-100">{item.name}</dt>
                  <dd className="mt-1">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </SectionCard>

          <SectionCard title="Five parts, one question" icon={Layers}>
            <ol className="divide-y divide-slate-200/80 dark:divide-white/10">
              {parts.map((part) => (
                <li key={part.slug} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[4.5rem_1fr]">
                  <span className="text-sm font-semibold text-[#8B4B1E] dark:text-[#F9C27A] sm:pt-0.5">Part {part.numeral}</span>
                  <span>
                    <a href={`${book.url}chapters/parts/${part.slug}.html`} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                      {part.name}
                    </a>
                    <span className="mt-0.5 block text-sm">Makes learnable: {part.learns}</span>
                  </span>
                </li>
              ))}
            </ol>
          </SectionCard>

          <SectionCard title="Who it is for" icon={Users}>
            <p>
              Engineers, students, and researchers who want to implement deep learning from scratch, diagnose why it
              fails, and judge its claims. You need working multivariable calculus, linear algebra, basic probability,
              and Python. No deep learning experience is required.
            </p>
          </SectionCard>

          <SectionCard title="Cite the book" icon={Quote}>
            <p>
              Shakeri, Heman. 2026. <cite>{book.name}</cite>. Version 1.4.{" "}
              <a href={book.url} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                {book.url}
              </a>
            </p>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
