import { Anchor } from "lucide-react"
import { cn } from "@/lib/utils"

interface BrandMarkProps {
  className?: string
  tone?: "light" | "dark"
}

export function BrandMark({ className, tone = "dark" }: BrandMarkProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border",
          tone === "dark"
            ? "border-primary/20 bg-primary text-primary-foreground"
            : "border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground",
        )}
        aria-hidden="true"
      >
        <Anchor className="h-4 w-4" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-lg font-semibold tracking-tight",
            tone === "dark" ? "text-foreground" : "text-primary-foreground",
          )}
        >
          Carnival Cruise
        </span>
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-[0.18em]",
            tone === "dark" ? "text-muted-foreground" : "text-primary-foreground/70",
          )}
        >
          Cruise Concierge
        </span>
      </div>
    </div>
  )
}
