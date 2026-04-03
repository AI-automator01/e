import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "Veridian transformed our 5-acre estate into a breathtaking retreat. The attention to detail and understanding of our vision was extraordinary.",
    author: "Margaret & William Thorne",
    role: "Estate Owners, Greenwich",
    rating: 5,
  },
  {
    quote:
      "Professional, creative, and incredibly responsive. They understood the architectural nuances of our property and enhanced every aspect of the outdoor space.",
    author: "David Chen",
    role: "Property Developer, New Canaan",
    rating: 5,
  },
  {
    quote:
      "The water feature they designed is the centerpiece of our garden. Every guest remarks on how serene and elegant it feels. A masterpiece.",
    author: "Jennifer & Robert Calloway",
    role: "Homeowners, Westport",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Client Stories</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-balance text-foreground">
            Trusted by Discerning Homeowners
          </h2>
          <p className="text-lg text-muted-foreground mt-4 leading-relaxed">
            Hear from those who have experienced the Veridian difference
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="glass p-8 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="border-t border-border pt-5">
                <p className="font-semibold text-foreground text-sm">{t.author}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
