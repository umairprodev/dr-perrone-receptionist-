# 🦷 AI Receptionist Demo — Dr. Marielaina Perrone DDS

A polished, production-ready AI receptionist demo for Dr. Marielaina Perrone DDS in Henderson, NV.
Built with React + Vite + Tailwind CSS.

---

## ✨ Features

- **24/7 AI Chat Widget** — rule-based smart replies, lead collection flow, typing indicators
- **Lead Dashboard** — admin panel with export CSV, urgency tagging, localStorage persistence
- **Consultation Form** — standalone form with full validation and success state
- **Before vs After section** — conversion-focused comparison
- **Patient Scenarios** — 4 real-world conversation examples
- **How It Works** — 4-step visual explainer
- **Mobile Responsive** — optimized for all screen sizes
- **Premium Design** — white/cream/gold/slate palette with Cormorant Garamond + Inter typography

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 9+

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output: ./dist/
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Hero section with headline & stats
│   ├── ChatWidget.jsx    # AI chat widget + floating trigger
│   ├── LeadForm.jsx      # Consultation booking form
│   ├── HowItWorks.jsx    # 4-step process section
│   ├── BeforeAfter.jsx   # Before vs After comparison
│   ├── Scenarios.jsx     # Patient conversation examples
│   ├── Dashboard.jsx     # Admin lead dashboard
│   └── Footer.jsx        # Footer + CTA
├── data/
│   └── dentalKnowledge.js  # AI knowledge base + response logic
├── App.jsx               # Root app component
├── main.jsx              # React entry point
└── index.css             # Global styles + Tailwind
```

---

## 🌐 Deploy on Vercel

### Option A: One-click from GitHub

1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Vercel auto-detects Vite — click **Deploy**
5. Done! Your site is live.

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 🔗 Custom Domain on Vercel

1. In Vercel dashboard → your project → **Settings → Domains**
2. Add your domain (e.g. `ai-demo.drperrone.com`)
3. Add a CNAME record in your DNS:
   - **Name:** `ai-demo`
   - **Value:** `cname.vercel-dns.com`
4. Wait 5–30 minutes for DNS to propagate
5. Vercel auto-issues an SSL certificate

---

## 🔌 Connect Live Integrations

See [`INTEGRATIONS.md`](./INTEGRATIONS.md) for full details on:

- **Website form integration** (embed on drperrone.com)
- **Twilio SMS** — instant text alerts to the practice
- **WhatsApp Business API** — patients message on WhatsApp
- **Email (SendGrid/Mailgun)** — email notifications + lead summaries
- **CRM** — GoHighLevel, HubSpot, Airtable, Google Sheets
- **OpenAI** — upgrade rule-based responses to GPT-4o

---

## 🧠 How the AI Works (Demo)

The chat uses a **rule-based keyword matching** system in `src/data/dentalKnowledge.js`.

To upgrade to real AI:

```js
// In ChatWidget.jsx, replace getAIResponse() with:
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "x-api-key": process.env.ANTHROPIC_API_KEY,
    "content-type": "application/json",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-6",
    messages: conversationHistory,
    system: SYSTEM_PROMPT,
  }),
});
```

---

## 📞 Practice Details

- **Doctor:** Dr. Marielaina Perrone DDS
- **Address:** 2551 N. Green Valley Pkwy #A405, Henderson, NV 89014
- **Phone:** 702-458-2929
- **Website:** https://drperrone.com

---

## 📄 License

Demo only. Customise for production use.
