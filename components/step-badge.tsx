interface StepBadgeProps {
  step: number
  children: React.ReactNode
}

export function StepBadge({ step, children }: StepBadgeProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
        {step}
      </span>
      <span className="text-sm font-bold text-foreground">{children}</span>
    </div>
  )
}
