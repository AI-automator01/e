import { Leaf } from "lucide-react"

const footerColumns = [
  {
    title: "Services",
    links: ["Landscape Design", "Water Features", "Smart Irrigation", "Lighting Design", "Maintenance"],
  },
  {
    title: "Company",
    links: ["About Us", "Our Work", "Team", "Careers", "Press"],
  },
  {
    title: "Connect",
    links: ["Instagram", "LinkedIn", "Facebook", "Contact Us"],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-primary" />
              <span className="font-bold text-lg text-foreground">Veridian</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Premium estate landscape design and installation. Transforming outdoor spaces into lasting works of art.
            </p>
            <p className="text-sm text-muted-foreground">(203) 555-0142</p>
            <p className="text-sm text-muted-foreground">studio@veridian.com</p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">{col.title}</h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; 2025 Veridian Custom Landscapes. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
