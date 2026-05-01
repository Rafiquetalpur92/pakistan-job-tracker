# 🔔 SPSC Alert — Pakistan Government Job Monitor

<div align="center">

![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![HTML](https://img.shields.io/badge/Built%20With-HTML%20%7C%20CSS%20%7C%20JS-blue?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-Ready-purple?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)
![Portals](https://img.shields.io/badge/Portals-30%2B-orange?style=for-the-badge)
![Jobs](https://img.shields.io/badge/Jobs-55%2B-red?style=for-the-badge)

**The most complete free job monitoring app for Pakistan government jobs.**  
Track SPSC, FPSC, PPSC and 30+ portals — all in one beautiful mobile-first app.

[🚀 Live App](https://rafiquetalpur.github.io/spsc-alert/) &nbsp;·&nbsp;
[📋 Report Bug](https://github.com/rafiquetalpur/spsc-alert/issues) &nbsp;·&nbsp;
[✨ Request Feature](https://github.com/rafiquetalpur/spsc-alert/issues)

</div>

---

## ✨ Features

### 🔐 Authentication
- Secure **OTP Email Verification** via EmailJS + Gmail
- On-screen OTP fallback if email unavailable
- Persistent login via localStorage

### 🤖 Smart AI Job Assistant
- Built-in AI chatbot — **no API key, no internet required**
- Covers **25+ topics**: open jobs, how to apply, BPS salary scales, age limits, required documents, NTS/OTS test tips, domicile guide, CSS/PMS, interview tips, job quotas, Urdu support and more
- Reads **live job data** from the app — shows real open jobs with direct apply links
- Supports both **English and Urdu** questions
- Natural typing animation and persistent chat history

### 📋 Job Feed
- **55+ real government jobs** from SPSC, FPSC, PPSC, NADRA, SBP, NHA, WAPDA and more
- Live **days remaining** countdown on every card (red / amber / green)
- **🔥 Urgency banner** — auto-appears when jobs close within 5 days
- **✅ Direct Apply** button — one tap straight to official portal
- **Source badge** — see which portal each job came from
- Filter by: Civil · Admin · Medical · Education · IT · Accounts · Police
- Filter by status: All · Open · Closing Soon · Closed · New Today

### 🔔 Alerts & Notifications
- Browser push notifications for new jobs
- Auto-Fetch mode — scans every 1h / 6h / 12h / Daily
- Field-specific alerts for your chosen category

### 📲 App & Usability
- **PWA** — install as native app on Android & iPhone (no app store needed)
- **Offline support** — works without internet after first load
- Bookmark & save jobs for later
- Export saved jobs as `.txt` file
- Share app via native share sheet
- Smart time-of-day greeting

---

## 🏛️ Sources Monitored (30+)

| Category | Portals |
|---|---|
| Government PSC | SPSC · FPSC · PPSC · KPPSC · BPSC |
| Testing Services | NTS · OTS · PTS |
| Sector Portals | WAPDA · NHA · KW&SB · SBP · NBP · NADRA · HEC · PITB · PTA · FIA · FBR |
| Job Boards | Rozee.pk · Sindh Jobs · PaperPk · Jobz.pk · Mustakbil · Indeed PK · LinkedIn |
| Newspapers | Dawn · Jang · The News · Geo · UrduPoint |

---

## 📂 Project Structure

```
spsc-alert/
├── index.html     ← Complete app (HTML + CSS + JS, ~3400 lines)
├── sw.js          ← Service Worker (PWA + offline support)
└── README.md      ← This file
```

**No build tools. No frameworks. No npm. Pure web.**

---

## 🚀 Deploy Your Own (All Free)

| Platform | How |
|---|---|
| **GitHub Pages** | Settings → Pages → main branch → Save |
| **Netlify** | Drag & drop `index.html` at netlify.com/drop |
| **Vercel** | Import GitHub repo → auto-deploys on every push |
| **Cloudflare Pages** | Connect GitHub → fastest CDN globally |

---

## ⚙️ Configuration

EmailJS OTP is already configured. If you fork and want your own email setup:

```javascript
// ~line 2248 in index.html
const EMAILJS_SERVICE  = 'your_service_id';
const EMAILJS_TEMPLATE = 'your_template_id';
const EMAILJS_KEY      = 'your_public_key';
```

Free setup at [emailjs.com](https://emailjs.com) — 200 emails/month included.

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | HTML5 · CSS3 · Vanilla JavaScript (ES2022) |
| Email OTP | EmailJS (no backend needed) |
| Storage | localStorage |
| Fonts | Google Fonts — Space Grotesk · Outfit |
| PWA | Service Worker · Web App Manifest |

---

## 📋 Job Categories Covered

| Category | Typical Posts |
|---|---|
| 🏗️ Civil Engineering | Junior/Sub/Highway Engineer — BPS-14 to BPS-17 |
| 🏛️ Administration | Assistant Commissioner, Section Officer — BPS-17 to BPS-19 |
| 🏥 Medical / Health | Medical Officer, Dental Surgeon, Nurse — BPS-16 to BPS-18 |
| 📚 Education | SST Teacher, Lecturer, Assistant Professor — BPS-14 to TTS |
| 💻 IT / Tech | IT Officer, Software Engineer, Sys Admin — Grade-3 to BPS-17 |
| 💰 Accounts / Finance | Audit Officer, Bank OG-2/OG-3 — BPS-17+ |
| 🚔 Police / Security | ASI, Head Constable, FIA Officer — BPS-9 to BPS-14 |

---

## 🤝 Contributing

Contributions are welcome! Open an issue or submit a PR.

**Ideas:**
- Add more real job listings to seed data
- Add more portal links to Sites tab
- Improve AI responses for more topics
- Add Urdu UI language toggle
- Add job application tracker feature

```bash
git clone https://github.com/rafiquetalpur/spsc-alert.git
cd spsc-alert
# Edit index.html, then open in browser to test
```

---

## 🐛 Known Limitations

- EmailJS OTP only works when hosted on `https://` — not from a local file path
- Job data is seeded/simulated — tap "AI Fetch" to simulate a refresh
- Push notifications require the user to grant browser permission

---

## 📄 License

**MIT License** — free to use, fork, modify and distribute with attribution.

```
Copyright (c) 2026 Rafique Talpur
```

---

## 👨‍💻 Author

**Rafique Talpur**
- 📧 rafiquetalpur92@gmail.com
- 🌍 Sindh, Pakistan

---

<div align="center">

### ⭐ If this app helped you — please star the repo and share it!

Built with ❤️ for job seekers of Sindh & Pakistan 🇵🇰

*"Aik click mein sari sarkari naukrian"*

</div>
