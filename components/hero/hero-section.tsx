import { ArrowRight, TreePine, Droplets, Sun } from "lucide-react"
import Image from "next/image"

const features = [
  { icon: <TreePine className="w-5 h-5" />, label: "Custom Estate Design" },
  { icon: <Droplets className="w-5 h-5" />, label: "Water Features" },
  { icon: <Sun className="w-5 h-5" />, label: "Landscape Lighting" },
]

export function HeroSection({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-landscape.jpg"
          alt="Luxurious estate garden with sculpted hedges and reflecting pool at golden hour"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-2xl flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Premium Estate Landscaping
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance text-foreground">
              Transform Your
              <br />
              <span className="text-primary">Outdoor Space</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Award-winning landscape design for discerning homeowners. We craft living environments that elevate your property and enrich your life.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onOpenModal}
              className="bg-primary text-primary-foreground px-8 py-3.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 active:scale-95 transition-all duration-200"
            >
              Schedule Consultation <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#portfolio"
              className="border border-border text-foreground px-8 py-3.5 rounded-lg text-sm font-semibold text-center hover:bg-muted/50 transition-colors duration-200"
            >
              View Our Work
            </a>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-3 pt-4">
            {features.map((f) => (
              <div
                key={f.label}
                className="glass flex items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground"
              >
                <span className="text-primary">{f.icon}</span>
                {f.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
