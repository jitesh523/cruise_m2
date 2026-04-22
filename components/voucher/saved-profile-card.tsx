"use client"

import { Pencil, RotateCcw, Sparkles, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { PassengerProfile } from "@/lib/voucher-types"

interface SavedProfileCardProps {
  loading: boolean
  profile: PassengerProfile | null
  onReuse: () => void
  onEdit: () => void
  onStartFresh: () => void
}

export function SavedProfileCard({
  loading,
  profile,
  onReuse,
  onEdit,
  onStartFresh,
}: SavedProfileCardProps) {
  if (loading) {
    return (
      <Card className="border-border/80 shadow-luxe">
        <CardHeader className="gap-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-4 w-full max-w-md" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-5 w-full" />
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-11 w-40" />
            <Skeleton className="h-11 w-32" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!profile) return null

  const details: Array<{ label: string; value: string }> = [
    { label: "Passenger", value: profile.fullName },
    { label: "Email", value: profile.email },
    { label: "Phone", value: profile.phone },
    { label: "Departure", value: profile.departureCity },
    { label: "Destination", value: profile.destination },
    {
      label: "Cabin",
      value: formatCabin(profile.cabinType),
    },
  ]

  return (
    <Card className="border-accent/40 bg-gradient-to-br from-accent/5 via-card to-card shadow-luxe">
      <CardHeader className="gap-2">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Saved profile found
        </div>
        <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          <UserCheck className="h-6 w-6 text-accent" />
          Welcome back, {profile.fullName.split(" ")[0]}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          We found passenger details from a previous voyage. Reuse them to continue quickly,
          or update anything that&apos;s changed.
        </p>
      </CardHeader>

      <CardContent>
        <dl className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-background/60 p-5 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.label} className="min-w-0">
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {d.label}
              </dt>
              <dd className="mt-1 truncate text-sm font-medium text-foreground">{d.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button
            size="lg"
            onClick={onReuse}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <UserCheck className="mr-1.5 h-4 w-4" />
            Reuse saved details
          </Button>
          <Button size="lg" variant="outline" onClick={onEdit}>
            <Pencil className="mr-1.5 h-4 w-4" />
            Edit details
          </Button>
          <Button
            size="lg"
            variant="ghost"
            onClick={onStartFresh}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="mr-1.5 h-4 w-4" />
            Start fresh
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function formatCabin(c: PassengerProfile["cabinType"]) {
  switch (c) {
    case "interior":
      return "Interior Stateroom"
    case "ocean-view":
      return "Ocean View"
    case "balcony":
      return "Balcony Suite"
    case "suite":
      return "Signature Suite"
  }
}
