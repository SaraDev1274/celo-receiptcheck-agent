// ERC-8004 registration on Celo mainnet — DRY-RUN BY DEFAULT.
// Real registration is a mainnet transaction (account/wallet action) and
// must only run after explicit approval:  node scripts/register-8004.mjs --execute
//
// Steps (per docs.celo.org/build/agents/8004):
// 1. Host public/agent.json at a stable HTTPS URL or pin it to IPFS -> AGENT_URI
// 2. Fund the agent wallet with a small amount of CELO for gas
//    (hackathon faucet: code PM2M4C, 0.25 CELO/claim, until 2026-12-07)
// 3. Call Identity Registry register(agentURI):
//    mainnet 0x8004A169FB4a3325136EB29fA0ceB6D2e539a432
// 4. Read agentId from the Registered event on the receipt (NOT the
//    simulated return value), add it to agent.json registrations[],
//    and call setAgentURI(agentId, newURI) if the URI changed.
// 5. Verify on https://8004scan.io
const execute = process.argv.includes("--execute");
console.log(execute ? "EXECUTE mode is not implemented in the scaffold — wire viem wallet client after approval." : "Dry-run: no transaction sent. Pass --execute only after explicit approval.");
console.log("Identity Registry (Celo mainnet): 0x8004A169FB4a3325136EB29fA0ceB6D2e539a432");
console.log("AGENT_URI:", process.env.AGENT_URI || "(unset — see .env.example)");
