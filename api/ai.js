export const config = { runtime: 'nodejs' };

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ 
    content: [{ type: 'text', text: '❌ Chưa cấu hình GEMINI_API_KEY trong Vercel Environment Variables.' }] 
  });

  const { system, messages, max_tokens } = req.body;

  const contents = [];
  if (system) {
    contents.push({ role: 'user', parts: [{ text: '[SYSTEM]: ' + system }] });
    contents.push({ role: 'model', parts: [{ text: 'Đã hiểu. Tôi sẽ tuân theo hướng dẫn.' }] });
  }
  messages.forEach(m => {
    contents.push({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    });
  });

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: { maxOutputTokens: max_tokens || 1400, temperature: 0.3 }
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(200).json({ 
        content: [{ type: 'text', text: '❌ Gemini API lỗi: ' + (data.error?.message || JSON.stringify(data)) }] 
      });
    }
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Không có phản hồi.';
    return res.status(200).json({ content: [{ type: 'text', text }] });
  } catch (err) {
    return res.status(200).json({ content: [{ type: 'text', text: '❌ Lỗi: ' + err.message }] });
  }
}
