# 🔌 Integration Guide — Dr. Perrone AI Receptionist

How to connect the demo to real services for a fully live AI receptionist.

---

## 1. Website Form Integration

### Embed chat widget on drperrone.com

**Option A: JavaScript snippet (easiest)**

Add this script before `</body>` on drperrone.com:

```html
<script>
  window.perroneChatConfig = {
    practiceId: 'drperrone',
    primaryColor: '#C49A47',
    greeting: "Hi! I'm Aria from Dr. Perrone's office. How can I help?",
    webhookUrl: 'https://your-backend.com/api/leads',
  };
</script>
<script src="https://your-cdn.com/aria-widget.js" async></script>
```

**Option B: iframe embed**

```html
<iframe
  src="https://drperrone-ai-receptionist.vercel.app/widget"
  width="400"
  height="600"
  frameborder="0"
  style="position:fixed; bottom:20px; right:20px; z-index:9999;"
/>
```

---

## 2. Twilio SMS Integration

Send instant SMS to the practice when a lead is captured.

### Setup

```bash
npm install twilio
```

### Backend route (Node.js / Next.js API route)

```js
// api/leads.js
import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(req) {
  const lead = await req.json();

  // Send SMS to practice
  await client.messages.create({
    to: '+17024582929',       // Dr. Perrone's office
    from: process.env.TWILIO_PHONE_NUMBER,
    body: `🦷 NEW PATIENT LEAD\n\nName: ${lead.name}\nPhone: ${lead.phone}\nService: ${lead.service}\nUrgency: ${lead.urgency}\n\nReply or call them back!`,
  });

  // Send confirmation SMS to patient
  await client.messages.create({
    to: lead.phone,
    from: process.env.TWILIO_PHONE_NUMBER,
    body: `Hi ${lead.name}, thanks for contacting Dr. Perrone's office in Henderson! We'll call you shortly to confirm your ${lead.service} consultation. Questions? Call 702-458-2929.`,
  });

  return Response.json({ success: true });
}
```

### Environment variables

```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+17025550100
```

---

## 3. WhatsApp Business API

Let patients message on WhatsApp and Aria responds automatically.

### Using Twilio WhatsApp (easiest)

```js
// Same Twilio setup, just change the 'to' format:
await client.messages.create({
  to: 'whatsapp:+17024582929',
  from: 'whatsapp:+14155238886',  // Twilio sandbox number
  body: `New WhatsApp enquiry from ${lead.name}: ${lead.message}`,
});
```

### Using Meta WhatsApp Business API (production)

1. Create a Meta Business account
2. Apply for WhatsApp Business API access
3. Set up a webhook at `https://your-backend.com/api/whatsapp`
4. Handle incoming messages and route to AI response engine

```js
// Webhook handler
app.post('/api/whatsapp', async (req, res) => {
  const { from, body } = req.body.entry[0].changes[0].value.messages[0];
  const aiReply = await getAIResponse(body);
  
  await sendWhatsAppMessage(from, aiReply);
  res.sendStatus(200);
});
```

---

## 4. Email Notifications — SendGrid

```bash
npm install @sendgrid/mail
```

```js
// api/leads.js
import sgMail from '@sendgrid/mail';
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

await sgMail.send({
  to: 'frontdesk@drperrone.com',
  from: 'aria@your-domain.com',
  subject: `🦷 New Patient Lead: ${lead.name} — ${lead.service}`,
  html: `
    <h2>New Patient Enquiry</h2>
    <table>
      <tr><td><b>Name:</b></td><td>${lead.name}</td></tr>
      <tr><td><b>Phone:</b></td><td>${lead.phone}</td></tr>
      <tr><td><b>Email:</b></td><td>${lead.email}</td></tr>
      <tr><td><b>Service:</b></td><td>${lead.service}</td></tr>
      <tr><td><b>Preferred Time:</b></td><td>${lead.preferredTime}</td></tr>
      <tr><td><b>Urgency:</b></td><td>${lead.urgency}</td></tr>
      <tr><td><b>Submitted:</b></td><td>${new Date(lead.timestamp).toLocaleString()}</td></tr>
    </table>
    <p><a href="tel:${lead.phone}" style="background:#C49A47;color:white;padding:10px 20px;border-radius:8px;text-decoration:none;">📞 Call ${lead.name}</a></p>
  `,
});
```

### Mailgun alternative

```js
import Mailgun from 'mailgun.js';
const mg = new Mailgun(FormData).client({ username: 'api', key: process.env.MAILGUN_API_KEY });

await mg.messages.create('mg.yourdomain.com', {
  from: 'Aria <aria@yourdomain.com>',
  to: 'frontdesk@drperrone.com',
  subject: `New Patient: ${lead.name}`,
  text: `Name: ${lead.name}\nPhone: ${lead.phone}\nService: ${lead.service}`,
});
```

---

## 5. CRM Integrations

### GoHighLevel (recommended for dental practices)

```js
// POST lead to GoHighLevel CRM
await fetch('https://rest.gohighlevel.com/v1/contacts/', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.GHL_API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    firstName: lead.name.split(' ')[0],
    lastName: lead.name.split(' ').slice(1).join(' '),
    phone: lead.phone,
    email: lead.email,
    customField: {
      service_interested: lead.service,
      urgency: lead.urgency,
      preferred_time: lead.preferredTime,
      lead_source: 'AI Receptionist',
    },
    tags: ['AI Lead', lead.service, lead.urgency],
  }),
});
```

### HubSpot

```js
await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.HUBSPOT_API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    properties: {
      firstname: lead.name.split(' ')[0],
      lastname: lead.name.split(' ').slice(1).join(' '),
      phone: lead.phone,
      email: lead.email,
      hs_lead_status: 'NEW',
      notes_last_contacted: `AI Receptionist lead — Service: ${lead.service}, Urgency: ${lead.urgency}`,
    },
  }),
});
```

### Google Sheets (via Google Sheets API)

```js
import { google } from 'googleapis';

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GOOGLE_CREDENTIALS),
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });

await sheets.spreadsheets.values.append({
  spreadsheetId: process.env.SHEET_ID,
  range: 'Leads!A:H',
  valueInputOption: 'USER_ENTERED',
  requestBody: {
    values: [[
      new Date().toLocaleString(),
      lead.name, lead.phone, lead.email,
      lead.service, lead.preferredTime, lead.urgency, 'New',
    ]],
  },
});
```

### Airtable

```js
await fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Leads`, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.AIRTABLE_API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    fields: {
      Name: lead.name,
      Phone: lead.phone,
      Email: lead.email,
      Service: lead.service,
      'Preferred Time': lead.preferredTime,
      Urgency: lead.urgency,
      Status: 'New',
      Source: 'AI Receptionist',
    },
  }),
});
```

---

## 6. OpenAI / Claude AI Upgrade

Replace the rule-based keyword engine with real AI for much richer, context-aware responses.

### Claude (Anthropic) — Recommended

```js
// In ChatWidget.jsx, replace getAIResponse() with:
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages: conversationHistory }),
});
const { reply } = await response.json();
```

```js
// api/chat.js (backend)
import Anthropic from '@anthropic-ai/sdk';
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req) {
  const { messages } = await req.json();

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 300,
    system: SYSTEM_PROMPT, // from dentalKnowledge.js
    messages,
  });

  return Response.json({ reply: response.content[0].text });
}
```

### OpenAI GPT-4o alternative

```js
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const completion = await openai.chat.completions.create({
  model: 'gpt-4o',
  max_tokens: 300,
  messages: [
    { role: 'system', content: SYSTEM_PROMPT },
    ...conversationHistory,
  ],
});
```

---

## 7. Environment Variables Summary

Create a `.env` file (never commit this):

```env
# AI
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...

# SMS
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=xxxxx
TWILIO_PHONE_NUMBER=+1702...

# Email
SENDGRID_API_KEY=SG.xxxxx
MAILGUN_API_KEY=key-xxxxx

# CRM
GHL_API_KEY=eyJ...
HUBSPOT_API_KEY=pat-...
AIRTABLE_API_KEY=patxxxxx
AIRTABLE_BASE_ID=appxxxxx

# Google Sheets
GOOGLE_CREDENTIALS={"type":"service_account",...}
SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
```

In Vercel, add these under: Project → Settings → Environment Variables.

---

## 📅 Implementation Timeline

| Phase | Tasks | Time |
|-------|-------|------|
| Demo | Current state — fully functional demo | ✅ Done |
| Phase 1 | Connect website embed + email notifications | 1–2 days |
| Phase 2 | Twilio SMS alerts + CRM integration | 2–3 days |
| Phase 3 | OpenAI/Claude upgrade + WhatsApp | 3–5 days |
| Phase 4 | Full automation + analytics dashboard | 1 week |
