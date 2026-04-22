"use client"

import { useCallback, useRef, useState } from "react"
import type {
  AssistantMessage,
  BookingConfirmation,
  FlowStep,
  PassengerProfile,
  Voucher,
} from "@/lib/voucher-types"

export interface VoucherFlowState {
  step: FlowStep
  voucher: Voucher | null
  savedProfile: PassengerProfile | null
  profile: PassengerProfile | null
  booking: BookingConfirmation | null
  messages: AssistantMessage[]
}

const INITIAL_STATE: VoucherFlowState = {
  step: "welcome",
  voucher: null,
  savedProfile: null,
  profile: null,
  booking: null,
  messages: [
    {
      id: "msg-init",
      role: "assistant",
      text: "Welcome aboard. I'm your Carnival Concierge — I'll help you redeem your voucher and plan your voyage.",
      status: "done",
      timestamp: Date.now(),
    },
  ],
}

export function useVoucherFlow() {
  const [state, setState] = useState<VoucherFlowState>(INITIAL_STATE)
  const idRef = useRef(0)

  const nextId = () => {
    idRef.current += 1
    return `msg-${idRef.current}-${Date.now()}`
  }

  const pushMessage = useCallback(
    (msg: Omit<AssistantMessage, "id" | "timestamp">) => {
      const id = nextId()
      setState((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          { id, timestamp: Date.now(), ...msg },
        ],
      }))
      return id
    },
    [],
  )

  const updateMessage = useCallback((id: string, patch: Partial<AssistantMessage>) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }))
  }, [])

  const goTo = useCallback((step: FlowStep) => {
    setState((prev) => ({ ...prev, step }))
  }, [])

  const setVoucher = useCallback((voucher: Voucher | null) => {
    setState((prev) => ({ ...prev, voucher }))
  }, [])

  const setSavedProfile = useCallback((savedProfile: PassengerProfile | null) => {
    setState((prev) => ({ ...prev, savedProfile }))
  }, [])

  const setProfile = useCallback((profile: PassengerProfile | null) => {
    setState((prev) => ({ ...prev, profile }))
  }, [])

  const setBooking = useCallback((booking: BookingConfirmation | null) => {
    setState((prev) => ({ ...prev, booking }))
  }, [])

  const reset = useCallback(() => {
    idRef.current = 0
    setState({
      ...INITIAL_STATE,
      messages: [
        {
          id: "msg-reset",
          role: "assistant",
          text: "Ready when you are. Let's plan another voyage.",
          status: "done",
          timestamp: Date.now(),
        },
      ],
    })
  }, [])

  return {
    state,
    goTo,
    setVoucher,
    setSavedProfile,
    setProfile,
    setBooking,
    pushMessage,
    updateMessage,
    reset,
  }
}
