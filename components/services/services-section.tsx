import { Leaf, Droplets, Zap, Award, Sparkles, Users } from "lucide-react"
import { ArrowRight } from "lucide-react"

const services = [
  {
    icon: <Leaf className="w-7 h-7" />,
    title: "Custom Design",
    description:
      "Bespoke landscape architecture tailored to your estate. We blend artistic vision with horticultural expertise to create spaces that reflect your lifestyle.",
  },
  {
    icon: <Droplets className="w-7 h-7" />,
    title: "Water Features",
    description:
      "From serene reflecting pools to dramatic cascading fountains, our water elements bring a sense of calm and grandeur to any outdoor space.",
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: "Smart Irrigation",
    description:
      "Cutting-edge automated systems that conserve water while keeping your landscape thriving. Environmentally responsible and effortlessly managed.",
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: "Premium Plantings",
    description:
      "Curated collections of specimen trees, perennials, and seasonal displays sourced from the finest nurseries for year-round beauty.",
  },
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: "Landscape Lighting",
    description:
      "Architectural and ambient lighting design that transforms your landscape after dark, highlighting key features and enhancing safety.",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Maintenance Programs",
    description:
      "Comprehensive seasonal care programs handled by our expert team. We ensure your landscape remains in pristine condition throughout the year.",
  },
]

export function ServicesSection({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="services" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">What We Do</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-balance text-foreground">
            Comprehensive Landscape Solutions
          </h2>
          <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
            Every service crafted with precision and an unwavering commitment to excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group glass p-8 hover:bg-white/10 hover:border-primary/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer"
            >
              <div className="text-primary mb-5 group-hover:scale-110 transition-transform duration-200">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{service.description}</p>
              <button
                onClick={onOpenModal}
                className="text-primary text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
