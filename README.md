# 🧺 Sparkle Laundry — Management SaaS

A modern, mobile-first laundry shop management system built for Indian SMBs.
Designed for speed — receptionists can create an order and send a WhatsApp invoice in **under 60 seconds**.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Dashboard** | Live kanban board, today's revenue, quick actions |
| **New Order** | 4-step wizard with customer auto-lookup |
| **Active Orders** | Filter by status, move between stages |
| **Ready for Pickup** | One-tap payment collection + WhatsApp reminder |
| **Reports** | Revenue charts, service breakdown, staff productivity |
| **Customers** | Full profiles with order history |
| **Staff** | Role management with performance tracking |
| **Settings** | Shop config, WhatsApp automation, express pricing |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🗂 Project Structure

```
laundry-saas/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Dashboard
│   ├── new-order/page.tsx        # Order creation wizard
│   ├── orders/
│   │   ├── page.tsx              # Active orders list
│   │   └── [id]/page.tsx         # Order detail
│   ├── pickup/page.tsx           # Ready for pickup
│   ├── customers/page.tsx        # Customer management
│   ├── payments/page.tsx         # Payment tracking
│   ├── reports/page.tsx          # Analytics
│   ├── staff/page.tsx            # Staff management
│   └── settings/page.tsx         # Shop settings
│
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx         # Root layout shell
│   │   ├── Sidebar.tsx           # Desktop navigation
│   │   ├── MobileNav.tsx         # Mobile bottom nav
│   │   └── TopBar.tsx            # Top header bar
│   │
│   ├── dashboard/
│   │   └── StatCard.tsx          # KPI stat cards
│   │
│   ├── orders/
│   │   ├── OrderCard.tsx         # Order card (kanban/list)
│   │   ├── StageBadge.tsx        # Status badge component
│   │   ├── StatusTracker.tsx     # Progress bar tracker
│   │   ├── OrderTimeline.tsx     # Event timeline
│   │   └── InvoicePreview.tsx    # Invoice receipt view
│   │
│   ├── new-order/
│   │   ├── CustomerLookup.tsx    # Phone → customer lookup
│   │   └── ServiceSelector.tsx   # Service grid with qty
│   │
│   └── reports/
│       └── RevenueChart.tsx      # Recharts components
│
├── lib/
│   ├── store.ts                  # Zustand state management
│   ├── mock-data.ts              # Realistic demo data
│   └── utils.ts                  # Helpers, formatters
│
└── types/
    └── index.ts                  # TypeScript interfaces
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary | `#0D9488` (Teal 600) |
| Background | `#F8FAFC` (Slate 50) |
| Card | `#FFFFFF` |
| Border | `#E5E7EB` |
| Font | DM Sans (Google Fonts) |

### Status Colors

| Status | Color |
|---|---|
| RECEIVED | Blue |
| PROCESSING | Orange |
| READY | Green |
| COMPLETED | Gray |
| UNPAID | Red |

---

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **Animation**: Framer Motion
- **Icons**: Lucide React

---

## 📱 Mobile First

- Bottom navigation bar on mobile
- Large 44px+ touch targets
- Sticky CTA buttons
- One-hand friendly workflows
- PWA-ready (add manifest.json for app install)

---

## 🔌 Connecting a Real Backend

Replace the mock data in `lib/mock-data.ts` and calls in `lib/store.ts` with:
- **API**: REST or tRPC endpoints
- **DB**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js or Clerk
- **WhatsApp**: Twilio or Meta Cloud API
- **Payments**: Razorpay or PayU

---

## 📄 License

MIT — free for personal and commercial use.
