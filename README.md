# IBKDMS — Ifa Bula Kebele Data Management System

A modern, role-based government data management frontend built with React + Vite + Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

---

## Demo Credentials

| Role     | Email                        | Password    |
|----------|------------------------------|-------------|
| Admin    | admin@ibkdms.gov.et          | admin123    |
| Clerk    | clerk@ibkdms.gov.et          | clerk123    |
| Resident | resident@ibkdms.gov.et       | resident123 |

---

## Project Structure

```
src/
├── components/
│   ├── Modal.jsx           # Reusable modal
│   ├── Navbar.jsx          # Top navbar with dark mode toggle
│   ├── ProtectedRoute.jsx  # Auth + role guard
│   ├── Sidebar.jsx         # Role-based sidebar navigation
│   ├── StatCard.jsx        # Dashboard stat cards
│   └── Table.jsx           # Searchable, paginated table
│
├── context/
│   ├── AuthContext.jsx     # Auth state + mock login
│   ├── DataContext.jsx     # App data (residents, requests, etc.)
│   └── ThemeContext.jsx    # Dark/light mode
│
├── data/
│   └── mockData.js         # Seed data
│
├── layouts/
│   └── DashboardLayout.jsx # Sidebar + Navbar shell
│
├── pages/
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminUsers.jsx
│   │   ├── AdminRequests.jsx
│   │   └── AdminApprovals.jsx
│   ├── clerk/
│   │   ├── ClerkDashboard.jsx
│   │   ├── ClerkRegisterResident.jsx
│   │   ├── ClerkRequests.jsx
│   │   └── ClerkVitalEvents.jsx
│   ├── public/
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── resident/
│   │   ├── ResidentDashboard.jsx
│   │   ├── ResidentRequest.jsx
│   │   └── ResidentStatus.jsx
│   └── shared/
│       └── ResidentsPage.jsx  # Used by both admin & clerk
│
├── App.jsx
├── main.jsx
└── index.css
```

## Features

- ✅ Role-based routing (Admin / Clerk / Resident)
- ✅ Protected routes with localStorage auth persistence
- ✅ Dark / Light mode (persisted in localStorage)
- ✅ Responsive sidebar + navbar layout
- ✅ Searchable + paginated data tables
- ✅ Modals for all CRUD operations
- ✅ Certificate request workflow (submit → review → approve/reject)
- ✅ Vital events (birth/death recording)
- ✅ Download certificate UI (ready for backend PDF integration)
- ✅ Ethiopian context: Kebele, House No., Amharic-friendly field names

## Tech Stack

- React 18 + Vite
- React Router v6
- Tailwind CSS v3 (dark mode via `class`)
- Context API (no Redux needed)
- Lucide React icons
- Google Fonts: Outfit + Sora
