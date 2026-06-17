# 💌 WhisperTo

> *Say what your heart has been holding.*

Platform pengakuan anonim yang indah — built with Next.js 14, TailwindCSS, dan Framer Motion.

---

## 🚀 Quick Deploy ke Vercel

### 1. Upload ke GitHub
```bash
git init
git add .
git commit -m "Initial commit - WhisperTo"
git remote add origin https://github.com/USERNAME/whisperto.git
git push -u origin main
```

### 2. Deploy ke Vercel
1. Buka [vercel.com](https://vercel.com) → Login
2. Klik **"Add New Project"**
3. Import repo GitHub kamu
4. Framework: **Next.js** (auto-detected)
5. Klik **"Deploy"** — selesai!

> **Catatan penting:** Vercel bersifat serverless, jadi file `data/confessions.json` tidak akan persistent di production. Untuk production serius, sambungkan ke **Vercel KV** atau **Supabase** (lihat bagian database di bawah).

---

## 🗄️ Setup Database (Recommended untuk Production)

### Option A: Vercel KV (Paling mudah)
1. Di Vercel dashboard → project kamu → **Storage** → **Create KV Database**
2. Install: `npm install @vercel/kv`
3. Ganti isi `lib/storage.ts` dengan:

```typescript
import { kv } from '@vercel/kv';

export async function saveConfession(confession: Confession) {
  await kv.set(`confession:${confession.id}`, confession, { ex: 60 * 60 * 24 * 30 }); // 30 hari
}

export async function getConfession(id: string): Promise<Confession | null> {
  return await kv.get(`confession:${id}`);
}
```

### Option B: Supabase (Gratis & powerful)
1. Buat akun di [supabase.com](https://supabase.com)
2. Buat project → buat tabel `confessions` dengan schema:
```sql
CREATE TABLE confessions (
  id TEXT PRIMARY KEY,
  sender_name TEXT,
  anonymous BOOLEAN DEFAULT false,
  recipient_name TEXT NOT NULL,
  recipient_bio TEXT,
  message TEXT,
  reveal_mode BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```
3. Install: `npm install @supabase/supabase-js`
4. Tambah environment variables di Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 🤖 Integrasi Bot Telegram

### 1. Buat bot di BotFather
1. Cari `@BotFather` di Telegram
2. Ketik `/newbot` → ikuti instruksi
3. Simpan **BOT_TOKEN** yang diberikan

### 2. Setup webhook bot sederhana

Buat file `bot.js` (jalankan terpisah atau di VPS):

```javascript
const TelegramBot = require('node-telegram-bot-api');

const BOT_TOKEN = 'ISI_TOKEN_BOT_KAMU';
const WEBSITE_URL = 'https://whisperto.vercel.app'; // ganti dengan URL kamu

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // Deteksi jika pesan berisi link WhisperTo
  if (text && text.includes(`${WEBSITE_URL}/c/`)) {
    const urlMatch = text.match(/https?:\/\/[^\s]+\/c\/([a-z0-9]+)/i);
    
    if (urlMatch) {
      const confessionId = urlMatch[1];
      const confessionUrl = `${WEBSITE_URL}/c/${confessionId}`;
      
      // Format pesan bot yang rapi
      const botMessage = `Haii 👋 kamu baru saja mendapatkan *sebuah pengakuan*!

✉️ *Seseorang punya sesuatu untuk kamu*

Buka link di bawah untuk membaca pengakuannya:
${confessionUrl}

_powered by WhisperTo_`;
      
      bot.sendMessage(chatId, botMessage, { parse_mode: 'Markdown' });
    }
  }
});
```

### 3. Format pesan bot (template siap pakai)

Saat user membuat pengakuan dan mendapat link, bot akan kirim:

```
Haii 👋 kamu baru saja mendapatkan sebuah pengakuan,

pengirim : [nama pengirim / Anonim]
penerima : [nama penerima]

Buka pengakuanmu di sini 💌:
https://whisperto.vercel.app/c/[ID]

powered by WhisperTo
```

### 4. Cara kerja alur bot:
1. User buka website → isi form pengakuan
2. Dapat link unik: `https://whisperto.vercel.app/c/abc123`
3. User kirim link ke bot Telegram
4. Bot forward ke penerima dengan format pesan yang rapi
5. Penerima klik link → dapat pengalaman reveal sinematik

---

## 📁 Struktur Proyek

```
whisperto/
├── app/
│   ├── page.tsx              # Landing page
│   ├── about/page.tsx        # About page
│   ├── create/page.tsx       # Create confession
│   ├── c/[id]/page.tsx       # Recipient/view page
│   ├── api/
│   │   └── confessions/
│   │       ├── route.ts      # POST - save
│   │       └── [id]/route.ts # GET - fetch
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── LanguageSwitcher.tsx
│   ├── GlassCard.tsx
│   ├── ConfessionForm.tsx    # 5-step form
│   └── RevealModal.tsx       # Cinematic reveal
├── lib/
│   ├── i18n.ts               # Language system
│   ├── storage.ts            # Data layer
│   └── crypto.ts             # ID generator
└── locales/
    ├── en.json
    ├── id.json
    ├── zh-CN.json
    └── ja.json
```

---

## 🌍 Bahasa yang Didukung
- 🇺🇸 English
- 🇮🇩 Bahasa Indonesia
- 🇨🇳 中文 (Simplified)
- 🇯🇵 日本語

---

## ✨ Credits
- **Creator:** itss.z4ckyzz
- **AI Development:** Claude (Anthropic)
- **AI Ideation:** ChatGPT (OpenAI)
- **Deployment:** Vercel

---

## 🛠 Development

```bash
npm install
npm run dev
# Buka http://localhost:3000
```
