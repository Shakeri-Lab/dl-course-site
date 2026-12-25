import type { ReactNode } from "react"
import Link from "next/link"
import { BookOpen, GraduationCap, Laptop, Mail } from "lucide-react"
import { PageShell, SectionCard } from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { pageMetadata } from "@/lib/metadata"
import { siteConfig } from "@/lib/site-config"
import { linkClasses } from "@/lib/styles"

export const metadata = pageMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about the DS 6050 deep learning course: structure, the course book, technical setup, and getting help.",
  path: "/faq/",
})

const book = siteConfig.courseBook

const categories: { title: string; icon: typeof BookOpen; questions: { question: string; answer: ReactNode }[] }[] = [
  {
    title: "The course",
    icon: GraduationCap,
    questions: [
      { question: "How is this course organized?", answer: "The course has 12 modules. Each module page has the lectures, the course-book reading, and the notebooks, in the order you should use them." },
      { question: "What is the difference between this site and Canvas?", answer: "This site has the learning materials and is open to everyone. Canvas is for enrolled students: it has the syllabus, graded work, due dates, and grades." },
      { question: "Can I use the materials after the course ends?", answer: "Yes. The lectures, slides, and notebooks on this site stay online after the semester." },
    ],
  },
  {
    title: "The course book",
    icon: BookOpen,
    questions: [
      {
        question: "Where do I read the book?",
        answer: (
          <>
            Read{" "}
            <a href={book.url} target="_blank" rel="noopener noreferrer" className={linkClasses}>
              {book.name}
            </a>{" "}
            online. Each module page links to the chapters it uses, and the{" "}
            <Link href="/book" className={linkClasses}>
              book page
            </Link>{" "}
            describes what it covers.
          </>
        ),
      },
      { question: "Is there a PDF or a printed copy?", answer: "The book is available as web pages only; there is no PDF. A print edition is in preparation with Springer." },
    ],
  },
  {
    title: "Technical setup",
    icon: Laptop,
    questions: [
      { question: "Do I need a powerful computer?", answer: "No. Google Colab gives you free GPU access in the browser. Any modern computer works for local development, and a GPU helps with larger models." },
      { question: "Can I use TensorFlow instead of PyTorch?", answer: "The course is taught in PyTorch, and all notebooks use it." },
      {
        question: "What if I can't install the software?",
        answer: (
          <>
            Use Google Colab, which needs no installation. The{" "}
            <Link href="/setup" className={linkClasses}>
              setup guide
            </Link>{" "}
            also covers common problems.
          </>
        ),
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <PageShell title="Frequently asked questions" intro="Common questions about DS 6050 Deep Learning.">
      {categories.map((category) => (
        <SectionCard key={category.title} title={category.title} icon={category.icon}>
          <div className="divide-y divide-slate-200/80 dark:divide-white/10">
            {category.questions.map((faq) => (
              <section key={faq.question} className="py-4 first:pt-0 last:pb-0">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">{faq.question}</h3>
                <p className="mt-1">{faq.answer}</p>
              </section>
            ))}
          </div>
        </SectionCard>
      ))}

      <SectionCard title="Getting help" icon={Mail}>
        <p>
          Email the instructor or the TA. Emails are usually answered within 48 hours. Enrolled students can find
          office hours on Canvas.
        </p>
        <Button asChild variant="outline">
          <a href={`mailto:${siteConfig.instructor.email},vrb9e@virginia.edu`}>
            Email the teaching team
            <Mail className="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </SectionCard>
    </PageShell>
  )
}
