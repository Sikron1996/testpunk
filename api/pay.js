// pages/api/pay.js or /api/pay.js for Vercel (Node.js)
// x402punks-endpoint — BSC, 1 USDC, facilitator.x402bscan.io

export default async function handler(req, res) {
  // If facilitator (or someone) calls back with paid=true — return success payload
  if (req.query && req.query.paid === "true") {
    return res.status(200).json({
      status: "success",
      message: "✅ Payment successful"
    });
  }

  // Detect current host to build the resource URL dynamically
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  const resourceUrl = `${proto}://${host}/api/pay`;

  const x402Response = {
    x402Version: 1,
    payer: "https://facilitator.x402bscan.io",
    accepts: [
      {
        scheme: "exact",
        network: "bsc",
        maxAmountRequired: "1",
        resource: resourceUrl,
        description: "x402punks service payment (1 USDC)",
        mimeType: "application/json",
        payTo: "0xF97a410f2f0b64Cb5820baD63d878c3A967235AA",
        maxTimeoutSeconds: 600,
        asset: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d"
      }
    ]
  };

  // Return 402 Payment Required with the x402 payload
  res.status(402).json(x402Response);
}
