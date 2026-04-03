"use client"

import { useEffect } from "react"
import { X, Leaf } from "lucide-react"

interface MobileNavProps {
  open: boolean
  onClose: () => void
  links: { label: string; href: string }[]
  onOpenModal: () => void
}

export function MobileNav({ open, onClose, links, onOpenModal }: MobileNavProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-card border-r border-border transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-border">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground">Veridian</span>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="text-muted-foreground hover:text-foreground p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-8 gap-1" aria-label="Mobile navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="text-muted-foreground hover:text-primary hover:bg-primary/5 px-3 py-3 rounded-lg transition-colors duration-200 text-base"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              onClose()
              onOpenModal()
            }}
            className="mt-6 bg-primary text-primary-foreground px-5 py-3 rounded-lg font-semibold text-center hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Get Free Quote
          </button>
        </nav>
      </div>
    </>
  )
}
