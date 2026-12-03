/* eslint-disable jsx-a11y/aria-proptypes */
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ChevronDown, ChevronRight, X } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { regionPath, useRegion, type Region } from "@/components/region"

// heading: a group title inside a section (e.g. Wallet Tokens), shown highlighted;
// sub: an item of the group above it, shown indented under it.
export type DocsItem = { label: string; id: string; region?: Region; heading?: boolean; sub?: boolean }

export const DOCS_SECTIONS: { title: string; path: string; items: DocsItem[] }[] = [
  {
    title: "Getting Started",
    path: "/docs/getting-started",
    items: [
      { label: "Basic Requirements", id: "basic-requirements" },
      { label: "Authentication & TLS", id: "authentication-tls" },
      { label: "Go Signing Example", id: "go-signing-example" },
    ],
  },
  {
    title: "Quick Start",
    path: "/docs/quick-start",
    items: [
      { label: "Issue a Card", id: "issue-a-card" },
      { label: "Order a Physical Card", id: "order-a-physical-card", region: "eu" },
      { label: "Tokenize a Card", id: "tokenize-a-card", region: "eu" },
    ],
  },
  {
    title: "Accounts",
    path: "/docs/accounts",
    items: [
      { label: "Get Accounts by Currency", id: "get-accounts-by-currency", region: "eu" },
      { label: "Get Bank Accounts", id: "get-bank-accounts" },
      { label: "Create Account", id: "create-account" },
      { label: "Get Ledger Accounts", id: "get-ledger-accounts" },
      { label: "Get Account by ID", id: "get-account-by-id" },
      { label: "Transfer Money", id: "transfer-money" },
      { label: "Transfer with Note", id: "transfer-with-note" },
      { label: "Rename Account", id: "rename-account" },
      { label: "Decline Account", id: "decline-account", region: "eu" },
      { label: "Get Decline Account", id: "get-decline-account", region: "eu" },
      { label: "Get Decline Account Entries", id: "get-decline-account-entries", region: "eu" },
      { label: "Get Decline Rate", id: "get-decline-rate", region: "eu" },
    ],
  },
  {
    title: "Cards",
    path: "/docs/cards",
    items: [
      { label: "Card Status Overview", id: "card-status-overview" },
      { label: "Create Card", id: "create-card" },
      { label: "Get Card", id: "get-card" },
      { label: "Get All Cards", id: "get-all-cards" },
      { label: "Get Account Cards", id: "get-account-cards" },
      { label: "Get Card Details", id: "get-card-details" },
      { label: "Get Card Frame", id: "get-card-frame" },
      { label: "Lock Card", id: "lock-card" },
      { label: "Unlock Card", id: "unlock-card" },
      { label: "Terminate Card", id: "terminate-card" },
      { label: "How Card Limits Work", id: "card-limits", region: "eu" },
      { label: "Set Limit", id: "set-limit" },
      { label: "Add Cardholder", id: "add-cardholder", region: "eu" },
      { label: "Get Cardholder", id: "get-cardholder", region: "eu" },
      { label: "Get Team Cardholders", id: "get-team-cardholders" },
      { label: "Wallet Tokens", id: "wallet-tokens", region: "eu", heading: true },
      { label: "Get Card Tokens", id: "get-card-tokens", region: "eu", sub: true },
      { label: "Get Card Token", id: "get-card-token", region: "eu", sub: true },
      { label: "Suspend Card Token", id: "suspend-card-token", region: "eu", sub: true },
      { label: "Resume Card Token", id: "resume-card-token", region: "eu", sub: true },
      { label: "Delete Card Token", id: "delete-card-token", region: "eu", sub: true },
    ],
  },
  {
    title: "Transactions",
    path: "/docs/transactions",
    items: [
      { label: "Get Card Transactions", id: "get-card-transactions" },
      { label: "Get Transactions", id: "get-transactions" },
      { label: "Get Master Transactions", id: "get-master-transactions" },
      { label: "Get Transaction Details", id: "get-transaction-details" },
      { label: "Add Note to Transaction", id: "add-note-to-tx" },
    ],
  },
  {
    title: "Webhooks",
    path: "/docs/webhooks",
    items: [
      { label: "Verifying Signatures", id: "verify-signature" },
      { label: "Delivery", id: "webhook-delivery" },
      { label: "Card Lifecycle Events", id: "eu-card-lifecycle", region: "eu" },
      { label: "Card Created", id: "card-created" },
      { label: "Card Blocked", id: "card-blocked" },
      { label: "Card Unblocked", id: "card-unblocked" },
      { label: "Card Terminated", id: "card-terminated" },
      { label: "Card Authorization", id: "card-authorization" },
      { label: "Card Settlement", id: "card-settlement" },
      { label: "Authorization Expired", id: "authorization-expired", region: "eu" },
      { label: "Card OTP", id: "card-otp", region: "eu" },
      { label: "Card OTP Failed", id: "card-otp-failed", region: "eu" },
      { label: "Card Token", id: "card-token", region: "eu" },
      { label: "Card Delivery", id: "card-delivery", region: "eu" },
      { label: "Card Decline", id: "card-decline" },
      { label: "Card Reversal", id: "card-reversal" },
      { label: "Card Refund", id: "card-refund" },
      { label: "Internal Transfer", id: "internal-transfer", region: "eu" },
      { label: "Decline Fee Events", id: "decline-fee-events", region: "eu" },
      { label: "Decline Fee Charged", id: "decline-fee-charged", region: "eu" },
      { label: "Billed Status Changed", id: "billed-status-changed", region: "eu" },
      { label: "Decline Account Top-Up", id: "decline-account-top-up", region: "eu" },
      { label: "Decline Account Adjustment", id: "decline-account-adjustment", region: "eu" },
      { label: "Chargeback Events", id: "chargeback-events", region: "eu" },
      { label: "Chargeback Adjustment", id: "chargeback-adjustment", region: "eu" },
      { label: "Chargeback Fee Charged", id: "chargeback-fee-charged", region: "eu" },
      { label: "Account Funded", id: "account-funded", region: "us" },
      { label: "Account Withdrawn", id: "account-withdrawn", region: "us" },
      { label: "Balance Adjusted", id: "balance-adjusted", region: "us" },
      { label: "Budget Transfer Failed", id: "budget-transfer-failed", region: "us" },
      { label: "Account Provisioned", id: "account-provisioned", region: "us" },
      { label: "Account Created", id: "account-created", region: "us" },
    ],
  },
  {
    title: "Versioning",
    path: "/docs/versioning",
    items: [
      { label: "Release Notes", id: "release-notes" },
      { label: "2026-11-27 (EU)", id: "2026-11-27", region: "eu" },
      { label: "2026-11-26 (EU)", id: "2026-11-26", region: "eu" },
      { label: "2026-11-18 (EU)", id: "2026-11-18", region: "eu" },
      { label: "2026-11-16 (EU)", id: "2026-11-16", region: "eu" },
      { label: "2026-11-04 (US)", id: "2026-11-04", region: "us" },
      { label: "2026-10-19 (US)", id: "2026-10-19", region: "us" },
      { label: "2026-09-03", id: "2026-09-03", region: "us" },
      { label: "2026-08-13", id: "2026-08-13" },
      { label: "2026-06-25", id: "2026-06-25" },
    ],
  },
]

function SidebarNav({
  pathname,
  expanded,
  toggle,
  onLinkClick,
}: {
  pathname: string
  expanded: Record<string, boolean>
  toggle: (title: string) => void
  onLinkClick?: () => void
}) {
  const region = useRegion()
  const isActive = (sectionPath: string) =>
    pathname === sectionPath || pathname.startsWith(sectionPath + "/")

  return (
    <>
      <div className="px-4 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground tracking-wide">API Reference</span>
          <span className="inline-flex items-center rounded border border-border bg-muted px-1.5 py-0.5 text-xs font-mono text-muted-foreground">
            v1
          </span>
        </div>
      </div>

      <nav className="px-3 py-4 space-y-1">
        {DOCS_SECTIONS.map((section) => {
          const sectionPath = regionPath(region, section.path)
          const active = isActive(sectionPath)
          const open = expanded[section.title]
          // A section that fits on one screen has no anchors: render it as a plain link.
          if (section.items.length === 0) {
            return (
              <Link
                key={section.title}
                href={sectionPath}
                onClick={onLinkClick}
                className={`flex w-full items-center rounded-md px-2 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {section.title}
              </Link>
            )
          }
          return (
            <div key={section.title}>
              <button
                type="button"
                className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-expanded={open}
                onClick={() => toggle(section.title)}
              >
                {section.title}
                {open ? (
                  <ChevronDown className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
              </button>
              {open && (
                <ul className="mt-1 mb-2">
                  {section.items.filter((item) => !item.region || item.region === region).map((item) => {
                    const tone = active
                      ? "text-foreground hover:bg-muted"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    // A group heading stands out from the links around it; its items
                    // hang off a rule beneath it.
                    const shape = item.heading
                      ? "mt-3 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-muted"
                      : item.sub
                        ? `ml-3 border-l border-border pl-3 py-1.5 text-sm ${tone}`
                        : `px-2 py-1.5 text-sm ${tone}`
                    return (
                      <li key={item.id}>
                        <Link
                          href={`${sectionPath}#${item.id}`}
                          onClick={onLinkClick}
                          className={`flex items-center rounded-md transition-colors ${shape}`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}
      </nav>
    </>
  )
}

export function DocsSidebar({ mobileOpen, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(DOCS_SECTIONS.map((s) => [s.title, true]))
  )

  const toggle = (title: string) =>
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }))

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border lg:block sticky top-14 h-[calc(100vh-3.5rem)] self-start">
        <ScrollArea className="h-full">
          <SidebarNav
            pathname={pathname}
                        expanded={expanded}
            toggle={toggle}
          />
        </ScrollArea>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          {/* Panel */}
          <aside className="absolute left-0 top-0 h-full w-72 bg-background border-r border-border shadow-lg flex flex-col">
            <div className="flex items-center justify-between px-4 h-14 border-b border-border shrink-0">
              <span className="text-sm font-semibold">Navigation</span>
              <button
                type="button"
                aria-label="Close navigation"
                className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarNav
                pathname={pathname}
                                expanded={expanded}
                toggle={toggle}
                onLinkClick={onClose}
              />
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
