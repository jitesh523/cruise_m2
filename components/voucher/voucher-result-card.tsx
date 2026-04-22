import { BadgeCheck, CalendarClock, Gift } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Voucher } from "@/lib/voucher-types"

interface VoucherResultCardProps {
  voucher: Voucher
}

const TIER_STYLES: Record<Voucher["tier"], string> = {
  Classic: "border-muted-foreground/30 bg-muted text-muted-foreground",
  Premium: "border-accent/40 bg-accent/10 text-accent-foreground",
  Signature: "border-accent bg-accent text-accent-foreground",
}

export function VoucherResultCard({ voucher }: VoucherResultCardProps) {
  const expires = new Date(voucher.expiresOn).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
  return (
    <div className="overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 via-card to-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <BadgeCheck className="h-5 w-5 text-accent" />
          Voucher verified
        </div>
        <Badge className={`border ${TIER_STYLES[voucher.tier]}`}>{voucher.tier} Tier</Badge>
      </div>

      <h3 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-foreground text-balance">
        {voucher.offerTitle}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {voucher.offerDescription}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-5 sm:grid-cols-3">
        <div>
          <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Gift className="h-3.5 w-3.5" />
            Value
          </dt>
          <dd className="mt-1 font-serif text-xl font-semibold text-foreground">
            ${voucher.valueUsd.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <CalendarClock className="h-3.5 w-3.5" />
            Expires
          </dt>
          <dd className="mt-1 font-serif text-xl font-semibold text-foreground">{expires}</dd>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Voucher ID
          </dt>
          <dd className="mt-1 font-mono text-sm text-foreground">{voucher.id}</dd>
        </div>
      </dl>
    </div>
  )
}
