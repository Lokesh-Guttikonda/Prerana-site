# 🐯 Prerana Digital Magazine & Foundation Web Platform (Client Demo Edition)

A modern web application and Content Management Admin Studio built for **Prerana Shiksha Foundation** (Section 8 Non-Profit Company).

This package contains **both the public website and the complete admin management panel** in a single unified Next.js application.

---

## 🌟 Key Features

### 📖 Public Experience
- **Interactive Digital Reader**: Flipbook reader with keyboard navigation (`Left`/`Right` arrow keys), page index, and genuine PDF downloads.
- **Digital Publications Archive**: Monthly editions (Issue #5 to Issue #9) with real-time filters and interactive lightbox viewer.
- **Free E-Books Library**: Categorized storybooks, STEM experiments, and FLN worksheets with real browser PDF downloads.
- **Rural Reading Rooms & Field Activities**: Detailed program showcases with school booking forms.
- **Student Wall of Fame**: Young Creators showcase with interactive poem/story/art submission modal.
- **Statutory Transparency**: Section 8 CIN (`U85499TS2026NPL215194`) and NITI Aayog NGO Darpan ID (`TS/2026/1087377`) verified.
- **Interactive Learning Mascot**: Floating Chatur Tiger assistant with educational tips and audio prompts.

### 🎛️ Admin Studio (`/admin`)
- **Executive Overview Dashboard**: Real-time beneficiary counters, download analytics, and recent activity feeds.
- **Leads & Messages Hub (`/admin/leads`)**: Centralized pipeline capturing school workshop requests, child art entries, and general contact inquiries with WhatsApp & Email direct replies and CSV exports.
- **Magazine Publisher (`/admin/magazines`)**: Issue manager with full editing, page counters, and live preview.
- **E-Book Studio (`/admin/books`)**: Free educational library manager with category and outcome tags.
- **Activities & Workshops (`/admin/activities`)**: Community events recorder with attendee metrics.
- **Settings & Compliance (`/admin/settings`)**: Legal credentials, phone numbers, and office addresses manager.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (Sunlit Botanical Ivory, Sage Mist, Deep Forest Emerald & Diya Gold palette)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Primitives**: Radix UI with Slot (`asChild`) polymorphism
- **Backend API**: Next.js Server Route Handlers (`/api/*`)
- **Database**: Universal Server Database Engine (`src/lib/db.ts`) with automatic initialization and seeding

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev
```

- **Public Website**: [http://localhost:3000](http://localhost:3000)
- **Admin Studio**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Leads Hub**: [http://localhost:3000/admin/leads](http://localhost:3000/admin/leads)

---

## 📦 Production Build & Deployment

```bash
# Build the production bundle
npm run build

# Start the production server
npm run start
```

### Deploying with PM2 on a Linux VPS:
```bash
npm install -g pm2
pm2 start npm --name "prerana-website" -- start
pm2 save
pm2 startup
```

---

## 🏛️ Legal & Organization Info

- **Entity**: Prerana Shiksha Foundation (Incorporated Section 8 Non-Profit Company)
- **CIN**: `U85499TS2026NPL215194`
- **NITI Aayog NGO Darpan ID**: `TS/2026/1087377`
- **Registered Office**: 3-3-138, 139, Gandhi Nagar, Trunk Road, Khammam, Telangana - 507003
- **Website**: `https://www.preranashikshafoundation.com`
- **Contact**: +91 9640888258 | hello@preranashikshafoundation.com
