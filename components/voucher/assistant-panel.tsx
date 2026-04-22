"use client"

import { useEffect, useRef, useState } from "react"
import { AlertCircle, CheckCircle2, MessageCircle, Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { AssistantMessage } from "@/lib/voucher-types"
import { useIsMobile } from "@/hooks/use-mobile"

interface AssistantPanelProps {
  messages: AssistantMessage[]
}

export function AssistantPanel({ messages }: AssistantPanelProps) {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages])

  // Desktop: always shown in-place via parent grid
  if (!isMobile) {
    return (
      <aside
        className="sticky top-6 h-[calc(100vh-3rem)] max-h-[780px] overflow-hidden rounded-3xl border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-luxe-lg"
        aria-label="Concierge assistant"
      >
        <PanelInner messages={messages} scrollRef={scrollRef} />
      </aside>
    )
  }

  // Mobile: floating chat widget
  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        size="lg"
        className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-primary p-0 text-primary-foreground shadow-luxe-lg hover:bg-primary/90 lg:hidden"
        aria-label="Open concierge assistant"
      >
        <MessageCircle className="h-6 w-6" />
        <span
          className={cn(
            "absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-accent-foreground",
            messages.length === 0 && "hidden",
          )}
        >
          {messages.length}
        </span>
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-primary/40 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div
            className="mx-3 mb-3 flex h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-luxe-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <PanelInner messages={messages} scrollRef={scrollRef} onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  )
}

function PanelInner({
  messages,
  scrollRef,
  onClose,
}: {
  messages: AssistantMessage[]
  scrollRef: React.RefObject<HTMLDivElement | null>
  onClose?: () => void
}) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-sidebar-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="font-serif text-base font-semibold">Carnival Concierge</div>
            <div className="flex items-center gap-1.5 text-xs text-sidebar-foreground/70">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Online · Ready to assist
            </div>
          </div>
        </div>
        {onClose && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
            aria-label="Close concierge"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </header>

      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto px-5 py-5"
      >
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </div>

      <footer className="border-t border-sidebar-border px-5 py-3 text-[11px] text-sidebar-foreground/60">
        This assistant reflects system status only. Contact concierge for live help.
      </footer>
    </div>
  )
}

function MessageBubble({ message }: { message: AssistantMessage }) {
  const isAssistant = message.role === "assistant"
  const isSystem = message.role === "system"

  if (isSystem) {
    return (
      <div className="flex justify-center">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs",
            message.status === "pending" &&
              "border-sidebar-border bg-sidebar-accent text-sidebar-foreground/80",
            message.status === "done" &&
              "border-accent/30 bg-accent/10 text-sidebar-foreground",
            message.status === "error" &&
              "border-destructive/40 bg-destructive/10 text-destructive-foreground",
            !message.status && "border-sidebar-border bg-sidebar-accent text-sidebar-foreground/80",
          )}
        >
          {message.status === "pending" && <Spinner className="h-3 w-3" />}
          {message.status === "done" && <CheckCircle2 className="h-3 w-3 text-accent" />}
          {message.status === "error" && <AlertCircle className="h-3 w-3" />}
          <span>{message.text}</span>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex", isAssistant ? "justify-start" : "justify-end")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isAssistant
            ? "rounded-bl-sm bg-sidebar-accent text-sidebar-foreground"
            : "rounded-br-sm bg-accent text-accent-foreground",
        )}
      >
        {message.text}
      </div>
    </div>
  )
}
