import type { Metadata } from "next"
import { Separator } from "@/components/ui/separator"
import { RegionLink, RegionOnly } from "@/components/region"
import { PageNav } from "@/components/page-nav"

export const metadata: Metadata = {
  title: "Versioning — Spendbase API",
}

export default function VersioningPage() {
  return (
    <main className="flex-1 min-w-0 py-12 px-6 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <div id="release-notes" className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Cards API - Changelog</h1>
        </div>

        <RegionOnly region="eu">
          <div id="2026-11-27" />
          <section id="eu-physical-cards" className="space-y-4">
            <h2 className="text-2xl font-semibold">EU only: Physical cards</h2>
            <p className="text-muted-foreground">Version date: 2026-11-27</p>
            <p className="text-muted-foreground leading-relaxed">
              These changes apply to EU accounts only. The US Cards API and US webhooks are not affected.
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Cards</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <RegionLink href="/docs/cards#create-card">Create card</RegionLink> orders a physical card with{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">cardType</code> <code className="bg-muted px-1 py-0.5 rounded">PHYSICAL</code> and a <code className="bg-muted px-1 py-0.5 rounded">delivery</code> address. Only the exact upper-case value <code className="bg-muted px-1 py-0.5 rounded">PHYSICAL</code> orders a physical
                    card; any other value still issues a virtual card. The physical card issuing fee is reserved at
                    order and charged when the card is created.
                  </li>
                  <li>
                    New <code className="bg-muted px-1 py-0.5 rounded">errorCode</code> values on Create card: <code className="bg-muted px-1 py-0.5 rounded">DELIVERY_REQUIRED</code>, <code className="bg-muted px-1 py-0.5 rounded">DELIVERY_ADDRESS_INVALID</code>, <code className="bg-muted px-1 py-0.5 rounded">PHYSICAL_CARDS_NOT_ENABLED</code> and <code className="bg-muted px-1 py-0.5 rounded">PHYSICAL_CARD_LIMIT_REACHED</code>.{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">INSUFFICIENT_FUNDS_FOR_ISSUING_FEE</code> now also covers the physical card fee.
                  </li>
                  <li>
                    <RegionLink href="/docs/cards#cancel-physical-order">Cancelling a physical card order</RegionLink>{" "}
                    with Terminate card: the fee is released only while the card is not yet created at the issuing
                    bank.
                  </li>
                  <li>
                    The <RegionLink href="/docs/cards#get-card">card object</RegionLink> always carries <code className="bg-muted px-1 py-0.5 rounded">cardType</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">deliveryStatus</code> (<code className="bg-muted px-1 py-0.5 rounded">null</code> on virtual cards) and <code className="bg-muted px-1 py-0.5 rounded">userPinSet</code>.
                  </li>
                  <li>
                    <RegionLink href="/docs/cards#get-card-details">Get card details</RegionLink> returns <code className="bg-muted px-1 py-0.5 rounded">pin</code> for
                    a delivered physical card, and the{" "}
                    <RegionLink href="/docs/cards#get-card-frame">card frame</RegionLink> JSON includes it for your
                    app to render.
                  </li>
                  <li>
                    <RegionLink href="/docs/cards#get-all-cards">Get all cards</RegionLink> and{" "}
                    <RegionLink href="/docs/cards#get-account-cards">Get account cards</RegionLink> accept a{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">cardType</code> filter.
                  </li>
                  <li>
                    New paths <code className="bg-muted px-1 py-0.5 rounded">/cards/lock-card/:id</code>, <code className="bg-muted px-1 py-0.5 rounded">/cards/unlock-card/:id</code>, <code className="bg-muted px-1 py-0.5 rounded">/cards/terminate-card/:id</code> and <code className="bg-muted px-1 py-0.5 rounded">/cards/set-card-limit/:id</code>. The <code className="bg-muted px-1 py-0.5 rounded">*-virtual-card</code> paths still work and are deprecated.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Webhooks</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    New <RegionLink href="/docs/webhooks#card-delivery">Card Delivery</RegionLink> event in the{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">Card</code> group, with <code className="bg-muted px-1 py-0.5 rounded">eventTime</code>: one per delivery event of a physical card.
                  </li>
                  <li>
                    <RegionLink href="/docs/webhooks#eu-card-lifecycle">Card lifecycle events</RegionLink> carry{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">cardType</code>.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <Separator />

          <div id="2026-11-26" />
          <section id="eu-wallet-tokens" className="space-y-4">
            <h2 className="text-2xl font-semibold">EU only: Wallet tokens, how the card was used</h2>
            <p className="text-muted-foreground">Version date: 2026-11-26</p>
            <p className="text-muted-foreground leading-relaxed">
              These changes apply to EU accounts only. The US Cards API and US webhooks are not affected.
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Quick Start</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    New guide: <RegionLink href="/docs/quick-start#tokenize-a-card">Tokenize a card</RegionLink>. It
                    covers adding a card to Google Wallet, the one-time code delivered by webhook, and the webhooks
                    that follow. Only Google Pay is supported for now.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Cards</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    New <RegionLink href="/docs/cards#wallet-tokens">Wallet Tokens</RegionLink> endpoints:{" "}
                    <RegionLink href="/docs/cards#get-card-tokens">Get card tokens</RegionLink>,{" "}
                    <RegionLink href="/docs/cards#get-card-token">Get card token</RegionLink> (scope{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">cardsRead</code>), and{" "}
                    <RegionLink href="/docs/cards#suspend-card-token">Suspend</RegionLink>,{" "}
                    <RegionLink href="/docs/cards#resume-card-token">Resume</RegionLink> and{" "}
                    <RegionLink href="/docs/cards#delete-card-token">Delete card token</RegionLink> (scope{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">cardsWrite</code>).
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Webhooks</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <RegionLink href="/docs/webhooks#card-otp">Card OTP</RegionLink>: also sent when a card is being
                    added to a wallet, with <code className="bg-muted px-1 py-0.5 rounded">requestor</code>{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">TOKENIZATION</code> and the new{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">wallet_type</code> field. See{" "}
                    <RegionLink href="/docs/webhooks#card-otp-wallet">Adding a card to Apple Pay or Google Pay</RegionLink>.
                  </li>
                  <li>
                    New <RegionLink href="/docs/webhooks#card-token">Card Token</RegionLink> event in the{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">Card</code> group: a wallet token was created (
                    <code className="bg-muted px-1 py-0.5 rounded">CREATED</code>) or changed status (
                    <code className="bg-muted px-1 py-0.5 rounded">STATUS_CHANGED</code>).
                  </li>
                  <li>
                    Card Authorization, Decline, Settlement, Refund and Reversal webhooks carry new optional fields that
                    say how the card was used, see below.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Transactions</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    Card transaction details say{" "}
                    <RegionLink href="/docs/transactions#card-usage">how the card was used</RegionLink>:{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">entryMode</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">channel</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">cardPresent</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">isContactless</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">isTokenized</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">isWalletPayment</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">walletType</code> and{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">tokenRequestorId</code>. All optional: omitted on
                    non-card transactions and on card transactions recorded before this release.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <Separator />

          <div id="2026-11-18" />
          <section id="eu-chargeback-webhooks" className="space-y-4">
            <h2 className="text-2xl font-semibold">EU only: Chargeback webhooks</h2>
            <p className="text-muted-foreground">Version date: 2026-11-18</p>
            <p className="text-muted-foreground leading-relaxed">
              These changes apply to EU accounts only. The US Cards API and US webhooks are not affected.
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Webhooks</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    New <code className="bg-muted px-1 py-0.5 rounded">Chargeback</code> event group with two events:{" "}
                    <RegionLink href="/docs/webhooks#chargeback-adjustment">ChargebackAdjustment</RegionLink> (the
                    disputed amount returned to the card account or taken back) and{" "}
                    <RegionLink href="/docs/webhooks#chargeback-fee-charged">ChargebackFeeCharged</RegionLink> (the
                    chargeback fee of a dispute charged).
                  </li>
                  <li>
                    Sent to every company that receives card events. Money and currencies use their own format, see{" "}
                    <RegionLink href="/docs/webhooks#chargeback-events">Chargeback events</RegionLink>.
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              If your webhook parser rejects unknown event groups or event types, update it before this release.
            </p>
          </section>

          <Separator />

        <div id="2026-11-16" />
        <section id="cards-api-2026-11-16" className="space-y-4">
          <h2 className="text-2xl font-semibold">EU only: Decline Fee, card network references, error responses</h2>
          <p className="text-muted-foreground">Version date: 2026-11-16</p>
          <div className="space-y-3">
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-sm">Error responses</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>
                  <RegionLink href="/docs/accounts#get-accounts-by-currency">Get a list of all accounts</RegionLink> and{" "}
                  <RegionLink href="/docs/cards#get-cardholder">Get cardholder</RegionLink>: an error now returns the matching status code with <code className="bg-muted px-1 py-0.5 rounded">{`{"error": "..."}`}</code>. Before,
                  it could return an empty success body, e.g. <code className="bg-muted px-1 py-0.5 rounded">404</code> with <code className="bg-muted px-1 py-0.5 rounded">{`{"status": ""}`}</code>.
                </li>
                <li>
                  <RegionLink href="/docs/cards#set-limit">Set limit</RegionLink>: an empty or invalid body now
                  returns <code className="bg-muted px-1 py-0.5 rounded">400</code> instead of <code className="bg-muted px-1 py-0.5 rounded">502</code>.
                </li>
              </ul>
            </div>
          </div>
        </section>

          <section id="eu-decline-fee" className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              These changes apply to EU accounts only. The US Cards API and US webhooks are not affected.
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Cards</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <RegionLink href="/docs/cards#create-card">Create card</RegionLink>: a refused card now carries{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">errorCode</code>: <code className="bg-muted px-1 py-0.5 rounded">CARD_ISSUING_SUSPENDED</code> (<code className="bg-muted px-1 py-0.5 rounded">403</code>) or{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">INSUFFICIENT_FUNDS_FOR_ISSUING_FEE</code> (<code className="bg-muted px-1 py-0.5 rounded">400</code>).
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Transactions</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    Added <code className="bg-muted px-1 py-0.5 rounded">declineFee</code> to the transactions returned by{" "}
                    <RegionLink href="/docs/transactions#get-card-transactions">Get card transactions</RegionLink>,{" "}
                    <RegionLink href="/docs/transactions#get-transactions">Get transactions</RegionLink>,{" "}
                    <RegionLink href="/docs/transactions#get-master-transactions">Get master transactions</RegionLink>{" "}
                    and <RegionLink href="/docs/transactions#get-transaction-details">Get transaction details</RegionLink>.
                    Present only on a declined card transaction whose decline fee was billed, and only when the decline
                    fee is enabled for the company.
                  </li>
                  <li>
                    Added <code className="bg-muted px-1 py-0.5 rounded">details.authorizationCode</code>, the issuer&apos;s approval code, to card transactions
                    in the same endpoints.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Decline Account</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    New endpoints <RegionLink href="/docs/accounts#get-decline-account">GET /decline-account</RegionLink>,{" "}
                    <RegionLink href="/docs/accounts#get-decline-account-entries">GET /decline-account/entries</RegionLink>{" "}
                    and <RegionLink href="/docs/accounts#get-decline-rate">GET /decline-account/decline-rate</RegionLink>.
                  </li>
                  <li>
                    The existing <code className="bg-muted px-1 py-0.5 rounded">accountsRead</code> scope grants access to them. No new scope is needed.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Webhooks</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    Every event now carries <code className="bg-muted px-1 py-0.5 rounded">eventId</code>. Use it to drop repeat deliveries (see{" "}
                    <RegionLink href="/docs/webhooks#webhook-delivery">Delivery</RegionLink>).
                  </li>
                  <li>
                    Card Authorization, Settlement, Authorization Expired, Decline, Reversal and Refund: added{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">authorizationCode</code> and <code className="bg-muted px-1 py-0.5 rounded">transactionTime</code>.
                  </li>
                  <li>
                    <RegionLink href="/docs/webhooks#card-decline">Card Decline</RegionLink>: added{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">rejectReasons</code>. <code className="bg-muted px-1 py-0.5 rounded">rejectReason</code> is unchanged.
                  </li>
                  <li>
                    New <code className="bg-muted px-1 py-0.5 rounded">DeclineFee</code> event group with four events:{" "}
                    <RegionLink href="/docs/webhooks#decline-fee-charged">DeclineFeeCharged</RegionLink>,{" "}
                    <RegionLink href="/docs/webhooks#billed-status-changed">BilledStatusChanged</RegionLink>,{" "}
                    <RegionLink href="/docs/webhooks#decline-account-top-up">DeclineAccountTopUp</RegionLink> and{" "}
                    <RegionLink href="/docs/webhooks#decline-account-adjustment">DeclineAccountAdjustment</RegionLink>.
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Handle unknown values without failing: new <code className="bg-muted px-1 py-0.5 rounded">rejectReasons</code> values, entry{" "}
              <code className="bg-muted px-1 py-0.5 rounded">type</code> values, event types and <code className="bg-muted px-1 py-0.5 rounded">action</code> / <code className="bg-muted px-1 py-0.5 rounded">actor</code>{" "}
              values can be added. If your webhook parser rejects unknown event groups, event types or keys, update it
              before this release.
            </p>
          </section>

          <Separator />
        </RegionOnly>

        <RegionOnly region="us">
          <div id="2026-11-04" />
          <section id="us-webhook-updates-2026-11" className="space-y-4">
            <h2 className="text-2xl font-semibold">US only: Webhooks - decline reasons, card network adjustments</h2>
            <p className="text-muted-foreground">Version date: 2026-11-04</p>
            <p className="text-muted-foreground leading-relaxed">
              These changes apply to US accounts only. EU webhooks and the EU Cards API are not affected. No event type
              or field is added.
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Card Decline</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <RegionLink href="/docs/webhooks#card-decline">Card Decline</RegionLink>:{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">rejectReason</code> is now always set, never{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">null</code>. New values{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">POSTAL_CODE</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">CARD_RISK_GROUP</code> and{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">UNKNOWN_ERROR</code> (a reason not listed).
                  </li>
                  <li>
                    Corrected the descriptions of <code className="bg-muted px-1 py-0.5 rounded">CARD_SUSPENDED</code>{" "}
                    (the card is locked) and <code className="bg-muted px-1 py-0.5 rounded">CARD_BLOCKED</code> (the
                    card is closed or blocked). The values sent did not change.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Card network adjustments</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    An adjustment that charges more now arrives as a{" "}
                    <RegionLink href="/docs/webhooks#card-network-adjustments">Card Settlement</RegionLink> for the
                    same <code className="bg-muted px-1 py-0.5 rounded">transactionId</code>, with{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">transactionAmount</code>,{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">exchangeRate</code> and the merchant amount fields{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">null</code>. Before, it arrived as a Card Reversal,
                    which read as money returned.
                  </li>
                  <li>
                    An adjustment that gives money back is still a{" "}
                    <RegionLink href="/docs/webhooks#card-refund">Card Refund</RegionLink>.{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">merchantAmount</code> and{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">merchantCurrencyISOCode</code> are now always{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">null</code>, never the purchase&apos;s figures.
                  </li>
                  <li>
                    A purchase can now have a Settlement that is not a clearing. Add Settlements up per{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">transactionId</code> rather than taking the last one.
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              If your parser rejects unknown <code className="bg-muted px-1 py-0.5 rounded">rejectReason</code> values or
              requires <code className="bg-muted px-1 py-0.5 rounded">merchantAmount</code> on a Settlement, update it.
            </p>
          </section>

          <Separator />

          <div id="2026-10-19" />
          <section id="us-webhook-updates-2026-10" className="space-y-4">
            <h2 className="text-2xl font-semibold">US only: Webhooks - event ID, budget transfer outcome</h2>
            <p className="text-muted-foreground">Version date: 2026-10-19</p>
            <p className="text-muted-foreground leading-relaxed">
              These changes apply to US accounts only. EU webhooks and the EU Cards API are not affected.
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">All webhooks</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    Added <code className="bg-muted px-1 py-0.5 rounded">eventId</code> to every event. Use it to drop
                    repeat deliveries (see <RegionLink href="/docs/webhooks#webhook-delivery">Delivery</RegionLink>).
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Card events</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <RegionLink href="/docs/webhooks#card-authorization">Card Authorization</RegionLink>: added{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">authorisationType</code>.
                  </li>
                  <li>
                    <RegionLink href="/docs/webhooks#card-blocked">Card Blocked</RegionLink>: a card locked, unlocked
                    and locked again now sends the second lock too.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Transfers between budgets</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    New event{" "}
                    <RegionLink href="/docs/webhooks#budget-transfer-failed">Budget Transfer Failed</RegionLink>: sent
                    when a transfer does not complete. Before, nothing was sent.
                  </li>
                  <li>
                    <RegionLink href="/docs/webhooks#balance-adjusted">Balance Adjusted</RegionLink>: added{" "}
                    <code className="bg-muted px-1 py-0.5 rounded">transferId</code>.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Cards API</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <RegionLink href="/docs/cards#terminate-card">Terminate card</RegionLink>: repeating the call on a
                    terminated card now succeeds. A refused lock, unlock or terminate returns a plain message with no
                    bank wording.
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              If your webhook parser rejects unknown event types or unknown keys, update it before this release.
            </p>
          </section>

          <Separator />

          <div id="2026-09-03" />
          <section id="api-keys-authentication" className="space-y-4">
            <h2 className="text-2xl font-semibold">API Key Authentication</h2>
            <p className="text-muted-foreground">Version date: 2026-09-03</p>
            <p className="text-muted-foreground leading-relaxed">
              The API now supports API key authentication with Ed25519 request signing. This replaces the previous
              External-Token header approach for new integrations.
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Creating an API Key</p>
                <p className="text-sm text-muted-foreground">
                  Navigate to <strong>Money</strong> → <strong>Settings</strong> → <strong>API Keys</strong> in the
                  Spendbase dashboard to create and manage API keys.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">New Request Headers</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li><code className="bg-muted px-1 py-0.5 rounded">X-Api-Key</code>: issued API key</li>
                  <li><code className="bg-muted px-1 py-0.5 rounded">X-Signature</code>: base64-encoded Ed25519 signature over canonical string</li>
                  <li><code className="bg-muted px-1 py-0.5 rounded">X-Timestamp</code>: Unix timestamp in milliseconds</li>
                  <li><code className="bg-muted px-1 py-0.5 rounded">X-Nonce</code>: unique value per request (e.g. UUID v4)</li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="font-semibold text-sm">Scopes</p>
                <p className="text-sm text-muted-foreground mb-2">
                  API keys are restricted by scope. Assign only the scopes required for your integration:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "accountsRead", "accountsWrite", "internalTransfersWrite",
                    "cardsRead", "cardsWrite", "cardDetailsRead",
                    "transactionsRead", "transactionsWrite",
                    "cardholdersRead", "cardholdersWrite",
                  ].map((s) => (
                    <code key={s} className="bg-muted px-2 py-0.5 rounded text-xs font-mono">{s}</code>
                  ))}
                </div>
              </div>
            </div>
            <section className="space-y-2">
              <h3 className="text-lg font-semibold">Compatibility</h3>
              <p className="text-muted-foreground text-sm">
                Legacy API token authentication remains supported for existing integrations. Ed25519 signing is required when using API key auth.
                Requests missing required signing headers are rejected with <code className="bg-muted px-1 py-0.5 rounded">401</code>.
              </p>
            </section>
          </section>

          <Separator />
        </RegionOnly>
        <div id="2026-08-13" />
        <section id="webhook-payload-updates" className="space-y-4">
          <h2 className="text-2xl font-semibold">Webhook payloads - updated fields</h2>
          <p className="text-muted-foreground">Version date: 2026-08-13</p>
          <p className="text-muted-foreground leading-relaxed">
            All card transaction webhook payloads have been updated to reflect the current contract. The changes
            affect Authorization, Settlement, Decline, Reversal, Refund, and OTP events.
          </p>
          <div className="space-y-3">
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-sm">Authorization</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Added <code className="bg-muted px-1 py-0.5 rounded">tx_type</code>, <code className="bg-muted px-1 py-0.5 rounded">lifecyclePhase</code>, <code className="bg-muted px-1 py-0.5 rounded">billingAmount</code>, <code className="bg-muted px-1 py-0.5 rounded">billingCurrencyIson</code>, <code className="bg-muted px-1 py-0.5 rounded">cardName</code>, <code className="bg-muted px-1 py-0.5 rounded">panLastFour</code>, <code className="bg-muted px-1 py-0.5 rounded">mccCode</code></li>
                <li>Removed <code className="bg-muted px-1 py-0.5 rounded">merchantLogoUrl</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantAddress</code></li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-sm">Settlement</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Added <code className="bg-muted px-1 py-0.5 rounded">tx_type</code>, <code className="bg-muted px-1 py-0.5 rounded">lifecyclePhase</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantAmount</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantCurrencyISOCode</code>, <code className="bg-muted px-1 py-0.5 rounded">billingAmount</code>, <code className="bg-muted px-1 py-0.5 rounded">billingCurrencyIson</code>, <code className="bg-muted px-1 py-0.5 rounded">exchangeRate</code>, <code className="bg-muted px-1 py-0.5 rounded">cardName</code></li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-sm">Decline</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Added <code className="bg-muted px-1 py-0.5 rounded">tx_type</code>, <code className="bg-muted px-1 py-0.5 rounded">lifecyclePhase</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantAmount</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantCurrencyISOCode</code>, <code className="bg-muted px-1 py-0.5 rounded">cardName</code></li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-sm">Reversal</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Added <code className="bg-muted px-1 py-0.5 rounded">tx_type</code>, <code className="bg-muted px-1 py-0.5 rounded">lifecyclePhase</code>, <code className="bg-muted px-1 py-0.5 rounded">billingAmount</code>, <code className="bg-muted px-1 py-0.5 rounded">billingCurrencyIson</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantAmount</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantCurrencyISOCode</code>, <code className="bg-muted px-1 py-0.5 rounded">cardName</code></li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-sm">Refund</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Added <code className="bg-muted px-1 py-0.5 rounded">tx_type</code>, <code className="bg-muted px-1 py-0.5 rounded">lifecyclePhase</code> (<code className="bg-muted px-1 py-0.5 rounded">AUTHORIZATION</code> or <code className="bg-muted px-1 py-0.5 rounded">SETTLEMENT</code>), <code className="bg-muted px-1 py-0.5 rounded">billingAmount</code>, <code className="bg-muted px-1 py-0.5 rounded">billingCurrencyIson</code>, <code className="bg-muted px-1 py-0.5 rounded">merchantCurrencyISOCode</code>, <code className="bg-muted px-1 py-0.5 rounded">cardName</code></li>
                <li>Event may now fire twice per transaction; use <code className="bg-muted px-1 py-0.5 rounded">lifecyclePhase</code> to distinguish authorization from settlement refunds</li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-semibold text-sm">OTP</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Added <code className="bg-muted px-1 py-0.5 rounded">auth_method</code>, <code className="bg-muted px-1 py-0.5 rounded">currencyIson</code> (optional), <code className="bg-muted px-1 py-0.5 rounded">merchant_name</code> (optional)</li>
              </ul>
            </div>
          </div>
          <section id="webhook-compatibility" className="space-y-4">
            <h2 className="text-2xl font-semibold">Compatibility</h2>
            <p className="text-muted-foreground">All changes in this release are backwards compatible:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>New fields are additive.</li>
            </ul>
          </section>
        </section>

        <Separator />

        <div id="2026-06-25" />
        <section id="card-issuance-new-spendbaseuserid-field" className="space-y-4">
          <h2 className="text-2xl font-semibold">Card issuance - new spendbaseUserId field</h2>
          <p className="text-muted-foreground">Version date: 2026-06-25</p>
          <p className="text-sm text-muted-foreground">Endpoint: POST /cards-adapter/v1/public/cards/card</p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">spendbaseUserId</code> (string) - preferred
              cardholder identifier. Use this for all new requests.
            </li>
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">email</code> (string) - deprecated. Still accepted
              as a legacy fallback, but new integrations should send spendbaseUserId instead.
            </li>
          </ul>
          <p className="text-muted-foreground">
            Action: migrate to <code className="bg-muted px-1 py-0.5 rounded">spendbaseUserId</code>. Requests
            using email continue to work.
          </p>
        </section>

        <section id="cursor-based-pagination" className="space-y-4">
          <h2 className="text-2xl font-semibold">Cursor-based pagination</h2>
          <p className="text-muted-foreground leading-relaxed">
            The following endpoints now support cursor pagination via query parameters:
          </p>
          <div className="space-y-3">
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-mono text-sm">GET /cards-adapter/v1/public/cards/account-cards/{'{'}ledgerAccountId{'}'}</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>
                  <code className="bg-muted px-1 py-0.5 rounded">cursor</code> (string): cursor returned by the
                  previous page
                </li>
                <li>
                  <code className="bg-muted px-1 py-0.5 rounded">limit</code> (integer): maximum number of items
                  to return
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="font-mono text-sm">
                GET /cards-adapter/v1/public/transactions/card-transactions/{'{'}ledgerAccountId{'}'}
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>
                  <code className="bg-muted px-1 py-0.5 rounded">cursor</code> (string): cursor returned by the
                  previous page
                </li>
                <li>
                  <code className="bg-muted px-1 py-0.5 rounded">limit</code> (integer): maximum number of items
                  to return
                </li>
              </ul>
            </div>
          </div>
          <p className="text-muted-foreground">
            Date filtering (<code className="bg-muted px-1 py-0.5 rounded">from</code>,{" "}
            <code className="bg-muted px-1 py-0.5 rounded">to</code>) and accountName filtering on these endpoints
            were also corrected.
          </p>
        </section>

        <section id="transaction-endpoints-optional-filters" className="space-y-4">
          <h2 className="text-2xl font-semibold">Transaction endpoints - optional filters</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">
                GET /cards-adapter/v1/public/transactions/card-transactions/{'{'}ledgerAccountId{'}'}
              </code>
            </li>
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">
                GET /cards-adapter/v1/public/transactions/master-transactions/{'{'}ledgerAccountId{'}'}
              </code>
            </li>
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">
                GET /cards-adapter/v1/public/transactions/transactions/{'{'}ledgerAccountId{'}'}
              </code>
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            The <code className="bg-muted px-1 py-0.5 rounded">from</code> and{" "}
            <code className="bg-muted px-1 py-0.5 rounded">to</code> query parameters are now optional
            (previously required). On card-transactions,{" "}
            <code className="bg-muted px-1 py-0.5 rounded">accountName</code> is now optional as well. Calls that
            previously supplied these parameters are unaffected.
          </p>
        </section>

        <section id="transaction-details-reversal-linkage" className="space-y-4">
          <h2 className="text-2xl font-semibold">Transaction details - reversal linkage</h2>
          <p className="text-muted-foreground">Transaction detail responses now include two additional fields:</p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">isReversed</code> (string): indicates the transaction
              has an associated reversal
            </li>
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">originalTransactionId</code> (string): for a reversal,
              links back to the original transaction
            </li>
          </ul>
          <p className="text-muted-foreground">Both fields are omitted when not applicable.</p>
        </section>

        <section id="fund-transfers-pre-flight-validation" className="space-y-4">
          <h2 className="text-2xl font-semibold">Fund transfers - pre-flight validation</h2>
          <p className="text-sm text-muted-foreground">
            Endpoint: POST /cards-adapter/v1/public/accounts/transfer-funds
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Transfer requests are now validated before processing. The request is checked for a valid currency and
            sufficient available balance on the source account.
          </p>
          <p className="text-muted-foreground">Invalid transfers are rejected with 400 Bad Request and an error field:</p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">unknown currency</code>: currencyISONum is not a
              recognized ISO-4217 currency
            </li>
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">account with requested currency not found</code>: no
              account matches the requested currency
            </li>
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">insufficient funds</code>: source account balance is
              below the requested amount
            </li>
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">account not found</code>: source account could not be
              located
            </li>
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            Action: handle these 400 responses. Transfers that would previously have failed during processing now
            fail immediately with a clear error message.
          </p>
        </section>

        <section id="compatibility" className="space-y-4">
          <h2 className="text-2xl font-semibold">Compatibility</h2>
          <p className="text-muted-foreground">All changes in this release are backwards compatible:</p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>New fields are additive.</li>
            <li>Previously required parameters are now optional.</li>
            <li>New error responses apply only to requests that would have failed regardless.</li>
          </ul>
        </section>
        <PageNav />
      </div>
    </main>
  )
}
