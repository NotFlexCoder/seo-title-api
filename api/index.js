export default async function handler(req, res) {
  const { question } = req.query;
  if (!question) return res.status(400).json({ error: "question query param required" });
  try {
    const url = `https://flex-chat-apis.vercel.app/api/title?question=${encodeURIComponent(question)}`;
    const r = await fetch(url);
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }
    res.status(r.ok ? 200 : 502).json({ sourceStatus: r.status, body: data });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
