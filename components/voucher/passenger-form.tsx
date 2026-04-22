"use client"

import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Phone,
  PlaneTakeoff,
  User,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import type { CabinType, PassengerProfile } from "@/lib/voucher-types"

interface PassengerFormProps {
  initial: PassengerProfile | null
  prefilledEmail?: string
  hasSavedProfile?: boolean
  onBack: () => void
  onSubmit: (profile: PassengerProfile) => Promise<void> | void
  submitting?: boolean
}

const DEFAULT_PROFILE: PassengerProfile = {
  fullName: "",
  email: "",
  phone: "",
  departureCity: "",
  destination: "",
  departureDate: "",
  returnDate: "",
  passengerCount: 2,
  cabinType: "balcony",
}

const CABIN_OPTIONS: Array<{ value: CabinType; label: string; hint: string }> = [
  { value: "interior", label: "Interior Stateroom", hint: "Cozy & efficient" },
  { value: "ocean-view", label: "Ocean View", hint: "Window to the sea" },
  { value: "balcony", label: "Balcony Suite", hint: "Private balcony" },
  { value: "suite", label: "Signature Suite", hint: "Top-tier experience" },
]

export function PassengerForm({
  initial,
  prefilledEmail,
  hasSavedProfile,
  onBack,
  onSubmit,
  submitting,
}: PassengerFormProps) {
  const [profile, setProfile] = useState<PassengerProfile>(() => ({
    ...DEFAULT_PROFILE,
    ...(initial ?? {}),
    email: initial?.email || prefilledEmail || "",
  }))
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const errors: Partial<Record<keyof PassengerProfile, string>> = {}
  if (!profile.fullName.trim()) errors.fullName = "Full name is required."
  if (!/^\S+@\S+\.\S+$/.test(profile.email)) errors.email = "Enter a valid email."
  if (!profile.phone.trim()) errors.phone = "Phone is required."
  if (!profile.departureCity.trim()) errors.departureCity = "Departure city is required."
  if (!profile.destination.trim()) errors.destination = "Destination is required."
  if (!profile.departureDate) errors.departureDate = "Select a departure date."
  if (!profile.returnDate) errors.returnDate = "Select a return date."
  if (
    profile.departureDate &&
    profile.returnDate &&
    new Date(profile.returnDate) <= new Date(profile.departureDate)
  ) {
    errors.returnDate = "Return date must be after departure."
  }
  if (profile.passengerCount < 1 || profile.passengerCount > 8) {
    errors.passengerCount = "1–8 passengers allowed."
  }

  const isValid = Object.keys(errors).length === 0

  function bind<K extends keyof PassengerProfile>(key: K) {
    return {
      value: profile[key] as PassengerProfile[K],
      onChange: (v: PassengerProfile[K]) =>
        setProfile((p) => ({ ...p, [key]: v })),
      onBlur: () => setTouched((t) => ({ ...t, [key]: true })),
      error: touched[key] ? errors[key] : undefined,
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const allKeys = Object.keys(DEFAULT_PROFILE) as (keyof PassengerProfile)[]
    setTouched(Object.fromEntries(allKeys.map((k) => [k, true])))
    if (!isValid) return
    await onSubmit(profile)
  }

  return (
    <Card className="border-border/80 shadow-luxe">
      <CardHeader className="gap-2">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <User className="h-3.5 w-3.5 text-accent" />
          Step 2 — Passenger Details
        </div>
        <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          {hasSavedProfile ? "Review & update your details" : "Tell us about your voyage"}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {hasSavedProfile
            ? "These details are pre-filled from your profile — edit anything that needs to change."
            : "Share passenger and trip information so we can prepare the perfect itinerary."}
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <Field data-invalid={bind("fullName").error ? "true" : undefined}>
                <FieldLabel htmlFor="fullName">Full name</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <User className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="fullName"
                    placeholder="Amelia Harrington"
                    value={bind("fullName").value}
                    onChange={(e) => bind("fullName").onChange(e.target.value)}
                    onBlur={bind("fullName").onBlur}
                    aria-invalid={Boolean(bind("fullName").error)}
                  />
                </InputGroup>
                {bind("fullName").error && (
                  <FieldError>{bind("fullName").error}</FieldError>
                )}
              </Field>

              <Field data-invalid={bind("email").error ? "true" : undefined}>
                <FieldLabel htmlFor="passEmail">Email</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="passEmail"
                    type="email"
                    placeholder="you@example.com"
                    value={bind("email").value}
                    onChange={(e) => bind("email").onChange(e.target.value)}
                    onBlur={bind("email").onBlur}
                    aria-invalid={Boolean(bind("email").error)}
                  />
                </InputGroup>
                {bind("email").error && <FieldError>{bind("email").error}</FieldError>}
              </Field>

              <Field data-invalid={bind("phone").error ? "true" : undefined}>
                <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <Phone className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="phone"
                    type="tel"
                    placeholder="+1 (415) 555-0142"
                    value={bind("phone").value}
                    onChange={(e) => bind("phone").onChange(e.target.value)}
                    onBlur={bind("phone").onBlur}
                    aria-invalid={Boolean(bind("phone").error)}
                  />
                </InputGroup>
                {bind("phone").error && <FieldError>{bind("phone").error}</FieldError>}
              </Field>

              <Field data-invalid={bind("passengerCount").error ? "true" : undefined}>
                <FieldLabel htmlFor="passengerCount">Passenger count</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <Users className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="passengerCount"
                    type="number"
                    min={1}
                    max={8}
                    value={String(bind("passengerCount").value)}
                    onChange={(e) =>
                      bind("passengerCount").onChange(
                        Number.parseInt(e.target.value || "0", 10),
                      )
                    }
                    onBlur={bind("passengerCount").onBlur}
                    aria-invalid={Boolean(bind("passengerCount").error)}
                  />
                </InputGroup>
                {bind("passengerCount").error ? (
                  <FieldError>{bind("passengerCount").error}</FieldError>
                ) : (
                  <FieldDescription>Up to 8 guests per booking.</FieldDescription>
                )}
              </Field>

              <Field data-invalid={bind("departureCity").error ? "true" : undefined}>
                <FieldLabel htmlFor="departureCity">Departure city</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <PlaneTakeoff className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="departureCity"
                    placeholder="Miami, FL"
                    value={bind("departureCity").value}
                    onChange={(e) => bind("departureCity").onChange(e.target.value)}
                    onBlur={bind("departureCity").onBlur}
                    aria-invalid={Boolean(bind("departureCity").error)}
                  />
                </InputGroup>
                {bind("departureCity").error && (
                  <FieldError>{bind("departureCity").error}</FieldError>
                )}
              </Field>

              <Field data-invalid={bind("destination").error ? "true" : undefined}>
                <FieldLabel htmlFor="destination">Destination</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MapPin className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="destination"
                    placeholder="Mediterranean"
                    value={bind("destination").value}
                    onChange={(e) => bind("destination").onChange(e.target.value)}
                    onBlur={bind("destination").onBlur}
                    aria-invalid={Boolean(bind("destination").error)}
                  />
                </InputGroup>
                {bind("destination").error && (
                  <FieldError>{bind("destination").error}</FieldError>
                )}
              </Field>

              <Field data-invalid={bind("departureDate").error ? "true" : undefined}>
                <FieldLabel htmlFor="departureDate">Departure date</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <CalendarDays className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="departureDate"
                    type="date"
                    value={bind("departureDate").value}
                    onChange={(e) => bind("departureDate").onChange(e.target.value)}
                    onBlur={bind("departureDate").onBlur}
                    aria-invalid={Boolean(bind("departureDate").error)}
                  />
                </InputGroup>
                {bind("departureDate").error && (
                  <FieldError>{bind("departureDate").error}</FieldError>
                )}
              </Field>

              <Field data-invalid={bind("returnDate").error ? "true" : undefined}>
                <FieldLabel htmlFor="returnDate">Return date</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <CalendarDays className="h-4 w-4" />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="returnDate"
                    type="date"
                    value={bind("returnDate").value}
                    onChange={(e) => bind("returnDate").onChange(e.target.value)}
                    onBlur={bind("returnDate").onBlur}
                    aria-invalid={Boolean(bind("returnDate").error)}
                  />
                </InputGroup>
                {bind("returnDate").error && (
                  <FieldError>{bind("returnDate").error}</FieldError>
                )}
              </Field>

              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="cabinType">Cabin type</FieldLabel>
                <Select
                  value={profile.cabinType}
                  onValueChange={(v) =>
                    setProfile((p) => ({ ...p, cabinType: v as CabinType }))
                  }
                >
                  <SelectTrigger id="cabinType" className="h-10 w-full">
                    <SelectValue placeholder="Choose cabin type" />
                  </SelectTrigger>
                  <SelectContent>
                    {CABIN_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <div className="flex flex-col">
                          <span className="font-medium">{opt.label}</span>
                          <span className="text-xs text-muted-foreground">{opt.hint}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldDescription>
                  You can upgrade your cabin selection at checkout with your cruise concierge.
                </FieldDescription>
              </Field>
            </div>
          </FieldGroup>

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
            <Button
              type="submit"
              size="lg"
              disabled={submitting || !isValid}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {submitting ? (
                <>
                  <Spinner className="mr-1.5" />
                  Saving details…
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
