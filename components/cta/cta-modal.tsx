"use client"

import { useState, useEffect, type FormEvent } from "react"
import { X, Check, Leaf } from "lucide-react"

interface CtaModalProps {
  open: boolean
  onClose: () => void
}

export function CtaModal({ open, onClose }: CtaModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
  })

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
      setSubmitted(false)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md glass-strong rounded-xl shadow-2xl shadow-black/40 animate-in zoom-in-95 fade-in duration-200">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-foreground text-lg">
              {submitted ? "Thank You" : "Request a Consultation"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground p-1 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6">
          {submitted ? (
            <div className="text-center py-8 flex flex-col items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                <Check className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="text-foreground font-semibold text-lg">Inquiry Received</p>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                  Our design team will reach out within 24 hours to schedule your complimentary consultation.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-4 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-semibold hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all duration-200"
                  placeholder="Your name"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all duration-200"
                  placeholder="you@email.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all duration-200"
                  placeholder="(203) 555-0142"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="service" className="text-sm font-medium text-foreground">
                  Service Interest
                </label>
                <select
                  id="service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all duration-200"
                >
                  <option value="">Select a service</option>
                  <option value="design">Custom Design</option>
                  <option value="water">Water Features</option>
                  <option value="irrigation">Smart Irrigation</option>
                  <option value="lighting">Landscape Lighting</option>
                  <option value="maintenance">Maintenance Program</option>
                  <option value="full">Full Estate Transformation</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 bg-primary text-primary-foreground py-3 rounded-lg text-sm font-semibold hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all duration-200"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
