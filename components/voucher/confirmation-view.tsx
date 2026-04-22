"use client"

import { useState } from "react"
import Image from "next/image"
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Pencil,
  PlaneTakeoff,
  ShieldCheck,
  Ticket,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Spinner } from "@/components/ui/spinner"
import type { PassengerProfile, Voucher } from "@/lib/voucher-types"

interface ConfirmationViewProps {
  voucher: Voucher
  profile: PassengerProfile
  submitting?: boolean
  onBack: () => void
  onEdit: () => void
  onConfirm: () => Promise<void> | void
}

export function ConfirmationView({
  voucher,
  profile,
  submitting,
  onBack,
  onEdit,
  onConfirm,
}: ConfirmationViewProps) {
  const [dialogOpen, setDialogOpen] = useState(false)

  const dep = formatDate(profile.departureDate)
  const ret = formatDate(profile.returnDate)

  return (
    <Card className="overflow-hidden border-border/80 p-0 shadow-luxe">
      <div className="relative h-48 sm:h-56">
        <Image
          src="/images/cruise-cabin.jpg"
          alt="Luxury cruise cabin with ocean view"
          fill
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/80">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Step 3 — Final Review
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-primary-foreground sm:text-3xl">
            Ready to set sail?
          </h2>
        </div>
      </div>

      <CardContent className="p-6 sm:p-8">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Please review your booking summary. You can edit any detail before confirming.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <SummaryBlock
            icon={<Ticket className="h-4 w-4 text-accent" />}
            label="Voucher"
            title={voucher.offerTitle}
            meta={[
              `ID: ${voucher.id}`,
              `Value: $${voucher.valueUsd.toLocaleString()}`,
            ]}
            badge={voucher.tier}
          />
          <SummaryBlock
            icon={<Users className="h-4 w-4 text-accent" />}
            label="Passenger"
            title={profile.fullName}
            meta={[profile.email, profile.phone, `${profile.passengerCount} guests`]}
          />
          <SummaryBlock
            icon={<PlaneTakeoff className="h-4 w-4 text-accent" />}
            label="Departure"
            title={profile.departureCity}
            meta={[dep]}
          />
          <SummaryBlock
            icon={<MapPin className="h-4 w-4 text-accent" />}
            label="Destination"
            title={profile.destination}
            meta={[`Returns ${ret}`]}
          />
          <SummaryBlock
            icon={<CalendarDays className="h-4 w-4 text-accent" />}
            label="Voyage dates"
            title={`${dep} — ${ret}`}
            meta={[calcNights(profile.departureDate, profile.returnDate)]}
          />
          <SummaryBlock
            icon={<CheckCircle2 className="h-4 w-4 text-accent" />}
            label="Cabin type"
            title={formatCabin(profile.cabinType)}
            meta={["Included in voucher"]}
          />
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            onClick={onBack}
            disabled={submitting}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back
          </Button>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={onEdit}
              disabled={submitting}
            >
              <Pencil className="mr-1.5 h-4 w-4" />
              Edit Booking
            </Button>

            <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <Button
                type="button"
                size="lg"
                disabled={submitting}
                onClick={() => setDialogOpen(true)}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {submitting ? (
                  <>
                    <Spinner className="mr-1.5" />
                    Confirming…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="mr-1.5 h-4 w-4" />
                    Confirm Booking
                  </>
                )}
              </Button>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="font-serif text-xl">
                    Confirm your voyage?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="leading-relaxed">
                    We&apos;ll apply voucher <span className="font-mono">{voucher.id}</span>{" "}
                    to a {formatCabin(profile.cabinType).toLowerCase()} for{" "}
                    {profile.passengerCount} guest{profile.passengerCount > 1 ? "s" : ""},{" "}
                    departing {dep} from {profile.departureCity}. You can still modify the
                    booking with your concierge after confirming.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={submitting}>Not yet</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={async (e) => {
                      e.preventDefault()
                      await onConfirm()
                      setDialogOpen(false)
                    }}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Yes, confirm booking
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function SummaryBlock({
  icon,
  label,
  title,
  meta,
  badge,
}: {
  icon: React.ReactNode
  label: string
  title: string
  meta?: string[]
  badge?: string
}) {
  return (
    <div className="rounded-xl border border-border bg-background/60 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {icon}
          <span>{label}</span>
        </div>
        {badge && (
          <Badge className="border border-accent/40 bg-accent/10 text-accent-foreground">
            {badge}
          </Badge>
        )}
      </div>
      <p className="mt-2 font-serif text-lg font-semibold tracking-tight text-foreground text-balance">
        {title}
      </p>
      {meta && meta.length > 0 && (
        <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
          {meta.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function formatDate(iso: string) {
  if (!iso) return "—"
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function calcNights(dep: string, ret: string) {
  if (!dep || !ret) return ""
  const ms = new Date(ret).getTime() - new Date(dep).getTime()
  const nights = Math.round(ms / 86400000)
  if (nights <= 0) return ""
  return `${nights} night${nights > 1 ? "s" : ""} voyage`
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
