"use client"

import { useState } from "react"
import { AlertCircle, ArrowLeft, ArrowRight, Mail, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel, FieldDescription, FieldError } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { VoucherResultCard } from "./voucher-result-card"
import type { Voucher } from "@/lib/voucher-types"
import { lookupVoucher } from "@/services/voucher-api"

interface VoucherLookupProps {
  onBack: () => void
  onValidated: (voucher: Voucher, email: string) => void
}

export function VoucherLookup({ onBack, onValidated }: VoucherLookupProps) {
  const [voucherId, setVoucherId] = useState("")
  const [email, setEmail] = useState("")
  const [touched, setTouched] = useState<{ voucherId?: boolean; email?: boolean }>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [voucher, setVoucher] = useState<Voucher | null>(null)

  const voucherIdError =
    touched.voucherId && !voucherId.trim() ? "Voucher ID is required." : undefined
  const emailError =
    touched.email && !/^\S+@\S+\.\S+$/.test(email) ? "Enter a valid email." : undefined

  const canSubmit = voucherId.trim() && /^\S+@\S+\.\S+$/.test(email) && !loading

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched({ voucherId: true, email: true })
    if (!canSubmit) return

    setLoading(true)
    setError(null)
    setVoucher(null)
    try {
      const result = await lookupVoucher(voucherId, email)
      setVoucher(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-border/80 shadow-luxe">
      <CardHeader className="gap-2">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <Ticket className="h-3.5 w-3.5 text-accent" />
          Step 1 — Voucher Lookup
        </div>
        <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          Let&apos;s validate your voucher
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Enter your voucher ID and the email associated with your booking.
          Try <span className="font-mono text-foreground">AZR-2026-GOLD</span> with{" "}
          <span className="font-mono text-foreground">guest@azurevoyages.com</span>.
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            <Field data-invalid={voucherIdError ? "true" : undefined}>
              <FieldLabel htmlFor="voucherId">Voucher ID</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Ticket className="h-4 w-4" />
                </InputGroupAddon>
                <InputGroupInput
                  id="voucherId"
                  placeholder="AZR-2026-GOLD"
                  value={voucherId}
                  autoComplete="off"
                  onChange={(e) => setVoucherId(e.target.value.toUpperCase())}
                  onBlur={() => setTouched((t) => ({ ...t, voucherId: true }))}
                  aria-invalid={Boolean(voucherIdError)}
                  aria-describedby="voucherId-desc"
                  disabled={loading}
                />
              </InputGroup>
              {voucherIdError ? (
                <FieldError>{voucherIdError}</FieldError>
              ) : (
                <FieldDescription id="voucherId-desc">
                  Found in your reservation confirmation email.
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={emailError ? "true" : undefined}>
              <FieldLabel htmlFor="email">Email address</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Mail className="h-4 w-4" />
                </InputGroupAddon>
                <InputGroupInput
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  autoComplete="email"
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  aria-invalid={Boolean(emailError)}
                  disabled={loading}
                />
              </InputGroup>
              {emailError && <FieldError>{emailError}</FieldError>}
            </Field>
          </FieldGroup>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <p className="leading-relaxed">{error}</p>
            </div>
          )}

          {voucher && (
            <div className="mt-6">
              <VoucherResultCard voucher={voucher} />
            </div>
          )}

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="ghost"
              onClick={onBack}
              disabled={loading}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Back
            </Button>
            <div className="flex flex-col gap-2 sm:flex-row">
              {!voucher ? (
                <Button
                  type="submit"
                  size="lg"
                  disabled={!canSubmit}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {loading ? (
                    <>
                      <Spinner className="mr-1.5" />
                      Checking voucher…
                    </>
                  ) : (
                    <>Check Voucher</>
                  )}
                </Button>
              ) : (
                <Button
                  type="button"
                  size="lg"
                  onClick={() => onValidated(voucher, email)}
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Continue
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
