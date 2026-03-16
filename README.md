# NSCA · AI Knowledge Engine (Gemini Free)

Powered by **Google Gemini 1.5 Flash** — hoàn toàn miễn phí.

## Lấy API key (miễn phí)
1. Vào https://aistudio.google.com
2. Click "Get API key" → "Create API key"
3. Copy key dạng: `AIzaSyxxxxxxxxx`

## Deploy Vercel

### Bước 1 — Push GitHub
```bash
git init
git add .
git commit -m "NSCA KB with Gemini AI"
git remote add origin https://github.com/USERNAME/nsca-kb.git
git push -u origin main
```

### Bước 2 — Deploy Vercel
1. Vào https://vercel.com → "New Project" → Import repo
2. **Environment Variables:**
   ```
   GEMINI_API_KEY = AIzaSyxxxxxxxxxxxxxxxxx
   ```
3. Click "Deploy" → xong!

## Giới hạn free tier Gemini
- Gemini 1.5 Flash: **15 req/phút, 1 triệu tokens/ngày**
- Đủ dùng thoải mái cho app nội bộ

## Cấu trúc
```
nsca-kb-gemini/
├── api/
│   └── ai.js          ← Proxy Gemini (giữ API key an toàn)
├── public/
│   └── index.html     ← Toàn bộ app
├── vercel.json
└── package.json
```
