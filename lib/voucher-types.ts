export type VoucherStatus = "valid" | "redeemed" | "expired" | "invalid"

export interface Voucher {
  id: string
  status: VoucherStatus
  offerTitle: string
  offerDescription: string
  valueUsd: number
  expiresOn: string
  tier: "Classic" | "Premium" | "Signature"
}

export interface PassengerProfile {
  fullName: string
  email: string
  phone: string
  departureCity: string
  destination: string
  departureDate: string
  returnDate: string
  passengerCount: number
  cabinType: CabinType
}

export type CabinType = "interior" | "ocean-view" | "balcony" | "suite"

export interface BookingConfirmation {
  bookingReference: string
  confirmedAt: string
  voucher: Voucher
  profile: PassengerProfile
}

export type FlowStep = "welcome" | "voucher" | "profile" | "details" | "confirmation" | "success"

export interface AssistantMessage {
  id: string
  role: "system" | "assistant" | "user"
  text: string
  status?: "pending" | "done" | "error"
  timestamp: number
}
