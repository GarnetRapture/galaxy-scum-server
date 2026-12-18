import { CountUp } from "@/components/motion/CountUp"
import { cn } from "@/shared/utils/cn"

export type Metric = {
  id: string
  label: string
  value: number
}

export type MetricStripProps = {
  metrics: Metric[]
  format: (value: number) => string
  className?: string
}

export function MetricStrip({ metrics, format, className }: MetricStripProps) {
  return (
    <dl className={cn("cy-chamfer grid grid-cols-2 bg-panel ring-1 ring-inset ring-line backdrop-blur-xl lg:grid-cols-4", className)}>
      {metrics.map((metric) => (
        <div key={metric.id} className="flex flex-col gap-2 border-line p-6 not-last:border-r max-lg:nth-2:border-r-0 max-lg:nth-[-n+2]:border-b">
          <dt className="font-mono text-xs uppercase tracking-label text-ink-mute">{metric.label}</dt>
          <dd className="cy-neon-text font-display text-4xl font-black tabular-nums">
            <CountUp value={metric.value} format={format} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
