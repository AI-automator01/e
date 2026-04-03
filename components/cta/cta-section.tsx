import { ArrowRight, Phone } from "lucide-react"

export function CtaSection({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="contact" className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="glass-strong p-12 sm:p-16 text-center flex flex-col items-center gap-8">
          <div className="max-w-xl flex flex-col gap-4">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Get Started</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-foreground">
              Ready to Transform Your Landscape?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Schedule a complimentary design consultation with our award-winning team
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
              href="tel:2035550142"
              className="border border-border text-foreground px-8 py-3.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-muted/50 transition-colors duration-200"
            >
              <Phone className="w-4 h-4" /> (203) 555-0142
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
