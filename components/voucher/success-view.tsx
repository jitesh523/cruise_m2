"use client"

import { CalendarDays, CheckCircle2, Copy, PartyPopper, RotateCcw } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "sonner"
import type { BookingConfirmation } from "@/lib/voucher-types"

interface SuccessViewProps {
  booking: BookingConfirmation
  onStartOver: () => void
}

export function SuccessView({ booking, onStartOver }: SuccessViewProps) {
  const [copied, setCopied] = useState(false)

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(booking.bookingReference)
      setCopied(true)
      toast.success("Booking reference copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Couldn't copy — please copy manually")
    }
  }

  const confirmedAt = new Date(booking.confirmedAt).toLocaleString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <Card className="overflow-hidden border-accent/30 bg-gradient-to-br from-accent/10 via-card to-card shadow-luxe-lg">
      <CardContent className="px-6 py-10 text-center sm:px-10 sm:py-14">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent shadow-luxe">
          <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <PartyPopper className="h-3.5 w-3.5 text-accent" />
          Booking confirmed
        </div>

        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Bon voyage, {booking.profile.fullName.split(" ")[0]}.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          Your voucher <span className="font-mono text-foreground">{booking.voucher.id}</span>{" "}
          has been applied. A confirmation has been sent to{" "}
          <span className="font-medium text-foreground">{booking.profile.email}</span>.
        </p>

        <div className="mx-auto mt-8 max-w-md rounded-2xl border border-border bg-background/80 p-5 text-left">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Booking reference
              </div>
              <div className="mt-1 truncate font-mono text-lg font-semibold text-foreground">
                {booking.bookingReference}
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={copyReference}
              aria-label="Copy booking reference"
            >
              {copied ? (
                <CheckCircle2 className="h-4 w-4 text-accent" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span className="ml-1.5">{copied ? "Copied" : "Copy"}</span>
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            <span>Confirmed {confirmedAt}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={onStartOver}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <RotateCcw className="mr-1.5 h-4 w-4" />
            Start a new booking
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Our concierge team will reach out within 24 hours to finalize every detail.
        </p>
      </CardContent>
    </Card>
  )
}
