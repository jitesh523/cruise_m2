"use client"

import { toast } from "sonner"
import { useVoucherFlow } from "@/hooks/use-voucher-flow"
import {
  confirmBooking,
  fetchSavedProfile,
  savePassengerProfile,
  updatePassengerProfile,
} from "@/services/voucher-api"
import type { PassengerProfile, Voucher } from "@/lib/voucher-types"
import { useEffect, useState } from "react"
import { BrandMark } from "./brand-mark"
import { StepProgress } from "./step-progress"
import { HeroSection } from "./hero-section"
import { VoucherLookup } from "./voucher-lookup"
import { SavedProfileCard } from "./saved-profile-card"
import { PassengerForm } from "./passenger-form"
import { ConfirmationView } from "./confirmation-view"
import { SuccessView } from "./success-view"
import { AssistantPanel } from "./assistant-panel"

export function VoucherApp() {
  const {
    state,
    goTo,
    setVoucher,
    setSavedProfile,
    setProfile,
    setBooking,
    pushMessage,
    updateMessage,
    reset,
  } = useVoucherFlow()

  const [profileLoading, setProfileLoading] = useState(false)
  const [savingProfile, setSavingProfile] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [lookupEmail, setLookupEmail] = useState<string>("")

  // When voucher is validated, fetch saved profile and move to profile step
  async function handleVoucherValidated(voucher: Voucher, email: string) {
    setVoucher(voucher)
    setLookupEmail(email)
    pushMessage({
      role: "assistant",
      text: `Your ${voucher.tier} voucher is valid. Let me see if we have your details on file.`,
      status: "done",
    })

    goTo("profile")
    setProfileLoading(true)
    const pendingId = pushMessage({
      role: "system",
      text: "Fetching saved passenger details…",
      status: "pending",
    })

    try {
      const saved = await fetchSavedProfile(email)
      setSavedProfile(saved)
      if (saved) {
        updateMessage(pendingId, {
          text: `Found a saved profile for ${saved.fullName}.`,
          status: "done",
        })
      } else {
        updateMessage(pendingId, {
          text: "No saved profile found — we'll start fresh.",
          status: "done",
        })
        // Skip saved-profile step entirely
        goTo("details")
      }
    } catch {
      updateMessage(pendingId, {
        text: "Couldn't fetch saved details. You can enter them manually.",
        status: "error",
      })
      goTo("details")
    } finally {
      setProfileLoading(false)
    }
  }

  function handleReuseSaved() {
    if (!state.savedProfile) return
    setProfile(state.savedProfile)
    pushMessage({
      role: "system",
      text: "Reusing saved passenger details.",
      status: "done",
    })
    goTo("confirmation")
  }

  function handleEditSaved() {
    setProfile(state.savedProfile)
    goTo("details")
  }

  function handleStartFresh() {
    setProfile(null)
    goTo("details")
  }

  async function handleDetailsSubmit(profile: PassengerProfile) {
    setSavingProfile(true)
    const hadSaved = Boolean(state.savedProfile)
    const msgId = pushMessage({
      role: "system",
      text: hadSaved ? "Updating your profile…" : "Saving passenger details…",
      status: "pending",
    })
    try {
      const saved = hadSaved
        ? await updatePassengerProfile(profile)
        : await savePassengerProfile(profile)
      setProfile(saved)
      setSavedProfile(saved)
      updateMessage(msgId, {
        text: hadSaved ? "Profile updated." : "Passenger details saved.",
        status: "done",
      })
      toast.success(hadSaved ? "Profile updated" : "Details saved")
      goTo("confirmation")
    } catch (err) {
      updateMessage(msgId, {
        text: "We couldn't save your details. Please try again.",
        status: "error",
      })
      toast.error(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setSavingProfile(false)
    }
  }

  async function handleConfirm() {
    if (!state.voucher || !state.profile) return
    setConfirming(true)
    const msgId = pushMessage({
      role: "system",
      text: "Confirming your booking…",
      status: "pending",
    })
    try {
      const booking = await confirmBooking(state.voucher, state.profile)
      setBooking(booking)
      updateMessage(msgId, {
        text: `Booking confirmed · Ref ${booking.bookingReference}`,
        status: "done",
      })
      pushMessage({
        role: "assistant",
        text: `You're all set, ${booking.profile.fullName.split(" ")[0]}. I've emailed your confirmation and our concierge will be in touch soon. Bon voyage!`,
        status: "done",
      })
      toast.success("Booking confirmed")
      goTo("success")
    } catch (err) {
      updateMessage(msgId, {
        text: "Booking failed. Please try again.",
        status: "error",
      })
      toast.error(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setConfirming(false)
    }
  }

  // Announce step-level intro messages
  useEffect(() => {
    if (state.step === "voucher" && state.messages.length === 1) {
      pushMessage({
        role: "assistant",
        text: "Enter your voucher ID and booking email, and I'll validate it right away.",
        status: "done",
      })
    }
    // Only on mount-ish transitions we intentionally skip
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.step])

  return (
    <div className="relative min-h-screen bg-background">
      {/* Soft ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-accent/10 via-background to-background"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-6 flex items-center justify-between sm:mb-8">
          <BrandMark />
          <div className="hidden text-xs text-muted-foreground sm:flex sm:items-center sm:gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Concierge booking experience
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
          <main className="min-w-0 space-y-6">
            {state.step !== "welcome" && state.step !== "success" && (
              <StepProgress currentStep={state.step} />
            )}

            {state.step === "welcome" && (
              <HeroSection onStart={() => goTo("voucher")} />
            )}

            {state.step === "voucher" && (
              <VoucherLookup
                onBack={() => goTo("welcome")}
                onValidated={handleVoucherValidated}
              />
            )}

            {state.step === "profile" && (
              <SavedProfileCard
                loading={profileLoading}
                profile={state.savedProfile}
                onReuse={handleReuseSaved}
                onEdit={handleEditSaved}
                onStartFresh={handleStartFresh}
              />
            )}

            {state.step === "details" && (
              <PassengerForm
                initial={state.profile ?? state.savedProfile}
                prefilledEmail={lookupEmail}
                hasSavedProfile={Boolean(state.savedProfile)}
                submitting={savingProfile}
                onBack={() =>
                  goTo(state.savedProfile ? "profile" : "voucher")
                }
                onSubmit={handleDetailsSubmit}
              />
            )}

            {state.step === "confirmation" && state.voucher && state.profile && (
              <ConfirmationView
                voucher={state.voucher}
                profile={state.profile}
                submitting={confirming}
                onBack={() => goTo("details")}
                onEdit={() => goTo("details")}
                onConfirm={handleConfirm}
              />
            )}

            {state.step === "success" && state.booking && (
              <SuccessView booking={state.booking} onStartOver={reset} />
            )}
          </main>

          <div className="lg:block">
            <AssistantPanel messages={state.messages} />
          </div>
        </div>

        <footer className="mt-10 border-t border-border pt-6 pb-2 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Carnival Cruise · Cruise vouchers redeemable through concierge only.
        </footer>
      </div>
    </div>
  )
}
