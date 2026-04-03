"use client"

import { useState, useEffect, useRef, type ReactNode } from "react"
import { Header } from "@/components/navigation/header"
import { HeroSection } from "@/components/hero/hero-section"
import { StatsSection } from "@/components/stats/stats-section"
import { ServicesSection } from "@/components/services/services-section"
import { PortfolioSection } from "@/components/portfolio/portfolio-section"
import { TestimonialsSection } from "@/components/testimonials/testimonials-section"
import { FaqSection } from "@/components/faq/faq-section"
import { CtaSection } from "@/components/cta/cta-section"
import { CtaModal } from "@/components/cta/cta-modal"
import { Footer } from "@/components/layout/footer"
import { BackToTop } from "@/components/layout/back-to-top"

function FadeInSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible")
          observer.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="fade-in-section">
      {children}
    </div>
  )
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  const openModal = () => setModalOpen(true)
  const closeModal = () => setModalOpen(false)

  return (
    <div className="w-full bg-background text-foreground font-sans">
      <Header onOpenModal={openModal} />

      <main>
        <HeroSection onOpenModal={openModal} />

        <FadeInSection>
          <StatsSection />
        </FadeInSection>

        <FadeInSection>
          <ServicesSection onOpenModal={openModal} />
        </FadeInSection>

        <FadeInSection>
          <PortfolioSection onOpenModal={openModal} />
        </FadeInSection>

        <FadeInSection>
          <TestimonialsSection />
        </FadeInSection>

        <FadeInSection>
          <FaqSection />
        </FadeInSection>

        <FadeInSection>
          <CtaSection onOpenModal={openModal} />
        </FadeInSection>
      </main>

      <Footer />
      <BackToTop />
      <CtaModal open={modalOpen} onClose={closeModal} />
    </div>
  )
}
