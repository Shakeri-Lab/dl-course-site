import { BookOpen, Code, Lightbulb } from "lucide-react"
import { BookFeature } from "@/components/book-feature"
import { PageShell, SectionCard } from "@/components/page-shell"
import { pageMetadata } from "@/lib/metadata"
import { linkClasses } from "@/lib/styles"

export const metadata = pageMetadata({
  title: "Learning Resources",
  description:
    "The course book plus a short list of books, courses, and tutorials that complement the DS 6050 deep learning course.",
  path: "/resources/",
})

const groups = [
  {
    title: "Books and courses",
    icon: BookOpen,
    items: [
      { title: "Deep Learning", by: "Goodfellow, Bengio, and Courville", detail: "The comprehensive reference on theory and mathematics.", url: "https://www.deeplearningbook.org/" },
      { title: "Neural Networks and Deep Learning", by: "Michael Nielsen", detail: "A gentle online book with interactive explanations. Good for beginners.", url: "http://neuralnetworksanddeeplearning.com/" },
      { title: "Deep Learning Specialization", by: "Andrew Ng, Coursera", detail: "A structured five-course series covering similar ground at a slower pace.", url: "https://www.coursera.org/specializations/deep-learning" },
    ],
  },
  {
    title: "Visual intuition",
    icon: Lightbulb,
    items: [
      { title: "Essence of Linear Algebra", by: "3Blue1Brown", detail: "Short videos that build the geometry behind matrices. Watch before Module 1.", url: "https://www.3blue1brown.com/topics/linear-algebra" },
      { title: "Distill", by: "distill.pub", detail: "Interactive articles that explain machine learning research.", url: "https://distill.pub/" },
    ],
  },
  {
    title: "Coding practice",
    icon: Code,
    items: [
      { title: "PyTorch Tutorials", by: "PyTorch", detail: "Official tutorials for the framework this course uses.", url: "https://pytorch.org/tutorials/" },
      { title: "Kaggle Learn", by: "Kaggle", detail: "Free short courses with in-browser exercises.", url: "https://www.kaggle.com/learn" },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <PageShell
      title="Learning resources"
      intro="The course book is the only required reading. Everything below it is optional, for a second explanation or extra practice."
    >
      <BookFeature />
      {groups.map((group) => (
        <SectionCard key={group.title} title={group.title} icon={group.icon}>
          <ul className="divide-y divide-slate-200/80 dark:divide-white/10">
            {group.items.map((item) => (
              <li key={item.url} className="py-3 first:pt-0 last:pb-0">
                <a href={item.url} target="_blank" rel="noopener noreferrer" className={`font-medium ${linkClasses}`}>
                  {item.title}
                </a>
                <span className="text-sm text-slate-500 dark:text-slate-400"> · {item.by}</span>
                <p className="mt-1">{item.detail}</p>
              </li>
            ))}
          </ul>
        </SectionCard>
      ))}
    </PageShell>
  )
}
