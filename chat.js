// api/chat.js (Vercel serverless function)
export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const HF_TOKEN = process.env.HF_TOKEN; // set in Vercel dashboard
  if (!HF_TOKEN) return res.status(500).json({ error: "Server misconfig: missing HF_TOKEN" });

  try {
    const { message } = req.body || {};
    const resp = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta-llama/Llama-3.2-3B-Instruct",
        messages: [
          { role: "system", content: "You are CareerBot helping students with career guidance." },
          { role: "user", content: message || "Hello" }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });

    const data = await resp.json();
    const reply = data?.choices?.[0]?.message?.content || "Sorry, no response.";
    return res.status(200).json({ reply });
  } catch (err) {
    console.error("API Error:", err);
    return res.status(500).json({ error: "Failed to get response" });
  }
}
