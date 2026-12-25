import { AlertCircle, Cloud, ExternalLink, LifeBuoy, Terminal } from "lucide-react"
import { InlineCode, PageShell, SectionCard } from "@/components/page-shell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { pageMetadata } from "@/lib/metadata"
import { siteConfig } from "@/lib/site-config"
import { linkClasses } from "@/lib/styles"

export const metadata = pageMetadata({
  title: "Environment Setup",
  description:
    "Set up Google Colab or a local Python, PyTorch, and Jupyter environment for the DS 6050 deep learning course, with fixes for common problems.",
  path: "/setup/",
})

type Step = { text: string; code?: string }

// Backticks in `text` render as inline code; `code` renders as its own block.
const localSteps: { title: string; time: string; steps: Step[]; links: { title: string; url: string }[] }[] = [
  {
    title: "Python",
    time: "15 to 20 minutes",
    steps: [
      { text: "Install Python 3.11 or newer from python.org, or use Anaconda." },
      { text: "Create a virtual environment.", code: "python -m venv dl-course" },
      { text: "Activate it on Linux or macOS.", code: "source dl-course/bin/activate" },
      { text: "Or activate it on Windows.", code: "dl-course\\Scripts\\activate" },
      { text: "Install the basic packages.", code: "pip install numpy pandas scikit-learn matplotlib seaborn scipy tqdm" },
    ],
    links: [
      { title: "Python downloads", url: "https://www.python.org/downloads/" },
      { title: "Virtual environments tutorial", url: "https://docs.python.org/3/tutorial/venv.html" },
    ],
  },
  {
    title: "PyTorch",
    time: "10 to 15 minutes",
    steps: [
      { text: "Pick your system on pytorch.org and run the install command it gives you." },
      { text: "Check the installation. This prints the version, then `True` if a CUDA GPU is ready.", code: 'python -c "import torch; print(torch.__version__, torch.cuda.is_available())"' },
    ],
    links: [{ title: "PyTorch installation", url: "https://pytorch.org/get-started/locally/" }],
  },
  {
    title: "Jupyter",
    time: "10 minutes",
    steps: [
      { text: "Install JupyterLab.", code: "pip install jupyterlab" },
      { text: "Start it from the folder that holds your notebooks.", code: "jupyter lab" },
    ],
    links: [{ title: "JupyterLab guide", url: "https://jupyterlab.readthedocs.io/" }],
  },
  {
    title: "Git and GitHub (optional)",
    time: "20 minutes",
    steps: [
      { text: "Install Git from git-scm.com and create a GitHub account." },
      { text: "Tell Git who you are.", code: 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"' },
    ],
    links: [
      { title: "Git downloads", url: "https://git-scm.com/downloads" },
      { title: "GitHub quickstart", url: "https://docs.github.com/en/get-started" },
    ],
  },
]

const troubleshooting = [
  { problem: "`ModuleNotFoundError: No module named 'torch'`", solution: "PyTorch is missing from the active environment. Activate the environment, then run the install command from pytorch.org again." },
  { problem: "`CUDA out of memory`", solution: "Reduce the batch size or use a smaller model. Google Colab may offer more GPU memory." },
  { problem: "The Jupyter kernel keeps dying", solution: "This is usually a memory problem. Restart the kernel and load less data or a smaller model." },
  { problem: "Packages conflict", solution: "Create a fresh virtual environment and install packages one at a time to find the conflict." },
]

export default function SetupPage() {
  return (
    <PageShell
      title="Environment setup"
      intro="Get ready to run the lecture notebooks before Module 1. Use Google Colab in your browser, or install everything on your own machine."
    >
      <SectionCard
        title="Google Colab"
        icon={Cloud}
        aside={<Badge variant="outline" className="font-normal text-slate-600 dark:text-slate-300">Recommended · 5 minutes</Badge>}
      >
        <p>Nothing to install, free GPU access, and every course notebook opens in it directly.</p>
        <ol className="list-decimal space-y-1 pl-6">
          <li>Open Colab and sign in with your Google account.</li>
          <li>Turn on a GPU: Runtime → Change runtime type → GPU.</li>
          <li>Save a copy of a course notebook to your Drive before you edit it.</li>
        </ol>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">
              Open Google Colab
              <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href="https://colab.research.google.com/signup" target="_blank" rel="noopener noreferrer">
              Colab Pro and student offers
              <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </SectionCard>

      <SectionCard id="local-setup" title="Local setup" icon={Terminal}>
        <p>Gives you full control, works offline, and uses your own GPU if you have one.</p>
        <div className="divide-y divide-slate-200/80 dark:divide-white/10">
          {localSteps.map((section) => (
            <section key={section.title} className="py-6 first:pt-2 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{section.title}</h3>
                <Badge variant="outline" className="font-normal text-slate-600 dark:text-slate-300">{section.time}</Badge>
              </div>
              <ol className="mt-3 list-decimal space-y-3 pl-6">
                {section.steps.map((step) => (
                  <li key={step.text}>
                    <InlineCode text={step.text} />
                    {step.code && (
                      <pre tabIndex={0} aria-label="Command" className="mt-2 rounded-lg border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm text-slate-800 dark:border-white/10 dark:bg-black/40 dark:text-slate-100">
                        <code>{step.code}</code>
                      </pre>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-sm">
                Help:{" "}
                {section.links.map((link, i) => (
                  <span key={link.url}>
                    {i > 0 && " · "}
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                      {link.title}
                    </a>
                  </span>
                ))}
              </p>
            </section>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Common issues" icon={AlertCircle}>
        <dl className="divide-y divide-slate-200/80 dark:divide-white/10">
          {troubleshooting.map((item) => (
            <div key={item.problem} className="py-4 first:pt-0 last:pb-0">
              <dt className="font-semibold text-slate-800 dark:text-slate-100">
                <InlineCode text={item.problem} />
              </dt>
              <dd className="mt-1">{item.solution}</dd>
            </div>
          ))}
        </dl>
      </SectionCard>

      <SectionCard title="Still stuck?" icon={LifeBuoy}>
        <p>
          Email{" "}
          <a href={`mailto:${siteConfig.instructor.email}`} className={linkClasses}>
            {siteConfig.instructor.email}
          </a>{" "}
          with the full error message and the command that caused it.
        </p>
      </SectionCard>
    </PageShell>
  )
}
