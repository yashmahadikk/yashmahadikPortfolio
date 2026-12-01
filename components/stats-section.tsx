export function StatsSection() {
  const stats = [
    {
      label: "A dimension-mapping concept; capture time, inference time, task time, and accuracy need separate definitions.",
      product: "MeasureAI",
    },
    {
      label: "A data-automation project whose throughput benchmark and uptime scope are not available in the current record.",
      product: "DataFlow",
    },
    {
      label: "A meeting-to-task product definition; pilot percentages lack the sample and measurement detail needed to verify them.",
      product: "SprintUp",
    },
    {
      label: "A transformation framework with conflicting population counts that need reconciliation before an adoption claim.",
      product: "AgileShift",
    },
  ]

  return (
    <section className="py-20 px-6 border-y border-border bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {stat.product}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {stat.label}
              </p>
              <p className="text-xs text-muted-foreground font-medium">
                {stat.product}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
