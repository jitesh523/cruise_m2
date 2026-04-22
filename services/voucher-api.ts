import type { BookingConfirmation, PassengerProfile, Voucher } from "@/lib/voucher-types"

// Mock delay helper
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms))

// --- Mock data ---

const MOCK_VOUCHERS: Record<string, Voucher> = {
  "AZR-2026-GOLD": {
    id: "AZR-2026-GOLD",
    status: "valid",
    offerTitle: "Mediterranean Signature Voyage",
    offerDescription: "7-night voyage credit valid on any Signature-class sailing in 2026.",
    valueUsd: 2400,
    expiresOn: "2026-12-31",
    tier: "Signature",
  },
  "AZR-2026-SILVER": {
    id: "AZR-2026-SILVER",
    status: "valid",
    offerTitle: "Caribbean Premium Escape",
    offerDescription: "5-night Caribbean cruise credit with complimentary dining upgrade.",
    valueUsd: 1200,
    expiresOn: "2026-10-15",
    tier: "Premium",
  },
  "AZR-2025-OLD": {
    id: "AZR-2025-OLD",
    status: "expired",
    offerTitle: "Classic Coastal Getaway",
    offerDescription: "3-night classic sailing credit.",
    valueUsd: 600,
    expiresOn: "2025-06-01",
    tier: "Classic",
  },
}

const MOCK_SAVED_PROFILES: Record<string, PassengerProfile> = {
  "guest@azurevoyages.com": {
    fullName: "Amelia Harrington",
    email: "guest@azurevoyages.com",
    phone: "+1 (415) 555-0142",
    departureCity: "Miami, FL",
    destination: "Mediterranean",
    departureDate: "2026-07-12",
    returnDate: "2026-07-19",
    passengerCount: 2,
    cabinType: "balcony",
  },
}

// --- API surface (mocked; replace with real fetch calls later) ---

export async function lookupVoucher(voucherId: string, email: string): Promise<Voucher> {
  await delay(1100)
  if (!voucherId.trim() || !email.trim()) {
    throw new Error("Voucher ID and email are required.")
  }
  const voucher = MOCK_VOUCHERS[voucherId.toUpperCase().trim()]
  if (!voucher) {
    throw new Error("We couldn't find a voucher matching that ID. Please check and try again.")
  }
  if (voucher.status === "expired") {
    throw new Error("This voucher has expired. Please contact concierge for assistance.")
  }
  return voucher
}

export async function fetchSavedProfile(email: string): Promise<PassengerProfile | null> {
  await delay(900)
  return MOCK_SAVED_PROFILES[email.toLowerCase().trim()] ?? null
}

export async function savePassengerProfile(profile: PassengerProfile): Promise<PassengerProfile> {
  await delay(700)
  MOCK_SAVED_PROFILES[profile.email.toLowerCase()] = profile
  return profile
}

export async function updatePassengerProfile(profile: PassengerProfile): Promise<PassengerProfile> {
  await delay(600)
  MOCK_SAVED_PROFILES[profile.email.toLowerCase()] = profile
  return profile
}

export async function confirmBooking(
  voucher: Voucher,
  profile: PassengerProfile,
): Promise<BookingConfirmation> {
  await delay(1400)
  const reference = `AZ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
  return {
    bookingReference: reference,
    confirmedAt: new Date().toISOString(),
    voucher,
    profile,
  }
}
