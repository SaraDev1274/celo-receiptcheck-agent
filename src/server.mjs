// ReceiptCheck — minimal attestation endpoint stub.
// POST /v1/check { "url": "https://..." } -> { status, bytes, sha256, checkedAt }
// NOTE: x402 payment gating is NOT wired in this scaffold yet.
// Wire the Celo x402 facilitator (x402.celo.org) before any mainnet use,
// and append the hackathon attribution tag to every counted transaction.
import { createServer } from "node:http";
import { createHash } from "node:crypto";

const port = Number(process.env.PORT || 4021);

createServer(async (req, res) => {
  if (req.method !== "POST" || req.url !== "/v1/check") {
    res.writeHead(404, { "content-type": "application/json" });
    return res.end(JSON.stringify({ error: "not found" }));
  }
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", async () => {
    try {
      const { url } = JSON.parse(body || "{}");
      if (!url) throw new Error("url is required");
      const r = await fetch(url);
      const buf = Buffer.from(await r.arrayBuffer());
      const sha256 = createHash("sha256").update(buf).digest("hex");
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ url, status: r.status, bytes: buf.length, sha256, checkedAt: new Date().toISOString() }));
    } catch (e) {
      res.writeHead(400, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: String(e.message || e) }));
    }
  });
}).listen(port, () => console.log(`ReceiptCheck stub listening on :${port}`));
