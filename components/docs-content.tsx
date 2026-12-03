import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { ResponseBlock } from "@/components/response-block"
import { RegionLink, RegionOnly } from "@/components/region"
import { PageNav } from "@/components/page-nav"

function GetBadge() {
  return (
    <Badge variant="outline" className="bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20">
      GET
    </Badge>
  )
}
function PostBadge() {
  return (
    <Badge variant="outline" className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
      POST
    </Badge>
  )
}
function PutBadge() {
  return (
    <Badge variant="outline" className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
      PUT
    </Badge>
  )
}
function PatchBadge() {
  return (
    <Badge variant="outline" className="bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20">
      PATCH
    </Badge>
  )
}

function DeleteBadge() {
  return (
    <Badge variant="outline" className="bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20">
      DELETE
    </Badge>
  )
}

function ScopeBadge({ scope }: { scope: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-xs font-mono text-violet-700 dark:text-violet-300">
      <span className="opacity-70">scope:</span> {scope}
    </span>
  )
}

function Note({ warning, children }: { warning?: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex items-start gap-2 rounded-lg border p-3 text-sm",
        warning
          ? "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200"
          : "border-border bg-muted/50 text-muted-foreground",
      )}
    >
      <AlertCircle className={cn("h-4 w-4 mt-0.5 shrink-0", warning && "text-amber-600 dark:text-amber-400")} />
      <div className="space-y-1">{children}</div>
    </div>
  )
}

function EnumValues({ name, values }: { name?: string; values: [string, string][] }) {
  return (
    <div className="space-y-1.5 text-sm">
      {name && <p className="font-medium">{name}</p>}
      {values.map(([value, desc]) => (
        <div key={value}>
          <code className="bg-muted px-2 py-0.5 rounded text-xs font-mono">{value}</code>
          <span className="ml-2 text-muted-foreground">— {desc}</span>
        </div>
      ))}
    </div>
  )
}

function Param({
  name,
  type,
  required,
  children,
}: {
  name: string
  type: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="rounded-lg border border-border p-3 bg-background">
      <div className="flex items-center gap-2 flex-wrap">
        <code className="text-sm font-mono text-primary">{name}</code>
        <span className="text-xs text-muted-foreground font-mono">{type}</span>
        <Badge variant={required ? "secondary" : "outline"} className="text-xs ml-auto">
          {required ? "required" : "optional"}
        </Badge>
      </div>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  )
}

// EU cards also carry cardType, deliveryStatus and userPinSet (always present; deliveryStatus is null on
// virtual cards). The US object is unchanged.
const cardObject = (eu: boolean) => `{
  "accountFreeBalance": 12500.5,
  "accountName": "Marketing",
  "availableToSpend": 750,
  "cardHolder": {
    "email": "john.doe@example.com",
    "fullName": "John Doe",
    "id": "string",
    "logoUrl": "string"
  },
  "cardLast4": "4242",
  "cardName": "Marketing Card",${eu ? `
  "cardType": "PHYSICAL",` : ""}
  "currencyISOCode": "EUR",${eu ? `
  "deliveryStatus": "DELIVERED",` : ""}
  "id": "string",
  "issuedAt": "string",
  "ledgerAccountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "limit": {
    "activatedAt": "string",
    "amount": 1000,
    "currencyISOCode": "EUR",
    "deleteRequested": false,
    "externalId": 0,
    "freesUpAmount": 80,
    "freesUpAt": "string",
    "id": "string",
    "periodEnd": "string",
    "periodStart": "string",
    "spentAmount": 250,
    "type": "MONTHLY",
    "windowDays": 30
  },
  "onboardingStatus": "string",
  "pendingLimit": {
    "amount": 2000,
    "currencyISOCode": "EUR",
    "deleteRequested": false,
    "id": "string",
    "type": "MONTHLY",
    "windowDays": 30
  },
  "status": "DEFAULT"${eu ? `,
  "userPinSet": false` : ""}
}`

const cardListExample = (eu: boolean, hasMore: boolean, totalCount: number) => `{
  "cards": [${cardObject(eu).split("\n").map(l => "    " + l).join("\n").trimStart()}],
  "hasMore": ${hasMore},
  "nextCursor": "string",
  "totalCount": ${totalCount}
}`

function EuCardFields() {
  const code = "bg-muted px-1 py-0.5 rounded text-xs"
  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-4">
      <EnumValues
        name="cardType"
        values={[
          ["PHYSICAL", "A plastic card delivered to the cardholder."],
          ["VIRTUAL", "A card without a plastic; nothing is delivered."],
        ]}
      />
      <EnumValues
        name="deliveryStatus"
        values={[
          ["PENDING", "The physical card is ordered but not shipped yet."],
          ["IN_TRANSIT", "The card is on its way to the delivery address."],
          ["DELIVERED", "The card was delivered."],
          ["FAILED", "Delivery failed."],
          ["RETURNED", "The card was returned to the sender."],
          ["null", "A virtual card: there is nothing to deliver."],
        ]}
      />
      <EnumValues
        name="userPinSet"
        values={[
          ["false", "The card still has its original PIN."],
          ["true", "The cardholder has set their own PIN."],
        ]}
      />
      <p className="text-sm text-muted-foreground leading-relaxed">
        <code className={code}>deliveryStatus</code> tracks the delivery of a physical card separately from its{" "}
        <code className={code}>status</code>. The PIN itself is never part of the card object; see{" "}
        <a href="#get-card-details" className="underline">Get card details</a>.
      </p>
    </div>
  )
}

const CARD_TRANSACTION_OBJECT = `{
  "account_id": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "amount": 42.5,
  "attachment": {
    "fileName": "c1d2e3f4-receipt.pdf",
    "fileURL": "https://files.spendbase.co/attachments/c1d2e3f4-receipt.pdf",
    "note": "Q3 ads campaign",
    "originalFileName": "receipt.pdf"
  },
  "cardRef": "8d3e5a7c-1f2b-4c6d-9e0a-b1c2d3e4f5a6",
  "category": 5,
  "createdAt": 1754041210,
  "currencyISOCode": "USD",
  "details": {
    "accountName": "Marketing",
    "cardName": "Ads card",
    "cardholderName": "Jane Doe",
    "externalTransactionId": "f0e1d2c3-b4a5-4968-8776-a5b4c3d2e1f0",
    "hasAttachment": true,
    "mcc": "7311",
    "merchantAmount": 42.5,
    "merchantCategory": "Advertising Services",
    "merchantCurrencyISOCode": "USD",
    "merchantLogoUrl": "https://logo.clearbit.com/google.com",
    "merchantName": "Google Ads",
    "merchantOriginalName": "GOOGLE *ADS4471",
    "panLastFour": "4242"
  },
  "entry_id": "0b9c8d7e-6f5a-4b3c-2d1e-0f9a8b7c6d5e",
  "eventType": "Undefined",
  "id": "3a4b5c6d-7e8f-4091-a2b3-c4d5e6f7a8b9",
  "paymentType": "POS",
  "ref": "TX-20250801-000123",
  "sourceType": "Card",
  "state": "Confirmed",
  "type": "debit",
  "updatedAt": 1754041275,
  "cardId": "8d3e5a7c-1f2b-4c6d-9e0a-b1c2d3e4f5a6"
}`

const BANK_TRANSACTION_OBJECT = `{
  "account_id": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "amount": 1500,
  "createdAt": 1753950000,
  "currencyISOCode": "USD",
  "details": {
    "accountName": "Marketing",
    "receiverName": "Marketing",
    "reference": "Monthly budget top-up",
    "senderName": "Master Account"
  },
  "entry_id": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
  "eventType": "Undefined",
  "id": "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a",
  "ref": "TX-20250731-000087",
  "sourceType": "Internal",
  "state": "Confirmed",
  "type": "credit",
  "updatedAt": 1753950004
}`

const indentJson = (json: string, pad: string) =>
  json.split("\n").map(l => pad + l).join("\n").trimStart()

const LEDGER_ACCOUNT_OBJECT = `{
  "cardCount": 3,
  "createdAt": 1717430400,
  "credit": true,
  "currencyISOCode": "EUR",
  "freeBalance": 1250.5,
  "id": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "multicurrency": false,
  "name": "Marketing",
  "pendingBalance": 49.5,
  "ref": "string",
  "state": "active",
  "step": "string",
  "totalBalance": 1300,
  "type": "sub",
  "updatedAt": 1717430400
}`

const BANK_ACCOUNT_OBJECT = `{
  "createdAt": 1717430400,
  "credit": true,
  "currencyISOCode": "EUR",
  "freeBalance": 15000,
  "id": "RVVNV0VVUgA3YmY0YjdmMi03MzI0LTQ4NWEtYTg0My00MDZmMDkyYjViNjE",
  "multicurrency": false,
  "name": "EUR bank account",
  "pendingBalance": 0,
  "ref": "string",
  "state": "active",
  "step": "string",
  "totalBalance": 15000,
  "type": "bank",
  "updatedAt": 1717430400
}`

export function GettingStartedContent() {
  return (
    <main className="flex-1 min-w-0 py-12 px-6 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Hero */}
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-balance">Spendbase Integration API</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Connect your applications to Spendbase for managing accounts, virtual cards, and transactions
            programmatically with API key + Ed25519 signature authentication and TLS certificate authentication.
            <RegionOnly region="eu"> Existing integrations can keep using an API token (External-Token).</RegionOnly>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-sm font-medium">API Status: Operational</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
              <span className="text-sm text-muted-foreground">Base URL:</span>
              <code className="text-sm font-mono">cards-integration-api.dev.spendbase.co</code>
            </div>
          </div>
        </div>

        <Separator />

        {/* Basic Requirements */}
        <div id="basic-requirements" className="space-y-6">
          <h2 className="text-3xl font-bold mb-4">Basic Requirements</h2>

          <div>
            <h3 className="text-xl font-semibold mb-3">1. Spendbase Account Onboarding</h3>
            <p className="text-muted-foreground leading-relaxed">
              You should have an active account. You can create an account via the link{" "}
              <code className="text-xs bg-muted px-1 py-0.5 rounded">app.spendbase.co</code> → Money → Get
              started. Then, you will pass onboarding, and we will review your data and onboard your company.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">2. Certificate Sign Request Guide</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              TLS certificate authentication is required for all API requests. Follow these steps to generate and
              submit your certificate.
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="text-base font-semibold mb-2">Generate a Private Key</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Run this in a secure location on your machine (do not share the private key):
                </p>
                <div className="p-4 bg-muted rounded-lg border border-border">
                  <code className="text-sm font-mono">openssl genrsa -out client.key 2048</code>
                </div>
                <ul className="mt-2 text-sm text-muted-foreground list-disc list-inside space-y-1">
                  <li>This creates a 2048-bit RSA key called client.key</li>
                  <li>Keep this file secret — it stays with you</li>
                </ul>
              </div>

              <div>
                <h4 className="text-base font-semibold mb-2">Create a CSR</h4>
                <p className="text-sm text-muted-foreground mb-2">Now use the private key to generate the CSR:</p>
                <div className="p-4 bg-muted rounded-lg border border-border">
                  <code className="text-sm font-mono">openssl req -new -key client.key -out client.csr</code>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">You&apos;ll be prompted for some fields:</p>
                <ul className="mt-2 text-sm text-muted-foreground list-disc list-inside space-y-1">
                  <li>Country Name (C): two-letter code (e.g., US, DE)</li>
                  <li>State or Province (ST): full name (e.g., California)</li>
                  <li>Locality Name (L): city (e.g., San Francisco)</li>
                  <li>Organization Name (O): your company/organization</li>
                  <li>Organizational Unit (OU): optional (e.g. IT Department)</li>
                  <li>
                    Common Name (CN): unique identifier for the client — usually your company name or a system
                    name. It will be used to identify your certificate during authentication.
                  </li>
                  <li>Email Address: optional</li>
                  <li>Challenge password: leave it empty</li>
                </ul>
              </div>

              <div>
                <h4 className="text-base font-semibold mb-2">Send Us the CSR</h4>
                <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                  <li>
                    Provide us with the file <code className="bg-muted px-1 py-0.5 rounded">client.csr</code> to{" "}
                    <strong>spendbase.api@spendbase.co</strong>
                  </li>
                  <li>
                    Do not send <code className="bg-muted px-1 py-0.5 rounded">client.key</code> — keep it private
                  </li>
                </ul>
                <p className="mt-2 text-sm text-muted-foreground">
                  We&apos;ll sign your CSR with our CA and return a certificate (
                  <code className="bg-muted px-1 py-0.5 rounded">client.crt</code>), which you&apos;ll use along with{" "}
                  <code className="bg-muted px-1 py-0.5 rounded">client.key</code> to connect securely.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">3. Create an API Key</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              API keys are used to authenticate all requests. To create one:
            </p>
            <ol className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="font-semibold text-foreground shrink-0">1.</span>
                Log in to{" "}
                <code className="text-xs bg-muted px-1 py-0.5 rounded">app.spendbase.co</code>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground shrink-0">2.</span>
                Navigate to <strong>Money</strong> → <strong>Settings</strong> → <strong>API Keys</strong>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground shrink-0">3.</span>
                Click <strong>Create API Key</strong> and choose scopes
              </li>
              <li className="flex gap-2">
                <span className="font-semibold text-foreground shrink-0">4.</span>
                <span>
                  Save the API key (<code className="text-xs bg-muted px-1 py-0.5 rounded">api_…</code>) and its Ed25519
                  private key
                </span>
              </li>
            </ol>
            <div className="mt-4 p-3 rounded-lg border border-amber-500/20 bg-amber-500/10">
              <p className="text-sm text-amber-800 dark:text-amber-200">
                The private key is shown only once at creation and is not stored by Spendbase. Store it securely — it
                cannot be retrieved again. If it is lost, create a new API key.
              </p>
            </div>
          </div>
          <RegionOnly region="eu">
            <p className="text-muted-foreground leading-relaxed">
              Already integrated with an API token (<code className="bg-muted px-1 py-0.5 rounded">External-Token</code>)?
              It is still supported; see <a href="#authentication-tls" className="underline">Authentication</a> below.
              New integrations should use an API key.
            </p>
          </RegionOnly>
        </div>

        <Separator />

        {/* Auth & TLS */}
        <div id="authentication-tls" className="space-y-6">
          <h2 className="text-3xl font-bold mb-4">Integration</h2>

          <div>
            <h3 className="text-xl font-semibold mb-3">Authentication</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Every request must be signed with your Ed25519 private key. Include these headers:
            </p>
            <div className="p-4 bg-muted rounded-lg border border-border space-y-1.5">
              <div><code className="text-sm font-mono text-primary">X-Api-Key</code><span className="text-sm text-muted-foreground ml-2">— your issued API key, e.g. <code className="bg-background px-1 rounded">api_&lt;hex&gt;</code></span></div>
              <div><code className="text-sm font-mono text-primary">X-Signature</code><span className="text-sm text-muted-foreground ml-2">— base64-encoded Ed25519 signature over the canonical string</span></div>
              <div><code className="text-sm font-mono text-primary">X-Timestamp</code><span className="text-sm text-muted-foreground ml-2">— Unix timestamp in milliseconds</span></div>
              <div><code className="text-sm font-mono text-primary">X-Nonce</code><span className="text-sm text-muted-foreground ml-2">— unique value per request (e.g. UUID v4). Reusing returns <code className="bg-background px-1 rounded text-xs">401</code></span></div>
              <div><code className="text-sm font-mono text-primary">Content-Type: application/json</code><span className="text-sm text-muted-foreground ml-2">— required when request has a body</span></div>
            </div>

            <h4 className="text-base font-semibold mt-5 mb-2">String to Sign</h4>
            <p className="text-sm text-muted-foreground mb-2">Build the exact string then sign it with Ed25519:</p>
            <div className="p-4 bg-muted rounded-lg border border-border font-mono text-xs leading-relaxed">
              HTTP_METHOD + &quot;\n&quot; +<br/>
              REQUEST_PATH + &quot;\n&quot; +<br/>
              CANONICAL_QUERY_STRING + &quot;\n&quot; +<br/>
              SHA256_HEX(BODY) + &quot;\n&quot; +<br/>
              X_TIMESTAMP + &quot;\n&quot; +<br/>
              X_NONCE
            </div>
            <ul className="mt-3 text-sm text-muted-foreground list-disc list-inside space-y-1">
              <li><code className="bg-muted px-1 py-0.5 rounded">HTTP_METHOD</code>: uppercase, e.g. <code className="bg-muted px-1 py-0.5 rounded">GET</code>, <code className="bg-muted px-1 py-0.5 rounded">POST</code></li>
              <li><code className="bg-muted px-1 py-0.5 rounded">REQUEST_PATH</code>: full path including base, e.g. <code className="bg-muted px-1 py-0.5 rounded">/cards-adapter/v1/public/accounts/bank-accounts</code></li>
              <li><code className="bg-muted px-1 py-0.5 rounded">CANONICAL_QUERY_STRING</code>: keys sorted lexicographically, values URL-escaped, joined as <code className="bg-muted px-1 py-0.5 rounded">key=value&amp;key=value</code>. Empty when no query.</li>
              <li><code className="bg-muted px-1 py-0.5 rounded">SHA256_HEX(BODY)</code>: hex-encoded SHA-256 of raw body bytes. Empty body: <code className="bg-muted px-1 py-0.5 rounded text-xs">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</code></li>
            </ul>
          </div>
          <RegionOnly region="eu">
            <div>
              <h3 className="text-xl font-semibold mb-3">Alternative: API token</h3>
              <p className="text-muted-foreground leading-relaxed">
                Integrations that received an API token from Spendbase can keep using it instead of an API key. Send it
                in the <code className="bg-muted px-1 py-0.5 rounded">External-Token</code> header (no signing headers
                needed), plus <code className="bg-muted px-1 py-0.5 rounded">Content-Type: application/json</code> if a
                body is provided. Scopes apply to API keys only.
              </p>
              <div className="mt-4 p-4 bg-muted rounded-lg border border-border">
                <p className="text-sm font-medium mb-2">Authentication Header</p>
                <code className="text-sm font-mono text-primary">External-Token: your_token_here</code>
              </div>
            </div>
          </RegionOnly>

          <div>
            <h3 className="text-xl font-semibold mb-3">TLS</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Certificates <code className="bg-muted px-1 py-0.5 rounded">client.crt</code> and{" "}
              <code className="bg-muted px-1 py-0.5 rounded">client.key</code> are required for TLS. The browser
              certificate manager could be used for certificate import.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-2">
              Another way is using curl with params for API requests:
            </p>
            <div className="p-4 bg-muted rounded-lg border border-border">
              <code className="text-sm font-mono">curl --cert client.crt --key client.key</code>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Rate limits and retries</h3>
            <ul className="list-disc list-inside space-y-1.5 text-muted-foreground leading-relaxed">
              <li>
                Up to 100 requests per minute per client IP. Above that the API returns{" "}
                <code className="bg-muted px-1 py-0.5 rounded">429</code> with{" "}
                <code className="bg-muted px-1 py-0.5 rounded">{`{"error": "Too many requests"}`}</code>. A{" "}
                <code className="bg-muted px-1 py-0.5 rounded">429</code> can also come from the card provider when it
                rate-limits requests.
              </li>
              <li>
                The limit is one counter shared by all endpoints: reads and writes count toward the same 100 requests.
              </li>
              <li>
                The window is fixed, not rolling: it starts with your first request and resets 60 seconds later. There is
                no burst allowance and no penalty period — once the window resets, requests are accepted again.
              </li>
              <li>
                A <code className="bg-muted px-1 py-0.5 rounded">429</code> response includes{" "}
                <code className="bg-muted px-1 py-0.5 rounded">Retry-After</code> — the number of seconds until the
                window resets. Wait that long before retrying. Other responses include{" "}
                <code className="bg-muted px-1 py-0.5 rounded">X-RateLimit-Limit</code>,{" "}
                <code className="bg-muted px-1 py-0.5 rounded">X-RateLimit-Remaining</code> and{" "}
                <code className="bg-muted px-1 py-0.5 rounded">X-RateLimit-Reset</code> (seconds until the window
                resets).
              </li>
              <li>
                A <code className="bg-muted px-1 py-0.5 rounded">429</code> with{" "}
                <code className="bg-muted px-1 py-0.5 rounded">{`{"error": "Too many requests"}`}</code> is returned
                before the request is processed, so nothing was executed — it is safe to retry a write request after{" "}
                <code className="bg-muted px-1 py-0.5 rounded">Retry-After</code>.
              </li>
              <RegionOnly region="us">
                <li>
                  Transfer money, Transfer with note: 5 requests per minute, 30 requests per hour.
                </li>
              </RegionOnly>
              <li>
                Write requests are not idempotent and there is no idempotency key. If a request times out, check the
                result (e.g. list the cards or transactions) before retrying, otherwise a retry can create a second card
                or move money twice.
              </li>
            </ul>
          </div>

          <div className="flex gap-3 rounded-lg border border-orange-500/20 bg-orange-500/10 p-4">
            <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
                Keep your credentials secure
              </p>
              <p className="mt-1 text-sm text-orange-800 dark:text-orange-200">
                Do not share your private key (<code className="bg-orange-100 dark:bg-orange-900/50 px-1 rounded">client.key</code>), Ed25519 private key, API key
                <RegionOnly region="eu"> or API token</RegionOnly> in publicly accessible areas such as GitHub,
                client-side code, or any other public spaces.
              </p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Go signing example */}
        <div id="go-signing-example" className="space-y-6">
          <h2 className="text-3xl font-bold mb-4">Go Signing Example</h2>
          <p className="text-muted-foreground leading-relaxed">
            Full working example that builds the canonical string, signs it with Ed25519, and sends a signed request.
          </p>
          <ResponseBlock status="Go">{`package main

import (
    "bytes"
    "crypto/ed25519"
    "crypto/sha256"
    "encoding/base64"
    "encoding/hex"
    "fmt"
    "io"
    "net/http"
    "net/url"
    "os"
    "sort"
    "strconv"
    "strings"
    "time"

    "github.com/google/uuid"
)

func buildStringToSign(method, path, rawQuery string, body []byte, timestamp, nonce string) string {
    values, _ := url.ParseQuery(rawQuery)
    keys := make([]string, 0, len(values))
    for k := range values {
        keys = append(keys, k)
    }
    sort.Strings(keys)

    parts := make([]string, 0, len(values))
    for _, k := range keys {
        vals := values[k]
        sort.Strings(vals)
        for _, v := range vals {
          parts = append(parts, url.QueryEscape(k)+"="+url.QueryEscape(v))
        }
    }

    h := sha256.Sum256(body)
    return fmt.Sprintf("%s\\n%s\\n%s\\n%s\\n%s\\n%s",
        method,
        path,
        strings.Join(parts, "&"),
        hex.EncodeToString(h[:]),
        timestamp,
        nonce,
    )
}

func signedRequest(baseURL, apiKey string, privateKey ed25519.PrivateKey, method, routePath string, body []byte) (*http.Request, error) {
    base, err := url.Parse(baseURL)
    if err != nil {
        return nil, err
    }

    pathOnly, rawQuery, _ := strings.Cut(routePath, "?")
    signPath := strings.TrimRight(base.Path, "/") + pathOnly
    timestamp := strconv.FormatInt(time.Now().UnixMilli(), 10)
    nonce := uuid.NewString()

    sts := buildStringToSign(method, signPath, rawQuery, body, timestamp, nonce)
    signature := base64.StdEncoding.EncodeToString(ed25519.Sign(privateKey, []byte(sts)))

    var r io.Reader
    if body != nil {
        r = bytes.NewReader(body)
    }
    req, err := http.NewRequest(method, strings.TrimRight(baseURL, "/")+routePath, r)
    if err != nil {
        return nil, err
    }
    if body != nil {
        req.Header.Set("Content-Type", "application/json")
    }
    req.Header.Set("X-Api-Key", apiKey)
    req.Header.Set("X-Signature", signature)
    req.Header.Set("X-Timestamp", timestamp)
    req.Header.Set("X-Nonce", nonce)
    return req, nil
}

func example() error {
    // The base64-encoded private key you received when creating the API key.
    raw, err := base64.StdEncoding.DecodeString(os.Getenv("SPENDBASE_API_PRIVATE_KEY"))
    if err != nil {
        return err
    }
    if len(raw) != ed25519.PrivateKeySize {
        return fmt.Errorf("private key must be %d bytes, got %d", ed25519.PrivateKeySize, len(raw))
    }

    req, err := signedRequest(
        "https://gw.dev.spendbase.co/cards-adapter/v1",
        "api_<hex>",
        ed25519.PrivateKey(raw),
        "GET",
        "/public/accounts/bank-accounts",
        nil,
    )
    if err != nil {
        return err
    }

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        return err
    }
    defer resp.Body.Close()
    return nil
}`}</ResponseBlock>
        </div>
        <PageNav />
      </div>
    </main>
  )
}

function QuickStartStep({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="flex gap-4">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
        {n}
      </span>
      <div className="min-w-0 flex-1 space-y-2">
        <h2 className="text-xl font-semibold">{title}</h2>
        <div className="space-y-2 text-muted-foreground leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

export function QuickStartContent() {
  const code = "bg-muted px-1 py-0.5 rounded text-xs"
  return (
    <main className="flex-1 min-w-0 py-12 px-6 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <div id="quick-start">
          <h1 className="text-4xl font-bold tracking-tight">Quick Start</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            The steps to go from a new integration to your first card. Complete{" "}
            <RegionLink href="/docs/getting-started">Getting Started</RegionLink> first: you need TLS certificates and an
            API key<RegionOnly region="eu"> (or an existing API token)</RegionOnly> to call the API.
          </p>
        </div>

        <Separator />

        <h2 id="issue-a-card" className="text-2xl font-semibold">Issue a card</h2>

        <div className="space-y-10">
          <QuickStartStep id="qs-bank-account" n={1} title="Get your bank account">
            <p>
              Call <RegionLink href="/docs/accounts#get-bank-accounts">Get bank accounts</RegionLink>
              <RegionOnly region="eu">
                {" "}and pick the bank account for your currency (e.g. <code className={code}>EUR</code>)
              </RegionOnly>
              . Take its <code className={code}>id</code>.
            </p>
          </QuickStartStep>

          <QuickStartStep id="qs-ledger-accounts" n={2} title="Get your accounts">
            <p>
              Call <RegionLink href="/docs/accounts#get-ledger-accounts">Get ledger accounts</RegionLink> with the bank
              account <code className={code}>id</code>.
            </p>
            <RegionOnly region="eu">
              <p>
                Take the <code className={code}>id</code> of the master account. Cards can be issued on it directly.
              </p>
            </RegionOnly>
            <RegionOnly region="us">
              <p>
                A sub-account named <code className={code}>Main budget</code> is already created for you. Take its{" "}
                <code className={code}>id</code>: you can issue cards on it right away.
              </p>
            </RegionOnly>
          </QuickStartStep>

          <QuickStartStep id="qs-sub-account" n={3} title="Create a sub-account (optional)">
            <p>
              Sub-accounts work as separate budgets. Create one with{" "}
              <RegionLink href="/docs/accounts#create-account">Create account</RegionLink>, passing the bank account{" "}
              <code className={code}>id</code> from step 1 as <code className={code}>ledgerBankAccountId</code>.
            </p>
            <RegionOnly region="us">
              <p>
                In the US a sub-account name can be at most 13 characters, and a new sub-account starts with no funds:
                cards on it are declined until the Spendbase team funds it.
              </p>
              <p>
                Once sub-accounts are funded, you can move money between them yourself with{" "}
                <RegionLink href="/docs/accounts#transfer-money">Transfer money</RegionLink> (rate limit: 5 requests
                per minute, 30 requests per hour).
              </p>
            </RegionOnly>
          </QuickStartStep>

          <RegionOnly region="eu">
            <QuickStartStep id="qs-cardholder" n={4} title="Create a cardholder">
              <p>
                Every card needs a verified cardholder. Create one with{" "}
                <RegionLink href="/docs/cards#add-cardholder">Add cardholder</RegionLink>. The email must be unique;
                preferably use an email on your own domain.
              </p>
              <p>
                The cardholder then has to pass KYC verification. On the development environment, contact the Spendbase
                team and we will approve it for you.
              </p>
              <p>
                Check the verification status with{" "}
                <RegionLink href="/docs/cards#get-cardholder">Get cardholder</RegionLink> or{" "}
                <RegionLink href="/docs/cards#get-team-cardholders">Get team cardholders</RegionLink>. Continue once the
                status is <code className={code}>Approved</code>.
              </p>
            </QuickStartStep>
          </RegionOnly>

          <RegionOnly region="eu">
            <QuickStartStep id="qs-create-card" n={5} title="Issue a card">
              <p>
                Call <RegionLink href="/docs/cards#create-card">Create card</RegionLink> with:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <code className={code}>accountId</code>: the master account or a sub-account{" "}
                  <code className={code}>id</code>
                </li>
                <li>
                  <code className={code}>spendbaseUserId</code>: the cardholder <code className={code}>id</code>{" "}
                  returned by Add cardholder
                </li>
              </ul>
              <p>
                For a physical card, also pass <code className={code}>cardType</code>{" "}
                <code className={code}>PHYSICAL</code> (exactly, in upper case) and a{" "}
                <code className={code}>delivery</code> address; see{" "}
                <RegionLink href="/docs/cards#create-card">Create card</RegionLink>.
              </p>
            </QuickStartStep>
          </RegionOnly>
          <RegionOnly region="us">
            <QuickStartStep id="qs-create-card" n={4} title="Issue a card">
              <p>
                Call <RegionLink href="/docs/cards#create-card">Create card</RegionLink> with:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <code className={code}>accountId</code>: the sub-account <code className={code}>id</code>
                </li>
                <li>
                  <code className={code}>cardName</code>: a name for the card
                </li>
                <li>
                  <code className={code}>email</code>: the email the Spendbase account was created with
                </li>
              </ul>
              <p>
                Set a spending limit with <RegionLink href="/docs/cards#set-limit">Set limit</RegionLink> after the card
                is created.
              </p>
            </QuickStartStep>
          </RegionOnly>
        </div>

        <RegionOnly region="eu">
          <PhysicalCardGuide />
          <TokenizeCardGuide />
        </RegionOnly>
        <PageNav />
      </div>
    </main>
  )
}

// Ordering a physical card (EU only): from the fee check to the cardholder's own PIN.
function PhysicalCardGuide() {
  const code = "bg-muted px-1 py-0.5 rounded text-xs"
  return (
    <div className="space-y-8">
      <Separator />

      <div className="space-y-3">
        <h2 id="order-a-physical-card" className="text-2xl font-semibold">Order a physical card</h2>
        <p className="text-muted-foreground leading-relaxed">
          How to order a physical card for a cardholder, follow its delivery and hand over its PIN. You need an
          account and a cardholder: steps 1–4 of <a href="#issue-a-card" className="underline">Issue a card</a>.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          The cardholder does not have to be approved yet. A card ordered before approval is created with status{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-xs">NEW</code>, and the issuing fee stays reserved; the
          card is produced and shipped once the cardholder passes verification.
        </p>
      </div>

      <div className="space-y-10">
        <QuickStartStep id="qs-physical-balance" n={1} title="Check the account balance">
          <p>
            Ordering a physical card reserves the physical card issuing fee on the account the card is issued on. The
            fee depends on your company&apos;s pricing plan.
          </p>
          <p>
            Check that the account can cover it with{" "}
            <RegionLink href="/docs/accounts#get-account-by-id">Get account by ID</RegionLink> (
            <code className={code}>freeBalance</code>). If it cannot, the order is refused with{" "}
            <code className={code}>INSUFFICIENT_FUNDS_FOR_ISSUING_FEE</code>; top up the account or move money to it
            with <RegionLink href="/docs/accounts#transfer-money">Transfer money</RegionLink>.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-physical-order" n={2} title="Order the card">
          <p>
            Call <RegionLink href="/docs/cards#create-card">Create card</RegionLink> with:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <code className={code}>accountId</code>: the master account or a sub-account{" "}
              <code className={code}>id</code>
            </li>
            <li>
              <code className={code}>spendbaseUserId</code>: the cardholder <code className={code}>id</code>
            </li>
            <li>
              <code className={code}>cardType</code>: <code className={code}>PHYSICAL</code> (exactly, in upper case)
            </li>
            <li>
              <code className={code}>delivery</code>: the address the card is sent to
            </li>
          </ul>
          <p>
            <code className={code}>cardType</code> and <code className={code}>delivery</code> are both required for a
            physical card. The fields of <code className={code}>delivery</code> and the error codes you can get are
            listed in <RegionLink href="/docs/cards#create-card">Create card</RegionLink>.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-physical-delivery" n={3} title="Wait for the delivery">
          <p>
            Each change of the delivery status is sent to you as a{" "}
            <RegionLink href="/docs/webhooks#card-delivery">Card Delivery</RegionLink> webhook: usually{" "}
            <code className={code}>PENDING</code>, then <code className={code}>IN_TRANSIT</code>, then{" "}
            <code className={code}>DELIVERED</code>.
          </p>
          <p>
            You can also read <code className={code}>deliveryStatus</code> at any time with{" "}
            <RegionLink href="/docs/cards#get-card">Get card</RegionLink>, or list physical cards with{" "}
            <RegionLink href="/docs/cards#get-all-cards">Get all cards</RegionLink> and{" "}
            <code className={code}>cardType=PHYSICAL</code>.
          </p>
          <p>
            If the status becomes <code className={code}>FAILED</code> or <code className={code}>RETURNED</code>,
            terminate the card and order a new one.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-physical-pin" n={4} title="Get the PIN">
          <p>
            Once the card is <code className={code}>DELIVERED</code>,{" "}
            <RegionLink href="/docs/cards#get-card-details">Get card details</RegionLink> and{" "}
            <RegionLink href="/docs/cards#get-card-frame">Get card frame</RegionLink> also return the card&apos;s
            original <code className={code}>pin</code>. Before delivery, the PIN is not returned. Use Get card frame if
            your company is not PCI DSS compliant.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-physical-atm" n={5} title="Change the PIN at an ATM">
          <p>
            The cardholder changes the original PIN to their own at an ATM, using the original PIN from step 4.
          </p>
          <Note warning>
            <p>
              Until the PIN is changed, the card cannot be used as a physical card: it works only like a virtual card,
              for payments with the card number, expiry date and security code.
            </p>
          </Note>
          <p>Once the PIN is changed, the card is fully set up and can be used as a physical card.</p>
        </QuickStartStep>
      </div>
    </div>
  )
}

// Adding a card to a wallet by hand (EU only): what the cardholder does, and the
// webhooks and endpoints that follow it.
function TokenizeCardGuide() {
  const code = "bg-muted px-1 py-0.5 rounded text-xs"
  return (
    <div className="space-y-8">
      <Separator />

      <div className="space-y-3">
        <h2 id="tokenize-a-card" className="text-2xl font-semibold">Tokenize a card</h2>
        <p className="text-muted-foreground leading-relaxed">
          How a cardholder adds a card to a phone wallet, and what your system receives along the way. The wallet
          verifies the cardholder with a one-time code, which Spendbase sends to you as a webhook, not by SMS or e-mail:
          your system passes it on.
        </p>
        <Note warning>
          <p>Only Google Pay is supported for now.</p>
        </Note>
      </div>

      <div className="space-y-10">
        <QuickStartStep id="qs-tokenize-card" n={1} title="Have a card">
          <p>
            You need an active card: complete <a href="#issue-a-card" className="underline">Issue a card</a> above first.
          </p>
          <p>
            Set up your webhook endpoint for the{" "}
            <RegionLink href="/docs/webhooks#card-otp">Card OTP</RegionLink> and{" "}
            <RegionLink href="/docs/webhooks#card-token">Card Token</RegionLink> webhooks: the one-time code arrives
            only as a webhook.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-tokenize-details" n={2} title="Show the card details to the cardholder">
          <p>
            Get the card number, expiry date and security code with{" "}
            <RegionLink href="/docs/cards#get-card-details">Get card details</RegionLink>, or show them in{" "}
            <RegionLink href="/docs/cards#get-card-frame">Get card frame</RegionLink> if your company is not PCI DSS
            compliant.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-tokenize-wallet" n={3} title="Enter the card in Google Wallet">
          <p>
            In Google Wallet the cardholder adds a payment card and enters its details by hand. Once the details are
            submitted, you receive a <RegionLink href="/docs/webhooks#card-token">Card Token</RegionLink> webhook with{" "}
            <code className={code}>event</code> <code className={code}>CREATED</code> and{" "}
            <code className={code}>status</code> <code className={code}>INACTIVE</code>. Save its{" "}
            <code className={code}>tokenUniqueReference</code>.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-tokenize-email" n={4} title="Choose to verify by e-mail">
          <p>
            The wallet asks how to verify the cardholder. The cardholder chooses to get the code by e-mail.
          </p>
          <p>
            Spendbase then sends you a <RegionLink href="/docs/webhooks#card-otp">Card OTP</RegionLink> webhook with{" "}
            <code className={code}>requestor</code> <code className={code}>TOKENIZATION</code> and{" "}
            <code className={code}>auth_method</code> <code className={code}>4</code>. The code is in{" "}
            <code className={code}>validation_value</code>. No e-mail is sent to the cardholder.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-tokenize-code" n={5} title="Enter the code in the wallet">
          <p>
            Show <code className={code}>validation_value</code> to the cardholder, who enters it in Google Wallet. If
            the cardholder asks the wallet for a new code, a new Card OTP webhook follows.
          </p>
          <p>
            Once the wallet approves the code, you receive a{" "}
            <RegionLink href="/docs/webhooks#card-token">Card Token</RegionLink> webhook with{" "}
            <code className={code}>event</code> <code className={code}>STATUS_CHANGED</code> and{" "}
            <code className={code}>status</code> <code className={code}>ACTIVE</code>. The card can now pay from the
            phone.
          </p>
        </QuickStartStep>

        <QuickStartStep id="qs-tokenize-manage" n={6} title="Manage the token">
          <p>The token now shows in the card&apos;s tokens, and you can manage it through the API:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <RegionLink href="/docs/cards#get-card-tokens">Get card tokens</RegionLink> and{" "}
              <RegionLink href="/docs/cards#get-card-token">Get card token</RegionLink>
            </li>
            <li>
              <RegionLink href="/docs/cards#suspend-card-token">Suspend card token</RegionLink> and{" "}
              <RegionLink href="/docs/cards#resume-card-token">Resume card token</RegionLink>: pause and restore payments
              from that phone without blocking the card
            </li>
            <li>
              <RegionLink href="/docs/cards#delete-card-token">Delete card token</RegionLink>: remove the card from that
              wallet for good
            </li>
          </ul>
          <p>
            Each change, whether made through the API, by the cardholder in the wallet or by locking the card, is also
            sent as a Card Token webhook with <code className={code}>event</code>{" "}
            <code className={code}>STATUS_CHANGED</code>.
          </p>
        </QuickStartStep>
      </div>
    </div>
  )
}

// Decline Account (Decline Fee, EU only). Shapes: cards-adapter internal/controllers/decline_account.go and
// gen/cards-router/spec.yaml (dto.DeclineAccount*, dto.DeclineRate*).
function DeclineAccountNotFound() {
  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-2">
      <p className="text-sm font-medium">404 Not Found</p>
      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
        <li>
          <code className="bg-muted px-1 py-0.5 rounded">{`{"error": "Not found"}`}</code> — the Decline Account is not
          available to the company
        </li>
      </ul>
    </div>
  )
}

function DeclineAccountSection() {
  const c = "bg-muted px-1 py-0.5 rounded text-xs"
  return (
    <>
      <Separator />

      {/* Decline Account overview */}
      <div id="decline-account" className="space-y-4">
        <h2 className="text-2xl font-semibold">Decline Account</h2>
        <p className="text-muted-foreground leading-relaxed">
          Decline fees are charged to the company Decline Account. These endpoints return its balance, its entries
          (fees, fee reversals, top-ups and adjustments) and the company decline rate. When the Decline Account is not
          available to the company, every endpoint returns <code className={c}>404</code>{" "}
          <code className={c}>{`{"error": "Not found"}`}</code>.
        </p>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 leading-relaxed">
          <li>
            Money is a USD decimal string with 2 decimals, e.g. <code className={c}>&quot;-12.50&quot;</code>. A balance
            below 0 is a debt, above 0 a deposit.
          </li>
          <li>Dates are UTC.</li>
          <li>
            New entries are also announced by the{" "}
            <RegionLink href="/docs/webhooks#decline-fee-events">Decline Fee webhooks</RegionLink>.
          </li>
        </ul>
      </div>

      <Separator />

      {/* Get Decline Account */}
      <div id="get-decline-account" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <GetBadge />
          <code className="text-sm font-mono">/decline-account</code>
        </div>
        <ScopeBadge scope="accountsRead" />
        <h2 className="text-2xl font-semibold">Get Decline Account</h2>
        <p className="text-muted-foreground leading-relaxed">Returns the current balance of the Decline Account.</p>
        <ResponseBlock>{`{
  "balanceUsd": "-12.50",
  "currencyISOCode": "USD",
  "isDebt": true
}`}</ResponseBlock>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          <li>
            <code className={c}>balanceUsd</code> (string) — balance in USD with 2 decimals. Below 0 is a debt, above 0 a
            deposit.
          </li>
          <li><code className={c}>currencyISOCode</code> (string) — always <code className={c}>USD</code>.</li>
          <li>
            <code className={c}>isDebt</code> (boolean) — <code className={c}>true</code> when{" "}
            <code className={c}>balanceUsd</code> is below 0.
          </li>
        </ul>
        <DeclineAccountNotFound />
      </div>

      <Separator />

      {/* Get Decline Account entries */}
      <div id="get-decline-account-entries" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <GetBadge />
          <code className="text-sm font-mono">/decline-account/entries</code>
        </div>
        <ScopeBadge scope="accountsRead" />
        <h2 className="text-2xl font-semibold">Get Decline Account entries</h2>
        <p className="text-muted-foreground leading-relaxed">
          Returns the Decline Account entries, newest first, one page at a time, together with the current balance. There
          are no period or type filters.
        </p>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Query Parameters</h3>
          <div className="space-y-2">
            <Param name="page" type="integer">Page number, from 1. Defaults to 1.</Param>
            <Param name="limit" type="integer">Entries per page, 1–100. Defaults to 20.</Param>
          </div>
        </div>
        <ResponseBlock>{`{
  "balanceUsd": "99.50",
  "entries": [
    {
      "amountUsd": "-0.50",
      "createdAt": "2026-11-10T12:15:04Z",
      "id": "5f2b8c1e-3d4a-4b6c-9e8f-1a2b3c4d5e6f",
      "transaction": {
        "amount": "10.00",
        "authorizedAt": "2026-11-10T11:59:58Z",
        "currencyISOCode": "EUR",
        "merchantName": "ACME",
        "transactionId": "3a4b5c6d-7e8f-4091-a2b3-c4d5e6f7a8b9",
        "tribeTransactionId": "7c9e6679-7425-40de-944b-e07fc1f90ae7"
      },
      "type": "DECLINE_FEE"
    },
    {
      "amountUsd": "100.00",
      "createdAt": "2026-11-09T08:00:00Z",
      "id": "9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d",
      "reference": "WIRE-42",
      "type": "TOP_UP"
    }
  ],
  "limit": 20,
  "page": 1,
  "total": 2
}`}</ResponseBlock>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          <li><code className={c}>total</code> (integer) — number of entries on all pages.</li>
          <li><code className={c}>balanceUsd</code> (string) — current balance in USD.</li>
          <li>
            <code className={c}>entries[].id</code> (string) — entry ID, the same value as{" "}
            <code className={c}>entryId</code> in the Decline Fee webhooks.
          </li>
          <li><code className={c}>entries[].type</code> (string) — entry type, see values below.</li>
          <li><code className={c}>entries[].amountUsd</code> (string) — signed amount in USD: a fee is negative.</li>
          <li><code className={c}>entries[].createdAt</code> (string) — when the entry was recorded. RFC 3339, UTC.</li>
          <li>
            <code className={c}>entries[].reference</code> (string) — top-up reference (e.g. the wire reference) or the
            adjustment reason. Omitted on other entries.
          </li>
          <li>
            <code className={c}>entries[].transaction</code> (object) — the declined card transaction behind a{" "}
            <code className={c}>DECLINE_FEE</code> or <code className={c}>DECLINE_FEE_REVERSAL</code> entry. Omitted on
            other entries.
          </li>
        </ul>
        <div className="rounded-lg border border-border bg-card p-4 space-y-4">
          <EnumValues
            name="type"
            values={[
              ["DECLINE_FEE", "A decline fee was charged. Negative amount."],
              ["DECLINE_FEE_REVERSAL", "A charged decline fee was returned to the balance. Positive amount."],
              ["TOP_UP", "A payment to the Decline Account was recorded. Positive amount."],
              ["ADJUSTMENT", "A correction to the balance. Positive or negative amount."],
            ]}
          />
          <p className="text-sm text-muted-foreground">
            Handle an unknown <code className={c}>type</code> without failing: new values can be added.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <p className="text-sm font-medium">transaction</p>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
            <li>
              <code className={c}>tribeTransactionId</code> — the <code className={c}>transactionId</code> sent in the{" "}
              <RegionLink href="/docs/webhooks#card-decline">Card Decline</RegionLink> and Decline Fee webhooks
            </li>
            <li>
              <code className={c}>transactionId</code> — the ID for{" "}
              <RegionLink href="/docs/transactions#get-transaction-details">Get transaction details</RegionLink>
            </li>
            <li><code className={c}>merchantName</code> — merchant name</li>
            <li>
              <code className={c}>amount</code>, <code className={c}>currencyISOCode</code> — the declined amount, in the
              card billing currency (not always USD)
            </li>
            <li><code className={c}>authorizedAt</code> — when the transaction was declined. RFC 3339, UTC</li>
          </ul>
          <p className="text-sm text-muted-foreground">
            Fields other than <code className={c}>tribeTransactionId</code> are omitted when empty.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <p className="text-sm font-medium">400 Bad Request</p>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
            <li>
              <code className="bg-muted px-1 py-0.5 rounded">page must be a whole number</code> /{" "}
              <code className="bg-muted px-1 py-0.5 rounded">limit must be a whole number</code>
            </li>
            <li><code className="bg-muted px-1 py-0.5 rounded">page must be between 1 and 1073741824</code></li>
            <li><code className="bg-muted px-1 py-0.5 rounded">limit must be between 1 and 100</code></li>
          </ul>
          <p className="text-sm text-muted-foreground">
            Returned as <code className={c}>{`{"error": "..."}`}</code>.
          </p>
        </div>
        <DeclineAccountNotFound />
      </div>

      <Separator />

      {/* Get decline rate */}
      <div id="get-decline-rate" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <GetBadge />
          <code className="text-sm font-mono">/decline-account/decline-rate</code>
        </div>
        <ScopeBadge scope="accountsRead" />
        <h2 className="text-2xl font-semibold">Get decline rate</h2>
        <p className="text-muted-foreground leading-relaxed">
          Returns the company decline rate for two periods, each compared with the period before it (UTC):{" "}
          <code className={c}>monthToDate</code> is this month so far against the same days of the previous month,{" "}
          <code className={c}>today</code> is today against yesterday.
        </p>
        <ResponseBlock>{`{
  "monthToDate": {
    "changePp": "+1.2",
    "current": {
      "authorizations": 160,
      "declines": 10,
      "from": "2026-11-01",
      "rate": "6.2",
      "to": "2026-11-11"
    },
    "previous": {
      "authorizations": 200,
      "declines": 10,
      "from": "2026-10-01",
      "rate": "5.0",
      "to": "2026-10-11"
    }
  },
  "today": {
    "current": {
      "authorizations": 0,
      "declines": 0,
      "from": "2026-11-11",
      "to": "2026-11-11"
    },
    "previous": {
      "authorizations": 4,
      "declines": 1,
      "from": "2026-11-10",
      "rate": "25.0",
      "to": "2026-11-10"
    }
  }
}`}</ResponseBlock>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          <li>
            <code className={c}>current</code> / <code className={c}>previous</code> (object) — one period:{" "}
            <code className={c}>from</code> and <code className={c}>to</code> (<code className={c}>YYYY-MM-DD</code>, UTC,
            inclusive), the <code className={c}>authorizations</code> and <code className={c}>declines</code> counts, and{" "}
            <code className={c}>rate</code>.
          </li>
          <li>
            <code className={c}>rate</code> (string) — decline rate in percent with 1 decimal, e.g.{" "}
            <code className={c}>&quot;6.2&quot;</code>. Omitted when the period has no authorizations.
          </li>
          <li>
            <code className={c}>changePp</code> (string) — current rate minus previous rate in percentage points, e.g.{" "}
            <code className={c}>&quot;+1.1&quot;</code> or <code className={c}>&quot;-0.4&quot;</code>. Omitted when
            either rate is missing.
          </li>
        </ul>
        <DeclineAccountNotFound />
      </div>
    </>
  )
}

export function AccountsContent() {
  return (
    <main className="flex-1 min-w-0 py-12 px-6 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold tracking-tight">Accounts</h1>

          <RegionOnly region="eu">
            {/* Get accounts by currency */}
            <div id="get-accounts-by-currency" className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <GetBadge />
                <code className="text-sm font-mono">/accounts/accounts/:currency</code>
              </div>
              <ScopeBadge scope="accountsRead" />
              <h2 className="text-2xl font-semibold">Get a list of all accounts</h2>
              <p className="text-muted-foreground leading-relaxed">
                Currency (EUR, USD…) as path param. The response includes sub-accounts and the master-account in
                the requested currency. Account data contains ID, name, balance info, etc. Errors return the
                matching status code with <code className="bg-muted px-1 py-0.5 rounded text-xs">{`{"error": "..."}`}</code>.
              </p>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Path Parameters</h3>
                <div className="space-y-2">
                  <Param name="currency" type="string" required>ISO 4217 alphabetic currency code, e.g. EUR</Param>
                </div>
              </div>
              <div className="rounded-lg border border-border bg-card p-4 space-y-4">
                <EnumValues
                  name="tribeAccountStatus — account status at the card provider"
                  values={[
                    ["A", "Active. The account is open and can be used."],
                    ["B", "Blocked. Operations on the account are blocked."],
                    ["P", "Pending. The account is being opened at the provider."],
                    ["R", "Rejected. The provider declined to open the account."],
                    ["S", "Suspended. The account is temporarily suspended by the provider."],
                  ]}
                />
                <EnumValues
                  name="tribeCreationStatus — result of creating the account at the provider"
                  values={[
                    ["SUCCESS", "The account was created at the provider."],
                    ["PENDING", "Creation was requested and is waiting for the provider to confirm."],
                    ["ERROR", "The provider failed to create the account."],
                    ["UNKNOWN", "The creation result could not be determined."],
                  ]}
                />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <code className="bg-muted px-1 py-0.5 rounded text-xs">availableBalance</code> is omitted when unknown.
              </p>
              <ResponseBlock>{`{
  "masterAccounts": [
    {
      "availableBalance": 15000,
      "createRequestBody": {
        "accountName": "string",
        "holderId": 0,
        "requestReferenceId": "string",
        "spendbaseTeamId": "string",
        "spendbaseUserId": "string"
      },
      "createResponseBody": {
        "holder_id": 0,
        "id": 0
      },
      "id": "string",
      "spendbaseTeamId": "string",
      "spendbaseUserId": "string",
      "tribeAccountCurrencyISONum": "978",
      "tribeAccountId": 0,
      "tribeAccountRequestReferenceId": "string",
      "tribeAccountStatus": "A",
      "tribeCreationStatus": "SUCCESS",
      "tribeHolderId": 0
    }
  ],
  "subAccounts": [
    {
      "accountName": "Marketing",
      "availableBalance": 1250.5,
      "createRequestBody": {
        "accountName": "Marketing",
        "holderId": 0,
        "requestReferenceId": "string",
        "spendbaseTeamId": "string",
        "spendbaseUserId": "string"
      },
      "createResponseBody": {
        "holder_id": 0,
        "id": 0
      },
      "id": "string",
      "spendbaseTeamId": "string",
      "spendbaseUserId": "string",
      "tribeAccountCurrencyISONum": "978",
      "tribeAccountId": 0,
      "tribeAccountRequestReferenceId": "string",
      "tribeAccountStatus": "A",
      "tribeCreationStatus": "SUCCESS",
      "tribeHolderId": 0
    }
  ]
}`}</ResponseBlock>
            </div>

            <Separator />
          </RegionOnly>

          {/* Get bank accounts */}
          <div id="get-bank-accounts" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/accounts/bank-accounts</code>
            </div>
            <ScopeBadge scope="accountsRead" />
            <h2 className="text-2xl font-semibold">Get a list of bank accounts</h2>
            <p className="text-muted-foreground leading-relaxed">
              The response is a JSON array of bank accounts (one per currency) with ledger IDs and balances.
              The <code className="bg-muted px-1 py-0.5 rounded text-xs">id</code> of each entry is the{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">ledgerId</code> /{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">ledgerBankAccountId</code> used by the other
              account routes. Fields with zero/empty values may be omitted.
            </p>
            <ResponseBlock>{`[${BANK_ACCOUNT_OBJECT.split("\n").map(l => "  " + l).join("\n").trimStart()}
]`}</ResponseBlock>
          </div>

          <Separator />

          {/* Create account */}
          <div id="create-account" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PostBadge />
              <code className="text-sm font-mono">/accounts/account</code>
            </div>
            <ScopeBadge scope="accountsWrite" />
            <h2 className="text-2xl font-semibold">Create account</h2>
            <p className="text-muted-foreground leading-relaxed">
              Responds with the new account name, ID and ledger ID if creation succeeded.{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">accountLedgerId</code> is the ledger ID of the
              created account (use it for transfers and Get account by ID). If it is empty, get the ID from Get ledger
              accounts.
            </p>
            <RegionOnly region="us">
              <Note>
                <p>
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">accountName</code> can be at most 13 characters (an emoji counts as 2); longer names
                  return <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">a budget name can be at most 13 characters</code>.
                </p>
                <p>
                  A new sub-account starts with no funds, so cards on it are declined until the Spendbase team funds it.
                </p>
              </Note>
            </RegionOnly>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Body Parameters</h3>
              <div className="space-y-2">
                <Param name="accountName" type="string" required>Name of the new account</Param>
                <Param name="ledgerBankAccountId" type="string" required>
                  Ledger bank account ID — the <code className="bg-muted px-1 py-0.5 rounded text-xs">id</code> from
                  the bank accounts list. Must be non-empty.
                </Param>
              </div>
            </div>
            <ResponseBlock status="Request body">{`{
  "accountName": "Marketing",
  "ledgerBankAccountId": "RVVNV0VVUgA3YmY0YjdmMi03MzI0LTQ4NWEtYTg0My00MDZmMDkyYjViNjE"
}`}</ResponseBlock>
            <ResponseBlock>{`{
  "accountLedgerId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "accountName": "Marketing",
  "id": "string",
  "ledgerAccountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q"
}`}</ResponseBlock>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="text-sm font-medium">400 Bad Request</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li><code className="bg-muted px-1 py-0.5 rounded">ledgerBankAccountId is required</code> — field missing or empty</li>
                <li><code className="bg-muted px-1 py-0.5 rounded">accountName in body is required</code> — field missing</li>
                <li><code className="bg-muted px-1 py-0.5 rounded">invalid request body</code> — body is not valid JSON</li>
              </ul>
            </div>
          </div>

          <Separator />

          {/* Get ledger accounts */}
          <div id="get-ledger-accounts" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/accounts/ledger-accounts/:ledgerId</code>
            </div>
            <ScopeBadge scope="accountsRead" />
            <h2 className="text-2xl font-semibold">Get a list of ledger accounts</h2>
            <p className="text-muted-foreground leading-relaxed">
              Ledger bank account ID from list of bank accounts as{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">ledgerId</code> path param.
              Responds with the bank account and its master and sub accounts with ledger IDs and card counts.
              The{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">ref</code> of a sub account is the account{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">id</code> returned by create account.
            </p>
            <RegionOnly region="us">
              <Note>
                <p>
                  US accounts have two levels: the bank account and its sub-accounts.{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">masterAccounts</code> is empty, and the first sub-account is{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">Main budget</code>.
                </p>
              </Note>
            </RegionOnly>
            <div className="rounded-lg border border-border bg-card p-4 space-y-4">
              <EnumValues
                name="type"
                values={[
                  ["bank", "Top-level bank account for one currency. Holds the master and sub accounts."],
                  ["master", "Main account under the bank account. The default source of funds for sub accounts."],
                  ["sub", "Sub account created with Create account. Cards are issued on sub accounts."],
                  ["undefined", "The account type could not be determined."],
                ]}
              />
              <EnumValues
                name="state"
                values={[
                  ["active", "The account is open and can be used."],
                  ["inactive", "The account is not active yet or has been deactivated."],
                  ["locked", "The account is temporarily locked. Operations are blocked."],
                  ["suspended", "The account is suspended by the provider."],
                  ["closed", "The account is permanently closed."],
                  ["pending", "The account is being created."],
                ]}
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="ledgerId" type="string" required>Ledger bank account ID</Param>
              </div>
            </div>
            <ResponseBlock>{`{
  "bankAccount": ${BANK_ACCOUNT_OBJECT.split("\n").map(l => "  " + l).join("\n").trimStart()},
  "master_accounts": [${LEDGER_ACCOUNT_OBJECT.replace(`"id": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q"`, `"id": "RVVNV0VVUgAxYzllNGYzYS04YjJkLTRlNmYtOWE3Yy01ZDNiMmUxZjBhOWM"`).replace(`"name": "Marketing"`, `"name": "Main"`).replace(`"type": "sub"`, `"type": "master"`).split("\n").map(l => "    " + l).join("\n").trimStart()}],
  "sub_accounts": [${LEDGER_ACCOUNT_OBJECT.split("\n").map(l => "    " + l).join("\n").trimStart()}]
}`}</ResponseBlock>
          </div>

          <Separator />

          {/* Get account by ID */}
          <div id="get-account-by-id" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/accounts/ledger-account/:ledgerId/:id</code>
            </div>
            <ScopeBadge scope="accountsRead" />
            <h2 className="text-2xl font-semibold">Get account by ID</h2>
            <p className="text-muted-foreground leading-relaxed">Request specific account details by ID.</p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="ledgerId" type="string" required>Ledger bank account ID</Param>
                <Param name="id" type="string" required>
                  Ledger ID of the account — a master or sub account under <code className="bg-muted px-1 py-0.5 rounded text-xs">ledgerId</code>
                </Param>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fields with zero/empty values (e.g. <code className="bg-muted px-1 py-0.5 rounded text-xs">cardCount: 0</code>,{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">freeBalance: 0</code>,{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">credit: false</code>) are omitted from the response.
            </p>
            <ResponseBlock>{LEDGER_ACCOUNT_OBJECT}</ResponseBlock>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="text-sm font-medium">400 Bad Request</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li><code className="bg-muted px-1 py-0.5 rounded">Account not found</code> — no master or sub account with this <code className="bg-muted px-1 py-0.5 rounded">id</code> under <code className="bg-muted px-1 py-0.5 rounded">ledgerId</code></li>
              </ul>
            </div>
          </div>

          <Separator />

          {/* Transfer money */}
          <div id="transfer-money" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PostBadge />
              <code className="text-sm font-mono">/accounts/accounts-transfer</code>
            </div>
            <ScopeBadge scope="internalTransfersWrite" />
            <h2 className="text-2xl font-semibold">Transfer money between accounts</h2>
            <p className="text-muted-foreground leading-relaxed">
              Ledger IDs can be received from the ledger accounts route. Responds with a success message if the money
              was transferred.
            </p>
            <RegionOnly region="us">
              <Note>
                <p>
                  In the US this moves money between two of your sub-accounts. The bank confirms the transfer, which
                  usually takes a few seconds; the response comes within about 8 seconds, and its{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">status</code> is <code className="bg-muted px-1 py-0.5 rounded text-xs">success</code> (the money has moved) or{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">in_progress</code> (the transfer is still being completed and finishes on its own;{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">message</code> carries a reference).
                </p>
                <p>
                  Rate limit: 5 requests per minute, 30 requests per hour. Above that the API returns{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">429</code>.
                </p>
              </Note>
              <Note warning>
                <p>
                  Do not retry a transfer that answered <code className="bg-muted px-1 py-0.5 rounded text-xs">in_progress</code>: a retry is a second transfer. Its
                  result arrives as two{" "}
                  <RegionLink href="/docs/webhooks#balance-adjusted">Balance Adjusted</RegionLink> webhooks (one per
                  sub-account) when it completes, or one{" "}
                  <RegionLink href="/docs/webhooks#budget-transfer-failed">Budget Transfer Failed</RegionLink> webhook
                  when it does not. Both carry a <code className="bg-muted px-1 py-0.5 rounded text-xs">transferId</code> equal to the reference in{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">message</code>.
                </p>
              </Note>
              <Note warning>
                <p>
                  <strong>Only one transfer at a time per sub-account.</strong> Parallel transfers on the same
                  sub-account are not allowed. While one transfer is unfinished (including one that answered{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">in_progress</code> or{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">409</code>), any other transfer that uses
                  either of its sub-accounts, as source or destination, is rejected with{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> (
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">… is busy with another transfer; try again shortly</code>)
                  and nothing moves. Send transfers on one sub-account one after another: wait for the previous one to
                  finish before you send the next.
                </p>
              </Note>
              <Note warning>
                <p>
                  <strong>Transferring the whole balance needs manual approval from Spendbase.</strong> A transfer
                  of the source sub-account&apos;s entire available balance, which leaves it at 0, is not completed
                  automatically. It is held for review and rejected with{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">409</code>. The message carries a reference.
                  Spendbase then approves and completes the transfer, or undoes it. Do not retry. The result arrives as
                  two <RegionLink href="/docs/webhooks#balance-adjusted">Balance Adjusted</RegionLink> webhooks when the
                  transfer is completed, or one{" "}
                  <RegionLink href="/docs/webhooks#budget-transfer-failed">Budget Transfer Failed</RegionLink> webhook
                  when it is undone. Until then, both sub-accounts are busy and other transfers on them get{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>. If the bank is slow to confirm,
                  the call may answer <code className="bg-muted px-1 py-0.5 rounded text-xs">in_progress</code>{" "}
                  instead of <code className="bg-muted px-1 py-0.5 rounded text-xs">409</code>; the transfer is held
                  for review in the same way. To skip the review, leave a non-zero amount in the source sub-account.
                </p>
              </Note>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Both accounts must be active sub-accounts of your company.</li>
                <li>
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">amount</code> may have at most 2 decimal places; it is never rounded. Only USD (
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">currencyISONum</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">840</code>) is accepted.
                </li>
                <li>An account ID that is not one of your sub-accounts is refused and nothing moves.</li>
                <li>A company may attempt at most 5 transfers per minute and 30 per hour; refused attempts count too.</li>
              </ul>
            </RegionOnly>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Body Parameters</h3>
              <div className="space-y-2">
                <Param name="amount" type="float" required>Transfer amount</Param>
                <Param name="accountId" type="string" required>Transfer to ledger ID</Param>
                <Param name="sourceAccountId" type="string" required>Transfer from ledger ID</Param>
                <Param name="currencyISONum" type="string" required>
                  ISO 4217 numeric currency code (e.g. 978 for EUR; 840 for USD in the US)
                </Param>
              </div>
            </div>
            <ResponseBlock status="Request body">{`{
  "amount": 100,
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "sourceAccountId": "RVVNV0VVUgAxYzllNGYzYS04YjJkLTRlNmYtOWE3Yy01ZDNiMmUxZjBhOWM",
  "currencyISONum": "978"
}`}</ResponseBlock>
            <ResponseBlock>{`{
  "message": "string",
  "status": "string"
}`}</ResponseBlock>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="text-sm font-medium">400 Bad Request</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li><code className="bg-muted px-1 py-0.5 rounded">invalid request params</code> — one of <code className="bg-muted px-1 py-0.5 rounded">amount</code>, <code className="bg-muted px-1 py-0.5 rounded">accountId</code>, <code className="bg-muted px-1 py-0.5 rounded">sourceAccountId</code>, <code className="bg-muted px-1 py-0.5 rounded">currencyISONum</code> is missing</li>
                <li><code className="bg-muted px-1 py-0.5 rounded">unknown currency</code> — <code className="bg-muted px-1 py-0.5 rounded">currencyISONum</code> is not a recognized ISO 4217 currency</li>
                <li><code className="bg-muted px-1 py-0.5 rounded">account with requested currency not found</code> — no bank account matches the requested currency</li>
                <li><code className="bg-muted px-1 py-0.5 rounded">account not found</code> — <code className="bg-muted px-1 py-0.5 rounded">sourceAccountId</code> is not a master or sub account of the bank account in that currency</li>
                <li><code className="bg-muted px-1 py-0.5 rounded">insufficient funds</code> — <code className="bg-muted px-1 py-0.5 rounded">amount</code> exceeds the source account&apos;s <code className="bg-muted px-1 py-0.5 rounded">freeBalance</code></li>
              </ul>
            </div>
            <RegionOnly region="us">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="text-sm font-medium">US — the reason is in <code className="bg-muted px-1 py-0.5 rounded">error</code></p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li><code className="bg-muted px-1 py-0.5 rounded">400</code> — the transfer cannot be made as asked and nothing changed: for example the source sub-account does not have enough to spend, a sub-account is locked, <code className="bg-muted px-1 py-0.5 rounded">amount</code> has more than 2 decimal places, or an account ID is unknown. A sub-account that is busy with another transfer also answers <code className="bg-muted px-1 py-0.5 rounded">400</code> (parallel transfers on one sub-account are not allowed); try again after the other transfer has finished. A transfer the bank refused part-way is undone automatically and also answers <code className="bg-muted px-1 py-0.5 rounded">400</code>, saying both sub-accounts are as they were.</li>
                  <li><code className="bg-muted px-1 py-0.5 rounded">404</code> — <code className="bg-muted px-1 py-0.5 rounded">source account not found</code> / <code className="bg-muted px-1 py-0.5 rounded">destination account not found</code></li>
                  <li><code className="bg-muted px-1 py-0.5 rounded">409</code> — the transfer stopped part-way; our team has been alerted and will complete or undo it. This is also the answer to a transfer of the source sub-account&apos;s whole balance, which waits for manual approval from Spendbase. Do not retry: both sub-accounts stay unavailable for transfers until it is resolved. The message carries a reference to quote to support.</li>
                  <li><code className="bg-muted px-1 py-0.5 rounded">429</code> — too many transfers for your company; the message says how many seconds to wait</li>
                  <li><code className="bg-muted px-1 py-0.5 rounded">503</code> — transfers are temporarily unavailable and nothing changed; try again shortly</li>
                </ul>
              </div>
            </RegionOnly>
          </div>

          <Separator />

          {/* Transfer with note */}
          <div id="transfer-with-note" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PostBadge />
              <code className="text-sm font-mono">/accounts/accounts-transfer-note</code>
            </div>
            <ScopeBadge scope="internalTransfersWrite" />
            <h2 className="text-2xl font-semibold">Transfer with note</h2>
            <p className="text-muted-foreground leading-relaxed">
              Same as Transfer money (with the same 400 errors), but also attaches the note to both the debit and the
              credit transaction of the transfer.
            </p>
            <RegionOnly region="us">
              <Note warning>
                <p>
                  In the US a successful response means the note was attached to both sides of the transfer, not that
                  the transfer has completed: it may still be in progress and completes on its own. Check the
                  sub-accounts&apos; balances or the{" "}
                  <RegionLink href="/docs/webhooks#balance-adjusted">Balance Adjusted</RegionLink> or{" "}
                  <RegionLink href="/docs/webhooks#budget-transfer-failed">Budget Transfer Failed</RegionLink> webhooks
                  for the result. If the transfer has not reached the ledger by the end of the call, the note may not be
                  attached.
                </p>
                <p>
                  Rate limit: 5 requests per minute, 30 requests per hour. Above that the API returns{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">429</code>.
                </p>
              </Note>
            </RegionOnly>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Body Parameters</h3>
              <div className="space-y-2">
                <Param name="amount" type="float" required>Transfer amount</Param>
                <Param name="accountId" type="string" required>Transfer to ledger ID</Param>
                <Param name="sourceAccountId" type="string" required>Transfer from ledger ID</Param>
                <Param name="currencyISONum" type="string" required>ISO 4217 numeric currency code (e.g. 978 for EUR)</Param>
                <Param name="note" type="string">Note to attach to the debit and credit transactions</Param>
              </div>
            </div>
            <ResponseBlock status="Request body">{`{
  "amount": 100,
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "sourceAccountId": "RVVNV0VVUgAxYzllNGYzYS04YjJkLTRlNmYtOWE3Yy01ZDNiMmUxZjBhOWM",
  "currencyISONum": "978",
  "note": "Payment for services"
}`}</ResponseBlock>
            <ResponseBlock>{`{
  "message": "Success",
  "status": "Transfer with note successful",
  "code": 200
}`}</ResponseBlock>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <p className="text-sm font-medium">Failure responses (same body shape)</p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li><code className="bg-muted px-1 py-0.5 rounded">Transfer funds failed</code> — the transfer was rejected and no money was moved</li>
                <li><code className="bg-muted px-1 py-0.5 rounded">Transfer successful, but could not attach note to debit transaction</code> (or <code className="bg-muted px-1 py-0.5 rounded">credit</code>) — money was transferred but the note could not be attached</li>
              </ul>
            </div>
          </div>

          <Separator />

          {/* Rename account */}
          <div id="rename-account" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PatchBadge />
              <code className="text-sm font-mono">/accounts/rename-account/:id</code>
            </div>
            <ScopeBadge scope="accountsWrite" />
            <h2 className="text-2xl font-semibold">Rename account</h2>
            <p className="text-muted-foreground leading-relaxed">
              Responds with the account ID, new name and ledger account ID.
            </p>
            <RegionOnly region="us">
              <Note warning>
                <p>
                  Not available in the US: a sub-account keeps the name it was created with. The request is always
                  rejected with <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>.
                </p>
              </Note>
            </RegionOnly>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="id" type="string" required>Account ID</Param>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Body Parameters</h3>
              <div className="space-y-2">
                <Param name="name" type="string" required>New account name</Param>
              </div>
            </div>
            <ResponseBlock status="Request body">{`{
  "name": "New Account Name"
}`}</ResponseBlock>
            <ResponseBlock>{`{
  "accountName": "New Account Name",
  "id": "string",
  "ledgerAccountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q"
}`}</ResponseBlock>
          </div>

          <RegionOnly region="eu">
            <DeclineAccountSection />
          </RegionOnly>
        </div>
        <PageNav />
      </div>
    </main>
  )
}

export function CardsContent() {
  return (
    <main className="flex-1 min-w-0 py-12 px-6 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Cards</h1>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Most card routes require a card ID as a path parameter. ID can be received from the list of cards or
              the card info routes.
            </p>
          </div>

          {/* Card status overview */}
          <div id="card-status-overview" className="p-4 bg-muted/50 rounded-lg border border-border">
            <h3 className="text-base font-semibold mb-3">Card Status</h3>
            <EnumValues
              values={[
                ["NEW", "The card was created but not activated (not attached to a verified cardholder). Most operations are not available in this status."],
                ["PENDING", "Card creation is still being confirmed."],
                ["DEFAULT", "Common status for an activated card that is ready to be used. Card limit can be set; card can be locked, unlocked, or terminated."],
                ["CANCELED_BY_ADMIN", "The card creation was manually cancelled. Most commonly occurs when the card was not activated for 24 hours."],
                ["EXPIRED", "The card reached its expiry date."],
                ["TERMINATED", "The card was deleted."],
                ["LOCKED", "A lock was requested and is being applied. The card limit can still be changed; it applies once the card is unlocked."],
                ["SUSPENDED", "The card was locked (frozen) by the provider."],
                ["LIMIT_EXCEED", "Unused."],
              ]}
            />
            <RegionOnly region="eu">
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                A physical card&apos;s delivery is tracked in{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">deliveryStatus</code> on the card, separately
                from <code className="bg-muted px-1 py-0.5 rounded text-xs">status</code>.
              </p>
            </RegionOnly>
          </div>

          <Separator />

          {/* Create card */}
          <div id="create-card" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PostBadge />
              <code className="text-sm font-mono">/cards/card</code>
            </div>
            <ScopeBadge scope="cardsWrite" />
            <h2 className="text-2xl font-semibold">Create card</h2>
            <p className="text-muted-foreground leading-relaxed">
              Responds with the ID of the created card.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Body Parameters</h3>
              <div className="space-y-2">
                <Param name="accountId" type="string" required>Card will be created on the account with the given ID</Param>
                <Param name="cardName" type="string" required>
                  Custom name for the card.
                  <RegionOnly region="eu">
                    {" "}3–50 characters: Latin letters, digits, spaces and <code className="bg-muted px-1 py-0.5 rounded text-xs">- , . /</code>. Other characters are
                    rejected.
                  </RegionOnly>
                  <RegionOnly region="us"> Up to 255 characters.</RegionOnly>
                </Param>
                <Param name="spendbaseUserId" type="string">
                  Spendbase user ID of the cardholder.
                  <RegionOnly region="eu">
                    {" "}Use the <code className="bg-muted px-1 py-0.5 rounded text-xs">id</code> returned by{" "}
                    <a href="#add-cardholder" className="underline">Add cardholder</a>.
                  </RegionOnly>{" "}
                  One of <code className="bg-muted px-1 py-0.5 rounded text-xs">spendbaseUserId</code> or <code className="bg-muted px-1 py-0.5 rounded text-xs">email</code> is required.
                </Param>
                <Param name="email" type="string">
                  <RegionOnly region="eu">Cardholder email, used when <code className="bg-muted px-1 py-0.5 rounded text-xs">spendbaseUserId</code> is not set.</RegionOnly>
                  <RegionOnly region="us">
                    Cardholder email: the email the Spendbase account was created with. Used when{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">spendbaseUserId</code> is not set.
                  </RegionOnly>{" "}
                  One of <code className="bg-muted px-1 py-0.5 rounded text-xs">spendbaseUserId</code> or <code className="bg-muted px-1 py-0.5 rounded text-xs">email</code> is required.
                </Param>
                <Param name="limit" type="object">
                  Initial card limit, same shape as the{" "}
                  <a href="#set-limit" className="underline">Set limit</a> body:{" "}
                  <code className="bg-muted px-1 rounded text-xs">type</code> (required),{" "}
                  <code className="bg-muted px-1 rounded text-xs">amount</code>.
                  <RegionOnly region="eu">
                    {" "}Applied asynchronously after the card is created: the card&apos;s{" "}
                    <code className="bg-muted px-1 rounded text-xs">pendingLimit</code> holds it until then, see{" "}
                    <a href="#card-limits" className="underline">How card limits work</a>. Use an amount of 0.01–500000.
                  </RegionOnly>
                  <RegionOnly region="us">
                    {" "}Not applied in the US: the card is created without a limit. Call Set limit after creating the
                    card.
                  </RegionOnly>
                </Param>
                <RegionOnly region="eu">
                  <Param name="expirationDate" type="string (RFC 3339)">
                    Custom card expiry date in UTC (ending in <code className="bg-muted px-1 py-0.5 rounded text-xs">Z</code>), e.g.{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">2028-12-31T23:59:59Z</code>. Only the month and year are
                    used: the card expires at the end of that month. Values with another offset are converted to UTC
                    first, so <code className="bg-muted px-1 py-0.5 rounded text-xs">2028-12-01T00:00:00+02:00</code> gives an
                    11/2028 expiry. Must be in the future;
                    a past date or a value that is not RFC 3339 returns <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>.
                    When omitted, the card gets the default validity period.
                  </Param>
                  <Param name="cardType" type="string">
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL</code> orders a physical card that is delivered to the
                    cardholder. Omit it for a virtual card.
                  </Param>
                  <Note warning>
                    <p>
                      Only the exact value <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL</code> (upper case) orders a physical
                      card. Any other value, including <code className="bg-muted px-1 py-0.5 rounded text-xs">physical</code> or{" "}
                      <code className="bg-muted px-1 py-0.5 rounded text-xs">Physical</code>, is not rejected: the card is issued as a{" "}
                      <span className="font-medium">virtual</span> card, and no delivery or issuing fee for a physical
                      card applies. Check <code className="bg-muted px-1 py-0.5 rounded text-xs">cardType</code> on the created card with{" "}
                      <a href="#get-card" className="underline">Get card</a>.
                    </p>
                  </Note>
                  <Param name="delivery" type="object">
                    Delivery address of the physical card. Required when{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">cardType</code> is <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL</code>; ignored for a
                    virtual card.
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-border text-left">
                            <th className="py-1.5 pr-3 font-medium">Field</th>
                            <th className="py-1.5 pr-3 font-medium">Required</th>
                            <th className="py-1.5 pr-3 font-medium">Max length</th>
                            <th className="py-1.5 font-medium">Allowed characters</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["addressLine1", "yes", "100", "Latin letters, digits, spaces and , . / ' -"],
                            ["addressLine2", "no", "100", "Same as addressLine1"],
                            ["city", "yes", "50", "Latin letters, digits, spaces and . ' -"],
                            ["state", "no", "50", "Same as city"],
                            ["zipcode", "yes", "9", "Latin letters, digits, spaces and -"],
                            ["countryIsoCode", "yes", "2", "ISO 3166-1 alpha-2 country code, e.g. GB"],
                          ].map(([field, required, max, chars]) => (
                            <tr key={field} className="border-b border-border last:border-0 align-top">
                              <td className="py-1.5 pr-3">
                                <code className="font-mono text-primary">{field}</code>
                              </td>
                              <td className="py-1.5 pr-3">{required}</td>
                              <td className="py-1.5 pr-3">{max}</td>
                              <td className="py-1.5">{chars}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-2">
                      Accented letters are converted to plain Latin letters (e.g. <code className="bg-muted px-1 py-0.5 rounded text-xs">é</code> to{" "}
                      <code className="bg-muted px-1 py-0.5 rounded text-xs">e</code>), as for cardholder names.
                    </p>
                  </Param>
                  <Note>
                    <p>
                      The field names differ from the <code className="bg-muted px-1 py-0.5 rounded text-xs">address</code> of{" "}
                      <a href="#add-cardholder" className="underline">Add cardholder</a>: here they are{" "}
                      <code className="bg-muted px-1 py-0.5 rounded text-xs">zipcode</code>, <code className="bg-muted px-1 py-0.5 rounded text-xs">countryIsoCode</code> and{" "}
                      <code className="bg-muted px-1 py-0.5 rounded text-xs">state</code>, not <code className="bg-muted px-1 py-0.5 rounded text-xs">postalCode</code>,{" "}
                      <code className="bg-muted px-1 py-0.5 rounded text-xs">countryISOCode</code> and <code className="bg-muted px-1 py-0.5 rounded text-xs">region</code>.
                    </p>
                  </Note>
                </RegionOnly>
              </div>
            </div>
            <RegionOnly region="eu">
              <ResponseBlock status="Request body">{`{
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "cardName": "Marketing Card",
  "spendbaseUserId": "6512bd43-d9ca-4f1e-8c2b-3d4e5f6a7b8c",
  "limit": {
    "type": "MONTHLY",
    "amount": 1000
  },
  "expirationDate": "2028-12-31T23:59:59Z"
}`}</ResponseBlock>
              <ResponseBlock status="Request body (physical)">{`{
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "cardName": "Office Card",
  "spendbaseUserId": "6512bd43-d9ca-4f1e-8c2b-3d4e5f6a7b8c",
  "cardType": "PHYSICAL",
  "delivery": {
    "addressLine1": "221B Baker Street",
    "addressLine2": "Flat 2",
    "city": "London",
    "zipcode": "NW1 6XE",
    "countryIsoCode": "GB"
  }
}`}</ResponseBlock>
            </RegionOnly>
            <RegionOnly region="us">
              <ResponseBlock status="Request body">{`{
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "cardName": "Marketing Card",
  "email": "owner@example.com",
  "limit": {
    "type": "MONTHLY",
    "amount": 1000
  }
}`}</ResponseBlock>
            </RegionOnly>
            <RegionOnly region="eu">
              <Note>
                <p>
                  The cardholder&apos;s full name is printed on the card and can be at most 26 characters. A company can
                  have up to 50 cards; terminated cards count towards this limit.
                </p>
                <p>
                  If the cardholder is not approved yet, the card is created with status <code className="bg-muted px-1 py-0.5 rounded text-xs">NEW</code> and has no
                  card number until the cardholder passes verification.
                </p>
                <p className="font-medium text-foreground">Physical cards</p>
                <p>
                  Ordering a physical card reserves the physical card issuing fee on the account. The fee is charged
                  when the card is created at the issuing bank; while the cardholder is still being verified, it stays
                  reserved. It is released if the order is refused, or cancelled before the card is created (see{" "}
                  <a href="#cancel-physical-order" className="underline">Cancelling a physical card order</a>). If no issuing fee applies to
                  your company, nothing is reserved.
                </p>
                <p>
                  A company can have up to 50 physical cards by default. This limit is separate from the card limit
                  above and can be changed for your company by Spendbase.
                </p>
                <p>
                  Follow the delivery with{" "}
                  <RegionLink href="/docs/webhooks#card-delivery">Card Delivery</RegionLink> webhooks, or read{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">deliveryStatus</code> on the card.
                </p>
              </Note>
            </RegionOnly>
            <RegionOnly region="us">
              <Note>
                <p>
                  The card currency is always USD.
                </p>
              </Note>
            </RegionOnly>
            <ResponseBlock>{`{
  "code": 200,
  "message": "200 OK",
  "id": "string"
}`}</ResponseBlock>
            <RegionOnly region="eu">
              <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="text-sm font-medium">Card refused: errorCode</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  When a card is refused for a reason you can act on, the error response carries{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">errorCode</code>.{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">code</code> is the HTTP status and{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">message</code> is for people and may be
                  reworded, so branch on <code className="bg-muted px-1 py-0.5 rounded text-xs">errorCode</code>.
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">403</code>{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">CARD_ISSUING_SUSPENDED</code>: Spendbase
                    suspended card issuing for the company. Existing cards, lock, unlock and terminate keep working.
                    Card creation works again once issuing is resumed. Contact support.
                  </li>
                  <li>
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">INSUFFICIENT_FUNDS_FOR_ISSUING_FEE</code>: the
                    account cannot cover the card issuing fee, including the fee for a physical card. Top up the
                    account and try again.
                  </li>
                  <li>
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">DELIVERY_REQUIRED</code>:{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">cardType</code> is <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL</code> but{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">delivery</code> is missing. Add the delivery address and try again.
                  </li>
                  <li>
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> or <code className="bg-muted px-1 py-0.5 rounded text-xs">422</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">DELIVERY_ADDRESS_INVALID</code>: the delivery address is invalid. <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> when a required{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">delivery</code> field is missing (<code className="bg-muted px-1 py-0.5 rounded text-xs">message</code> names it, e.g.{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">delivery.city is required</code>). <code className="bg-muted px-1 py-0.5 rounded text-xs">422</code> when the issuing bank rejects specific fields, e.g. too long or with characters that are
                    not allowed: the field details are appended to <code className="bg-muted px-1 py-0.5 rounded text-xs">message</code>, e.g.{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">Validation failed: delivery.zipcode: too long</code>; there is no separate list of fields. Fix the address and try again.
                  </li>
                  <li>
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL_CARDS_NOT_ENABLED</code>:
                    physical cards are not available for your company or for the account&apos;s currency. Contact
                    support.
                  </li>
                  <li>
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL_CARD_LIMIT_REACHED</code>: the
                    company has reached its physical card limit. Virtual cards can still be issued. Contact support to
                    raise the limit.
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">errorCode</code> is omitted on success and on
                  other errors. New values may be added: treat an unknown one like an error without{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">errorCode</code>.
                </p>
              </div>
              <ResponseBlock status="403 Forbidden">{`{
  "code": 403,
  "message": "Card issuing is suspended for your company. Contact support.",
  "id": "",
  "errorCode": "CARD_ISSUING_SUSPENDED"
}`}</ResponseBlock>
              <ResponseBlock status="400 Bad Request">{`{
  "code": 400,
  "message": "delivery address is required for physical cards",
  "id": "",
  "errorCode": "DELIVERY_REQUIRED"
}`}</ResponseBlock>
              <ResponseBlock status="400 Bad Request">{`{
  "code": 400,
  "message": "delivery.city is required",
  "id": "",
  "errorCode": "DELIVERY_ADDRESS_INVALID"
}`}</ResponseBlock>
              <ResponseBlock status="422 Unprocessable Entity">{`{
  "code": 422,
  "message": "Validation failed: delivery.zipcode: too long",
  "id": "",
  "errorCode": "DELIVERY_ADDRESS_INVALID"
}`}</ResponseBlock>
            </RegionOnly>
          </div>

          <Separator />

          {/* Get card */}
          <div id="get-card" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/cards/card/:id</code>
            </div>
            <ScopeBadge scope="cardsRead" />
            <h2 className="text-2xl font-semibold">Get card</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns the card object with name, ID, currency, account info, etc. Fields without a
              value are omitted from the response.
              <RegionOnly region="eu">
                {" "}<code className="bg-muted px-1 py-0.5 rounded text-xs">cardType</code>,{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">deliveryStatus</code> and{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">userPinSet</code> are always present;{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">deliveryStatus</code> is{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">null</code> on virtual cards.
              </RegionOnly>
            </p>
            <RegionOnly region="eu">
              <ResponseBlock>{cardObject(true)}</ResponseBlock>
              <EuCardFields />
            </RegionOnly>
            <RegionOnly region="us">
              <ResponseBlock>{cardObject(false)}</ResponseBlock>
            </RegionOnly>
          </div>

          <Separator />

          {/* Get all cards */}
          <div id="get-all-cards" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/cards/cards</code>
            </div>
            <ScopeBadge scope="cardsRead" />
            <h2 className="text-2xl font-semibold">Get all cards</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns a page of card objects with IDs, names, accounts, currencies info, etc.{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">cards</code> is always an array (empty when
              there are no results). Pass <code className="bg-muted px-1 py-0.5 rounded text-xs">nextCursor</code> as{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">cursor</code> to fetch the next page while{" "}
              <code className="bg-muted px-1 py-0.5 rounded text-xs">hasMore</code> is true.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Query Parameters</h3>
              <div className="space-y-2">
                <Param name="cursor" type="string">Cursor returned by the previous page (<code className="bg-muted px-1 rounded text-xs">nextCursor</code>). Max 512 characters, no control characters.</Param>
                <Param name="limit" type="integer">Maximum number of items to return, 1–50. Defaults to 50 when omitted. Values above 50 or non-integer values return 400.</Param>
                <RegionOnly region="eu">
                  <Param name="cardType" type="string">
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL</code> or <code className="bg-muted px-1 py-0.5 rounded text-xs">VIRTUAL</code>: return only
                    cards of that type. Exactly one value: anything else, including a lower-case value or a
                    comma-separated list such as <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL,VIRTUAL</code>, returns{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>. Omit it to get all cards.
                  </Param>
                </RegionOnly>
              </div>
            </div>
            <RegionOnly region="eu">
              <ResponseBlock>{cardListExample(true, true, 120)}</ResponseBlock>
            </RegionOnly>
            <RegionOnly region="us">
              <ResponseBlock>{cardListExample(false, true, 120)}</ResponseBlock>
            </RegionOnly>
          </div>

          <Separator />

          {/* Get account cards */}
          <div id="get-account-cards" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/cards/account-cards/:ledgerAccountId</code>
            </div>
            <ScopeBadge scope="cardsRead" />
            <h2 className="text-2xl font-semibold">Get account cards</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns a list of cards related to the account with the given ledger ID.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="ledgerAccountId" type="string" required>Ledger ID of the account</Param>
              </div>
              <h3 className="text-lg font-semibold">Query Parameters</h3>
              <div className="space-y-2">
                <Param name="cursor" type="string">Cursor returned by the previous page (<code className="bg-muted px-1 rounded text-xs">nextCursor</code>). Max 512 characters, no control characters.</Param>
                <Param name="limit" type="integer">Maximum number of items to return, 1–50. Defaults to 50 when omitted. Values above 50 or non-integer values return 400.</Param>
                <RegionOnly region="eu">
                  <Param name="cardType" type="string">
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL</code> or <code className="bg-muted px-1 py-0.5 rounded text-xs">VIRTUAL</code>: return only
                    cards of that type. Exactly one value: anything else, including a lower-case value or a
                    comma-separated list such as <code className="bg-muted px-1 py-0.5 rounded text-xs">PHYSICAL,VIRTUAL</code>, returns{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>. Omit it to get all cards.
                  </Param>
                </RegionOnly>
              </div>
            </div>
            <RegionOnly region="eu">
              <ResponseBlock>{cardListExample(true, false, 3)}</ResponseBlock>
            </RegionOnly>
            <RegionOnly region="us">
              <ResponseBlock>{cardListExample(false, false, 3)}</ResponseBlock>
            </RegionOnly>
          </div>

          <Separator />

          {/* Get card details */}
          <div id="get-card-details" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/cards/card-details/:id</code>
            </div>
            <ScopeBadge scope="cardDetailsRead" />
            <h2 className="text-2xl font-semibold">Get card details</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns card financial details including full card number, CVV and billing address.{" "}
              <span className="font-medium">Available for PCI DSS compliant providers only.</span>
            </p>
            <div className="flex items-start gap-2 rounded-lg border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <p>
                Your company must be PCI DSS compliant, otherwise the endpoint returns{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">403</code> with{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">{`{"error": "Provider is not PCI DSS compliant and cannot access card details"}`}</code>.
                Non-compliant integrations should use <a href="#get-card-frame" className="underline">Get card frame</a> instead.
              </p>
            </div>
            <Note>
              <RegionOnly region="eu">
                <p>
                  A card with status <code className="bg-muted px-1 py-0.5 rounded text-xs">NEW</code> returns empty card number, CVV and expiry.
                </p>
              </RegionOnly>
              <RegionOnly region="eu">
                <p>
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">pin</code> is returned only for a physical card that is delivered (
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">deliveryStatus</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">DELIVERED</code> on
                  the <a href="#get-card" className="underline">card object</a>) and not
                  terminated, cancelled or expired. It is omitted for virtual cards and for physical cards not delivered
                  yet. While <code className="bg-muted px-1 py-0.5 rounded text-xs">userPinSet</code> is <code className="bg-muted px-1 py-0.5 rounded text-xs">false</code>, it is the
                  original PIN the card was issued with.
                </p>
              </RegionOnly>
              <RegionOnly region="us">
                <p>A terminated card returns an empty card number and CVV.</p>
              </RegionOnly>
            </Note>
            <RegionOnly region="eu">
              <Note warning>
                <p>
                  Show the PIN only to the cardholder. Never store or log it. Every read of a card&apos;s PIN is
                  recorded in Spendbase&apos;s audit log.
                </p>
              </Note>
              <ResponseBlock>{`{
  "billingAddress": {
    "city": "string",
    "line1": "string",
    "state": "string",
    "zip": "string"
  },
  "cardNumber": "string",
  "cardOwner": "string",
  "cvv": "string",
  "expirationMonth": "string",
  "expirationYear": "string",
  "id": "string",
  "issuedAt": "string",
  "pin": "1234",
  "userPinSet": false
}`}</ResponseBlock>
            </RegionOnly>
            <RegionOnly region="us">
              <ResponseBlock>{`{
  "billingAddress": {
    "city": "string",
    "line1": "string",
    "state": "string",
    "zip": "string"
  },
  "cardNumber": "string",
  "cardOwner": "string",
  "cvv": "string",
  "expirationMonth": "string",
  "expirationYear": "string",
  "id": "string",
  "issuedAt": "string"
}`}</ResponseBlock>
            </RegionOnly>
          </div>

          <Separator />

          {/* Get card frame */}
          <div id="get-card-frame" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/cards/card-frame/:id</code>
            </div>
            <ScopeBadge scope="cardDetailsRead" />
            <h2 className="text-2xl font-semibold">Get card frame</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns a short-lived signed URL with card details and its expiration timestamp (RFC 3339). The URL
              expires 1 minute after it is issued. Use it to display card details in an iframe without handling
              sensitive data directly. Does not require PCI DSS compliance.
            </p>
            <RegionOnly region="eu">
              <Note>
                <p>
                  The URL returns the card details as JSON; your app renders the fields for the cardholder. For a
                  delivered physical card the JSON also contains <code className="bg-muted px-1 py-0.5 rounded text-xs">pin</code>, under the same
                  conditions as in <a href="#get-card-details" className="underline">Get card details</a>. Render it to
                  the cardholder only; never store or log it.
                </p>
              </Note>
            </RegionOnly>
            <ResponseBlock>{`{
  "url": "string",
  "expiresAt": "2025-01-15T10:31:00Z"
}`}</ResponseBlock>
          </div>

          <Separator />

          {/* Lock card */}
          <div id="lock-card" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PutBadge />
              <RegionOnly region="eu">
                <code className="text-sm font-mono">/cards/lock-card/:id</code>
              </RegionOnly>
              <RegionOnly region="us">
                <code className="text-sm font-mono">/cards/lock-virtual-card/:id</code>
              </RegionOnly>
            </div>
            <ScopeBadge scope="cardsWrite" />
            <RegionOnly region="eu">
              <Note>
                <p>
                  Works for virtual and physical cards. The old path{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">PUT /cards/lock-virtual-card/:id</code> still works the same way but is deprecated:
                  switch to <code className="bg-muted px-1 py-0.5 rounded text-xs">/cards/lock-card/:id</code>.
                </p>
              </Note>
            </RegionOnly>
            <h2 className="text-2xl font-semibold">Lock card</h2>
            <p className="text-muted-foreground leading-relaxed">
              No required body. Responds with a success message if the card status was changed.
            </p>
            <RegionOnly region="eu">
              <Note>
                <p>
                  Locking an already locked card returns <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>. A card with status <code className="bg-muted px-1 py-0.5 rounded text-xs">NEW</code>{" "}
                  cannot be locked or unlocked, only terminated.
                </p>
              </Note>
            </RegionOnly>
            <RegionOnly region="us">
              <Note>
                <p>Locking an already locked card succeeds without changes.</p>
              </Note>
            </RegionOnly>
            <ResponseBlock>{`{
  "message": "Card status was successfully changed.",
  "status": "Success"
}`}</ResponseBlock>
          </div>

          <Separator />

          {/* Unlock card */}
          <div id="unlock-card" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PutBadge />
              <RegionOnly region="eu">
                <code className="text-sm font-mono">/cards/unlock-card/:id</code>
              </RegionOnly>
              <RegionOnly region="us">
                <code className="text-sm font-mono">/cards/unlock-virtual-card/:id</code>
              </RegionOnly>
            </div>
            <ScopeBadge scope="cardsWrite" />
            <RegionOnly region="eu">
              <Note>
                <p>
                  Works for virtual and physical cards. The old path{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">PUT /cards/unlock-virtual-card/:id</code> still works the same way but is deprecated:
                  switch to <code className="bg-muted px-1 py-0.5 rounded text-xs">/cards/unlock-card/:id</code>.
                </p>
              </Note>
            </RegionOnly>
            <h2 className="text-2xl font-semibold">Unlock card</h2>
            <p className="text-muted-foreground leading-relaxed">
              No required body. Responds with a success message if the card status was changed.
            </p>
            <RegionOnly region="eu">
              <Note>
                <p>
                  Unlocking an active card returns <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>. A terminated card cannot be unlocked.
                </p>
              </Note>
            </RegionOnly>
            <RegionOnly region="us">
              <Note>
                <p>Unlocking an active card succeeds without changes. A terminated card cannot be unlocked.</p>
              </Note>
            </RegionOnly>
            <ResponseBlock>{`{
  "message": "Card status was successfully changed.",
  "status": "Success"
}`}</ResponseBlock>
          </div>

          <Separator />

          {/* Terminate card */}
          <div id="terminate-card" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PutBadge />
              <RegionOnly region="eu">
                <code className="text-sm font-mono">/cards/terminate-card/:id</code>
              </RegionOnly>
              <RegionOnly region="us">
                <code className="text-sm font-mono">/cards/terminate-virtual-card/:id</code>
              </RegionOnly>
            </div>
            <ScopeBadge scope="cardsWrite" />
            <RegionOnly region="eu">
              <Note>
                <p>
                  Works for virtual and physical cards. The old path{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">PUT /cards/terminate-virtual-card/:id</code> still works the same way but is deprecated:
                  switch to <code className="bg-muted px-1 py-0.5 rounded text-xs">/cards/terminate-card/:id</code>.
                </p>
              </Note>
            </RegionOnly>
            <h2 className="text-2xl font-semibold">Terminate card</h2>
            <p className="text-muted-foreground leading-relaxed">
              No required body. Permanently closes the card — this action cannot be undone.
            </p>
            <RegionOnly region="eu">
              <Note>
                <p>
                  Terminating an already terminated card returns <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code>. A terminated card cannot be locked
                  or unlocked.
                </p>
              </Note>
              <div id="cancel-physical-order" className="rounded-lg border border-border bg-card p-4 space-y-2">
                <p className="text-sm font-medium">Cancelling a physical card order</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    While the card is not yet created at the issuing bank (the cardholder is still being verified, card{" "}
                    <code className="bg-muted px-1 py-0.5 rounded text-xs">status</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">NEW</code>), Terminate card cancels
                    the order and releases the reserved issuing fee.
                  </li>
                  <li>
                    Once the card is created (any other <code className="bg-muted px-1 py-0.5 rounded text-xs">status</code>), Terminate card
                    terminates it and the issuing fee is not refunded, also while the card is being delivered.
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  In both cases a <RegionLink href="/docs/webhooks#card-terminated">Card Terminated</RegionLink> webhook
                  follows.
                </p>
              </div>
            </RegionOnly>
            <RegionOnly region="us">
              <Note>
                <p>
                  Terminating an already terminated card succeeds without changes, so a repeated call is safe. A
                  terminated card cannot be locked or unlocked.
                </p>
                <p>
                  When the card&apos;s state does not allow a lock, unlock or terminate, the API returns{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> with a plain message such as{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">the card cannot be terminated in its current state</code> (or{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">locked</code> /{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">unlocked</code>).
                </p>
              </Note>
            </RegionOnly>
            <ResponseBlock>{`{
  "message": "Card status was successfully changed.",
  "status": "Success"
}`}</ResponseBlock>
          </div>

          <Separator />

          <RegionOnly region="eu">
            {/* How card limits work */}
            <div id="card-limits" className="space-y-4">
              <h2 className="text-2xl font-semibold">How card limits work</h2>
              <p className="text-muted-foreground leading-relaxed">
                A card limit caps how much a card can spend. Each card has at most one limit. You set it when you{" "}
                <a href="#create-card" className="underline">create the card</a> or later with{" "}
                <a href="#set-limit" className="underline">Set limit</a>, and read it from the card object returned by{" "}
                <a href="#get-card" className="underline">Get card</a>.
              </p>

              <h3 className="text-lg font-semibold">Rolling window</h3>
              <p className="text-muted-foreground leading-relaxed">
                Limits do not reset on a date. Every purchase counts towards the limit for the length of the limit&apos;s
                window after it was made, then stops counting. Room on the limit frees up purchase by purchase.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg">
                  <thead className="bg-muted/50">
                    <tr className="text-left">
                      <th className="p-2 font-medium">type</th>
                      <th className="p-2 font-medium">amount</th>
                      <th className="p-2 font-medium">Window (windowDays)</th>
                      <th className="p-2 font-medium">A purchase counts for</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {[
                      ["DAILY", "0.01–500000", "1", "24 hours"],
                      ["WEEKLY", "0.01–500000", "7", "7 days"],
                      ["MONTHLY", "0.01–500000", "30", "30 days (not a calendar month)"],
                      ["FIXED", "0.01–500000", "365", "365 days"],
                      ["UNLIMITED", "not needed", "none", "no cap; the card spends up to its account balance"],
                    ].map(([type, amount, days, counts]) => (
                      <tr key={type} className="border-t border-border">
                        <td className="p-2"><code className="bg-muted px-1 rounded text-xs">{type}</code></td>
                        <td className="p-2">{amount}</td>
                        <td className="p-2">{days}</td>
                        <td className="p-2">{counts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Example with a <code className="bg-muted px-1 py-0.5 rounded text-xs">MONTHLY</code> limit of 100: the card
                spends 80 on 1 October and 20 on 15 October, so the limit is full and a purchase on 20 October is declined.
                On 31 October the 80 from 1 October stops counting and 80 is available again; on 14 November the 20 frees
                up too.
              </p>
              <Note>
                <p>
                  Usage belongs to the card, not to the limit. Changing the type or amount, or removing the limit and
                  setting it again, does not clear purchases still inside the window: they count towards the new limit
                  straight away.
                </p>
                <p>
                  Refunds do not give room back. A reversed (cancelled) authorization stops counting.
                </p>
              </Note>

              <h3 className="text-lg font-semibold">Limit fields on the card</h3>
              <div className="space-y-2">
                <Param name="limit" type="object">The limit in force. Absent when the card has none.</Param>
                <Param name="pendingLimit" type="object">
                  A requested limit that is not applied yet. While it is present,{" "}
                  <code className="bg-muted px-1 rounded text-xs">limit.deleteRequested</code> is{" "}
                  <code className="bg-muted px-1 rounded text-xs">true</code> and the old limit still applies.
                </Param>
                <Param name="spentAmount" type="number">Purchases counted in the current window.</Param>
                <Param name="periodStart / periodEnd" type="string">The current window: now minus windowDays, and now.</Param>
                <Param name="windowDays" type="integer">Length of the window in days, see the table above.</Param>
                <Param name="freesUpAt / freesUpAmount" type="string / number">
                  When the oldest purchase still counted leaves the window, and how much of the limit frees up then.
                  Returned by <a href="#get-card" className="underline">Get card</a> only, and absent when nothing is
                  counted. Accurate to about an hour.
                </Param>
                <Param name="amount" type="number">
                  The limit value. An <code className="bg-muted px-1 rounded text-xs">UNLIMITED</code> limit shows{" "}
                  <code className="bg-muted px-1 rounded text-xs">999999999999</code>.
                </Param>
                <Param name="affectedFrom" type="string">No longer returned.</Param>
              </div>

              <h3 className="text-lg font-semibold">Applying a limit</h3>
              <p className="text-muted-foreground leading-relaxed">
                Limits are applied at the card provider asynchronously. Set limit and Create card answer straight away;
                the new limit shows as <code className="bg-muted px-1 py-0.5 rounded text-xs">pendingLimit</code> until it is
                applied, usually within 30–90 seconds. Limit changes are applied one at a time across all companies, so
                at busy times, or for a card created a moment ago, it can take up to about 10 minutes.
              </p>
              <ol className="list-decimal pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Request the limit: <a href="#set-limit" className="underline">Set limit</a>, or <code className="bg-muted px-1 rounded text-xs">limit</code> in <a href="#create-card" className="underline">Create card</a>.</li>
                <li>
                  Poll <a href="#get-card" className="underline">Get card</a>, for example every 15 seconds. There is no
                  webhook for limit changes.
                </li>
                <li>
                  Applied: <code className="bg-muted px-1 rounded text-xs">pendingLimit</code> is gone and{" "}
                  <code className="bg-muted px-1 rounded text-xs">limit</code> has the new type and amount.
                </li>
                <li>
                  Failed: <code className="bg-muted px-1 rounded text-xs">pendingLimit</code> is gone,{" "}
                  <code className="bg-muted px-1 rounded text-xs">limit</code> is unchanged and its{" "}
                  <code className="bg-muted px-1 rounded text-xs">deleteRequested</code> is back to{" "}
                  <code className="bg-muted px-1 rounded text-xs">false</code>. Send the same Set limit request again.
                </li>
              </ol>
              <Note>
                <p>
                  A limit set on a card whose cardholder is not verified yet (status{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">NEW</code>) stays in{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">pendingLimit</code> until the cardholder passes
                  verification and the card is activated; it is applied then.
                </p>
                <p>
                  To issue several cards with limits, call Create card once per card. Every card&apos;s limit is applied in
                  turn, so expect the last ones to take longer.
                </p>
              </Note>

              <h3 className="text-lg font-semibold">Common tasks</h3>
              <EnumValues
                values={[
                  ["Set a first limit", "Set limit with type and amount, then poll until pendingLimit is gone."],
                  ["Change a limit", "Set limit with the new type and/or amount. The card keeps one limit; the change replaces it in place. Purchases inside the window keep counting."],
                  ["Remove a limit", "Set limit with type UNLIMITED (no amount)."],
                  ["Correct a pending change", "Send Set limit again: when the card already has a limit, the newer request replaces the pending one. When the card has no limit yet, wait until the first one is applied (409 otherwise)."],
                  ["Repeat a request safely", "Setting the same type and amount as the applied limit returns 200 and changes nothing. There is no Idempotency-Key header."],
                ]}
              />
            </div>

            <Separator />
          </RegionOnly>

          {/* Set limit */}
          <div id="set-limit" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PutBadge />
              <RegionOnly region="eu">
                <code className="text-sm font-mono">/cards/set-card-limit/:id</code>
              </RegionOnly>
              <RegionOnly region="us">
                <code className="text-sm font-mono">/cards/set-virtual-card-limit/:id</code>
              </RegionOnly>
            </div>
            <ScopeBadge scope="cardsWrite" />
            <RegionOnly region="eu">
              <Note>
                <p>
                  Works for virtual and physical cards. The old path{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">PUT /cards/set-virtual-card-limit/:id</code> still works the same way but is deprecated:
                  switch to <code className="bg-muted px-1 py-0.5 rounded text-xs">/cards/set-card-limit/:id</code>.
                </p>
              </Note>
            </RegionOnly>
            <h2 className="text-2xl font-semibold">Set limit</h2>
            <p className="text-muted-foreground leading-relaxed">
              Responds with a success message if the card limit update was requested successfully. An empty or
              invalid body, such as a missing or unknown <code className="bg-muted px-1 py-0.5 rounded text-xs">type</code>,
              returns <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> with <code className="bg-muted px-1 py-0.5 rounded text-xs">{`{"error": "..."}`}</code>.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Body Parameters</h3>
              <div className="space-y-2">
                <Param name="type" type="string" required>
                  <RegionOnly region="eu">
                    <EnumValues
                      values={[
                        ["DAILY", "Each purchase counts towards the limit for 24 hours after it was made."],
                        ["WEEKLY", "Each purchase counts for 7 days after it was made."],
                        ["MONTHLY", "Each purchase counts for 30 days after it was made (not a calendar month)."],
                        ["FIXED", "Each purchase counts for 365 days after it was made."],
                        ["UNLIMITED", "Removes the cap. amount is not needed."],
                      ]}
                    />
                  </RegionOnly>
                  <RegionOnly region="us">
                    <EnumValues
                      values={[
                        ["DAILY", "Spending cap that resets every day."],
                        ["WEEKLY", "Spending cap that resets every week."],
                        ["MONTHLY", "Spending cap that resets every month."],
                        ["FIXED", "Spending cap for the calendar year. Resets on 1 January (UTC)."],
                        ["UNLIMITED", "No spending cap. amount is not needed."],
                      ]}
                    />
                  </RegionOnly>
                </Param>
                <Param name="amount" type="number">
                  Limit value, 0.01–500000 (decimals allowed). Required for every type except{" "}
                  <code className="bg-muted px-1 rounded text-xs">UNLIMITED</code>.
                </Param>
              </div>
            </div>
            <ResponseBlock status="Request body">{`{
  "type": "MONTHLY",
  "amount": 1000
}`}</ResponseBlock>
            <RegionOnly region="us">
              <Note warning>
                <p>
                  Setting or updating a limit resets its usage. Only transactions made after the limit is set count
                  towards it.
                </p>
              </Note>
            </RegionOnly>
            <RegionOnly region="eu">
              <Note>
                <p>
                  Purchases still inside the window count towards the new limit, including those made before the limit
                  was set or changed. See <a href="#card-limits" className="underline">How card limits work</a>.
                </p>
              </Note>
            </RegionOnly>
            <Note>
              <p>
                Only cards with status <code className="bg-muted px-1 py-0.5 rounded text-xs">DEFAULT</code> or{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">LOCKED</code> can get a limit. A limit set on a{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">LOCKED</code> card takes effect once the card is unlocked. Other statuses return{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">409</code> <code className="bg-muted px-1 py-0.5 rounded text-xs">card is not active</code> (or <code className="bg-muted px-1 py-0.5 rounded text-xs">card is expired</code>). Setting
                the same type and amount again returns <code className="bg-muted px-1 py-0.5 rounded text-xs">200</code> without changes.
              </p>
              <RegionOnly region="eu">
                <p>
                  Only company admins can set limits. The limit is applied asynchronously, usually within 30–90 seconds;
                  until then it appears as <code className="bg-muted px-1 py-0.5 rounded text-xs">pendingLimit</code> on the card. When the card already
                  has a limit, a new request replaces a pending one. When the card has no limit yet, another request
                  while the first is pending returns <code className="bg-muted px-1 py-0.5 rounded text-xs">409</code>{" "}
                  <code className="bg-muted px-1 py-0.5 rounded text-xs">another limit update is already in progress for this card</code>.
                </p>
              </RegionOnly>
              <RegionOnly region="us">
                <p>
                  Two concurrent updates of the same card return <code className="bg-muted px-1 py-0.5 rounded text-xs">409</code>; nothing is changed.
                </p>
              </RegionOnly>
            </Note>
            <RegionOnly region="eu">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Errors</h3>
                <EnumValues
                  values={[
                    ["400 type in body is required", "type is missing or not one of the five values (type in body should be one of [...])."],
                    ["400 Invalid limit parameters", "amount is missing or outside 0.01–500000 for a type other than UNLIMITED."],
                    ["400 only admin can set card limits", "The token's user is not a company admin."],
                    ["403 insufficient permissions", "The API key lacks the cardsWrite scope."],
                    ["409 card is not active / card is expired", "The card status does not allow a limit."],
                    ["409 another limit update is already in progress for this card", "The card's first limit is still pending."],
                  ]}
                />
              </div>
              <ResponseBlock>{`{}`}</ResponseBlock>
            </RegionOnly>
            <RegionOnly region="us">
              <ResponseBlock>{`{
  "message": "Limit was requested successfully.",
  "status": "Success"
}`}</ResponseBlock>
            </RegionOnly>
          </div>

          <Separator />

          <RegionOnly region="eu">
            {/* Add cardholder */}
            <div id="add-cardholder" className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <PostBadge />
                <code className="text-sm font-mono">/cards/add-cardholder</code>
              </div>
              <ScopeBadge scope="cardholdersWrite" />
              <h2 className="text-2xl font-semibold">Add cardholder</h2>
              <p className="text-muted-foreground leading-relaxed">
                Creates a new cardholder. The cardholder must be verified before a card can be activated. An email that
                belongs to a user of another company returns <code className="bg-muted px-1 py-0.5 rounded text-xs">409</code>{" "}
                (<code className="bg-muted px-1 py-0.5 rounded text-xs">user with this email already exists</code>).
                Invalid bodies return <code className="bg-muted px-1 py-0.5 rounded text-xs">400</code> with{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">{`{"error": "validation failed: ..."}`}</code>.
              </p>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Body Parameters</h3>
                <div className="space-y-2">
                  <Param name="firstName" type="string" required>First name, max 50 characters</Param>
                  <Param name="lastName" type="string" required>Last name, max 50 characters</Param>
                  <Param name="middleName" type="string">Middle name, max 50 characters</Param>
                  <Param name="email" type="string" required>Valid email address, 6–256 characters.</Param>
                  <Param name="phoneNumber" type="string" required>
                    Phone number in E.164 format, e.g. <code className="bg-muted px-1 rounded text-xs">+15551234567</code>
                  </Param>
                  <Param name="dob" type="string" required>
                    Date of birth, <code className="bg-muted px-1 rounded text-xs">YYYY-MM-DD</code> (e.g. 1990-03-15).
                    Cardholder must be at least 18 years old.
                  </Param>
                  <Param name="address" type="object" required>
                    Physical address. Required:{" "}
                    <code className="bg-muted px-1 rounded text-xs">countryISOCode</code> (ISO 3166-1 alpha-2, exactly 2
                    chars),{" "}
                    <code className="bg-muted px-1 rounded text-xs">region</code>{" "}
                    <code className="bg-muted px-1 rounded text-xs">city</code>{" "}
                    <code className="bg-muted px-1 rounded text-xs">postalCode</code>{" "}
                    <code className="bg-muted px-1 rounded text-xs">addressLine1</code>. Optional:{" "}
                    <code className="bg-muted px-1 rounded text-xs">addressLine2</code>{" "}
                    <code className="bg-muted px-1 rounded text-xs">fullAddress</code>. Every text field is max 50
                    characters.
                  </Param>
                </div>
              </div>
              <ResponseBlock status="Request body">{`{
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
}`}</ResponseBlock>
              <ResponseBlock>{`{
  "id": "string",
  "message": "The cardholder data has been successfully submitted.",
  "status": "Success"
}`}</ResponseBlock>
            </div>

            <Separator />

            {/* Get cardholder */}
            <div id="get-cardholder" className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <GetBadge />
                <code className="text-sm font-mono">/cards/get-cardholder/:id</code>
              </div>
              <ScopeBadge scope="cardholdersRead" />
              <h2 className="text-2xl font-semibold">Get cardholder</h2>
              <p className="text-muted-foreground leading-relaxed">
                Responds with cardholder information. Fields without a value are omitted;{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-xs">status</code> is always present. Errors, such as
                an unknown cardholder ID, return the matching status code with <code className="bg-muted px-1 py-0.5 rounded text-xs">{`{"error": "..."}`}</code>.
              </p>
              <div className="rounded-lg border border-border bg-card p-4">
                <EnumValues
                  name="status"
                  values={[
                    ["NotVerified", "The cardholder was created, but verification has not started."],
                    ["PendingVerification", "Verification is in progress."],
                    ["DocumentsNeeded", "More documents are needed to finish verification."],
                    ["VerificationFailed", "Verification could not be completed."],
                    ["Approved", "The cardholder is verified. Cards can be issued to them."],
                    ["Rejected", "Verification was rejected. Cards cannot be issued to them."],
                  ]}
                />
              </div>
              <ResponseBlock>{`{
  "city": "string",
  "email": "string",
  "firstName": "string",
  "fullAddress": "string",
  "lastName": "string",
  "middleName": "string",
  "phoneNumber": "string",
  "status": "Approved"
}`}</ResponseBlock>
            </div>

            <Separator />
          </RegionOnly>

          {/* Get team cardholders */}
          <div id="get-team-cardholders" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/cards/cardholders</code>
            </div>
            <ScopeBadge scope="cardholdersRead" />
            <h2 className="text-2xl font-semibold">Get team cardholders</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns all cardholders of your company.
            </p>
            <ResponseBlock>{`[
  {
    "id": "string",
    "user_id": "string",
    "team_id": "string",
    "first_name": "string",
    "middle_name": "string",
    "last_name": "string",
    "title": "string",
    "email": "string",
    "mobile": "string",
    "date_of_birth": "string",
    "address_line_1": "string",
    "address_line_2": "string",
    "city": "string",
    "region": "string",
    "state": "string",
    "country": "string",
    "post_code": "string",
    "provider_registered": true,
    "status": "approved"
  }
]`}</ResponseBlock>
            <div className="rounded-lg border border-border bg-card p-4 space-y-2">
              <EnumValues
                name="status"
                values={[
                  ["unspecified", "The status is not set."],
                  ["not_verified", "The cardholder was created, but verification has not started."],
                  ["pending_verification", "Verification is in progress."],
                  ["documents_needed", "More documents are needed to finish verification."],
                  ["verification_failed", "Verification could not be completed."],
                  ["approved", "The cardholder is verified. Cards can be issued to them."],
                  ["rejected", "Verification was rejected. Cards cannot be issued to them."],
                ]}
              />
            </div>
          </div>

          <RegionOnly region="eu">
            <WalletTokensSection />
          </RegionOnly>
        </div>
        <PageNav />
      </div>
    </main>
  )
}

// Wallet tokens (EU only). Shapes: cards-adapter internal/controllers/card_tokens.go
// (CardToken, CardTokensResponse, CardTokenStatusResponse).
const CARD_TOKEN_OBJECT = `{
  "activatedAt": "2026-11-25T14:17:04Z",
  "deviceName": "Pixel 9",
  "deviceType": "MOBILE_PHONE",
  "status": "ACTIVE",
  "tokenSuffix": "4321",
  "tokenUniqueReference": "DSHRMC1EE0000000028eddb5e91b493ba79fd5f3ab79d488",
  "walletName": "Google Pay",
  "walletType": "GOOGLE_PAY"
}`

function CardTokenPathParams({ withToken }: { withToken?: boolean }) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Path Parameters</h3>
      <div className="space-y-2">
        <Param name="cardId" type="string" required>
          Spendbase card ID. The card must belong to your company.
        </Param>
        {withToken && (
          <Param name="tokenUniqueReference" type="string" required>
            The token&apos;s <code className="bg-muted px-1 py-0.5 rounded text-xs">tokenUniqueReference</code>, from{" "}
            <a href="#get-card-tokens" className="underline">Get card tokens</a> or the{" "}
            <RegionLink href="/docs/webhooks#card-token">Card Token</RegionLink> webhook. Letters and digits only.
          </Param>
        )}
      </div>
    </div>
  )
}

function CardTokenErrors({ withToken }: { withToken?: boolean }) {
  const c = "bg-muted px-1 py-0.5 rounded"
  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-2">
      <p className="text-sm font-medium">Errors</p>
      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
        <li>
          <code className={c}>400</code> — <code className={c}>invalid param: cardId</code>
          {withToken && (
            <>
              {" "}or <code className={c}>invalid param: tokenUniqueReference</code>
            </>
          )}
        </li>
        <li>
          <code className={c}>404</code> — the card is not your company&apos;s
          {withToken && <>, or the token is not on that card</>}
        </li>
      </ul>
    </div>
  )
}

function CardTokenStatusResponse({ status }: { status: string }) {
  return (
    <ResponseBlock>{`{
  "status": "${status}",
  "tokenUniqueReference": "DSHRMC1EE0000000028eddb5e91b493ba79fd5f3ab79d488"
}`}</ResponseBlock>
  )
}

function WalletTokensSection() {
  const c = "bg-muted px-1 py-0.5 rounded text-xs"
  return (
    <>
      <Separator />

      {/* Wallet tokens overview */}
      <div id="wallet-tokens" className="space-y-4">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold">Wallet Tokens</h2>
          <Badge variant="outline" className="text-xs">EU</Badge>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          When a card is added to Apple Pay or Google Pay, the wallet gets its own token for the card. A card can have
          several tokens, one per phone or watch. These endpoints list a card&apos;s tokens and suspend, resume or
          delete one (a lost phone, a leaver) without blocking the card itself.
        </p>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 leading-relaxed">
          <li>
            Step by step: <RegionLink href="/docs/quick-start#tokenize-a-card">Tokenize a card</RegionLink> in the
            Quick Start.
          </li>
          <li>
            Every new token and status change is also sent as the{" "}
            <RegionLink href="/docs/webhooks#card-token">Card Token</RegionLink> webhook.
          </li>
          <li>
            Only Apple Pay and Google Pay tokens are listed, and only for them is the webhook sent.
          </li>
          <li>
            Reading tokens needs the <code className={c}>cardsRead</code> scope; changing them needs{" "}
            <code className={c}>cardsWrite</code>.
          </li>
        </ul>
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <EnumValues
            name="status"
            values={[
              ["INACTIVE", "Added, waiting for the cardholder to enter the one-time code."],
              ["ACTIVE", "Usable for payments."],
              ["SUSPENDED", "Paused; can be resumed."],
              ["DEACTIVATED", "Removed from the wallet for good."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Get card tokens */}
      <div id="get-card-tokens" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <GetBadge />
          <code className="text-sm font-mono">/cards/card-tokens/:cardId</code>
        </div>
        <ScopeBadge scope="cardsRead" />
        <h2 className="text-2xl font-semibold">Get card tokens</h2>
        <p className="text-muted-foreground leading-relaxed">
          Returns the wallet tokens of one card, whoever holds it. <code className={c}>tokens</code> is never null: a
          card with no tokens returns <code className={c}>[]</code>.
        </p>
        <CardTokenPathParams />
        <ResponseBlock>{`{
  "cardId": "f40afb6c-44b3-40c0-aca1-4e6fbc8e42c4",
  "tokens": [
    ${CARD_TOKEN_OBJECT.split("\n").join("\n    ")}
  ]
}`}</ResponseBlock>
        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
          <li>
            <code className={c}>tokenUniqueReference</code> (string) — identifies the token in the other token
            endpoints and in the Card Token webhook.
          </li>
          <li><code className={c}>status</code> (string) — see the values above.</li>
          <li>
            <code className={c}>tokenSuffix</code> (string) — last 4 digits of the token (the wallet&apos;s card number),
            not of the card.
          </li>
          <li>
            <code className={c}>walletType</code> (string) — <code className={c}>APPLE_PAY</code> or{" "}
            <code className={c}>GOOGLE_PAY</code>.
          </li>
          <li><code className={c}>walletName</code> (string) — wallet display name.</li>
          <li><code className={c}>deviceName</code>, <code className={c}>deviceType</code> (string) — the device the token is on.</li>
          <li>
            <code className={c}>activatedAt</code> (string) — when the token became usable. RFC 3339, UTC. Omitted until
            then.
          </li>
          <li>Fields other than <code className={c}>tokenUniqueReference</code> and <code className={c}>status</code> are omitted when unknown.</li>
        </ul>
        <CardTokenErrors />
      </div>

      <Separator />

      {/* Get card token */}
      <div id="get-card-token" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <GetBadge />
          <code className="text-sm font-mono">/cards/card-token/:cardId/:tokenUniqueReference</code>
        </div>
        <ScopeBadge scope="cardsRead" />
        <h2 className="text-2xl font-semibold">Get card token</h2>
        <p className="text-muted-foreground leading-relaxed">
          Returns one wallet token of the card, with the fields of{" "}
          <a href="#get-card-tokens" className="underline">Get card tokens</a>.
        </p>
        <CardTokenPathParams withToken />
        <ResponseBlock>{CARD_TOKEN_OBJECT}</ResponseBlock>
        <CardTokenErrors withToken />
      </div>

      <Separator />

      {/* Suspend card token */}
      <div id="suspend-card-token" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <PutBadge />
          <code className="text-sm font-mono">/cards/suspend-token/:cardId/:tokenUniqueReference</code>
        </div>
        <ScopeBadge scope="cardsWrite" />
        <h2 className="text-2xl font-semibold">Suspend card token</h2>
        <p className="text-muted-foreground leading-relaxed">
          Stops payments with this token (one phone or watch) without blocking the card. Undo it with{" "}
          <a href="#resume-card-token" className="underline">Resume card token</a>. No request body.
        </p>
        <CardTokenPathParams withToken />
        <CardTokenStatusResponse status="SUSPENDED" />
        <CardTokenErrors withToken />
      </div>

      <Separator />

      {/* Resume card token */}
      <div id="resume-card-token" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <PutBadge />
          <code className="text-sm font-mono">/cards/resume-token/:cardId/:tokenUniqueReference</code>
        </div>
        <ScopeBadge scope="cardsWrite" />
        <h2 className="text-2xl font-semibold">Resume card token</h2>
        <p className="text-muted-foreground leading-relaxed">
          Makes a suspended token usable for payments again. No request body.
        </p>
        <CardTokenPathParams withToken />
        <CardTokenStatusResponse status="ACTIVE" />
        <CardTokenErrors withToken />
      </div>

      <Separator />

      {/* Delete card token */}
      <div id="delete-card-token" className="space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <DeleteBadge />
          <code className="text-sm font-mono">/cards/card-token/:cardId/:tokenUniqueReference</code>
        </div>
        <ScopeBadge scope="cardsWrite" />
        <h2 className="text-2xl font-semibold">Delete card token</h2>
        <p className="text-muted-foreground leading-relaxed">
          Removes the card from that wallet for good; a deleted token cannot be resumed. The card itself stays active,
          and the cardholder can add it to the wallet again. No request body.
        </p>
        <CardTokenPathParams withToken />
        <CardTokenStatusResponse status="DEACTIVATED" />
        <CardTokenErrors withToken />
      </div>
    </>
  )
}

function TransactionFieldValues() {
  return (
    <div id="transaction-field-values" className="rounded-lg border border-border bg-card p-4 space-y-4">
      <h3 className="text-base font-semibold">Transaction field values</h3>
      <p className="text-sm text-muted-foreground">These values apply to the transaction objects returned by every Transactions endpoint.</p>
      <EnumValues
        name="type"
        values={[
          ["debit", "Money left the account."],
          ["credit", "Money came into the account."],
        ]}
      />
      <EnumValues
        name="sourceType"
        values={[
          ["Card", "Card transaction, such as a purchase, refund or ATM withdrawal."],
          ["Bank", "Transfer to or from an external bank account."],
          ["Internal", "Transfer between accounts within Spendbase."],
          ["Undefined", "The source could not be classified."],
        ]}
      />
      <EnumValues
        name="eventType"
        values={[
          ["Undefined", "Regular transaction with no special event."],
          ["Returned", "Funds were returned, such as a card refund or a returned transfer."],
          ["BalanceAdjustment", "Manual correction of the account balance."],
          ["Chargeback", "Funds moved because a card transaction was disputed."],
          ["Exchange", "Currency exchange."],
          ["Revenue", "Revenue credited to the account, such as cashback."],
          ["InternalFx", "Currency conversion leg of an internal transfer between currencies."],
          ["Autopay", "Automatic top-up or payment."],
        ]}
      />
      <EnumValues
        name="state"
        values={[
          ["Pending", "Authorized but not settled yet. The amount may still change."],
          ["Confirmed", "Settled and final."],
          ["Rejected", "Declined or failed. No money moved."],
          ["Unset", "The state has not been set yet."],
          ["Unknown", "The state could not be determined."],
        ]}
      />
      <EnumValues
        name="paymentType"
        values={[
          ["POS", "Card payment at a merchant, in store or online."],
          ["ATM", "Cash withdrawal at an ATM."],
          ["P2P", "Transfer between accounts or people."],
          ["Undefined", "Not applicable, such as for non-card transactions."],
        ]}
      />
    </div>
  )
}

// details.originalTransactionId is only set by the EU card provider, so the US example omits it.
const transactionsByAccountExample = (eu: boolean) => `{
  "transactions": [
    ${indentJson(BANK_TRANSACTION_OBJECT, "    ")},
    {
      "account_id": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
      "amount": 42.5,
      "cardRef": "8d3e5a7c-1f2b-4c6d-9e0a-b1c2d3e4f5a6",
      "createdAt": 1754127600,
      "currencyISOCode": "USD",
      "details": {
        "accountName": "Marketing",
        "cardName": "Ads card",
        "merchantName": "Google Ads",${eu ? `
        "originalTransactionId": "3a4b5c6d-7e8f-4091-a2b3-c4d5e6f7a8b9",` : ""}
        "panLastFour": "4242"
      },
      "eventType": "Returned",
      "id": "5e6f7a8b-9c0d-4e1f-a2b3-c4d5e6f7a8b9",
      "paymentType": "POS",
      "sourceType": "Card",
      "state": "Confirmed",
      "type": "credit",
      "updatedAt": 1754127660,
      "refund": "true"
    }
  ],
  "hasMore": true,
  "nextCursor": "eyJpZCI6IjVlNmY3YThiIn0"
}`

function EuOnlyTransactionFields() {
  return (
    <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
      <RegionOnly region="eu">
        <p>Card transactions can also include these fields in <code className="font-mono">details</code>:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <code className="font-mono">authorizationCode</code> (string): the issuer&apos;s approval code for the card
            transaction (ISO 8583 DE38), the same value as <code className="font-mono">authorizationCode</code> in the
            card webhooks. Omitted when the bank did not send one (for example on declines and some offline clearings)
            and on transactions recorded before this field was added.
          </li>
          <li>
            <code className="font-mono">isReversed</code> (boolean): <code className="font-mono">true</code> when the
            transaction was reversed, and on the reversal entry itself. Omitted otherwise.
          </li>
          <li>
            <code className="font-mono">originalTransactionId</code> (string): on a reversal or refund, the{" "}
            <code className="font-mono">id</code> of the original transaction. Omitted otherwise.
          </li>
        </ul>
        <p id="card-usage" className="font-medium text-foreground">
          How the card was used
        </p>
        <p>
          Card payments also say how the card was used, so contactless and Apple Pay / Google Pay payments can be told
          apart. The same fields are on the Card Authorization, Decline, Settlement, Refund and Reversal webhooks. Each
          is omitted on non-card transactions and on card transactions recorded before this release.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <code className="font-mono">entryMode</code> (string): how the card details were read.{" "}
            <code className="font-mono">contactless</code>, <code className="font-mono">chip</code>,{" "}
            <code className="font-mono">magstripe</code>, <code className="font-mono">manual</code>,{" "}
            <code className="font-mono">ecommerce</code>, <code className="font-mono">credential_on_file</code>,{" "}
            <code className="font-mono">moto</code> (mail or phone order), <code className="font-mono">optical</code>{" "}
            or <code className="font-mono">unknown</code>.
          </li>
          <li>
            <code className="font-mono">channel</code> (string): <code className="font-mono">in_store</code>,{" "}
            <code className="font-mono">online</code>, <code className="font-mono">atm</code>,{" "}
            <code className="font-mono">mail_phone</code> or <code className="font-mono">unknown</code>.
          </li>
          <li>
            <code className="font-mono">cardPresent</code> (boolean): the card, or the phone carrying it, was at the
            terminal. Omitted when the entry mode does not tell.
          </li>
          <li>
            <code className="font-mono">isContactless</code> (boolean): a tap, by card or by phone.
          </li>
          <li>
            <code className="font-mono">isTokenized</code> (boolean): a token paid instead of the card number (a wallet,
            or a merchant&apos;s card on file).
          </li>
          <li>
            <code className="font-mono">isWalletPayment</code> (boolean): a digital wallet paid.
          </li>
          <li>
            <code className="font-mono">walletType</code> (string): <code className="font-mono">APPLE_PAY</code>,{" "}
            <code className="font-mono">GOOGLE_PAY</code>, <code className="font-mono">SAMSUNG_PAY</code> or{" "}
            <code className="font-mono">OTHER</code>. Omitted when no wallet paid.
          </li>
          <li>
            <code className="font-mono">tokenRequestorId</code> (string): the card network&apos;s id of the token
            requestor. Omitted when no token paid.
          </li>
        </ul>
        <p>
          A phone tapped at a till is <code className="font-mono">contactless</code> with{" "}
          <code className="font-mono">isWalletPayment: true</code>. Apple Pay on a website is{" "}
          <code className="font-mono">ecommerce</code> with <code className="font-mono">isWalletPayment: true</code>. A
          plastic card tapped at a till is <code className="font-mono">contactless</code> with{" "}
          <code className="font-mono">isWalletPayment: false</code>. <code className="font-mono">paymentType</code> is
          unchanged.
        </p>
        <p>
          Each field is omitted when the payment does not tell:{" "}
          <code className="font-mono">isContactless</code> when the entry mode is unknown,{" "}
          <code className="font-mono">isTokenized</code> and <code className="font-mono">isWalletPayment</code> when
          the card network sent no token information.
        </p>
        <p>
          On an incoming bank transfer, <code className="font-mono">details.reference</code> (string) is the payer&apos;s
          note or payment reference. From 28 November 2026 it can be up to 1400 characters for incoming SEPA payments
          (previously up to 255). Do not assume a shorter maximum length when storing or displaying it.
        </p>
      </RegionOnly>
      <RegionOnly region="us">
        <p>
          <code className="font-mono">details.isReversed</code> and{" "}
          <code className="font-mono">details.originalTransactionId</code> are only returned for EU accounts. US
          transactions never include them.
        </p>
      </RegionOnly>
    </div>
  )
}

// Decline reasons and the decline fee on declined card transactions (EU only).
// declineFee: cards-router dto.DeclineFeeInfo; rejectReasons: dto.TransactionDetails.
function EuDeclinedTransactionFields() {
  return (
    <RegionOnly region="eu">
      <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
        <p>A declined card transaction can also include:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <code className="font-mono">details.rejectReasons</code> (array of strings): every reason the transaction
            was declined, highest priority first; <code className="font-mono">details.rejectReason</code> is its first
            element. The values are the same as <code className="font-mono">rejectReasons</code> in the{" "}
            <RegionLink href="/docs/webhooks#card-decline">Card Decline</RegionLink> webhook. Handle an unknown value
            without failing: new values can be added without notice.
          </li>
          <li>
            <code className="font-mono">declineFee</code> (object): the decline fee billed for this transaction.
            Present only when the decline fee was billed and the decline fee is enabled for the company by Spendbase.
            Absent otherwise, never <code className="font-mono">null</code>. If the fee is later removed, the field
            disappears. <code className="font-mono">billed</code> is always <code className="font-mono">true</code>,{" "}
            <code className="font-mono">feeUsd</code> is a USD decimal string and{" "}
            <code className="font-mono">currencyISOCode</code> is always <code className="font-mono">USD</code>. The
            charge itself is an entry in{" "}
            <RegionLink href="/docs/accounts#get-decline-account-entries">Decline Account entries</RegionLink>.
          </li>
        </ul>
        <ResponseBlock status="Excerpt: declined card transaction">{`{
  "details": {
    "rejectReason": "LimitExceeded",
    "rejectReasons": ["LimitExceeded", "InsufficientFunds"]
  },
  "declineFee": {
    "billed": true,
    "feeUsd": "0.50",
    "currencyISOCode": "USD"
  }
}`}</ResponseBlock>
      </div>
    </RegionOnly>
  )
}

export function TransactionsContent() {
  return (
    <main className="flex-1 min-w-0 py-12 px-6 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold tracking-tight">Transactions</h1>

          {/* Get card transactions */}
          <div id="get-card-transactions" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/transactions/card-transactions/:ledgerAccountId</code>
            </div>
            <ScopeBadge scope="transactionsRead" />
            <h2 className="text-2xl font-semibold">Get card transactions</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns card transactions for the specified account, with tx IDs, card IDs, merchant details, amounts,
              etc. <code className="font-mono">cardId</code> has the same value as <code className="font-mono">cardRef</code>.
              Fields with zero/empty values are omitted from the response.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="ledgerAccountId" type="string" required>Ledger ID of the account</Param>
              </div>
              <h3 className="text-lg font-semibold">Query Parameters</h3>
              <div className="space-y-2">
                <Param name="from" type="integer (unix seconds)">
                  Start of the period. Only the date (UTC) is used; the time of day is ignored.
                  Omitted, <code className="font-mono">0</code> or non-numeric values mean no lower bound.
                </Param>
                <Param name="to" type="integer (unix seconds)">
                  End of the period. Only the date (UTC) is used; the time of day is ignored.
                  Omitted, <code className="font-mono">0</code> or non-numeric values mean no upper bound.
                </Param>
                <Param name="accountName" type="string">
                  Keep only transactions whose <code className="font-mono">details.accountName</code> matches exactly
                  (case-sensitive). A page may contain fewer than <code className="font-mono">limit</code> items while{" "}
                  <code className="font-mono">hasMore</code> is still true.
                </Param>
                <Param name="cursor" type="string">
                  <code className="font-mono">nextCursor</code> from the previous page. Max 512 characters, no control characters.
                </Param>
                <Param name="limit" type="integer">
                  Page size, 0–1000. Defaults to 1000 when omitted or 0. Non-integer, negative or &gt;1000 values return 400.
                </Param>
              </div>
            </div>
            <ResponseBlock>{`{
  "transactions": [${indentJson(CARD_TRANSACTION_OBJECT, "    ")}],
  "hasMore": true,
  "nextCursor": "eyJpZCI6IjNhNGI1YzZkIn0"
}`}</ResponseBlock>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <code className="font-mono">hasMore</code> and <code className="font-mono">nextCursor</code> are omitted on the
              last page. Invalid pagination params return <code className="font-mono">400</code> with{" "}
              <code className="font-mono">{`{"error": "limit must not exceed 1000"}`}</code> (or similar). Other errors
              return <code className="font-mono">{`{"error": "..."}`}</code> with the matching status code.
            </p>
            <EuOnlyTransactionFields />
            <EuDeclinedTransactionFields />
            <TransactionFieldValues />
          </div>

          <Separator />

          {/* Get transactions */}
          <div id="get-transactions" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/transactions/transactions/:ledgerAccountId</code>
            </div>
            <ScopeBadge scope="transactionsRead" />
            <h2 className="text-2xl font-semibold">Get transactions by account</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns all transactions (card, bank and internal) for the specified account. Card refunds carry{" "}
              <code className="font-mono">{`"refund": "true"`}</code> and card reversals carry{" "}
              <code className="font-mono">{`"reversal": "true"`}</code>; both are omitted otherwise. Fields with
              zero/empty values are omitted from the response.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="ledgerAccountId" type="string" required>Ledger ID of the account</Param>
              </div>
              <h3 className="text-lg font-semibold">Query Parameters</h3>
              <div className="space-y-2">
                <Param name="from" type="integer (unix seconds)">
                  Start of the period. Only the date (UTC) is used; the time of day is ignored.
                  Omitted, <code className="font-mono">0</code> or non-numeric values mean no lower bound.
                </Param>
                <Param name="to" type="integer (unix seconds)">
                  End of the period. Only the date (UTC) is used; the time of day is ignored.
                  Omitted, <code className="font-mono">0</code> or non-numeric values mean no upper bound.
                </Param>
                <Param name="bank" type="boolean">
                  When <code className="font-mono">true</code>, only bank transactions are returned (types{" "}
                  <code className="font-mono">convert</code>, <code className="font-mono">load</code>,{" "}
                  <code className="font-mono">sendOut</code>). Defaults to <code className="font-mono">false</code>.
                </Param>
                <Param name="cursor" type="string">
                  <code className="font-mono">nextCursor</code> from the previous page. Max 512 characters, no control characters.
                </Param>
                <Param name="limit" type="integer">
                  Page size, 0–1000. Defaults to 1000 when omitted or 0. Non-integer, negative or &gt;1000 values return 400.
                </Param>
              </div>
            </div>
            <RegionOnly region="eu">
              <ResponseBlock>{transactionsByAccountExample(true)}</ResponseBlock>
            </RegionOnly>
            <RegionOnly region="us">
              <ResponseBlock>{transactionsByAccountExample(false)}</ResponseBlock>
            </RegionOnly>
            <EuOnlyTransactionFields />
            <EuDeclinedTransactionFields />
            <p className="text-sm text-muted-foreground leading-relaxed">
              <code className="font-mono">hasMore</code> and <code className="font-mono">nextCursor</code> are omitted on the
              last page. Invalid pagination params return <code className="font-mono">400</code> with{" "}
              <code className="font-mono">{`{"error": "..."}`}</code>. Other errors return the same shape with the matching
              status code.
            </p>
          </div>

          <Separator />

          {/* Get master transactions */}
          <div id="get-master-transactions" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/transactions/master-transactions/:ledgerAccountId</code>
            </div>
            <ScopeBadge scope="transactionsRead" />
            <h2 className="text-2xl font-semibold">Get master account transactions</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns transactions between the given account and the master account. Not paginated: all matching
              transactions are returned, together with the account <code className="font-mono">balances</code> when
              available. Fields with zero/empty values are omitted from the response.
            </p>
            <RegionOnly region="us">
              <Note warning>
                <p>US accounts have no master account, so this endpoint returns an empty list.</p>
              </Note>
            </RegionOnly>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="ledgerAccountId" type="string" required>Ledger ID of the master account</Param>
              </div>
              <h3 className="text-lg font-semibold">Query Parameters</h3>
              <div className="space-y-2">
                <Param name="from" type="integer (unix seconds)">
                  Start of the period. Only the date (UTC) is used; the time of day is ignored.
                  Omitted, <code className="font-mono">0</code> or non-numeric values mean no lower bound.
                </Param>
                <Param name="to" type="integer (unix seconds)">
                  End of the period. Only the date (UTC) is used; the time of day is ignored.
                  Omitted, <code className="font-mono">0</code> or non-numeric values mean no upper bound.
                </Param>
              </div>
            </div>
            <ResponseBlock>{`{
  "balances": {
    "freeBalance": 48250.75,
    "pendingBalance": 120,
    "totalBalance": 48370.75
  },
  "transactions": [${indentJson(BANK_TRANSACTION_OBJECT, "    ")}]
}`}</ResponseBlock>
            <EuDeclinedTransactionFields />
          </div>

          <Separator />

          {/* Get transaction details */}
          <div id="get-transaction-details" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <GetBadge />
              <code className="text-sm font-mono">/transactions/transaction/:id</code>
            </div>
            <ScopeBadge scope="transactionsRead" />
            <h2 className="text-2xl font-semibold">Get transaction details</h2>
            <p className="text-muted-foreground leading-relaxed">
              Returns a single transaction by its ID, including the card it was made with
              (<code className="font-mono">cardRef</code>), merchant details and the attached note or receipt. Use it to
              look up the card behind a transaction you received from a webhook or a transactions list. Unlike the list
              endpoints, the response has no <code className="font-mono">cardId</code> field; use{" "}
              <code className="font-mono">cardRef</code> with <RegionLink href="/docs/cards#get-card">Get card</RegionLink>{" "}
              to fetch the card itself. Fields with
              zero/empty values are omitted from the response.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="id" type="string" required>Transaction ID (<code className="font-mono">id</code> from the transactions list)</Param>
              </div>
            </div>
            <ResponseBlock>{`{
  "transaction": ${indentJson(CARD_TRANSACTION_OBJECT.replace(/,\n  "cardId": "[^"]*"/, ""), "  ")}
}`}</ResponseBlock>
            <p className="text-sm text-muted-foreground leading-relaxed">
              An unknown transaction ID returns <code className="font-mono">{`{"error": "..."}`}</code> with the matching
              status code.
            </p>
            <EuOnlyTransactionFields />
            <EuDeclinedTransactionFields />
          </div>

          <Separator />

          {/* Add note */}
          <div id="add-note-to-tx" className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <PostBadge />
              <code className="text-sm font-mono">/transactions/note/:id</code>
            </div>
            <ScopeBadge scope="transactionsWrite" />
            <h2 className="text-2xl font-semibold">Add note to transaction</h2>
            <p className="text-muted-foreground leading-relaxed">
              Attach a note message to a transaction. Returns the transaction&apos;s attachment object; fields with
              empty values (e.g. <code className="font-mono">fileName</code> when no file is attached) are omitted.
            </p>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Path Parameters</h3>
              <div className="space-y-2">
                <Param name="id" type="string" required>Transaction ID (<code className="font-mono">id</code> from the transactions list)</Param>
              </div>
              <h3 className="text-lg font-semibold">Body Parameters</h3>
              <div className="space-y-2">
                <Param name="note" type="string">
                  Note text to attach to the transaction. A missing or empty value clears the existing note. A malformed
                  JSON body returns <code className="font-mono">400</code>{" "}
                  <code className="font-mono">{`{"error": "invalid request body"}`}</code>.
                </Param>
              </div>
            </div>
            <ResponseBlock status="Request body">{`{
  "note": "Team lunch with client"
}`}</ResponseBlock>
            <ResponseBlock>{`{
  "fileName": "c1d2e3f4-receipt.pdf",
  "fileURL": "https://files.spendbase.co/attachments/c1d2e3f4-receipt.pdf",
  "note": "Q3 ads campaign",
  "originalFileName": "receipt.pdf"
}`}</ResponseBlock>
          </div>
        </div>
        <PageNav />
      </div>
    </main>
  )
}

// EU webhooks are produced by cards-tribe and delivered by the webhooks service:
// X-Event-Group / X-Event-Type are passed through verbatim, so the values are PascalCase.
// EU webhooks are produced by cards-tribe (internal/service/webhook/payloads.go, card_lifecycle.go).
const EU_CARD_LIFECYCLE_PAYLOAD = `{
  cardId: string;                        // Spendbase card ID
  cardName: string | null;
  cardType: 'PHYSICAL' | 'VIRTUAL';
  panLastFour: string | null;            // null while the card is pending
  accountId: string | null;              // ledger account ID of the card's account; null while the card is pending
  holderId: string | null;               // cardholder record ID
  currencyISONum: string | null;         // ISO 4217 numeric, e.g. "978"
  cardStatus: SpendbaseCardStatus;       // status after the change
  previousStatus: SpendbaseCardStatus | null;  // status before the change; null on Card Created
  initiatedBy: 'product' | 'bank' | null;      // who made the change; null on Card Created
  reason: BlockReason | null;            // Card Blocked only; null on every other event
  timestamp: string;                     // UTC RFC 3339

  // Deprecated, still sent:
  card_id: string;                       // use cardId
  card_name: string;                     // use cardName
  pan_last_four?: string;                // Card Created only; "" while pending. Use panLastFour
  status?: 'DEFAULT';                    // Card Created only; always "DEFAULT". Use cardStatus
}`

function EuCardLifecycleValues() {
  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-4">
      <EnumValues
        name="cardStatus / previousStatus"
        values={[
          ["NEW", "Issued but not activated yet: the cardholder is not verified."],
          ["DEFAULT", "Active and ready to use."],
          ["LOCKED", "Locked through Spendbase (API or app)."],
          ["SUSPENDED", "Put on hold by the issuing bank."],
          ["TERMINATED", "Permanently closed."],
          ["EXPIRED", "Past its expiry date. Can appear as previousStatus."],
        ]}
      />
      <EnumValues
        name="initiatedBy"
        values={[
          ["product", "The change was requested through Spendbase: the API or the app."],
          ["bank", "The issuing bank changed the card itself, e.g. a risk hold or a closure you did not request."],
        ]}
      />
      <EnumValues
        name="reason"
        values={[
          ["CUSTOMER_REQUEST", "The company or the cardholder asked for the block. Always the reason for a lock made through Spendbase."],
          ["LOST_OR_STOLEN", "The card was reported lost or stolen."],
          ["ISSUER_REVIEW", "The issuing bank put the card on hold for any other reason. Details are not shared."],
        ]}
      />
    </div>
  )
}

// Client values of rejectReasons (cards-tribe internal/service/reject_reason.go rejectReasonClientMap).
const DECLINE_REJECT_REASONS = [
  "InsufficientFunds", "LimitExceeded", "CardBlocked", "CardSuspended", "CardAccountBlocked", "CardNotActivated",
  "CardExpired", "StolenCard", "ExpirationDate", "CVC/CVV", "CvvRequired", "PostalCode", "Missing3DS", "ScaRequired",
  "AavValidatedUnknownError", "AavFailed", "ManualKeyEntryFailed", "MotoNotEnabled", "MagneticStripeInvalid",
  "RiskTransactionNotPermitted", "RiskTransactionRejected", "CardRiskGroup", "SuspectedFraud", "CardUsageNotPermitted",
  "TokenInactive", "PinIncorrect", "PinTriesExceeded", "CryptographicFailure", "InvalidMerchant", "InvalidTransaction",
  "AuthorizationExpired", "ProgramSuspended", "ProcessorError", "DoNotHonor", "UnknownError",
]

function EuWebhookEvents() {
  const code = "px-1.5 py-0.5 rounded bg-muted font-mono text-sm"
  return (
    <>
      <Separator />

      {/* Delivery */}
      <div id="webhook-delivery" className="space-y-4">
        <h2 className="text-2xl font-semibold">Delivery</h2>
        <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground leading-relaxed">
          <li>
            Card events (including Card Delivery) belong to the <code className={code}>Card</code> group, Internal
            Transfer to the{" "}
            <code className={code}>bank</code> group, Decline Fee events to the{" "}
            <code className={code}>DeclineFee</code> group, Chargeback events to the{" "}
            <code className={code}>Chargeback</code> group. The event is identified by the{" "}
            <code className={code}>X-Event-Type</code> header.
          </li>
          <li>
            Respond with any status below <code className={code}>400</code> within 5 seconds. Timeouts, network errors
            and <code className={code}>4xx</code>/<code className={code}>5xx</code> responses are retried up to 10
            times. The wait before a retry starts at 10 seconds, doubles after each retry and is capped at 1 hour, so
            the last retry comes at most about 2.4 hours after the first attempt. After that the event is not sent
            again.
          </li>
          <li>
            Delivery is at-least-once, so the same event can arrive more than once. Every payload carries an{" "}
            <code className={code}>eventId</code> (a UUID). All deliveries of one event share it, and two different
            events never do (not even the Authorization and Settlement of one purchase). Drop any event whose{" "}
            <code className={code}>eventId</code> you have already processed. Treat it as opaque.
          </li>
          <li>Events are not guaranteed to arrive in order. JSON field order is not guaranteed either.</li>
          <li>
            Amounts are decimal strings in major units without trailing zeros, e.g.{" "}
            <code className={code}>&quot;12.5&quot;</code>. Fields ending in <code className={code}>Ison</code> are ISO
            4217 numeric currency codes, e.g. <code className={code}>&quot;978&quot;</code> for EUR.
          </li>
          <li>
            <code className={code}>timestamp</code> is when the webhook was created (UTC, RFC 3339, e.g.{" "}
            <code className={code}>2026-10-07T12:34:56Z</code>), not when the transaction happened. On card transaction
            events, <code className={code}>transactionTime</code> is when the transaction happened at the card network.
            On Card Delivery, <code className={code}>eventTime</code> is when the delivery event happened, in the same
            format.
          </li>
          <li>
            <code className={code}>cardId</code> / <code className={code}>card_id</code> is the Spendbase card ID returned
            by the Cards API. <code className={code}>transactionId</code> on transaction events is the Spendbase
            transaction ID. It is the same for every event of one purchase (authorization, reversal, settlement).
          </li>
        </ul>
      </div>

      <Separator />

      {/* Card lifecycle events */}
      <div id="eu-card-lifecycle" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card lifecycle events</h2>
        <p className="text-muted-foreground leading-relaxed">
          Card Created, Card Blocked, Card Unblocked and Card Terminated share one payload. It matches the US card
          payload, plus <code className={code}>reason</code> and the deprecated snake_case keys. Values that are not known are sent as <code className={code}>null</code>, never as an empty string. An event
          is sent only when the card status actually changes, so repeating a lock on a locked card sends nothing.{" "}
          <code className={code}>cardType</code> (<code className={code}>PHYSICAL</code> or{" "}
          <code className={code}>VIRTUAL</code>) is sent on all four events. Delivery of a physical card is reported
          by <a href="#card-delivery" className="underline">Card Delivery</a>, not by these events.
        </p>
        <ResponseBlock status="Payload">{EU_CARD_LIFECYCLE_PAYLOAD}</ResponseBlock>
        <EuCardLifecycleValues />
        <Note warning>
          <p>
            <code className={code}>card_id</code> and <code className={code}>card_name</code> (all four events) and{" "}
            <code className={code}>pan_last_four</code> and <code className={code}>status</code> (Card Created only) are
            deprecated. They are still sent with their previous values, but will be removed. Use{" "}
            <code className={code}>cardId</code>, <code className={code}>cardName</code>,{" "}
            <code className={code}>panLastFour</code> and <code className={code}>cardStatus</code> instead. The
            deprecated <code className={code}>status</code> is always <code className={code}>DEFAULT</code>, even for a
            pending card; <code className={code}>cardStatus</code> carries the real status.
          </p>
        </Note>
      </div>

      <Separator />

      {/* Card Created */}
      <div id="card-created" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Created</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired once when a card is issued. If the cardholder is not verified yet, the card is created with{" "}
          <code className={code}>cardStatus</code> <code className={code}>NEW</code>, and{" "}
          <code className={code}>panLastFour</code> and <code className={code}>accountId</code> are{" "}
          <code className={code}>null</code>. No second event is sent when the card is activated later.{" "}
          <code className={code}>previousStatus</code>, <code className={code}>initiatedBy</code> and{" "}
          <code className={code}>reason</code> are always <code className={code}>null</code>.
        </p>
        <WebhookHeaders group="Card" type="CardIssue" />
        <ResponseBlock status="Example">{`{
  "cardId": "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
  "cardName": "Marketing Card",
  "cardType": "VIRTUAL",
  "panLastFour": "4242",
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "holderId": "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
  "currencyISONum": "978",
  "cardStatus": "DEFAULT",
  "previousStatus": null,
  "initiatedBy": null,
  "reason": null,
  "timestamp": "2026-10-07T12:34:56Z",
  "card_id": "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
  "card_name": "Marketing Card",
  "pan_last_four": "4242",
  "status": "DEFAULT"
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Blocked */}
      <div id="card-blocked" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Blocked</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card moves to <code className={code}>LOCKED</code> or <code className={code}>SUSPENDED</code>:
          either it was locked through the API or the Spendbase app (<code className={code}>initiatedBy</code>{" "}
          <code className={code}>product</code>, <code className={code}>reason</code>{" "}
          <code className={code}>CUSTOMER_REQUEST</code>), or the issuing bank put it on hold, e.g. a risk check (
          <code className={code}>initiatedBy</code> <code className={code}>bank</code>). <code className={code}>reason</code>{" "}
          is set only on this event.
        </p>
        <WebhookHeaders group="Card" type="CardBlock" />
        <ResponseBlock status="Example">{`{
  "cardId": "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
  "cardName": "Marketing Card",
  "cardType": "VIRTUAL",
  "panLastFour": "4242",
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "holderId": "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
  "currencyISONum": "978",
  "cardStatus": "SUSPENDED",
  "previousStatus": "DEFAULT",
  "initiatedBy": "bank",
  "reason": "ISSUER_REVIEW",
  "timestamp": "2026-10-07T12:34:56Z",
  "card_id": "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
  "card_name": "Marketing Card"
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Unblocked */}
      <div id="card-unblocked" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Unblocked</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a <code className={code}>LOCKED</code> or <code className={code}>SUSPENDED</code> card becomes{" "}
          <code className={code}>DEFAULT</code> again: unlocked through the API or the app, or reactivated by the
          issuing bank. Activating a <code className={code}>NEW</code> card does not send this event.
        </p>
        <WebhookHeaders group="Card" type="CardUnblock" />
      </div>

      <Separator />

      {/* Card Terminated */}
      <div id="card-terminated" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Terminated</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card is permanently terminated through the API or the app, or by the issuing bank. This includes
          pending cards that were never activated.
        </p>
        <WebhookHeaders group="Card" type="CardTerminate" />
      </div>

      <Separator />

      {/* Card Authorization */}
      <div id="card-authorization" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Authorization</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card purchase or ATM withdrawal is authorized. The transaction is pending settlement. An
          incremental authorization fires this event again for the same <code className={code}>transactionId</code>,
          with <code className={code}>billingAmount</code> set to the increment only.
        </p>
        <WebhookHeaders group="Card" type="Authorization" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'PURCHASE';
  lifecyclePhase: 'AUTHORIZATION';
  transactionId: string;            // Spendbase transaction ID
  cardId: string;                   // Spendbase card ID
  panLastFour: string;
  accountName: string;              // sub-account name; "" for master account cards
  merchantName: string;             // "" if unknown
  merchantAmount: string;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string;  // alpha-3 (e.g. "EUR"); ISO 4217 numeric on incremental authorizations
  billingAmount: string;            // decimal string, billing currency, incl. fees, always positive
  billingCurrencyIson: string;      // ISO 4217 numeric
  exchangeRate: string;             // decimal string, billingAmount / merchantAmount
  cardName: string;
  merchantCategory: null;           // reserved, currently always null
  mccCode: string;                  // "" if unknown
  authorisationType: string;        // see values below
  authorizationCode: string | null; // issuer approval code (ISO 8583 DE38); null if the bank sent none
  transactionTime: string | null;   // UTC RFC 3339, when it happened at the card network; null if unknown
  // how the card was used, see "How the card was used" under Transactions
  entryMode?: string;          // contactless | chip | magstripe | manual | ecommerce | credential_on_file | moto | optical | unknown
  channel?: string;            // in_store | online | atm | mail_phone | unknown
  cardPresent?: boolean;       // omitted when the entry mode does not tell
  isContactless?: boolean;
  isTokenized?: boolean;       // a token paid: a wallet or a merchant's card on file
  isWalletPayment?: boolean;
  walletType?: string;         // APPLE_PAY | GOOGLE_PAY | SAMSUNG_PAY | OTHER; omitted when no wallet paid
  tokenRequestorId?: string;   // omitted when no token paid
  timestamp: string;                // UTC RFC 3339
  eventId: string;                  // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="authorisationType"
            values={[
              ["Normal authorization", "Standard purchase authorization."],
              ["Pre-authorization", "Estimated amount held in advance, e.g. hotels or car rental."],
              ["Final authorization", "Authorization for the final amount."],
              ["Incremental", "Increase of a previously authorized amount."],
              ["Instalment", "One payment of an instalment plan."],
              ["Preferred customer", "Authorization for a preferred-customer transaction."],
              ["Recurring", "Recurring payment, e.g. a subscription."],
              ["Delayed charges", "Extra charge added after the original transaction, e.g. a minibar charge."],
              ["No show", "Charge for a reservation the cardholder did not show up for."],
              ["Authorize advice", "Authorization approved on the card's behalf and reported afterwards."],
              ["Refund", "Refund authorization."],
              ["Account funding", "Transfer that funds another account."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Card Settlement */}
      <div id="card-settlement" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Settlement</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when an authorized purchase is settled. Refund settlements are delivered as a Refund event instead. If a
          settlement is reversed, this event fires again with the same <code className={code}>transactionId</code> and
          a positive <code className={code}>transactionAmount</code>.
        </p>
        <WebhookHeaders group="Card" type="Settlement" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'PURCHASE';
  lifecyclePhase: 'SETTLEMENT';
  merchantAmount: string;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string;  // ISO 4217 numeric
  billingAmount: string;            // decimal string, billing currency, incl. fees, always positive
  billingCurrencyIson: string;      // ISO 4217 numeric
  exchangeRate: string;             // decimal string, billingAmount / merchantAmount
  settlementCurrencyIson: string;   // ISO 4217 numeric
  transactionAmount: string;        // decimal string, signed: negative for a purchase, positive for a settlement reversal
  merchantName: string;
  mccCode: string;
  cardId: string;
  cardName: string;
  panLastFour: string;
  transactionId: string;
  authorizationCode: string | null; // issuer approval code (ISO 8583 DE38); null if the bank sent none
  transactionTime: string | null;   // UTC RFC 3339, when it happened at the card network; null if unknown
  // how the card was used, see "How the card was used" under Transactions
  entryMode?: string;          // contactless | chip | magstripe | manual | ecommerce | credential_on_file | moto | optical | unknown
  channel?: string;            // in_store | online | atm | mail_phone | unknown
  cardPresent?: boolean;       // omitted when the entry mode does not tell
  isContactless?: boolean;
  isTokenized?: boolean;       // a token paid: a wallet or a merchant's card on file
  isWalletPayment?: boolean;
  walletType?: string;         // APPLE_PAY | GOOGLE_PAY | SAMSUNG_PAY | OTHER; omitted when no wallet paid
  tokenRequestorId?: string;   // omitted when no token paid
  timestamp: string;                // UTC RFC 3339
  eventId: string;                  // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Authorization Expired */}
      <div id="authorization-expired" className="space-y-4">
        <h2 className="text-2xl font-semibold">Authorization Expired</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a pending authorization is released without being settled. The held amount is available on the
          account again, and no Card Settlement follows for this transaction. It is sent once per authorization, either
          when the issuer reports the expiry or when the authorization passes its validity date. Not sent for
          zero-amount card verifications.
        </p>
        <WebhookHeaders group="Card" type="AuthorizationExpired" />
        <ResponseBlock status="Payload">{`{
  lifecyclePhase: 'AUTHORIZATION';
  transactionId: string;                    // same as the original Card Authorization
  cardId: string;                           // Spendbase card ID
  cardName: string | null;
  panLastFour: string | null;
  accountName: string | null;               // sub-account name
  merchantName: string | null;
  mccCode: string | null;
  merchantAmount: string;                   // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string | null;   // ISO 4217 numeric
  billingAmount: string;                    // decimal string, released hold in billing currency, incl. fees
  billingCurrencyIson: string | null;       // ISO 4217 numeric
  expiredBy: 'ISSUER' | 'SYSTEM';           // see values below
  authorizationCode: string | null;         // issuer approval code (ISO 8583 DE38); null if the bank sent none
  transactionTime: string | null;           // UTC RFC 3339, when it happened at the card network; null if unknown
  timestamp: string;                        // UTC RFC 3339
  eventId: string;                          // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="expiredBy"
            values={[
              ["ISSUER", "The issuing bank reported that the authorization expired."],
              ["SYSTEM", "The authorization passed its validity date without being settled, and Spendbase released it."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Card OTP */}
      <div id="card-otp" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card OTP</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a 3DS challenge needs the cardholder to confirm an online payment, and when a card is being added
          to Apple Pay, Google Pay or Samsung Pay (<code className={code}>requestor</code> is{" "}
          <code className={code}>TOKENIZATION</code>). Show <code className={code}>validation_value</code> to the
          cardholder. When your team receives this webhook, the SMS or e-mail to the cardholder is not sent. No event is
          sent if a 3DS challenge is approved automatically.
        </p>
        <WebhookHeaders group="Card" type="OTP" />
        <ResponseBlock status="Payload">{`{
  auth_request_id: number;
  auth_method: number;          // see values below
  validation_value: string;     // one-time code for the cardholder — sensitive
  card_id: string;              // Spendbase card ID
  card_name: string;
  request_expires_at: number;   // Unix timestamp (seconds)
  amount: string;               // decimal string, merchant currency; "0" if unknown
  currencyIson?: string;        // ISO 4217 numeric; omitted if unknown
  merchant_name?: string;       // omitted if unknown
  user_id: string;              // Spendbase user ID of the cardholder
  transaction_id: string;       // 3DS directory server transaction ID (not a Spendbase transaction ID); "" if unknown
  timestamp: string;            // UTC RFC 3339
  requestor?: string;           // "TOKENIZATION" for a wallet activation code; omitted for 3DS
  wallet_type?: string;         // wallet activation only, see values below; omitted if unknown
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="auth_method"
            values={[
              ["1", "One-time password sent by SMS."],
              ["2", "One-time password sent by SMS, combined with a static password."],
              ["3", "Background (push) confirmation in an app."],
              ["4", "One-time password delivered through the API."],
            ]}
          />
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="wallet_type"
            values={[
              ["APPLE_PAY", "Apple Pay."],
              ["GOOGLE_PAY", "Google Pay."],
              ["SAMSUNG_PAY", "Samsung Pay."],
              ["OTHER", "Another wallet."],
            ]}
          />
        </div>
        <h3 id="card-otp-wallet" className="text-lg font-semibold">
          Adding a card to Apple Pay or Google Pay
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          EU cards only. The cardholder adds the card in the wallet by typing in its number, expiry date and security
          code (from the card details endpoint). The wallet then asks for a one-time code, and a Card OTP webhook with{" "}
          <code className={code}>requestor</code> <code className={code}>TOKENIZATION</code> carries it to your system.
          Pass <code className={code}>validation_value</code> to the cardholder, who enters it in the wallet to finish.
          Such an event carries no payment: <code className={code}>amount</code> is <code className={code}>0</code>,{" "}
          <code className={code}>merchant_name</code> and <code className={code}>currencyIson</code> are omitted,{" "}
          <code className={code}>transaction_id</code> is <code className={code}>&quot;&quot;</code>, and{" "}
          <code className={code}>auth_method</code> is always <code className={code}>4</code>. There is no payment to confirm: only pass the code on. If the
          cardholder asks the wallet for a new code, a new event follows.
        </p>
      </div>

      <Separator />

      {/* Card OTP Failed */}
      <div id="card-otp-failed" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card OTP Failed</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a 3DS challenge ends without success. It can arrive for a challenge that had no Card OTP event.
        </p>
        <WebhookHeaders group="Card" type="OTPFailed" />
        <ResponseBlock status="Payload">{`{
  auth_request_id: number;
  auth_method: number;          // as in Card OTP; 0 if unknown
  card_id: string;              // Spendbase card ID
  card_name: string;
  amount: string;               // decimal string, merchant currency; "0" if unknown
  currencyIson?: string;        // ISO 4217 numeric; omitted if unknown
  merchant_name?: string;       // omitted if unknown
  user_id: string;              // Spendbase user ID of the cardholder
  transaction_id: string;       // 3DS directory server transaction ID; "" if unknown
  reason: string;               // see values below
  confirmation_status: string;  // see values below
  timestamp: string;            // UTC RFC 3339
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4 space-y-4">
          <EnumValues
            name="reason"
            values={[
              ["FAILED", "The cardholder entered a wrong code."],
              ["EXPIRED", "The challenge timed out or was abandoned."],
              ["LIMIT_REACHED", "The maximum number of attempts was reached."],
              ["REJECTED", "The cardholder cancelled the challenge."],
            ]}
          />
          <EnumValues
            name="confirmation_status"
            values={[
              ["N", "Not authenticated. Matches reason FAILED."],
              ["E", "Expired. Matches reason EXPIRED."],
              ["L", "Attempt limit reached. Matches reason LIMIT_REACHED."],
              ["C", "Cancelled by the cardholder. Matches reason REJECTED."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Card Token */}
      <div id="card-token" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Token</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card is added to Apple Pay or Google Pay (<code className={code}>event</code>{" "}
          <code className={code}>CREATED</code>), and whenever that wallet token changes status (
          <code className={code}>STATUS_CHANGED</code>): activated after the cardholder enters the code, suspended or
          resumed (also when the card is locked or unlocked), or deleted. EU cards only.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          It is sent for exactly the tokens the{" "}
          <RegionLink href="/docs/cards#wallet-tokens">wallet token endpoints</RegionLink> return, so every{" "}
          <code className={code}>tokenUniqueReference</code> it names can be looked up, suspended, resumed or deleted.
          Tokens of other wallets send no event. See{" "}
          <RegionLink href="/docs/quick-start#tokenize-a-card">Tokenize a card</RegionLink> for the full flow.
        </p>
        <WebhookHeaders group="Card" type="CardToken" />
        <ResponseBlock status="Payload">{`{
  event: string;                 // CREATED | STATUS_CHANGED
  cardId: string;                // Spendbase card ID
  cardName: string;
  userId: string;                // Spendbase user ID of the cardholder
  tokenUniqueReference: string;  // identifies the wallet token; stable for its lifetime
  status: string;                // see values below
  tokenSuffix: string;           // last 4 digits of the token (not of the card); "" if unknown
  walletType: string;            // APPLE_PAY | GOOGLE_PAY
  deviceName: string;            // "" if unknown
  deviceType: string;            // "" if unknown
  timestamp: string;             // UTC RFC 3339
  eventId: string;               // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="status"
            values={[
              ["INACTIVE", "Added, waiting for the cardholder to enter the one-time code."],
              ["ACTIVE", "Usable for payments."],
              ["SUSPENDED", "Paused; can be resumed."],
              ["DEACTIVATED", "Removed from the wallet for good."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Card Delivery */}
      <div id="card-delivery" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Delivery</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired for every delivery event Spendbase processes for a physical card, from the order (
          <code className={code}>PENDING</code>) to the final <code className={code}>DELIVERED</code>,{" "}
          <code className={code}>FAILED</code> or <code className={code}>RETURNED</code>. The same{" "}
          <code className={code}>deliveryStatus</code> can arrive more than once, e.g. for two transit scans. Not sent
          for virtual cards. The payload has no tracking number, carrier or expected delivery date.
        </p>
        <Note warning>
          <p>
            Delivery events can arrive late, more than once and out of order. Drop events whose{" "}
            <code className={code}>eventId</code> you have already processed, order the rest by{" "}
            <code className={code}>eventTime</code>, and before acting on a status, check{" "}
            <code className={code}>deliveryStatus</code> on the card with{" "}
            <RegionLink href="/docs/cards#get-card">Get card</RegionLink>. A missed event is not resent; the card
            always has the latest status.
          </p>
        </Note>
        <WebhookHeaders group="Card" type="CardDelivery" />
        <ResponseBlock status="Payload">{`{
  cardId: string;                // Spendbase card ID
  cardType: string;              // always "PHYSICAL"
  deliveryStatus: string;        // status after this event; see values below
  previousStatus: string | null; // status before this event; null on the card's first delivery event
  holderId: string | null;       // cardholder record ID, as in card lifecycle events
  accountId: string | null;      // ledger account ID of the card's account
  panLastFour: string | null;
  eventTime: string | null;      // when the delivery event happened; UTC RFC 3339; null if unknown
  timestamp: string;             // when the webhook was created; UTC RFC 3339
  eventId: string;               // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="deliveryStatus / previousStatus"
            values={[
              ["PENDING", "Ordered, not shipped yet."],
              ["IN_TRANSIT", "On its way to the delivery address."],
              ["DELIVERED", "Delivered to the cardholder. The original PIN can now be read with Get card details or Get card frame."],
              ["FAILED", "Delivery failed. Terminate the card and order a new one."],
              ["RETURNED", "Returned to the sender. Terminate the card and order a new one."],
            ]}
          />
        </div>
        <ResponseBlock status="Example">{`{
  "cardId": "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
  "cardType": "PHYSICAL",
  "deliveryStatus": "DELIVERED",
  "previousStatus": "IN_TRANSIT",
  "holderId": "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
  "accountId": "RVVNV0VVUgBhM2Y1ZDhjMi02ZTFiLTRmOWEtOGM3ZC0yYjRlNmY4YTFjM2Q",
  "panLastFour": "4242",
  "eventTime": "2026-12-03T09:15:00Z",
  "timestamp": "2026-12-03T09:15:04Z",
  "eventId": "2b7d4c1e-9a3f-5e6d-8c7b-1a2b3c4d5e6f"
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Decline */}
      <div id="card-decline" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Decline</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired once when a card transaction (including a refund) is declined. An authorization that expires without
          being settled is not a decline: it is sent as{" "}
          <a href="#authorization-expired" className="underline">Authorization Expired</a>.
        </p>
        <WebhookHeaders group="Card" type="Decline" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'DECLINE';
  lifecyclePhase: 'DECLINE';
  rejectReason: string;            // see values below; "" if unknown
  rejectReasons: string[];         // every reason, highest priority first; [] if none
  merchantName: string;            // "" if unknown
  mccCode: string;                 // "" if unknown
  amount: string;                  // decimal string, billing currency, incl. fees
  merchantAmount: string;          // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string; // ISO 4217 numeric
  cardId: string;
  cardName: string;
  panLastFour: string;
  transactionId: string;
  authorizationCode: string | null; // issuer approval code (ISO 8583 DE38); null if the bank sent none
  transactionTime: string | null;  // UTC RFC 3339, when it happened at the card network; null if unknown
  // how the card was used, see "How the card was used" under Transactions
  entryMode?: string;          // contactless | chip | magstripe | manual | ecommerce | credential_on_file | moto | optical | unknown
  channel?: string;            // in_store | online | atm | mail_phone | unknown
  cardPresent?: boolean;       // omitted when the entry mode does not tell
  isContactless?: boolean;
  isTokenized?: boolean;       // a token paid: a wallet or a merchant's card on file
  isWalletPayment?: boolean;
  walletType?: string;         // APPLE_PAY | GOOGLE_PAY | SAMSUNG_PAY | OTHER; omitted when no wallet paid
  tokenRequestorId?: string;   // omitted when no token paid
  timestamp: string;               // UTC RFC 3339
  eventId: string;                 // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="rejectReason"
            values={[
              ["INSUFFICIENT_FUNDS", "Not enough available balance on the account."],
              ["LIMIT_EXCEEDED", "A card limit was exceeded."],
              ["CARD_BLOCKED", "The card is locked."],
              ["CARD_SUSPENDED", "The card is suspended."],
              ["CARD_ACCOUNT_BLOCKED", "The account behind the card is blocked."],
              ["STOLEN_CARD", "The card is reported stolen."],
              ["EXPIRATION_DATE", "Wrong or expired card expiration date."],
              ["CVC_CVV", "Wrong CVC/CVV."],
              ["CVV_REQUIRED", "The CVC/CVV was not provided."],
              ["POSTAL_CODE", "The postal code check failed."],
              ["MISSING_3DS", "3DS authentication was required but not performed."],
              ["SCA_REQUIRED", "Strong customer authentication is required."],
              ["AAV_VALIDATED_UNKNOWN_ERROR", "Address verification failed with an unknown error."],
              ["MANUAL_KEY_ENTRY_FAILED", "Manually entered card details were rejected."],
              ["MOTO_NOT_ENABLED", "Mail or telephone order payments are not enabled for the card."],
              ["MAGNETIC_STRIPE_INVALID", "The magnetic stripe data is invalid."],
              ["RISK_TRANSACTION_NOT_PERMITTED", "The transaction type is not permitted by risk rules."],
              ["RISK_TRANSACTION_REJECTED", "The transaction was rejected by risk rules."],
              ["CARD_RISK_GROUP", "Declined by the card's risk group settings."],
              ["DO_NOT_HONOR", "Declined by the issuer without a specific reason."],
              ["UNKNOWN_ERROR", "Declined for an unknown reason."],
            ]}
          />
        </div>
        <div className="rounded-lg border border-border bg-card p-4 space-y-3">
          <p className="text-sm font-medium">rejectReasons</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every reason the transaction was declined, highest priority first. Always an array:{" "}
            <code className={code}>[]</code> when there is no reason. It uses the same values as{" "}
            <code className={code}>details.rejectReasons</code> on{" "}
            <RegionLink href="/docs/transactions#get-transaction-details">transactions</RegionLink>, which are written
            differently from <code className={code}>rejectReason</code>: for example{" "}
            <code className={code}>LIMIT_EXCEEDED</code> in <code className={code}>rejectReason</code> is{" "}
            <code className={code}>LimitExceeded</code> in <code className={code}>rejectReasons</code>.{" "}
            <code className={code}>rejectReason</code> is unchanged. Known values:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {DECLINE_REJECT_REASONS.map((r) => (
              <code key={r} className="bg-muted px-2 py-0.5 rounded text-xs font-mono">{r}</code>
            ))}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Handle an unknown value without failing: new values can be added without notice.
          </p>
        </div>
        <Note>
          <p>
            Card Decline does not carry a decline fee. When a decline fee is billed for the transaction, at least 15
            minutes after the decline, it is announced by a separate{" "}
            <a href="#decline-fee-charged" className="underline">DeclineFeeCharged</a> event with the same{" "}
            <code className={code}>transactionId</code>. <code className={code}>rejectReasons</code> is sent whether or
            not the decline fee is enabled for the company.
          </p>
        </Note>
      </div>

      <Separator />

      {/* Card Reversal */}
      <div id="card-reversal" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Reversal</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when an authorized card transaction is reversed (fully or partially) before settlement. Partial
          reversals fire this event once per reversal. The payload does not say whether the reversal was full or
          partial.
        </p>
        <WebhookHeaders group="Card" type="Reversal" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'REVERSAL';
  lifecyclePhase: 'AUTHORIZATION';
  billingCurrencyIson: string;      // ISO 4217 numeric
  merchantName: string;
  mccCode: string;
  billingAmount: string;            // decimal string, reversed amount in billing currency, always positive
  merchantAmount: string;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string;  // ISO 4217 numeric
  cardId: string;
  cardName: string;
  panLastFour: string;
  transactionId: string;            // same as the original authorization
  authorizationCode: string | null; // issuer approval code (ISO 8583 DE38); null if the bank sent none
  transactionTime: string | null;   // UTC RFC 3339, when it happened at the card network; null if unknown
  // how the card was used, see "How the card was used" under Transactions
  entryMode?: string;          // contactless | chip | magstripe | manual | ecommerce | credential_on_file | moto | optical | unknown
  channel?: string;            // in_store | online | atm | mail_phone | unknown
  cardPresent?: boolean;       // omitted when the entry mode does not tell
  isContactless?: boolean;
  isTokenized?: boolean;       // a token paid: a wallet or a merchant's card on file
  isWalletPayment?: boolean;
  walletType?: string;         // APPLE_PAY | GOOGLE_PAY | SAMSUNG_PAY | OTHER; omitted when no wallet paid
  tokenRequestorId?: string;   // omitted when no token paid
  timestamp: string;                // UTC RFC 3339
  eventId: string;                  // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Refund */}
      <div id="card-refund" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Refund</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card transaction is refunded. It can fire twice for the same refund: once at authorization and
          once at settlement. Use <code className={code}>lifecyclePhase</code> to tell them apart.
        </p>
        <WebhookHeaders group="Card" type="Refund" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'REFUND';
  lifecyclePhase: 'AUTHORIZATION' | 'SETTLEMENT';
  billingCurrencyIson: string;      // ISO 4217 numeric
  merchantName: string;
  mccCode: string;
  billingAmount: string;            // decimal string, billing currency, always positive
  merchantAmount: string;           // decimal string, merchant currency; positive at AUTHORIZATION, as signed by the provider at SETTLEMENT
  merchantCurrencyISOCode: string;  // ISO 4217 numeric
  cardId: string;
  cardName: string;
  panLastFour: string;
  transactionId: string;
  authorizationCode: string | null; // issuer approval code (ISO 8583 DE38); null if the bank sent none
  transactionTime: string | null;   // UTC RFC 3339, when it happened at the card network; null if unknown
  // how the card was used, see "How the card was used" under Transactions
  entryMode?: string;          // contactless | chip | magstripe | manual | ecommerce | credential_on_file | moto | optical | unknown
  channel?: string;            // in_store | online | atm | mail_phone | unknown
  cardPresent?: boolean;       // omitted when the entry mode does not tell
  isContactless?: boolean;
  isTokenized?: boolean;       // a token paid: a wallet or a merchant's card on file
  isWalletPayment?: boolean;
  walletType?: string;         // APPLE_PAY | GOOGLE_PAY | SAMSUNG_PAY | OTHER; omitted when no wallet paid
  tokenRequestorId?: string;   // omitted when no token paid
  timestamp: string;                // UTC RFC 3339
  eventId: string;                  // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="lifecyclePhase"
            values={[
              ["AUTHORIZATION", "The refund was authorized. Funds are not credited yet."],
              ["SETTLEMENT", "The refund was settled. Funds are credited to the account."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Internal Transfer (bank group) */}
      <div id="internal-transfer" className="space-y-4">
        <h2 className="text-2xl font-semibold">Internal Transfer</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a{" "}
          <RegionLink href="/docs/accounts#transfer-money">transfer between your own accounts</RegionLink> (master to
          sub-account, sub-account to master, or between sub-accounts) is completed. Each transfer sends two events: a{" "}
          <code className={code}>debit</code> for the money leaving the source account, then a{" "}
          <code className={code}>credit</code> for the money arriving on the destination account. Both carry the same{" "}
          <code className={code}>externalTransactionId</code>, a Spendbase transfer ID.
        </p>
        <WebhookHeaders group="bank" type="internal" />
        <ResponseBlock status="Payload">{`{
  state: 'confirmed';
  type: 'debit' | 'credit';
  amount: number;                   // JSON number in major units, e.g. 100 or 12.5
  currencyISOCode: string;          // ISO 4217 alphabetic, e.g. "EUR"
  paymentType: 'p2p';
  externalTransactionId: string;    // transfer ID, same on both events
  senderName: string;               // source account name; "" for a master account
  receiverName: string;             // destination account name; "" for a master account
  timestamp: string;                // UTC ISO 8601 with milliseconds
}`}</ResponseBlock>
        <ResponseBlock status="Example">{`{
  "state": "confirmed",
  "type": "debit",
  "amount": 100,
  "currencyISOCode": "EUR",
  "paymentType": "p2p",
  "externalTransactionId": "3b0f6a2e-8c1d-4e5f-9a7b-6c2d1e0f4a8b",
  "senderName": "",
  "receiverName": "Marketing",
  "timestamp": "2026-10-07T12:34:56.789Z"
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="type"
            values={[
              ["debit", "Money left the source account (senderName)."],
              ["credit", "Money arrived on the destination account (receiverName)."],
            ]}
          />
        </div>
        <Note>
          <p>
            Unlike the card events, the header values are lowercase, <code className={code}>amount</code> is a number
            rather than a decimal string, and the currency is the alphabetic code. The same event can arrive more than
            once (a retry may repeat the <code className={code}>debit</code>), so deduplicate on{" "}
            <code className={code}>externalTransactionId</code> + <code className={code}>type</code>.
          </p>
        </Note>
      </div>

      <DeclineFeeWebhookEvents />

      <ChargebackWebhookEvents />
    </>
  )
}

// Chargeback events (Chargeback group). Sent by cards-tribe (internal/service/webhook/chargeback.go), BEU-8893.
function ChargebackWebhookEvents() {
  const code = "px-1.5 py-0.5 rounded bg-muted font-mono text-sm"
  return (
    <>
      <Separator />

      {/* Chargeback events: common rules */}
      <div id="chargeback-events" className="space-y-4">
        <h2 className="text-2xl font-semibold">Chargeback events</h2>
        <p className="text-muted-foreground leading-relaxed">
          Events of the <code className={code}>Chargeback</code> group announce the money a card dispute (chargeback)
          moves on the card account: the disputed amount returned to the company or taken back, and the chargeback fee.
        </p>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="X-Event-Type"
            values={[
              ["ChargebackAdjustment", "The disputed amount was returned to the card account, or taken back from it."],
              ["ChargebackFeeCharged", "The chargeback fee of a dispute was charged to the card account."],
            ]}
          />
        </div>
        <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground leading-relaxed">
          <li>Sent to every company that receives card events. No separate setup is needed.</li>
          <li>
            Every payload carries an <code className={code}>eventId</code>. It is the same on every delivery of one
            occurrence, so deduplicate on it.
          </li>
          <li>
            Unlike the card events, money is a positive decimal string with the currency&apos;s minor-unit digits, e.g.{" "}
            <code className={code}>&quot;120.50&quot;</code> for EUR or <code className={code}>&quot;13000&quot;</code>{" "}
            for JPY, and currencies are ISO 4217 alphabetic codes, e.g. <code className={code}>EUR</code>.
          </li>
          <li>
            Times are UTC ISO 8601 with milliseconds, e.g. <code className={code}>2026-11-18T10:30:00.123Z</code>.
          </li>
          <li>
            <code className={code}>transactionId</code> is the disputed card transaction: the{" "}
            <code className={code}>transactionId</code> of its card events. <code className={code}>disputeId</code>{" "}
            identifies the dispute; all events of one dispute carry the same value. <code className={code}>cardId</code>{" "}
            is the Spendbase card ID returned by the Cards API.
          </li>
          <li>
            <code className={code}>ledgerTransactionId</code> is the <code className={code}>id</code> of the
            adjustment or fee in{" "}
            <RegionLink href="/docs/transactions">the transactions returned by the Transactions API</RegionLink>.
          </li>
          <li>
            No event is sent when a dispute is opened or changes status. The first event of a dispute is its first
            adjustment or its fee, whichever comes first.
          </li>
          <li>
            Signatures and retries work as for the other events. Handle unknown event types and unknown{" "}
            <code className={code}>direction</code> values without failing.
          </li>
        </ul>
      </div>

      <Separator />

      {/* ChargebackAdjustment */}
      <div id="chargeback-adjustment" className="space-y-4">
        <h2 className="text-2xl font-semibold">Chargeback Adjustment</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a dispute moves money on the card account: the disputed amount is returned to it (
          <code className={code}>CREDIT</code>, e.g. the dispute was won) or a returned amount is taken back (
          <code className={code}>DEBIT</code>, e.g. the dispute was lost after a provisional credit). A dispute can
          have more than one adjustment; each one is its own event with its own{" "}
          <code className={code}>adjustmentTransactionId</code>.
        </p>
        <WebhookHeaders group="Chargeback" type="ChargebackAdjustment" />
        <ResponseBlock status="Payload">{`{
  disputeId: string;
  externalDisputeId: string | null;    // dispute reference of the card network, when known
  transactionId: string;               // the disputed transaction (transactionId of its card events)
  adjustmentTransactionId: string;     // the adjustment; the same on every delivery
  ledgerTransactionId: string | null;  // the adjustment in the Transactions API
  direction: 'CREDIT' | 'DEBIT';
  amount: string;                      // positive, in currencyISOCode (the card account currency)
  currencyISOCode: string;             // ISO 4217 alphabetic
  merchantAmount: string;              // positive, in merchantCurrencyISOCode
  merchantCurrencyISOCode: string;     // ISO 4217 alphabetic
  merchantName: string | null;
  cardId: string;
  cardName: string;
  panLastFour: string;
  occurredAt: string;                  // when the adjustment was processed, UTC ISO 8601 with milliseconds
  eventId: string;
}`}</ResponseBlock>
        <ResponseBlock status="Example">{`{
  "disputeId": "17950039404572",
  "externalDisputeId": null,
  "transactionId": "649756ed-0a8d-4c00-8de0-7901810bc435",
  "adjustmentTransactionId": "17950049029729",
  "ledgerTransactionId": "483fad51-791d-4cc9-83fc-aaa20c997038",
  "direction": "CREDIT",
  "amount": "120.50",
  "currencyISOCode": "EUR",
  "merchantAmount": "120.50",
  "merchantCurrencyISOCode": "EUR",
  "merchantName": "ACME Online Store",
  "cardId": "4393bbdb-53bc-485e-bd8a-9287b0cd5db7",
  "cardName": "Marketing",
  "panLastFour": "8844",
  "occurredAt": "2026-11-18T12:28:22.000Z",
  "eventId": "6d2cc39d-6255-570b-b2f3-bbf110962d89"
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="direction"
            values={[
              ["CREDIT", "The disputed amount was returned to the card account."],
              ["DEBIT", "A returned amount was taken back from the card account."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* ChargebackFeeCharged */}
      <div id="chargeback-fee-charged" className="space-y-4">
        <h2 className="text-2xl font-semibold">Chargeback Fee Charged</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when the chargeback fee of a dispute is charged to the card account. There is at most one fee per
          dispute, whatever the outcome of the dispute. The fee is priced in{" "}
          <code className={code}>baseCurrencyISOCode</code> and charged in the card account currency at{" "}
          <code className={code}>exchangeRate</code>. If the card account cannot cover it, the fee is charged later and
          the event comes when it is.
        </p>
        <WebhookHeaders group="Chargeback" type="ChargebackFeeCharged" />
        <ResponseBlock status="Payload">{`{
  disputeId: string;
  transactionId: string;               // the disputed transaction (transactionId of its card events)
  feeTransactionId: string;            // the fee; one per dispute
  ledgerTransactionId: string | null;  // the fee in the Transactions API
  amount: string;                      // charged fee, positive, in currencyISOCode (the card account currency)
  currencyISOCode: string;             // ISO 4217 alphabetic
  baseAmount: string;                  // the fee as priced, positive, in baseCurrencyISOCode
  baseCurrencyISOCode: string;         // ISO 4217 alphabetic
  exchangeRate: string;                // amount / baseAmount, not rounded
  merchantName: string | null;
  cardId: string;
  cardName: string;
  panLastFour: string;
  chargedAt: string;                   // UTC ISO 8601 with milliseconds
  eventId: string;
}`}</ResponseBlock>
        <ResponseBlock status="Example">{`{
  "disputeId": "17950039404572",
  "transactionId": "649756ed-0a8d-4c00-8de0-7901810bc435",
  "feeTransactionId": "b1c2d3e4-f5a6-4b7c-8d9e-0f1a2b3c4d5e",
  "ledgerTransactionId": "7e8f9a0b-1c2d-4e3f-8a4b-5c6d7e8f9a0b",
  "amount": "39.57",
  "currencyISOCode": "EUR",
  "baseAmount": "35.00",
  "baseCurrencyISOCode": "GBP",
  "exchangeRate": "1.1305714285714286",
  "merchantName": "ACME Online Store",
  "cardId": "4393bbdb-53bc-485e-bd8a-9287b0cd5db7",
  "cardName": "Marketing",
  "panLastFour": "8844",
  "chargedAt": "2026-11-18T13:00:00.000Z",
  "eventId": "9c4e2f1a-7b3d-5e6f-8a9b-0c1d2e3f4a5b"
}`}</ResponseBlock>
      </div>
    </>
  )
}

// Decline Fee events (DeclineFee group). Sent by cards-tribe (internal/service/webhook/decline_fee.go) and by
// cards (libs/decline-fee); contract: decline-fee-webhooks-contract.md (BEU-8362).
function DeclineFeeWebhookEvents() {
  const code = "px-1.5 py-0.5 rounded bg-muted font-mono text-sm"
  return (
    <>
      <Separator />

      {/* Decline Fee events: common rules */}
      <div id="decline-fee-events" className="space-y-4">
        <h2 className="text-2xl font-semibold">Decline Fee events</h2>
        <p className="text-muted-foreground leading-relaxed">
          Events of the <code className={code}>DeclineFee</code> group announce changes to the company{" "}
          <RegionLink href="/docs/accounts#decline-account">Decline Account</RegionLink>: decline fees, their reversals,
          top-ups and adjustments. Each event announces one Decline Account entry.
        </p>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="X-Event-Type"
            values={[
              ["DeclineFeeCharged", "A decline fee was billed automatically, at least 15 minutes after the decline."],
              ["BilledStatusChanged", "The billed status of a declined transaction changed."],
              ["DeclineAccountTopUp", "A payment to the Decline Account was recorded."],
              ["DeclineAccountAdjustment", "A correction (+/−) to the Decline Account was recorded."],
            ]}
          />
        </div>
        <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground leading-relaxed">
          <li>
            Sent only when the decline fee is enabled for the company by Spendbase. Enabling it does not resend past
            events.
          </li>
          <li>
            Every payload carries an <code className={code}>eventId</code>. It is the same on every delivery of one
            occurrence, so deduplicate on it.
          </li>
          <li>
            Money is a USD decimal string with exactly 2 decimals, e.g. <code className={code}>&quot;0.50&quot;</code>{" "}
            or <code className={code}>&quot;-12.50&quot;</code>. <code className={code}>currencyISOCode</code> is always{" "}
            <code className={code}>USD</code>. <code className={code}>balanceAfterUsd</code> is the Decline Account
            balance right after the entry was recorded; below 0 is a debt.
          </li>
          <li>
            Times are UTC ISO 8601 with milliseconds, e.g. <code className={code}>2026-11-10T12:15:04.123Z</code>.
          </li>
          <li>
            <code className={code}>transactionId</code> is the <code className={code}>transactionId</code> of the
            declined transaction&apos;s <a href="#card-decline" className="underline">Card Decline</a> event.{" "}
            <code className={code}>entryId</code> is the entry <code className={code}>id</code> in{" "}
            <RegionLink href="/docs/accounts#get-decline-account-entries">Decline Account entries</RegionLink>.
          </li>
          <li>A change to several transactions at once sends one event per transaction.</li>
          <li>
            Delivery is best-effort: an event can be missed. Reconcile with{" "}
            <RegionLink href="/docs/accounts#get-decline-account-entries">GET /decline-account/entries</RegionLink>.
          </li>
          <li>
            Signatures and retries work as for the other events. Handle unknown event types and unknown{" "}
            <code className={code}>action</code> / <code className={code}>actor</code> values without failing.
          </li>
        </ul>
      </div>

      <Separator />

      {/* DeclineFeeCharged */}
      <div id="decline-fee-charged" className="space-y-4">
        <h2 className="text-2xl font-semibold">Decline Fee Charged</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a decline fee is billed automatically for a declined card transaction. Billing runs at least 15
          minutes after the decline, so this event comes well after the{" "}
          <a href="#card-decline" className="underline">Card Decline</a> event. Not every decline is charged a fee.
        </p>
        <WebhookHeaders group="DeclineFee" type="DeclineFeeCharged" />
        <ResponseBlock status="Payload">{`{
  transactionId: string;    // the declined transaction (transactionId of its Card Decline event)
  entryId: string;          // the DECLINE_FEE entry
  feeUsd: string;           // charged fee, positive, 2 decimals
  currencyISOCode: 'USD';
  billingMonth: string;     // month the fee belongs to, YYYY-MM
  balanceAfterUsd: string;  // balance right after the entry, 2 decimals
  chargedAt: string;        // UTC ISO 8601 with milliseconds
  eventId: string;
}`}</ResponseBlock>
        <ResponseBlock status="Example">{`{
  "transactionId": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "entryId": "5f2b8c1e-3d4a-4b6c-9e8f-1a2b3c4d5e6f",
  "feeUsd": "0.50",
  "currencyISOCode": "USD",
  "billingMonth": "2026-11",
  "balanceAfterUsd": "-12.50",
  "chargedAt": "2026-11-10T12:15:04.123Z",
  "eventId": "0e88d9a1-b520-59cb-9609-5530e7b9004b"
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* BilledStatusChanged */}
      <div id="billed-status-changed" className="space-y-4">
        <h2 className="text-2xl font-semibold">Billed Status Changed</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when the billed status of a declined transaction changes: a fee is removed (returned to the balance), a
          removed fee is billed again, or a decline that was not billed is billed.
        </p>
        <WebhookHeaders group="DeclineFee" type="BilledStatusChanged" />
        <ResponseBlock status="Payload">{`{
  transactionId: string;    // the declined transaction (transactionId of its Card Decline event)
  entryId: string;          // DECLINE_FEE_REVERSAL entry for REMOVED, DECLINE_FEE entry otherwise
  action: 'REMOVED' | 'RETURNED' | 'MARKED';
  billed: boolean;          // false for REMOVED, true otherwise
  feeUsd: string;           // the transaction's fee, positive, 2 decimals
  currencyISOCode: 'USD';
  balanceAfterUsd: string;  // balance right after the entry, 2 decimals
  actor: 'ADMIN' | 'SYSTEM';
  updatedAt: string;        // UTC ISO 8601 with milliseconds
  eventId: string;
}`}</ResponseBlock>
        <ResponseBlock status="Example">{`{
  "transactionId": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "entryId": "2d4f6a8c-0e1b-4c3d-9f5e-7a9b1c3d5e7f",
  "action": "REMOVED",
  "billed": false,
  "feeUsd": "0.50",
  "currencyISOCode": "USD",
  "balanceAfterUsd": "-12.00",
  "actor": "ADMIN",
  "updatedAt": "2026-11-12T09:30:00.000Z",
  "eventId": "00501ae4-1325-5867-a974-c53222223722"
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4 space-y-4">
          <EnumValues
            name="action"
            values={[
              ["REMOVED", "The fee was removed and returned to the balance. billed is false."],
              ["RETURNED", "A removed fee was billed again. billed is true."],
              ["MARKED", "A decline that was not billed was billed. billed is true."],
            ]}
          />
          <EnumValues
            name="actor"
            values={[
              ["ADMIN", "Changed by Spendbase."],
              ["SYSTEM", "Changed automatically, e.g. the transaction was approved later."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* DeclineAccountTopUp */}
      <div id="decline-account-top-up" className="space-y-4">
        <h2 className="text-2xl font-semibold">Decline Account Top-Up</h2>
        <p className="text-muted-foreground leading-relaxed">Fired when a payment to the Decline Account is recorded.</p>
        <WebhookHeaders group="DeclineFee" type="DeclineAccountTopUp" />
        <ResponseBlock status="Payload">{`{
  entryId: string;          // the TOP_UP entry
  amountUsd: string;        // positive, 2 decimals
  currencyISOCode: 'USD';
  reference: string;        // top-up reference, e.g. the wire reference
  balanceAfterUsd: string;  // balance right after the entry, 2 decimals
  updatedAt: string;        // UTC ISO 8601 with milliseconds
  eventId: string;
}`}</ResponseBlock>
        <ResponseBlock status="Example">{`{
  "entryId": "9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d",
  "amountUsd": "100.00",
  "currencyISOCode": "USD",
  "reference": "WIRE-42",
  "balanceAfterUsd": "88.00",
  "updatedAt": "2026-11-12T10:00:00.000Z",
  "eventId": "281de737-3bb6-5e3b-925a-eaed85357098"
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* DeclineAccountAdjustment */}
      <div id="decline-account-adjustment" className="space-y-4">
        <h2 className="text-2xl font-semibold">Decline Account Adjustment</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a correction to the Decline Account is recorded. <code className={code}>amountUsd</code> is
          signed: positive adds to the balance, negative takes from it.
        </p>
        <WebhookHeaders group="DeclineFee" type="DeclineAccountAdjustment" />
        <ResponseBlock status="Payload">{`{
  entryId: string;          // the ADJUSTMENT entry
  amountUsd: string;        // signed, 2 decimals
  currencyISOCode: 'USD';
  reason: string;           // reason for the adjustment
  balanceAfterUsd: string;  // balance right after the entry, 2 decimals
  updatedAt: string;        // UTC ISO 8601 with milliseconds
  eventId: string;
}`}</ResponseBlock>
        <ResponseBlock status="Example">{`{
  "entryId": "4e6a8c0b-2d1f-4e3a-8b5c-6d7e8f9a0b1c",
  "amountUsd": "-10.00",
  "currencyISOCode": "USD",
  "reason": "Correction of a duplicate top-up",
  "balanceAfterUsd": "78.00",
  "updatedAt": "2026-11-12T11:00:00.000Z",
  "eventId": "2ad063dd-6fba-5ceb-8c25-1622061a8f9b"
}`}</ResponseBlock>
      </div>
    </>
  )
}

// US webhooks are produced by cards-highnote and delivered by the webhooks service.
// Source of truth: cards-highnote internal/services/webhook + docs/client-webhook-extensions.md.
const US_CARD_LIFECYCLE_PAYLOAD = `{
  cardId: string;                        // card ID, as returned by Get Card
  cardName: string | null;
  panLastFour: string | null;
  accountId: string | null;              // ledger account ID of the card's account
  holderId: string | null;               // cardholder record ID (not the user ID in Get Card's cardHolder.id); null if none
  currencyISONum: string | null;         // ISO 4217 numeric, e.g. "840"
  cardStatus: SpendbaseCardStatus;       // status after the change
  previousStatus: SpendbaseCardStatus | null;  // status before the change; null on Card Created
  initiatedBy: 'product' | 'bank' | null;      // who made the change; null on Card Created
  timestamp: string;                     // UTC RFC 3339
  eventId: string;                       // unique per event, same on every redelivery; see Delivery
}`

function UsCardLifecycleValues() {
  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-4">
      <EnumValues
        name="cardStatus / previousStatus"
        values={[
          ["NEW", "Issued but not activated yet."],
          ["DEFAULT", "Active and ready to use."],
          ["LOCKED", "Locked through Spendbase (API, app or an operator)."],
          ["SUSPENDED", "Put on hold by the issuing bank."],
          ["TERMINATED", "Permanently closed."],
        ]}
      />
      <EnumValues
        name="initiatedBy"
        values={[
          ["product", "The change was requested through Spendbase: the API, the app or an operator."],
          ["bank", "The issuing bank changed the card itself, e.g. a fraud hold or a closure you did not request."],
        ]}
      />
    </div>
  )
}

function UsWebhookEvents() {
  const code = "px-1.5 py-0.5 rounded bg-muted font-mono text-sm"
  return (
    <>
      <Separator />

      {/* Delivery */}
      <div id="webhook-delivery" className="space-y-4">
        <h2 className="text-2xl font-semibold">Delivery</h2>
        <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground leading-relaxed">
          <li>
            Card events use the <code className={code}>Card</code> group and money-movement events use the{" "}
            <code className={code}>Account</code> group. The event is identified by the{" "}
            <code className={code}>X-Event-Type</code> header.
          </li>
          <li>
            Respond with any status below <code className={code}>400</code> within 5 seconds. Timeouts, network errors
            and <code className={code}>4xx</code>/<code className={code}>5xx</code> responses are retried up to 10
            times. The wait before a retry starts at 10 seconds, doubles after each retry and is capped at 1 hour, so
            the last retry comes at most about 2.4 hours after the first attempt. After that the event is not sent
            again.
          </li>
          <li>
            Delivery is at-least-once: the same event can reach you more than once, from our retries or from the bank
            re-sending its notification. Every payload carries an <code className={code}>eventId</code> (a UUID). All
            deliveries of one event share it, and two different events never do (not even the Authorization and
            Settlement of one purchase, or two locks of the same card). Drop any event whose{" "}
            <code className={code}>eventId</code> you have already processed, and keep processed IDs for at least 30
            days: a re-sent event can arrive days later. Treat it as opaque.
          </li>
          <li>Events are not guaranteed to arrive in order. JSON field order is not guaranteed either.</li>
          <li>
            Every documented field is always present. A value the bank did not provide is{" "}
            <code className={code}>null</code>. It is never omitted and never an empty string.
          </li>
          <li>
            Amounts are decimal strings with two decimal places, e.g. <code className={code}>&quot;12.00&quot;</code>.
            Fields ending in <code className={code}>Ison</code> or <code className={code}>ISONum</code> are ISO 4217
            numeric currency codes, e.g. <code className={code}>&quot;840&quot;</code> for USD.{" "}
            <code className={code}>exchangeRate</code> has up to 6 decimal places.
          </li>
          <li>
            <code className={code}>timestamp</code> is when the webhook was created (UTC, RFC 3339, e.g.{" "}
            <code className={code}>2026-10-07T12:34:56Z</code>), not when the transaction happened.
          </li>
        </ul>
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <p className="text-sm font-medium">Fields that can be null</p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>
              <code className={code}>mccCode</code>, <code className={code}>merchantCategory</code>: the card network did
              not report the merchant&apos;s category.
            </li>
            <li>
              <code className={code}>merchantAmount</code>, <code className={code}>exchangeRate</code>: a cross-currency
              purchase where the bank did not report the amount in the merchant&apos;s currency. For a same-currency
              purchase, <code className={code}>merchantAmount</code> equals the billing amount and{" "}
              <code className={code}>exchangeRate</code> is <code className={code}>&quot;1&quot;</code>. Also on a{" "}
              <a href="#card-network-adjustments" className="underline">card network adjustment</a>, which carries no
              merchant-currency figure.
            </li>
            <li>
              <code className={code}>transactionAmount</code> on Settlement: the Settlement for a card network
              adjustment, or a cross-currency purchase where the bank did not report the merchant&apos;s figure.{" "}
              <code className={code}>transactionAmount</code> is in the merchant&apos;s currency, so it is never filled
              from the billed amount. Use <code className={code}>billingAmount</code>, which is always present.
            </li>
            <li>
              <code className={code}>holderId</code>: the card has no cardholder record.
            </li>
            <li>
              <code className={code}>accountId</code>, <code className={code}>cardName</code>,{" "}
              <code className={code}>panLastFour</code>: rare, when the card record is missing that value.
            </li>
            <li>
              <code className={code}>transferId</code> on Balance Adjusted: the adjustment was made by Spendbase, not by
              a transfer between your budgets.
            </li>
          </ul>
          <p className="text-sm text-muted-foreground">
            <code className={code}>eventId</code>, <code className={code}>authorisationType</code>, the Decline&apos;s{" "}
            <code className={code}>rejectReason</code> and every Budget Transfer Failed field are never{" "}
            <code className={code}>null</code>.
          </p>
        </div>
      </div>

      <Separator />

      {/* Card Created */}
      <div id="card-created" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Created</h2>
        <p className="text-muted-foreground leading-relaxed">Fired when a new card is issued.</p>
        <WebhookHeaders group="Card" type="CardIssue" />
        <ResponseBlock status="Payload">{US_CARD_LIFECYCLE_PAYLOAD}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Blocked */}
      <div id="card-blocked" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Blocked</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card is locked through Spendbase or put on hold by the issuing bank. Every lock and unlock is
          sent, each with its own <code className={code}>eventId</code>, including a card locked, unlocked and locked
          again.
        </p>
        <WebhookHeaders group="Card" type="CardBlock" />
        <ResponseBlock status="Payload">{US_CARD_LIFECYCLE_PAYLOAD}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Unblocked */}
      <div id="card-unblocked" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Unblocked</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a blocked card becomes usable again: it was unlocked through Spendbase, or the bank lifted its
          hold. <code className={code}>cardStatus</code> is normally <code className={code}>DEFAULT</code> and{" "}
          <code className={code}>previousStatus</code> is normally <code className={code}>LOCKED</code>.
        </p>
        <WebhookHeaders group="Card" type="CardUnblock" />
        <ResponseBlock status="Payload">{US_CARD_LIFECYCLE_PAYLOAD}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Terminated */}
      <div id="card-terminated" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Terminated</h2>
        <p className="text-muted-foreground leading-relaxed">Fired when a card is permanently closed.</p>
        <WebhookHeaders group="Card" type="CardTerminate" />
        <ResponseBlock status="Payload">{US_CARD_LIFECYCLE_PAYLOAD}</ResponseBlock>
        <UsCardLifecycleValues />
      </div>

      <Separator />

      {/* Card Authorization */}
      <div id="card-authorization" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Authorization</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card transaction is authorized. The transaction is pending settlement.
        </p>
        <WebhookHeaders group="Card" type="Authorization" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'PURCHASE';
  lifecyclePhase: 'AUTHORIZATION';
  transactionId: string;                   // transaction ID, same for every event of one purchase
  cardId: string;                          // card ID, as returned by Get Card
  panLastFour: string | null;
  accountName: string | null;
  merchantName: string | null;
  merchantAmount: string | null;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string | null;  // alpha-3, e.g. "USD"
  billingAmount: string;                   // decimal string, billing currency, always positive
  billingCurrencyIson: string | null;      // ISO 4217 numeric
  exchangeRate: string | null;             // decimal string, billingAmount / merchantAmount
  cardName: string | null;
  merchantCategory: string | null;
  mccCode: string | null;
  authorisationType: string;               // see values below; never null
  timestamp: string;                       // UTC RFC 3339
  eventId: string;                         // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <EnumValues
            name="authorisationType"
            values={[
              ["Normal authorization", "No more specific type applies. Most authorizations, including hotel and car-rental pre-authorizations."],
              ["Authorize advice", "The bank reports an authorization that was already decided, e.g. a $0 card check by Google or Apple. Takes precedence over every other value."],
              ["Account funding", "The payment funds another account."],
              ["Recurring", "The merchant marked the payment as recurring. Many subscription charges are not marked this way and arrive as Normal authorization."],
            ]}
          />
          <p className="text-sm text-muted-foreground">
            US cards send only these four values. A refund authorization is sent as a{" "}
            <a href="#card-refund" className="underline">Card Refund</a> event, and a second authorization on the same
            transaction carries its own type, usually <code className={code}>Normal authorization</code>.
          </p>
        </div>
      </div>

      <Separator />

      {/* Card Settlement */}
      <div id="card-settlement" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Settlement</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a purchase is settled. Refund settlements are delivered as a Refund event instead.
        </p>
        <WebhookHeaders group="Card" type="Settlement" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'PURCHASE';
  lifecyclePhase: 'SETTLEMENT';
  merchantAmount: string | null;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string | null;  // ISO 4217 numeric
  billingAmount: string;                   // decimal string, billing currency, always positive
  billingCurrencyIson: string | null;      // ISO 4217 numeric
  exchangeRate: string | null;             // decimal string
  settlementCurrencyIson: string | null;   // ISO 4217 numeric, same as billingCurrencyIson
  transactionAmount: string | null;        // decimal string, merchant currency, negative for a purchase (e.g. "-12.00")
  merchantName: string | null;
  mccCode: string | null;
  cardId: string;
  cardName: string | null;
  panLastFour: string | null;
  transactionId: string;
  timestamp: string;                       // UTC RFC 3339
  eventId: string;                         // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div id="card-network-adjustments" className="rounded-lg border border-border bg-card p-4 space-y-2">
          <p className="text-sm font-medium">Card network adjustments</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The card network can adjust what it charges for a purchase, usually after the purchase has settled, but
            also between the clearings of a purchase that clears in parts. Each adjustment is sent as soon as it
            happens, for the same <code className={code}>transactionId</code>:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>An adjustment that charges more is a Settlement, also when it adjusts a refund.</li>
            <li>
              An adjustment that gives money back is a <a href="#card-refund" className="underline">Card Refund</a> at{" "}
              <code className={code}>SETTLEMENT</code>.
            </li>
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed">
            <code className={code}>billingAmount</code> is the adjustment&apos;s own amount.{" "}
            <code className={code}>merchantAmount</code> and <code className={code}>merchantCurrencyISOCode</code> are{" "}
            <code className={code}>null</code>, and so are the Settlement&apos;s <code className={code}>exchangeRate</code>{" "}
            and <code className={code}>transactionAmount</code>.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A purchase can therefore have several Settlements. Add them up per{" "}
            <code className={code}>transactionId</code> rather than taking the last one as final, and do not treat a
            Settlement as closing the authorization.
          </p>
        </div>
      </div>

      <Separator />

      {/* Card Decline */}
      <div id="card-decline" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Decline</h2>
        <p className="text-muted-foreground leading-relaxed">Fired when a card transaction is declined.</p>
        <WebhookHeaders group="Card" type="Decline" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'DECLINE';
  lifecyclePhase: 'DECLINE';
  rejectReason: string;                    // see values below; never null
  merchantName: string | null;
  mccCode: string | null;
  amount: string | null;                   // decimal string, attempted amount in billing currency
  merchantAmount: string | null;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string | null;  // ISO 4217 numeric
  cardId: string;
  cardName: string | null;
  panLastFour: string | null;
  transactionId: string;
  timestamp: string;                       // UTC RFC 3339
  eventId: string;                         // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="rejectReason"
            values={[
              ["INSUFFICIENT_FUNDS", "The budget behind the card did not have enough money."],
              ["LIMIT_EXCEEDED", "A spending limit on the card was reached."],
              ["CARD_SUSPENDED", "The card is locked."],
              ["CARD_BLOCKED", "The card is closed or blocked."],
              ["EXPIRATION_DATE", "The card has expired, or the expiry date entered did not match."],
              ["CVC_CVV", "The security code entered did not match."],
              ["POSTAL_CODE", "The billing postal code or address entered at the merchant did not match the card's."],
              ["CARD_ACCOUNT_BLOCKED", "The account behind the card is closed."],
              ["CARD_RISK_GROUP", "The card cannot be used in that country or region."],
              ["RISK_TRANSACTION_NOT_PERMITTED", "A permanent restriction on the card program or account."],
              ["RISK_TRANSACTION_REJECTED", "The bank's real-time risk check declined the payment."],
              ["MAGNETIC_STRIPE_INVALID", "The card's stripe data could not be verified."],
              ["DO_NOT_HONOR", "The card issuer declined without a more specific reason, including when the payment could not be authorized in time."],
              ["UNKNOWN_ERROR", "The bank declined for a reason not listed above."],
            ]}
          />
          <p className="text-sm text-muted-foreground">
            Every Card Decline carries a <code className={code}>rejectReason</code>. New values may be added: treat an
            unknown value like <code className={code}>UNKNOWN_ERROR</code>.
          </p>
        </div>
      </div>

      <Separator />

      {/* Card Reversal */}
      <div id="card-reversal" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Reversal</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when an authorized card transaction is reversed before settlement.
        </p>
        <WebhookHeaders group="Card" type="Reversal" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'REVERSAL';
  lifecyclePhase: 'AUTHORIZATION';
  billingCurrencyIson: string | null;      // ISO 4217 numeric
  merchantName: string | null;
  mccCode: string | null;
  billingAmount: string;                   // decimal string, billing currency, always positive
  merchantAmount: string | null;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string | null;  // ISO 4217 numeric
  cardId: string;
  cardName: string | null;
  panLastFour: string | null;
  transactionId: string;
  timestamp: string;                       // UTC RFC 3339
  eventId: string;                         // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Card Refund */}
      <div id="card-refund" className="space-y-4">
        <h2 className="text-2xl font-semibold">Card Refund</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a card transaction is refunded. It can fire twice for the same refund: once at authorization and
          once at settlement. Use <code className={code}>lifecyclePhase</code> to tell them apart. A card network
          adjustment that gives money back also arrives as a Refund at <code className={code}>SETTLEMENT</code>, with{" "}
          <code className={code}>merchantAmount</code> and <code className={code}>merchantCurrencyISOCode</code>{" "}
          <code className={code}>null</code> (see <a href="#card-network-adjustments" className="underline">Card network
          adjustments</a>).
        </p>
        <WebhookHeaders group="Card" type="Refund" />
        <ResponseBlock status="Payload">{`{
  tx_type: 'REFUND';
  lifecyclePhase: 'AUTHORIZATION' | 'SETTLEMENT';
  billingCurrencyIson: string | null;      // ISO 4217 numeric
  merchantName: string | null;
  mccCode: string | null;
  billingAmount: string;                   // decimal string, billing currency, always positive
  merchantAmount: string | null;           // decimal string, merchant currency, always positive
  merchantCurrencyISOCode: string | null;  // ISO 4217 numeric
  cardId: string;
  cardName: string | null;
  panLastFour: string | null;
  transactionId: string;
  timestamp: string;                       // UTC RFC 3339
  eventId: string;                         // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="lifecyclePhase"
            values={[
              ["AUTHORIZATION", "The refund was authorized. Funds are not credited yet."],
              ["SETTLEMENT", "The refund was settled. Funds are credited to the account."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Account Funded */}
      <div id="account-funded" className="space-y-4">
        <h2 className="text-2xl font-semibold">Account Funded</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when money from an external transfer is credited to one of your accounts.
        </p>
        <WebhookHeaders group="Account" type="AccountFunded" />
        <ResponseBlock status="Payload">{`{
  accountId: string;           // ledger account ID, as used by the Accounts API
  accountName: string | null;
  amount: string;              // decimal string, always positive
  currencyISOCode: 'USD';
  direction: 'in';
  timestamp: string;           // UTC RFC 3339
  eventId: string;             // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Account Withdrawn */}
      <div id="account-withdrawn" className="space-y-4">
        <h2 className="text-2xl font-semibold">Account Withdrawn</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when money leaves one of your accounts through an external transfer.
        </p>
        <WebhookHeaders group="Account" type="AccountWithdrawn" />
        <ResponseBlock status="Payload">{`{
  accountId: string;           // ledger account ID
  accountName: string | null;
  amount: string;              // decimal string, always positive
  currencyISOCode: 'USD';
  direction: 'out';
  timestamp: string;           // UTC RFC 3339
  eventId: string;             // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Balance Adjusted */}
      <div id="balance-adjusted" className="space-y-4">
        <h2 className="text-2xl font-semibold">Balance Adjusted</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when an account balance changes for a reason other than a card transaction or an external transfer:
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
          <li>a balance adjustment made by Spendbase, or</li>
          <li>
            money moved between two of your accounts. You receive <strong>two</strong> events:{" "}
            <code className={code}>direction: &apos;out&apos;</code> for the source account and{" "}
            <code className={code}>direction: &apos;in&apos;</code> for the destination, both with{" "}
            <code className={code}>reason: &apos;Transfer between budgets&apos;</code> and the transfer&apos;s{" "}
            <code className={code}>transferId</code>. A transfer that does not complete sends one{" "}
            <a href="#budget-transfer-failed" className="underline">Budget Transfer Failed</a> instead.
          </li>
        </ul>
        <WebhookHeaders group="Account" type="BalanceAdjusted" />
        <ResponseBlock status="Payload">{`{
  accountId: string;           // ledger account ID
  accountName: string | null;
  amount: string;              // decimal string, always positive; read direction
  currencyISOCode: 'USD';
  direction: 'in' | 'out';     // from this account's point of view
  reason: string | null;       // human-readable reason
  transferId: string | null;   // the transfer's reference, as returned by Transfer money; null for an adjustment by Spendbase
  timestamp: string;           // UTC RFC 3339
  eventId: string;             // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4">
          <EnumValues
            name="direction"
            values={[
              ["in", "Money came into this account."],
              ["out", "Money left this account."],
            ]}
          />
        </div>
      </div>

      <Separator />

      {/* Budget Transfer Failed */}
      <div id="budget-transfer-failed" className="space-y-4">
        <h2 className="text-2xl font-semibold">Budget Transfer Failed</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a transfer you started between two of your sub-accounts ends <strong>without moving the money</strong>.
          Both sub-accounts are as they were before the transfer. A transfer that completes sends two{" "}
          <a href="#balance-adjusted" className="underline">Balance Adjusted</a> events instead, so every transfer you
          start ends in exactly one of the two. <RegionLink href="/docs/accounts#transfer-money">Transfer money</RegionLink>{" "}
          often answers <code className={code}>in_progress</code> before the transfer has ended: this event, or the
          Balance Adjusted pair, tells you the result.
        </p>
        <WebhookHeaders group="Account" type="BudgetTransferFailed" />
        <ResponseBlock status="Payload">{`{
  transferId: string;            // the reference Transfer money returned
  sourceAccountId: string;       // ledger account ID the money was to leave
  destinationAccountId: string;  // ledger account ID the money was to reach
  amount: string;                // the amount you asked to move; decimal string, always positive
  currencyISOCode: 'USD';
  outcome: 'failed' | 'reversed';
  reasonCode: string;            // see values below; branch on this
  reason: string;                // short explanation for display; wording may change
  timestamp: string;             // when the transfer ended, UTC RFC 3339
  eventId: string;               // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
        <div className="rounded-lg border border-border bg-card p-4 space-y-4">
          <EnumValues
            name="outcome"
            values={[
              ["failed", "The transfer was refused at its first step. Nothing changed."],
              ["reversed", "Part of the transfer had happened and was undone. Both sub-accounts are as they were."],
            ]}
          />
          <EnumValues
            name="reasonCode"
            values={[
              ["source_refused", "The bank refused, or could not complete, taking the money out of the source sub-account."],
              ["insufficient_funds", "The source sub-account did not have enough money when the transfer was recorded, so it was undone."],
              ["destination_refused", "The bank refused, or could not complete, adding the money to the destination sub-account."],
              ["undone_by_support", "The transfer stopped part-way and our team undid it."],
              ["not_completed", "Any other reason. Nothing moved."],
            ]}
          />
        </div>
        <Note>
          <p>It is <strong>not</strong> sent:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              while a transfer that stopped part-way waits for our team (Transfer money answered{" "}
              <code className={code}>409</code>, or <code className={code}>in_progress</code> and the transfer then
              stopped). Nothing is sent until our team completes it (two Balance Adjusted) or undoes it (this event,{" "}
              <code className={code}>undone_by_support</code>);
            </li>
            <li>
              for a request Transfer money refused at once (not enough to spend, a sub-account busy or locked, a
              sub-account not ready). No transfer was started, and the API&apos;s answer is the result;
            </li>
            <li>for a transfer Spendbase made on your behalf that did not complete.</li>
          </ul>
          <p>
            It <strong>is</strong> sent even when Transfer money already said in its answer that the transfer failed or
            was undone. Deduplicate on <code className={code}>transferId</code>.
          </p>
        </Note>
      </div>

      <Separator />

      {/* Account Provisioned */}
      <div id="account-provisioned" className="space-y-4">
        <h2 className="text-2xl font-semibold">Account Provisioned</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired once per company, when its US card programme is ready. From this moment, cards can be issued.
        </p>
        <WebhookHeaders group="Account" type="AccountProvisioned" />
        <ResponseBlock status="Payload">{`{
  accountId: string;           // the company's main ledger account ID
  accountName: string | null;
  currencyISOCode: 'USD';
  timestamp: string;           // UTC RFC 3339
  eventId: string;             // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
      </div>

      <Separator />

      {/* Account Created */}
      <div id="account-created" className="space-y-4">
        <h2 className="text-2xl font-semibold">Account Created</h2>
        <p className="text-muted-foreground leading-relaxed">
          Fired when a new account (budget) is opened for your company.
        </p>
        <WebhookHeaders group="Account" type="AccountCreated" />
        <ResponseBlock status="Payload">{`{
  accountId: string;           // ledger account ID
  accountName: string | null;
  currencyISOCode: 'USD';
  timestamp: string;           // UTC RFC 3339
  eventId: string;             // unique per event, same on every redelivery; see Delivery
}`}</ResponseBlock>
      </div>

    </>
  )
}

function WebhookHeaders({ group, type }: { group: string; type: string }) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground">Headers</h3>
      <div className="rounded-lg bg-muted px-4 py-3 font-mono text-xs space-y-1">
        <div>X-Event-Group: <span className="text-primary">{group}</span></div>
        <div>X-Event-Type: <span className="text-primary">{type}</span></div>
      </div>
    </div>
  )
}

export function WebhooksContent() {
  return (
    <main className="flex-1 min-w-0 py-12 px-6 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold tracking-tight">Webhooks</h1>
          <p className="text-muted-foreground leading-relaxed">
            To begin receiving webhook events, provide your publicly accessible HTTPS endpoint URL to the Spendbase
            API team at <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-sm">spendbase.api@spendbase.co</code>.
            Each event is delivered as an HTTP POST and identified by the{" "}
            <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-sm">X-Event-Group</code> and{" "}
            <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-sm">X-Event-Type</code> headers.
          </p>

          {/* Verifying Signatures */}
          <div id="verify-signature" className="space-y-4">
            <h2 className="text-2xl font-semibold">Verifying Signatures</h2>
            <p className="text-muted-foreground leading-relaxed">
              Every webhook POST carries an{" "}
              <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-sm">X-Webhook-Signature</code>{" "}
              header — a <strong>base64-encoded RS256 signature</strong> (RSA PKCS#1 v1.5 + SHA-256) over the raw JSON body.
              Verify it to confirm the request is authentic and was not tampered with in transit.
            </p>

            <h3 className="text-lg font-semibold">How it works</h3>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground text-sm leading-relaxed">
              <li>We build the JSON payload and compute its SHA-256 hash.</li>
              <li>We sign that hash with our private RSA key (PKCS#1 v1.5).</li>
              <li>We base64-encode the signature and attach it as <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs">X-Webhook-Signature</code>.</li>
              <li>You receive the request, hash the <strong>raw body bytes</strong>, and verify the signature against our public key.</li>
            </ol>

            <div className="rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
              <strong>Important:</strong> Never unmarshal and re-marshal the JSON before verifying. JSON serialization is
              non-deterministic — field order and whitespace may change, producing a different hash and a failed
              verification. Always verify against the <strong>exact raw bytes</strong> received on the wire.
            </div>

            <h3 className="text-lg font-semibold">Step-by-step</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-1">1 — Read the raw body before any parsing</p>
                <ResponseBlock status="Go">{`body, err := io.ReadAll(r.Body)
// keep body as []byte — do not unmarshal`}</ResponseBlock>
                <ResponseBlock status="Python">{`body = request.get_data()          # Flask
body = await request.body()        # FastAPI / Starlette`}</ResponseBlock>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">2 — Read the signature header</p>
                <ResponseBlock status="Go">{`sigB64 := r.Header.Get("X-Webhook-Signature")`}</ResponseBlock>
                <ResponseBlock status="Python">{`sig_b64 = request.headers.get("X-Webhook-Signature")`}</ResponseBlock>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">3 — Base64-decode the signature (standard RFC 4648, not URL-safe)</p>
                <ResponseBlock status="Go">{`sigBytes, err := base64.StdEncoding.DecodeString(sigB64)
// 256 bytes for a 2048-bit RSA key`}</ResponseBlock>
                <ResponseBlock status="Python">{`sig_bytes = base64.b64decode(sig_b64)  # 256 bytes`}</ResponseBlock>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">4 — SHA-256 hash the body</p>
                <ResponseBlock status="Go">{`hash := sha256.Sum256(body)  // [32]byte`}</ResponseBlock>
                <ResponseBlock status="Python">{`body_hash = hashlib.sha256(body).digest()  # 32 bytes`}</ResponseBlock>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">5 — Verify RSA PKCS#1 v1.5</p>
                <ResponseBlock status="Go">{`err := rsa.VerifyPKCS1v15(pubKey, crypto.SHA256, hash[:], sigBytes)
// nil → valid; non-nil → invalid`}</ResponseBlock>
                <ResponseBlock status="Python">{`public_key.verify(
    sig_bytes,
    body,               # raw bytes, not the hash
    padding.PKCS1v15(),
    hashes.SHA256(),
)
# no exception → valid; InvalidSignature → invalid`}</ResponseBlock>
              </div>
            </div>

            <h3 className="text-lg font-semibold">Complete example (Go)</h3>
            <ResponseBlock status="Go">{`import (
    "crypto"
    "crypto/rsa"
    "crypto/sha256"
    "crypto/x509"
    "encoding/base64"
    "encoding/pem"
    "fmt"
    "io"
    "net/http"
)

func VerifyWebhookSignature(r *http.Request, publicKeyPEM []byte) error {
    body, err := io.ReadAll(r.Body)
    if err != nil {
        return err
    }
    sigB64 := r.Header.Get("X-Webhook-Signature")
    if sigB64 == "" {
        return fmt.Errorf("missing X-Webhook-Signature header")
    }
    sigBytes, err := base64.StdEncoding.DecodeString(sigB64)
    if err != nil {
        return fmt.Errorf("decode signature: %w", err)
    }
    hash := sha256.Sum256(body)
    block, _ := pem.Decode(publicKeyPEM)
    if block == nil {
        return fmt.Errorf("no PEM block found")
    }
    pub, err := x509.ParsePKIXPublicKey(block.Bytes)
    if err != nil {
        return fmt.Errorf("parse public key: %w", err)
    }
    rsaPub, ok := pub.(*rsa.PublicKey)
    if !ok {
        return fmt.Errorf("not an RSA public key")
    }
    return rsa.VerifyPKCS1v15(rsaPub, crypto.SHA256, hash[:], sigBytes)
}`}</ResponseBlock>

            <h3 className="text-lg font-semibold">Complete example (Python)</h3>
            <ResponseBlock status="Python">{`import base64
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.serialization import load_pem_public_key
from cryptography.exceptions import InvalidSignature

# Load once at startup — parsing RSA keys is expensive
PUBLIC_KEY = load_pem_public_key(open("webhook_public_key.pem", "rb").read())

def verify_webhook_signature(request) -> bool:
    body = request.get_data()                              # Flask; use await request.body() for FastAPI
    sig_b64 = request.headers.get("X-Webhook-Signature")
    if not sig_b64:
        return False
    try:
        sig_bytes = base64.b64decode(sig_b64)
    except Exception:
        return False
    try:
        PUBLIC_KEY.verify(sig_bytes, body, padding.PKCS1v15(), hashes.SHA256())
        return True
    except InvalidSignature:
        return False

# In your endpoint:
@app.route("/webhook", methods=["POST"])
def webhook():
    if not verify_webhook_signature(request):
        return "invalid signature", 401
    data = request.get_json()
    # process...
    return "ok", 200`}</ResponseBlock>

          </div>

          <RegionOnly region="us">
            <UsWebhookEvents />
          </RegionOnly>

          <RegionOnly region="eu">
            <EuWebhookEvents />
          </RegionOnly>

        </div>
        <PageNav />
      </div>
    </main>
  )
}
