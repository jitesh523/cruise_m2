"use client"

import Image from "next/image"
import { ArrowRight, ShieldCheck, Sparkles, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BrandMark } from "./brand-mark"

interface HeroSectionProps {
  onStart: () => void
}

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-primary/10 bg-primary text-primary-foreground shadow-luxe-lg">
      <div className="absolute inset-0">
        <Image
          src="/images/cruise-hero.jpg"
          alt="Luxury cruise ship at sunset"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-primary/40"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 grid gap-10 p-8 sm:p-12 lg:grid-cols-5 lg:p-16">
        <div className="lg:col-span-3">
          <BrandMark tone="light" />

          <div className="mt-10 flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/90 w-fit backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Private Voucher Redemption</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Your next voyage begins with a single code.
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Redeem your Carnival cruise voucher in minutes. Review your personalized offer,
            confirm passenger details, and set sail — all with concierge-level care.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              onClick={onStart}
              className="group h-12 bg-accent px-6 text-accent-foreground hover:bg-accent/90"
            >
              Start Redemption
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/75">
              <ShieldCheck className="h-4 w-4" />
              <span>Secure · Takes under 2 minutes</span>
            </div>
          </div>
        </div>

        <div className="hidden lg:col-span-2 lg:flex lg:items-end lg:justify-end">
          <div className="w-full max-w-sm rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-6 backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <Ticket className="h-4 w-4 text-accent" />
              <span className="font-medium uppercase tracking-[0.14em] text-xs">How it works</span>
            </div>
            <ol className="mt-5 space-y-4">
              {[
                { n: 1, t: "Validate your voucher", d: "Enter your voucher ID and booking email." },
                { n: 2, t: "Personalize the voyage", d: "Share passenger and cabin preferences." },
                { n: 3, t: "Confirm & set sail", d: "Review and confirm — we'll handle the rest." },
              ].map((item) => (
                <li key={item.n} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground">
                    {item.n}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{item.t}</p>
                    <p className="text-xs text-primary-foreground/70">{item.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
