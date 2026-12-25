// Single place for site-wide facts and external links.
export const siteConfig = {
  courseCode: "DS 6050",
  courseName: "Deep Learning",
  title: "Deep Learning (DS 6050) — Shakeri Lab, UVA",
  titleTemplate: "%s · DS 6050 Deep Learning",
  description:
    "A free graduate deep learning course from UVA's School of Data Science: video lectures, course-book chapters, and hands-on PyTorch notebooks from linear models through generative AI.",
  // Production origin + basePath. Used for canonical URLs, OG tags, sitemap, JSON-LD.
  url: "https://shakeri-lab.github.io/dl-course-site",
  institution: "School of Data Science, University of Virginia",
  instructor: {
    name: "Heman Shakeri",
    title: "PhD · Shakeri Lab (DYNAMO), University of Virginia",
    url: "https://shakeri-lab.github.io/",
    email: "hs9hd@virginia.edu",
  },
  youtube: {
    channel: "https://www.youtube.com/@hemanshakeri8145",
    playlist: "https://www.youtube.com/playlist?list=PLwZv_wzaKu3vzW88m6ASKemCTb70ukycH",
  },
  repo: "https://github.com/Shakeri-Lab/dl-course-site",
  lab: "https://shakeri-lab.github.io/",
  support: "https://buymeacoffee.com/hshakeri",
  courseBook: {
    name: "Deep Learning: Making It Learnable",
    subtitle: "What to Learn, What to Build In, and What to Reuse",
    pitch:
      "A first-principles textbook built around one question: what if we made this learnable? Follow it from linear regression to the pretrained era, with every result produced by code you can run.",
    // Web pages only. The book has no public PDF: never link or upload one here.
    url: "https://shakeri-lab.github.io/dl-book/",
    printStatus: "Print edition in preparation with Springer",
  },
  // Set to your GoatCounter code (e.g. "dl6050") to enable privacy-friendly analytics.
  // Sign up free at https://www.goatcounter.com — no cookies, no consent banner needed.
  goatcounter: "",
  contentCurrentAsOf: "Fall 2026",
}
