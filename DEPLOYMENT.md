# 🚀 Deployment Guide — Dr. Perrone AI Receptionist Demo

Step-by-step guide to get this live on the internet in under 10 minutes.

---

## Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `drperrone-ai-receptionist`
3. Set to **Private** (recommended for client demos)
4. Click **Create repository**

---

## Step 2: Upload the Project

### Option A: Via terminal (recommended)

```bash
# Navigate to the project folder
cd drperrone-demo

# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Dr. Perrone AI Receptionist Demo"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/drperrone-ai-receptionist.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Option B: GitHub Desktop

1. Open GitHub Desktop → File → Add Existing Repository
2. Select the `drperrone-demo` folder
3. Click **Publish repository**

---

## Step 3: Import to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub account)
2. Click **"New Project"**
3. Click **"Import"** next to your `drperrone-ai-receptionist` repo
4. Vercel auto-detects Vite settings:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **"Deploy"**

---

## Step 4: Watch It Deploy

Vercel builds in ~60 seconds. You'll see a live URL like:
```
https://drperrone-ai-receptionist.vercel.app
```

---

## Step 5: Add a Custom Domain

### Option A: Subdomain of existing domain

If Dr. Perrone already has a domain (e.g. drperrone.com):

1. In Vercel: Project → Settings → **Domains**
2. Add: `demo.drperrone.com` or `ai.drperrone.com`
3. In DNS provider (GoDaddy/Namecheap/Cloudflare), add:
   ```
   Type:  CNAME
   Name:  demo
   Value: cname.vercel-dns.com
   TTL:   Auto
   ```
4. Wait 5–30 minutes → SSL auto-issued ✅

### Option B: New domain

1. Buy a domain (e.g. `drperrone-ai-demo.com`) on Namecheap or Google Domains
2. In Vercel: Project → Settings → Domains → add the domain
3. Follow Vercel's nameserver instructions
4. SSL is auto-configured ✅

---

## Step 6: Test the Live Demo

Checklist:
- [ ] Hero section loads with correct practice name
- [ ] Chat widget opens and shows Aria greeting
- [ ] Quick reply buttons work
- [ ] Lead collection flow completes (name → phone → email → service → time → urgency)
- [ ] Lead Dashboard shows captured leads
- [ ] Consultation form submits successfully
- [ ] Mobile layout looks clean
- [ ] All CTA buttons work

---

## Step 7: Share the Demo

Send the client this URL with context:
```
Hi Dr. Perrone,

Here's your AI Receptionist demo:
🔗 https://demo.drperrone.com

Try asking Aria about:
- Porcelain veneers
- Dental implants
- Botox / TMJ
- Emergency tooth pain
- Booking an appointment

The Lead Dashboard (top right) shows all captured enquiries.

This is a demo. The live version connects directly to your website,
phone system, SMS, and practice management software.

Let me know when you'd like to book a call to discuss going live!
```

---

## 🔄 Updating the Demo

After making changes locally:

```bash
git add .
git commit -m "Update: [describe change]"
git push origin main
```

Vercel auto-deploys within 60 seconds. ✅

---

## 🛟 Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails on Vercel | Check `npm run build` works locally first |
| Blank white page | Check browser console for errors |
| Tailwind styles missing | Ensure `postcss.config.js` is in root |
| Fonts not loading | Check internet connection (fonts load from Google Fonts) |
| Chat not responding | Open browser console, check for JS errors |
