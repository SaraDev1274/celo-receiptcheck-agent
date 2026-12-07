# Demo video & screenshots — checklist (Celo Agents, deadline 2026-12-07 18:00 JST)

Prepared 2026-12-06. Everything below uses only materials that already exist
or are produced by the remaining submission steps.

## Materials on hand

- [x] Logo: `logo.png` (512×512, repo root) — also referenced from `agent.json` `image`
- [x] Repo: https://github.com/SaraDev1274/celo-receiptcheck-agent (public)
- [x] Registration file live today at:
      https://raw.githubusercontent.com/SaraDev1274/celo-receiptcheck-agent/main/public/agent.json
- [x] Server stub verified locally (2026-12-06): `PORT=4021 node src/server.mjs`,
      `POST /v1/check {"url":"https://example.com/"}` →
      `{"status":200,"bytes":577,"sha256":"25ddf2…","checkedAt":"…"}` 
- [x] Register script dry-run verified against mainnet (simulation OK, gas ≈ 203,726)
- [ ] Agent wallet funded (faucet) — pending approval/step
- [ ] ERC-8004 agentId + register tx hash — produced by the `--execute` run
- [ ] 8004scan agent page URL — available right after registration

## Screenshots (Loops form asks for ≥1; capture 4)

Capture at 1280px+ width, PNG, no secrets in frame (never show `.wallet_key`,
`.env`, or any key material).

1. [ ] **Terminal demo shot** — server running + the `curl` POST and its JSON
       receipt response in one frame. Commands:
       `PORT=4021 node src/server.mjs` (terminal 1) and
       `curl -s -X POST localhost:4021/v1/check -H 'content-type: application/json' -d '{"url":"https://example.com/"}'` (terminal 2)
2. [ ] **agent.json hosted page** — browser open on the raw.githubusercontent
       URL above, showing name / wallet service / x402Support.
3. [ ] **8004scan agent page** — after registration; must show agentId, owner
       = 0xbb6752885BC57216c0eE5E678BccEb248a55BE9D, and the agentURI.
4. [ ] **GitHub repo top page** — README visible (what it does, tracks, registry addresses).

## Demo video (target 60–90 seconds, screen recording)

Storyboard:

| # | Time | On screen | Narration / caption |
|---|------|-----------|---------------------|
| 1 | 0–10s | Logo + repo README | "ReceiptCheck: pay-per-request proof that a web page said what it claimed." |
| 2 | 10–30s | Terminal: start server, send the curl POST | Show the JSON receipt (status, bytes, SHA-256, timestamp) being returned. |
| 3 | 30–45s | Browser: hosted agent.json | "Identity is a public ERC-8004 registration file." |
| 4 | 45–65s | 8004scan agent page + register tx on Celoscan | "Registered on the ERC-8004 Identity Registry on Celo mainnet; anyone can verify." |
| 5 | 65–80s | README tracks section / closing slide | "Payment settles per request over x402 in USD₮ on Celo, with the hackathon attribution tag / PayTo address." |

Production notes:

- Record the terminal at a large font size; rehearse the curl once so the take is clean.
- If registration is not yet executed when filming, shoot scenes 1–3 and 5 first;
  scene 4 slots in after `--execute` (do not fake the 8004scan page).
- Upload as unlisted YouTube; the Loops form takes the video URL.
- Keep the raw recording + final file in this folder (`demo/`).

## Form fields the media feeds

- VIDEO URL ← the YouTube link above
- Screenshots ← the 4 PNGs above (upload in the order 3, 1, 2, 4 — proof first)
