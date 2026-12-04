# ReceiptCheck Agent — Celo Agents Open for Business Hackathon

> Status: **pre-registration scaffold (2026-12-03)**. Not yet registered on Loops House, not yet registered on ERC-8004. Prepared for the hackathon deadline **2026-12-07 09:00 GMT (18:00 JST)**.

## What it does

ReceiptCheck is a pay-per-request verification agent on **Celo mainnet**.

A small business or another agent needs to prove that a web page — an invoice, a delivery notice, a price page — said what it claimed at a given time. ReceiptCheck fetches the page, records its HTTP status, byte count and SHA-256 hash, and returns a **signed attestation receipt**. Payment is per request over **x402** in USD₮ on Celo, so there is no account, no card and no subscription.

- Named user (target): a solo freelancer / small shop that needs checkable proof of what a supplier page stated before paying.
- Every transaction that should count for the hackathon carries the **attribution tag** (ERC-8021) in its calldata. x402 settlements register the **PayTo address** instead, per the hackathon rule.

## Tracks (draft — to confirm at registration)

1. **Self Agent ID: Verified Agent Payments** — the service can gate / rate-limit callers by Self Agent ID.
2. **Altana Smart Agentic Wallets** — the agent pays its own way over x402 from a non-custodial Altana wallet under a session key (spend cap, allowlist, expiry).

One project may enter all four tracks and win in up to two.

## ERC-8004 identity (required in every track)

- Celo mainnet Identity Registry: `0x8004A169FB4a3325136EB29fA0ceB6D2e539a432`
- Reputation Registry: `0x8004BAa17C55a88189AE136b182e5fdA19dE9b63`
- Registration file: `public/agent.json` in this repo (host it at a stable HTTPS URL, or pin to IPFS, before calling `register(agentURI)`).
- After registration, read the agent ID from the `Registered` event on the receipt, add it to `registrations[]` in `agent.json`, and if the URI changed call `setAgentURI(agentId, newURI)`.
- Verify the result on 8004scan (8004scan.io).

## Layout

- `public/agent.json` — ERC-8004 registration file (draft; wallet / endpoint are placeholders)
- `scripts/register-8004.mjs` — ERC-8004 registration script (dry-run by default; see its header)
- `src/server.mjs` — minimal x402-priced attestation endpoint stub
- `.env.example` — required environment variables (never commit a real key)

## Setup

```bash
cp .env.example .env   # fill in locally; never commit .env
npm install
npm run check          # syntax / scaffold check, no network, no spending
```

Registration and any mainnet transaction are **not** run by the scaffold check.

## Faucets (hackathon, until 2026-12-07)

- CELO: app.faucetdrops.io — code `PM2M4C`, 0.25 CELO per claim
- USD₮: app.faucetdrops.io — code `QXO4ND`, 0.10 USD₮ per claim

## Licence

MIT
