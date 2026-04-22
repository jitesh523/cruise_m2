"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { FlowStep } from "@/lib/voucher-types"

type StepId = "voucher" | "details" | "confirmation" | "success"

const STEPS: { id: StepId; label: string; index: number }[] = [
  { id: "voucher", label: "Voucher", index: 1 },
  { id: "details", label: "Passenger Details", index: 2 },
  { id: "confirmation", label: "Confirmation", index: 3 },
  { id: "success", label: "Success", index: 4 },
]

function toStepId(step: FlowStep): StepId | null {
  if (step === "welcome") return null
  if (step === "voucher" || step === "profile") return "voucher"
  if (step === "details") return "details"
  if (step === "confirmation") return "confirmation"
  if (step === "success") return "success"
  return null
}

interface StepProgressProps {
  currentStep: FlowStep
  className?: string
}

export function StepProgress({ currentStep, className }: StepProgressProps) {
  const active = toStepId(currentStep)
  if (!active) return null

  const activeIndex = STEPS.findIndex((s) => s.id === active)

  return (
    <nav
      aria-label="Redemption progress"
      className={cn(
        "w-full rounded-2xl border border-border bg-card/80 p-4 backdrop-blur-sm shadow-luxe sm:p-5",
        className,
      )}
    >
      <ol className="flex items-center gap-2 sm:gap-3">
        {STEPS.map((step, i) => {
          const isDone = i < activeIndex
          const isCurrent = i === activeIndex
          return (
            <li key={step.id} className="flex flex-1 items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                    isDone &&
                      "border-accent bg-accent text-accent-foreground",
                    isCurrent &&
                      "border-primary bg-primary text-primary-foreground",
                    !isDone && !isCurrent &&
                      "border-border bg-background text-muted-foreground",
                  )}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isDone ? <Check className="h-4 w-4" /> : step.index}
                </div>
                <span
                  className={cn(
                    "hidden text-sm font-medium sm:inline",
                    isCurrent ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "h-px flex-1 bg-border",
                    isDone && "bg-accent/60",
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
