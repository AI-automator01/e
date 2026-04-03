import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function PortfolioSection({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="portfolio" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
            <Image
              src="/images/featured-project.jpg"
              alt="Japanese-inspired meditation garden with koi pond, stepping stones, and lush native plantings"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Featured Project</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-balance text-foreground">
                Greenwich Estate Transformation
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A comprehensive 3-acre transformation combining modern hardscaping, native plantings, and integrated water features. The project elevated both the aesthetic and property value of this prestigious estate.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "Japanese-inspired meditation garden",
                "Automated smart irrigation system",
                "Architectural landscape lighting",
                "Curated native specimen plantings",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenModal}
              className="w-fit bg-primary text-primary-foreground px-8 py-3.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 active:scale-95 transition-all duration-200"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
