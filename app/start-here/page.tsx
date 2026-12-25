import Link from "next/link"
import { ArrowRight, BookOpen, CheckCircle, Code, ExternalLink, ListChecks, Youtube } from "lucide-react"
import { PageShell, SectionCard } from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { pageMetadata } from "@/lib/metadata"
import { siteConfig } from "@/lib/site-config"
import { linkClasses, primaryPillClasses } from "@/lib/styles"

export const metadata = pageMetadata({
  title: "Start Here",
  description:
    "New to the course? Prerequisites, how each module works, suggested pacing, and where to begin the free DS 6050 deep learning course from UVA.",
  path: "/start-here/",
})

const prerequisites = [
  { name: "Calculus", detail: "multivariable derivatives, the chain rule, and gradient computation" },
  { name: "Linear algebra", detail: "vectors, matrices, eigenvalues, rank, and least squares" },
  { name: "Probability & statistics", detail: "distributions, expectations, maximum likelihood estimation" },
  { name: "Programming", detail: "Python fluency with NumPy; comfort writing and debugging functions" },
  { name: "ML fundamentals", detail: "supervised vs. unsupervised learning, overfitting, train/test splits" },
]

const refreshers = [
  { label: "Course book Appendix A — Linear Algebra and the SVD", url: "https://shakeri-lab.github.io/dl-book/chapters/appendices/a1-linear-algebra.html" },
  { label: "Course book Appendix B — Tensors in Practice", url: "https://shakeri-lab.github.io/dl-book/chapters/appendices/a2-tensors.html" },
  { label: "Course book Appendix E — Statistical Learning Contracts", url: "https://shakeri-lab.github.io/dl-book/chapters/appendices/a5-statistical-learning.html" },
  { label: "3Blue1Brown — Essence of Linear Algebra (visual intuition)", url: "https://www.3blue1brown.com/topics/linear-algebra" },
  { label: "3Blue1Brown — Neural Networks series", url: "https://www.3blue1brown.com/topics/neural-networks" },
]

const loop = [
  { step: "Watch", detail: "the module's lecture videos (most are board lectures — have pen and paper ready)." },
  { step: "Read", detail: "the linked course-book chapters, interludes, and reference appendices in the listed order." },
  { step: "Code", detail: "open the module's Colab notebook and run/modify the lecture code yourself." },
]

export default function StartHerePage() {
  return (
    <PageShell
      title="Start here"
      intro="This course is self-paced: 12 modules that take you from linear regression to transformers and generative AI. This page tells you what to know before Module 1 and how to get the most out of the course."
    >
      <SectionCard title="What you should already know" icon={ListChecks}>
        <ul className="space-y-2">
          {prerequisites.map((p) => (
            <li key={p.name} className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
              <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">{p.name}:</span> {p.detail}
              </span>
            </li>
          ))}
        </ul>
        <div className="rounded-lg border border-slate-200/80 bg-white/60 p-4 dark:border-white/10 dark:bg-gray-800/60">
          <p className="font-medium text-slate-800 dark:text-slate-100">Rusty on any of these?</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Spend a few days with these refreshers before starting. Module 1 will feel much smoother:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-sm text-slate-600 dark:text-slate-300">
            {refreshers.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </SectionCard>

      <SectionCard title="How each module works" icon={BookOpen}>
        <p className="text-slate-600 dark:text-slate-300">
          Every module page is a complete, self-contained hub. Work through it in this order:
        </p>
        <ol className="space-y-2">
          {loop.map((item, i) => (
            <li key={item.step} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#002862]/10 text-xs font-bold text-[#002862] dark:bg-[#7EB5F0]/15 dark:text-[#7EB5F0]">
                {i + 1}
              </span>
              <span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">{item.step}</span> — {item.detail}
              </span>
            </li>
          ))}
        </ol>
        <p className="text-slate-600 dark:text-slate-300">
          The{" "}
          <a
            href={siteConfig.courseBook.url}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClasses}
          >
            course book
          </a>{" "}
          is the canonical reading. Its current route spans all 12 modules and pairs core
          chapters and interludes with the reference appendices needed for each topic. Slides
          and primary-source papers remain available when a second treatment is useful.
        </p>
        <p className="text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-slate-800 dark:text-slate-100">Suggested pacing:</span>{" "}
          budget 5–7 focused hours per module, roughly one module every 1–2 weeks. The modules
          build on each other — resist skipping ahead unless the prerequisites note on a module
          page says you&apos;re clear.
        </p>
      </SectionCard>

      <SectionCard title="Set up your environment" icon={Code}>
        <p className="text-slate-600 dark:text-slate-300">
          The fastest path is Google Colab — free GPU access, nothing to install, and every
          module&apos;s notebook opens directly in it. Prefer working locally? The setup guide
          covers Python, PyTorch, and Jupyter.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">
              Open Google Colab
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/setup">Local Setup Guide</Link>
          </Button>
        </div>
      </SectionCard>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/module/1"
          className={primaryPillClasses}
        >
          Begin Module 1
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <a
          href={siteConfig.youtube.playlist}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300/70 dark:border-slate-600/70 bg-white/60 dark:bg-white/10 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:bg-[#FF0000]/10 hover:text-[#c4302b] dark:hover:text-[#ff6b66]"
        >
          <Youtube className="h-4 w-4" aria-hidden="true" />
          Full playlist on YouTube
        </a>
      </div>
    </PageShell>
  )
}
