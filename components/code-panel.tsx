"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useRegion, type Region } from "@/components/region"
import { cn } from "@/lib/utils"

type Section = "getting-started" | "quick-start" | "accounts" | "cards" | "transactions" | "webhooks"

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={handleCopy}>
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
    </Button>
  )
}

function CurlBlock({ title, code }: { title: string; code: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</span>
        <CopyButton text={code} />
      </div>
      <div className="rounded-lg bg-muted p-4 font-mono text-xs overflow-x-auto">
        <pre><code>{code}</code></pre>
      </div>
    </div>
  )
}

function EnvRow({ label, value, copyable, sub }: { label: string; value: string; copyable?: boolean; sub?: { label: string; value: string } }) {
  return (
    <div className="rounded-lg border border-border p-3 bg-background space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="text-sm font-medium">{label}</div>
        {copyable && <CopyButton text={value} />}
      </div>
      <code className="text-xs text-muted-foreground font-mono break-all">{value}</code>
      {sub && (
        <div className="mt-1 pt-3 border-t-2 border-border">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground">{sub.label}</span>
            <CopyButton text={sub.value} />
          </div>
          <code className="text-xs text-muted-foreground font-mono break-all">{sub.value}</code>
        </div>
      )}
    </div>
  )
}

// region: only shown for that region (endpoints backed by the cards service are EU-only)
const EXAMPLES: { title: string; section: Section; code: string; region?: Region }[] = [
  {
    title: "Get Accounts by Currency",
    section: "accounts",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/accounts/accounts/EUR`,
  },
  {
    title: "Get Bank Accounts",
    section: "accounts",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/accounts/bank-accounts`,
  },
  {
    title: "Create Account",
    section: "accounts",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"accountName": "ExampleName",
       "ledgerBankAccountId": "$BANK_ID"}' \\
  $BASE_URL/accounts/account`,
  },
  {
    title: "Get Ledger Accounts",
    section: "accounts",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/accounts/ledger-accounts/$LEDGER_ID`,
  },
  {
    title: "Get Account by ID",
    section: "accounts",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/accounts/ledger-account/$LEDGER_ID/$ID`,
  },
  {
    title: "Transfer Money",
    section: "accounts",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"accountId": "$ACCOUNT_ID",
       "amount": 100,
       "currencyISONum": "978",
       "sourceAccountId": "$SOURCE_ID"}' \\
  $BASE_URL/accounts/accounts-transfer`,
  },
  {
    title: "Transfer with Note",
    section: "accounts",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"accountId": "$ACCOUNT_ID",
       "amount": 100,
       "currencyISONum": "978",
       "sourceAccountId": "$SOURCE_ID",
       "note": "Payment for services"}' \\
  $BASE_URL/accounts/accounts-transfer-note`,
  },
  {
    title: "Rename Account",
    section: "accounts",
    code: `curl -X PATCH --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"name": "New Account Name"}' \\
  $BASE_URL/accounts/rename-account/$ACCOUNT_ID`,
  },
  {
    title: "Get Decline Account",
    section: "accounts",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/decline-account`,
  },
  {
    title: "Get Decline Account Entries",
    section: "accounts",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "page=1" \\
  -d "limit=20" \\
  $BASE_URL/decline-account/entries`,
  },
  {
    title: "Get Decline Rate",
    section: "accounts",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/decline-account/decline-rate`,
  },
  {
    title: "Create Card",
    section: "cards",
    region: "eu",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"accountId": "$ACCOUNT_ID",
       "cardName": "Marketing Card",
       "spendbaseUserId": "$CARDHOLDER_ID",
       "limit": {"type": "MONTHLY", "amount": 1000},
       "expirationDate": "2028-12-31T23:59:59Z"}' \\
  $BASE_URL/cards/card`,
  },
  {
    // EU: only the exact upper-case PHYSICAL orders a physical card; anything else issues a virtual one
    title: "Create Physical Card",
    section: "cards",
    region: "eu",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"accountId": "$ACCOUNT_ID",
       "cardName": "Office Card",
       "spendbaseUserId": "$CARDHOLDER_ID",
       "cardType": "PHYSICAL",
       "delivery": {"addressLine1": "221B Baker Street",
                    "city": "London",
                    "zipcode": "NW1 6XE",
                    "countryIsoCode": "GB"}}' \\
  $BASE_URL/cards/card`,
  },
  {
    // US: the cardholder is identified by the email the Spendbase account was created with
    title: "Create Card",
    section: "cards",
    region: "us",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"accountId": "$ACCOUNT_ID",
       "cardName": "Marketing Card",
       "email": "$ACCOUNT_OWNER_EMAIL",
       "limit": {"type": "MONTHLY", "amount": 1000}}' \\
  $BASE_URL/cards/card`,
  },
  {
    title: "Get Card",
    section: "cards",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/card/$CARD_ID`,
  },
  {
    title: "Get All Cards",
    section: "cards",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "cursor=$CURSOR" \\
  -d "limit=20" \\
  -d "cardType=PHYSICAL" \\
  $BASE_URL/cards/cards`,
  },
  {
    title: "Get All Cards",
    section: "cards",
    region: "us",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "cursor=$CURSOR" \\
  -d "limit=20" \\
  $BASE_URL/cards/cards`,
  },
  {
    title: "Get Account Cards",
    section: "cards",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "cursor=$CURSOR" \\
  -d "limit=20" \\
  -d "cardType=PHYSICAL" \\
  $BASE_URL/cards/account-cards/$LEDGER_ACCOUNT_ID`,
  },
  {
    title: "Get Account Cards",
    section: "cards",
    region: "us",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "cursor=$CURSOR" \\
  -d "limit=20" \\
  $BASE_URL/cards/account-cards/$LEDGER_ACCOUNT_ID`,
  },
  {
    title: "Get Card Details",
    section: "cards",
    code: `# Returns 403 unless your team is PCI DSS compliant.
# Use card-frame otherwise.
curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/card-details/$CARD_ID`,
  },
  {
    title: "Get Card Frame",
    section: "cards",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/card-frame/$CARD_ID`,
  },
  {
    title: "Lock Card",
    section: "cards",
    region: "eu",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/lock-card/$CARD_ID`,
  },
  {
    title: "Lock Card",
    section: "cards",
    region: "us",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/lock-virtual-card/$CARD_ID`,
  },
  {
    title: "Unlock Card",
    section: "cards",
    region: "eu",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/unlock-card/$CARD_ID`,
  },
  {
    title: "Unlock Card",
    section: "cards",
    region: "us",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/unlock-virtual-card/$CARD_ID`,
  },
  {
    title: "Terminate Card",
    section: "cards",
    region: "eu",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/terminate-card/$CARD_ID`,
  },
  {
    title: "Terminate Card",
    section: "cards",
    region: "us",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/terminate-virtual-card/$CARD_ID`,
  },
  {
    title: "Set Card Limit",
    section: "cards",
    region: "eu",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"amount": 1000, "type": "DAILY"}' \\
  $BASE_URL/cards/set-card-limit/$CARD_ID`,
  },
  {
    title: "Set Card Limit",
    section: "cards",
    region: "us",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"amount": 1000, "type": "DAILY"}' \\
  $BASE_URL/cards/set-virtual-card-limit/$CARD_ID`,
  },
  {
    title: "Add Cardholder",
    section: "cards",
    region: "eu",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "middleName": "A",
    "email": "john.doe@example.com",
    "phoneNumber": "+447700900123",
    "dob": "1990-01-15",
    "address": {
      "addressLine1": "1 Main St",
      "city": "London",
      "region": "Greater London",
      "countryISOCode": "GB",
      "postalCode": "SW1A 1AA"
    }
  }' \\
  $BASE_URL/cards/add-cardholder`,
  },
  {
    title: "Get Cardholder",
    section: "cards",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/get-cardholder/$CARDHOLDER_ID`,
  },
  {
    title: "Get Card Tokens",
    section: "cards",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/card-tokens/$CARD_ID`,
  },
  {
    title: "Get Card Token",
    section: "cards",
    region: "eu",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/card-token/$CARD_ID/$TOKEN_UNIQUE_REFERENCE`,
  },
  {
    title: "Suspend Card Token",
    section: "cards",
    region: "eu",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/suspend-token/$CARD_ID/$TOKEN_UNIQUE_REFERENCE`,
  },
  {
    title: "Resume Card Token",
    section: "cards",
    region: "eu",
    code: `curl -X PUT --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/resume-token/$CARD_ID/$TOKEN_UNIQUE_REFERENCE`,
  },
  {
    title: "Delete Card Token",
    section: "cards",
    region: "eu",
    code: `curl -X DELETE --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/cards/card-token/$CARD_ID/$TOKEN_UNIQUE_REFERENCE`,
  },
  {
    title: "Get Card Transactions",
    section: "transactions",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "cursor=$CURSOR" \\
  -d "limit=20" \\
  $BASE_URL/transactions/card-transactions/$LEDGER_ID`,
  },
  {
    title: "Get Transactions",
    section: "transactions",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "cursor=$CURSOR" \\
  -d "limit=20" \\
  $BASE_URL/transactions/transactions/$LEDGER_ID`,
  },
  {
    title: "Get Master Transactions",
    section: "transactions",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -G \\
  -d "from=1753864397" \\
  -d "to=1754042551" \\
  $BASE_URL/transactions/master-transactions/$LEDGER_ID`,
  },
  {
    title: "Get Transaction Details",
    section: "transactions",
    code: `curl --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  $BASE_URL/transactions/transaction/$TRANSACTION_ID`,
  },
  {
    title: "Add Note to Transaction",
    section: "transactions",
    code: `curl -X POST --cert client.crt --key client.key \\
  -H "X-Api-Key: $API_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -H "X-Timestamp: $TIMESTAMP" \\
  -H "X-Nonce: $NONCE" \\
  -H "Content-Type: application/json" \\
  -d '{"note": "test"}' \\
  $BASE_URL/transactions/note/$TRANSACTION_ID`,
  },
]

type AuthMethod = "api-key" | "api-token"

// Examples are written for API key auth. For an API token (EU only), swap the signing headers for External-Token.
function withAuth(code: string, auth: AuthMethod) {
  if (auth === "api-key") return code
  return code
    .replace(/^# .*API key.*\n(# .*\n)?/, "")
    .replace(
      /  -H "X-Api-Key: \$API_KEY" \\\n  -H "X-Signature: \$SIGNATURE" \\\n  -H "X-Timestamp: \$TIMESTAMP" \\\n  -H "X-Nonce: \$NONCE" \\\n/g,
      '  -H "External-Token: $EXTERNAL_TOKEN" \\\n',
    )
}

const AUTH: Record<Region, { default: string; webhooks: string }> = {
  us: {
    default: "X-Api-Key + Ed25519 signature (X-Signature, X-Timestamp, X-Nonce) + TLS Certificates",
    webhooks: "X-Api-Key + Ed25519 signature (X-Signature, X-Timestamp, X-Nonce)",
  },
  eu: {
    default: "X-Api-Key + Ed25519 signature (X-Signature, X-Timestamp, X-Nonce) or External-Token, + TLS Certificates",
    webhooks: "X-Api-Key + Ed25519 signature (X-Signature, X-Timestamp, X-Nonce) or External-Token",
  },
}

function AuthToggle({ value, onChange }: { value: AuthMethod; onChange: (v: AuthMethod) => void }) {
  const options: { value: AuthMethod; label: string }[] = [
    { value: "api-key", label: "API key" },
    { value: "api-token", label: "API token" },
  ]
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Authentication</span>
      <div role="radiogroup" aria-label="Authentication method" className="inline-flex rounded-md border border-border p-0.5">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "px-2.5 py-1 text-xs font-medium rounded-sm transition-colors",
              value === o.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function CodePanel({ section }: { section: Section }) {
  const region = useRegion()
  // EU supports both API keys and legacy API tokens; US uses API keys only.
  const [authChoice, setAuthChoice] = useState<AuthMethod>("api-key")
  const auth: AuthMethod = region === "eu" ? authChoice : "api-key"
  const examples = EXAMPLES.filter((e) => e.section === section && (!e.region || e.region === region))

  return (
    <aside className="hidden xl:block w-[min(480px,38%)] shrink-0 border-l border-border bg-card sticky top-14 h-[calc(100vh-3.5rem)] self-start">
      <ScrollArea className="h-full">
        <div className="p-6 space-y-6">
          {region === "eu" && examples.length > 0 && <AuthToggle value={authChoice} onChange={setAuthChoice} />}
          {examples.map((ex) => (
            <CurlBlock key={ex.title} title={ex.title} code={withAuth(ex.code, auth)} />
          ))}

          <div className="space-y-3">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Environment</span>
            <div className="space-y-2">
              {section === "webhooks" ? (
                <>
                  <EnvRow
                    label="Development"
                    value="https://cards-integration-api.dev.spendbase.co/cards-adapter/v1/public/"
                    copyable
                    sub={{ label: "Webhook Public Key", value: "LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3MEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUE2WVk3Y09RQjFzV1pYeGI2azk3dgpiallmQTkvaDRWZjUxYTR6OUJFcGZVRWZncjBGVGZ2eSt0WjY3U2dLbVI5WTVnR2VJK1VvSzFXWndjU3Y5SmpXCmR4cy9yMVRYaWRJT21aN3MySnFLK1F4WldoN2pQZDcvaUNNK3NLZ1lCaWE3UTFhYzQ0YXFodW5vUitTR2g1ZHEKaldMdkZQNmNtR1lnUmpaYTRoWXJZWlhyU3o3SWtNcngwbC9UdzFhOGtMd0xqcXd5UCtDQmFMUHZDU082SkpJcQpWMWVJd2xrNmZDRGI2OEZXZzZxNXNCVDRWT0xBaVpXSG5nUnZmQmg3QXQ1UDZqeTdpN2R1UWVwV0FqaUx3enBxCkFuZEZINGZuRmxUQ1ZFcEs5YmxMdlJCV1IxU0N4bU5tWmhoeDBKdVMycHRmT2k5NGQ4VTdFdFFVc3Z3Q28wZkEKcXdJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0tCg==" }}
                  />
                  <EnvRow
                    label="Production"
                    value="https://cards-integration-api.prod.spendbase.co/cards-adapter/v1/public/"
                    copyable
                    sub={{ label: "Webhook Public Key", value: "LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3MEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFrUTJudm1zVDV4SllHQVhHYVhLSwp1bDJTTHF5aWZ0azRoMG11aUZCSWloTXFINFFNdU5GbjVHSGR2dFlWU0h4QXF1SjFSaWVjMlVQWlovWnRMUGFXCndWMWhyV3E5SElNeEZVb1NPMVYxVERGYVdhcFFETXVlQjA3ci9oTXhSVkhzWWcyV0JJMm9XaDlMMWZhbS9WU1IKNjYrc2RPNndQL1NzajJEZ3l0cXpUVFlQU3NWeDV4M0tzN0tjTFRuQlhMWEZXbU9SZmNHcU40RnZpWXRiUit1cwpVWHZ5SkFtT1A3TXN5cU56KzNBOWg3L0hsbEsxeWhJdGhpMWRGSjI3TUc2aXRnL1U1aG1vVE1Rb1BqUWU3KzkrCi9rNzhDQjBESGJ4dmQwS2sxOTVCcTI1RWx6VTRYeFN4bW1aeXh4UU9VdUpOR1pMaGFmdzV4T3BYbFljUFlXM1EKK3dJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0tCg==" }}
                  />
                  <EnvRow label="Authentication" value={AUTH[region].webhooks} />
                </>
              ) : (
                <>
                  <EnvRow label="Development" value="https://cards-integration-api.dev.spendbase.co/cards-adapter/v1/public/" copyable />
                  <EnvRow label="Production" value="https://cards-integration-api.prod.spendbase.co/cards-adapter/v1/public/" copyable />
                  <EnvRow label="Authentication" value={AUTH[region].default} />
                </>
              )}
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  )
}
