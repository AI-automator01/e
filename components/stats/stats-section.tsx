const stats = [
  { value: "142+", label: "Estates Designed" },
  { value: "$4.2M", label: "Avg. Property Value Added" },
  { value: "15+", label: "Years Experience" },
  { value: "4.9", label: "Star Rating" },
]

export function StatsSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="glass p-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">{stat.value}</div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
