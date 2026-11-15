# HACKPRO Platform Architecture

A complete, enterprise-grade Hackathon Operations & Coding Assessment Infrastructure platform with a dedicated post-hackathon **Deliverables-to-Products Incubation Pipeline**.

---

## 🏗️ Architectural Overview

This project is separated into a dedicated **React Frontend (Atomic Design Pattern)** and a **Next.js Backend API Server (NoSQL / MongoDB)**.

```
HACKPRO/
├── frontend/                     # React Frontend (Vite + Tailwind CSS + Lucide Icons)
│   ├── src/
│   │   ├── components/
│   │   │   ├── atoms/            # Smallest fundamental UI units (Button, Badge, Input, Select, BrandLogo)
│   │   │   ├── molecules/        # Compositions of atoms (NavItem, StatCard, FeatureCard, FaqItem)
│   │   │   ├── organisms/        # Complete functional modules (Navbar, Footer, ScannerSimulator, CodeRunner, ScopeEstimator)
│   │   │   └── templates/        # Structural layout wrappers (MainLayout, PageHeader)
│   │   ├── pages/                # High-level route pages (Home, Hackathon, Coding, Incubation, Workflow, Contact)
│   │   ├── services/             # API client connecting to the Next.js backend
│   │   ├── App.jsx               # React Router DOM routing
│   │   └── main.jsx
│   ├── .env                      # Frontend environment settings (VITE_API_BASE_URL)
│   └── package.json
│
├── backend/                      # Next.js Backend API Server + NoSQL (MongoDB / Mongoose)
│   ├── src/
│   │   ├── lib/                  # dbConnect.js (NoSQL pooling) & apiResponse.js
│   │   ├── models/               # NoSQL Schemas (EventInquiry, ParticipantAttendance, DeliverableProduct, CodingSubmission)
│   │   └── app/api/              # Next.js API Routes:
│   │       ├── health/           # Health check endpoint
│   │       ├── events/           # Event blueprint & inquiry submission (saves to NoSQL)
│   │       ├── scanner/          # QR Attendance scan verification & logging
│   │       ├── compiler/         # Isolated Docker code runner benchmark
│   │       └── incubation/       # Deliverables to products incubator pipeline
│   ├── .env.local                # Backend environment settings (MONGODB_URI, PORT)
│   └── package.json
│
├── legacy_html/                  # Archived static HTML files for reference
└── package.json                  # Root monorepo scripts
```

---

## 🎨 Theme & Typography

* **Font Family:** **Poppins** (`300, 400, 500, 600, 700`) across all elements.
* **Design Philosophy:** Soft formal corporate styling (`.card-soft`, `.badge-soft`, soft 18px rounded corners, gentle diffuse shadows, zero informal typewriter/monospace text).
* **Primary Color:** Electric / Royal Blue (`#2563EB`)
* **Secondary / Accent:** Fluorescent Lime Green (`#CCFF00`)
* **Surfaces:** Clean White (`#FFFFFF`) & Slate-50 (`#F8FAFC`)

---

## 🚀 Quick Start Guide

### 1. Install Dependencies

In the root directory or inside both folders:

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Start the Applications

You can run both concurrently or in separate terminal tabs:

#### **Frontend (React + Vite):**
```bash
cd frontend
npm run dev
# Running on http://localhost:5173
```

#### **Backend (Next.js API Engine):**
```bash
cd backend
npm run dev
# Running on http://localhost:5000
```

---

## 📦 NoSQL Database (MongoDB / Mongoose) Schemas

* **`EventInquiry`**: Stores organizer requirements, participant headcount, selected modules, and contact details.
* **`ParticipantAttendance`**: Real-time logging of scanned QR passes, check-in latency (e.g. 0.65s), and kit distribution.
* **`DeliverableProduct`**: Tracks hackathon repositories through code auditing, containerization, and investor matchmaking.
* **`CodingSubmission`**: Evaluates submitted algorithms against hidden boundary test cases with AST plagiarism verification.
