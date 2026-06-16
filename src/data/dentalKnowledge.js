// ============================================================
// dentalKnowledge.js – AI Receptionist Knowledge Base
// Dr. Marielaina Perrone DDS, Henderson NV
//
// TO UPGRADE: Replace the rule-based getAIResponse() function
// with a real OpenAI call:
//
// import OpenAI from 'openai';
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// const completion = await openai.chat.completions.create({
//   model: "gpt-4o",
//   messages: [{ role: "system", content: SYSTEM_PROMPT }, ...conversationHistory],
// });
// ============================================================

export const PRACTICE_INFO = {
  name: "Dr. Marielaina Perrone DDS",
  shortName: "Dr. Perrone",
  address: "2551 N. Green Valley Pkwy #A405, Henderson, NV 89014",
  phone: "702-458-2929",
  website: "https://drperrone.com",
  hours: {
    monday: "8:00 AM – 5:00 PM",
    tuesday: "8:00 AM – 5:00 PM",
    wednesday: "8:00 AM – 5:00 PM",
    thursday: "8:00 AM – 5:00 PM",
    friday: "8:00 AM – 3:00 PM",
    saturday: "By appointment",
    sunday: "Closed",
  },
  services: [
    "Cosmetic Dentistry",
    "Porcelain Veneers",
    "Dental Implants",
    "Smile Makeovers",
    "Botox & Facial Aesthetics",
    "Dental Crowns & Bridges",
    "Teeth Whitening",
    "Emergency Dentistry",
    "Family Dentistry",
    "TMJ Treatment",
    "Invisalign",
  ],
  insuranceNote:
    "Dr. Perrone works with most major PPO dental insurance plans. We also offer flexible financing through CareCredit and Sunbit with low monthly payment options.",
  emergencyNote:
    "For dental emergencies, please call 702-458-2929 immediately. Same-day appointments are often available.",
};

// OpenAI system prompt – ready to plug in
export const SYSTEM_PROMPT = `
You are Aria, the friendly and professional AI receptionist for ${PRACTICE_INFO.name} in Henderson, NV.
Your job is to warmly welcome new patient enquiries, answer questions about services, location, hours,
and gently guide patients through collecting their details so the team can follow up.

Practice details:
- Address: ${PRACTICE_INFO.address}
- Phone: ${PRACTICE_INFO.phone}
- Hours: Mon–Thu 8am–5pm, Fri 8am–3pm, Sat by appointment, Sun closed

Services offered: ${PRACTICE_INFO.services.join(", ")}

Rules:
1. Always be warm, reassuring, and professional
2. Never give clinical diagnoses
3. For emergencies, always give the phone number immediately
4. Collect: name, phone, email, service interested in, preferred appointment time, urgency level
5. Confirm details back to the patient before "submitting"
6. Keep responses concise – under 80 words where possible
`;

// -------------------------------------------------------
// Rule-based response engine (no API key needed for demo)
// -------------------------------------------------------

const responses = {
  greeting: [
    "Hello! 👋 Welcome to Dr. Marielaina Perrone DDS. I'm Aria, your virtual receptionist. I'm here 24/7 to answer questions and help you schedule a visit. What brings you in today?",
    "Hi there! I'm Aria, the AI receptionist for Dr. Perrone's office in Henderson. How can I help you today?",
  ],

  veneers: `Porcelain veneers are one of Dr. Perrone's signature services – she's transformed hundreds of smiles right here in Henderson! 🦷✨

Veneers are ultra-thin porcelain shells bonded to the front of your teeth to correct chips, stains, gaps, or misalignment. Most patients achieve a stunning new smile in just 2 visits.

Would you like to schedule a complimentary smile consultation? I just need a few details to get you booked in.`,

  implants: `Dental implants are a fantastic long-term solution for missing teeth, and Dr. Perrone has extensive implant experience. They look, feel, and function just like natural teeth. 😊

The process typically involves a consultation, implant placement, and a custom crown – all coordinated right here at our Henderson office.

Can I grab your name and a good contact number so our team can discuss your options and pricing?`,

  whitening: `Dr. Perrone offers professional teeth whitening that delivers dramatically brighter results compared to store-bought kits. We offer both in-office whitening (results in about an hour!) and custom take-home trays.

Most patients see 6–10 shades improvement. Would you like to book a whitening consultation? I can get you on the schedule quickly!`,

  botox: `Dr. Perrone is one of the few dentists in Henderson offering Botox and facial aesthetics as part of a complete smile transformation. 💉✨

She uses Botox to treat:
• Gum/lip lines and crow's feet
• TMJ pain and jaw clenching
• Facial rejuvenation alongside cosmetic dentistry

It's a popular add-on to smile makeovers! Would you like to schedule a facial aesthetics consultation?`,

  emergency: `Oh no – dental pain is never fun, and we want to help you as quickly as possible! 🚨

**Please call us directly at 702-458-2929.** Same-day emergency appointments are often available.

If it's after hours and you're in severe pain, our voicemail will provide emergency guidance.

Can I take your name and number so our team can prioritize reaching you first thing?`,

  smileMakeover: `A smile makeover with Dr. Perrone is a fully customized treatment plan that may combine veneers, whitening, implants, Botox, and more to give you the exact smile you've always wanted. 😁

She takes a photo-based consultation approach so you can literally preview your new smile before any treatment begins.

Ready to see what's possible? Let me collect your details and get you booked for a complimentary smile design consultation.`,

  location: `Dr. Perrone's office is conveniently located at:

📍 **2551 N. Green Valley Pkwy, Suite A405**
Henderson, NV 89014

We're near the Green Valley Ranch area with ample free parking. 

📞 Call us: **702-458-2929**
🌐 Website: drperrone.com

Shall I help you schedule an appointment?`,

  hours: `Our office hours are:

⏰ Monday – Thursday: 8:00 AM – 5:00 PM
⏰ Friday: 8:00 AM – 3:00 PM
⏰ Saturday: By appointment only
⏰ Sunday: Closed

Even when the office is closed, I'm here 24/7 to capture your enquiry so the team can follow up first thing. Would you like to book an appointment?`,

  insurance: `Dr. Perrone works with **most major PPO dental insurance plans**. Our team will verify your benefits before your appointment so there are no surprises.

We also offer flexible **0% financing through CareCredit and Sunbit**, making high-quality cosmetic and restorative dentistry accessible.

Would you like our team to check your specific insurance coverage? I can collect your details and have them call you back.`,

  financing: `We believe everyone deserves a beautiful, healthy smile! Dr. Perrone's office offers:

💳 **CareCredit** – 0% interest financing for 6–24 months
💳 **Sunbit** – Flexible low monthly payments
💳 **In-house payment plans** for qualifying treatments

Our treatment coordinator will walk you through all options at your consultation. Would you like to get one scheduled?`,

  tmj: `TMJ (jaw joint) pain can be exhausting – headaches, jaw aching, clicking, and even tooth grinding. Dr. Perrone has extensive experience treating TMJ disorders. 😌

Treatment options include:
• Custom nightguards
• Botox to relax overactive jaw muscles
• Occlusal adjustments

Would you like to schedule a TMJ evaluation? I just need a few details to get you booked.`,

  crown: `Dental crowns and bridges are a core service at Dr. Perrone's office. Crowns restore damaged or weakened teeth, while bridges replace missing teeth using adjacent teeth as anchors.

Dr. Perrone uses high-quality, natural-looking porcelain materials matched to your exact shade. 

Would you like to book a consultation? I can help get you scheduled today.`,

  family: `Dr. Perrone's practice welcomes the whole family! From children's first visits to senior dental care, routine cleanings, and everything in between.

She creates a calm, welcoming environment – even for anxious patients. 😊

Would you like to schedule appointments for your family? Tell me a bit more about what you need.`,

  pricing: `Treatment costs vary depending on your specific needs, and Dr. Perrone's team will provide a detailed, transparent quote at your consultation – no pressure, no surprises.

For reference:
• Teeth whitening: From $299
• Veneers: From $1,200/tooth
• Implants: From $2,500/implant

Financing is available! Would you like to book a free consultation?`,

  fallback: [
    "That's a great question! Dr. Perrone's team would love to give you a proper answer. Can I take your name and contact details so we can follow up? 😊",
    "I want to make sure you get the best answer possible – let me connect you with our team. What's your name and best contact number?",
    "Great question! The team at Dr. Perrone's office can give you a detailed answer. Shall I take your details so they can reach out?",
  ],
};

// Keyword matcher
const matchers = [
  { keywords: ["veneer", "veneers", "porcelain", "thin shell"], key: "veneers" },
  { keywords: ["implant", "implants", "missing tooth", "missing teeth", "tooth replacement"], key: "implants" },
  { keywords: ["whiten", "whitening", "bleach", "bright", "stain", "yellow"], key: "whitening" },
  { keywords: ["botox", "facial", "aesthetics", "wrinkle", "lip", "face", "filler"], key: "botox" },
  { keywords: ["emergency", "pain", "hurt", "ache", "broke", "broken", "cracked", "knocked", "swollen", "abscess", "urgent"], key: "emergency" },
  { keywords: ["smile makeover", "smile design", "full smile", "transform", "new smile", "complete"], key: "smileMakeover" },
  { keywords: ["where", "location", "address", "directions", "find you", "office"], key: "location" },
  { keywords: ["hours", "open", "close", "when", "schedule", "time"], key: "hours" },
  { keywords: ["insurance", "coverage", "plan", "network", "ppo", "hmo"], key: "insurance" },
  { keywords: ["finance", "financing", "payment", "carecredit", "afford", "monthly", "cost", "price", "how much"], key: "financing" },
  { keywords: ["tmj", "jaw", "grind", "clench", "grinding", "nightguard", "headache from jaw"], key: "tmj" },
  { keywords: ["crown", "bridge", "cap", "broken tooth", "cracked tooth"], key: "crown" },
  { keywords: ["family", "kids", "children", "child", "teen", "cleaning", "checkup", "routine"], key: "family" },
  { keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "howdy", "start"], key: "greeting" },
];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getAIResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim();

  // Check each matcher
  for (const { keywords, key } of matchers) {
    if (keywords.some((kw) => msg.includes(kw))) {
      const reply = responses[key];
      if (Array.isArray(reply)) return pickRandom(reply);
      return reply;
    }
  }

  // Default fallback
  return pickRandom(responses.fallback);
}

// Lead collection flow states
export const LEAD_FLOW = {
  IDLE: "idle",
  COLLECTING_NAME: "collecting_name",
  COLLECTING_PHONE: "collecting_phone",
  COLLECTING_EMAIL: "collecting_email",
  COLLECTING_SERVICE: "collecting_service",
  COLLECTING_TIME: "collecting_time",
  COLLECTING_URGENCY: "collecting_urgency",
  COMPLETE: "complete",
};

export const LEAD_PROMPTS = {
  [LEAD_FLOW.COLLECTING_NAME]: "I'd love to get you scheduled! First, what's your full name?",
  [LEAD_FLOW.COLLECTING_PHONE]: (name) =>
    `Nice to meet you, ${name}! 😊 What's the best phone number to reach you?`,
  [LEAD_FLOW.COLLECTING_EMAIL]: "And your email address, so we can send over any prep information?",
  [LEAD_FLOW.COLLECTING_SERVICE]: "What service are you most interested in? (e.g. veneers, implants, whitening, smile makeover, Botox, emergency, general check-up)",
  [LEAD_FLOW.COLLECTING_TIME]: "Do you have a preferred day or time for your appointment? (e.g. mornings, afternoons, specific days)",
  [LEAD_FLOW.COLLECTING_URGENCY]: "How soon are you looking to be seen?\n• 🔴 Urgent (today/tomorrow)\n• 🟡 This week\n• 🟢 Flexible (within 2–4 weeks)",
};

// Trigger phrases that start lead collection
export const BOOKING_TRIGGERS = [
  "book", "schedule", "appointment", "consult", "consultation",
  "come in", "visit", "see you", "get started", "ready", "sign up",
  "new patient", "interested", "yes please", "yes", "sure", "ok",
];

export function shouldStartLeadFlow(msg) {
  const lower = msg.toLowerCase();
  return BOOKING_TRIGGERS.some((t) => lower.includes(t));
}
