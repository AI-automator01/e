"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    q: "What areas do you serve?",
    a: "We primarily serve Fairfield County, Connecticut including Greenwich, Westport, New Canaan, Darien, and surrounding communities. We also take on select projects throughout the tri-state area.",
  },
  {
    q: "How long does a typical landscape project take?",
    a: "Design phases typically take 3-6 weeks. Installation ranges from 4 weeks for focused projects to 3-6 months for comprehensive estate transformations. We provide detailed timelines during the proposal phase.",
  },
  {
    q: "What is your design process?",
    a: "We begin with a site visit and discovery consultation, followed by conceptual design presentations, detailed plans, and a phased implementation schedule. Client collaboration is central to every step.",
  },
  {
    q: "Do you offer maintenance after installation?",
    a: "Yes. We offer comprehensive seasonal maintenance programs tailored to your landscape. Our dedicated crews ensure your investment remains in pristine condition year-round.",
  },
  {
    q: "What is the typical investment for a landscape project?",
    a: "Projects vary widely based on scope and complexity. Focused garden redesigns may start at $25,000, while full estate transformations can range from $100,000 to over $500,000. We provide transparent proposals after the initial consultation.",
  },
  {
    q: "Are your designs sustainable and eco-friendly?",
    a: "Absolutely. We incorporate native plantings, smart irrigation systems, permeable hardscaping, and environmentally responsible materials into every project. Sustainability is a core design principle for us.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-t border-border">
      <div className="max-w-3xl mx-auto">
        <div className="mb-14 text-center">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">FAQ</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-balance text-foreground">
            Common Questions
          </h2>
          <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
            Everything you need to know before getting started
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="glass overflow-hidden">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-foreground font-medium pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
