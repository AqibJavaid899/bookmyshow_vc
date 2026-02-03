# 🎫 Ticketing Application - Project Blueprint

> A concert and festival ticket booking platform inspired by BookMyShow

---

## 📋 Project Overview

**Goal:** Build a production-ready ticketing application that allows event organizers to create events and customers to browse and book tickets efficiently.

**Key Principles:**
- Simple event creation for organizers
- Fast booking for customers (name + email only)
- Clear visibility of bookings
- Clean, mobile-first UI

---

## 🛠 Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Framework** | Next.js (App Router) | 16.x |
| **Language** | TypeScript | 5.x |
| **Styling** | Tailwind CSS | 4.x |
| **Authentication** | Clerk | 6.x |
| **Database** | PostgreSQL | - |
| **ORM** | Prisma | 6.x |
| **Validation** | Joi | 18.x |
| **Icons** | Lucide React | 0.5x |
| **Utilities** | clsx, tailwind-merge | - |

---

## 👥 User Roles

| Role | Description | Capabilities |
|------|-------------|--------------|
| **Customer** | Regular user | Browse events, book tickets, view booking history |
| **Organizer** | Event creator | All customer capabilities + create/manage events |

---

## 🗂 Project Structure

```
ticketing_app/
├── app/
│   ├── (auth)/              # Auth routes (public)
│   │   └── login/           # Clerk sign-in
│   ├── (root)/              # Public routes
│   │   └── bookings/        # Event listing & details
│   │       └── [id]/        # Event detail + booking
│   ├── (secure)/            # Protected routes
│   │   ├── create-event/    # Organizer: create event
│   │   └── profile/         # User dashboard
│   └── api/                 # API endpoints
│       ├── events/          # GET (list), POST (create)
│       └── bookings/
│           ├── create/      # POST (book ticket)
│           └── user/        # GET (user history)
├── components/              # Reusable components
│   ├── ui/                  # Base UI (Button, Card, etc.)
│   ├── Navbar.tsx
│   └── EventCard.tsx
├── lib/                     # Utilities
│   ├── db.ts                # Prisma client
│   └── utils.ts             # Helper functions
├── prisma/
│   ├── schema.prisma        # Data models
│   └── seed.ts              # Sample data
└── public/                  # Static assets
```

---

## 🔗 Routes

### Pages

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Redirects to `/bookings` |
| `/login` | Public | Clerk authentication |
| `/bookings` | Public | Event explorer/listing |
| `/bookings/[id]` | Public | Event details & booking form |
| `/create-event` | Protected (Organizer) | Event creation form |
| `/profile` | Protected | User's booking history |

### API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/events` | No | List all events with tiers |
| `POST` | `/api/events` | Yes | Create new event |
| `POST` | `/api/bookings/create` | Optional | Book tickets (guest or auth) |
| `GET` | `/api/bookings/user` | Yes | Get user's booking history |

---

## 💾 Database Models

| Model | Description |
|-------|-------------|
| `User` | Users with Clerk integration, role (Customer/Organizer) |
| `Event` | Events with name, location, dates, organizer relation |
| `TicketTier` | Pricing tiers per event (VIP, General, etc.) |
| `Booking` | User bookings with status tracking |

See [DATABASE_DIAGRAM.md](./DATABASE_DIAGRAM.md) for the full ER diagram.

---

## 🔐 Authentication Strategy

**Provider:** Clerk

**Implementation:**
- Middleware protects `/create-event` and `/profile` routes
- API routes use `auth()` from `@clerk/nextjs/server`
- Guest booking supported (creates temporary user record)
- User sync via Clerk ID in database

---

## 📦 Booking Flow

```mermaid
flowchart LR
    A[Browse Events] --> B[Select Event]
    B --> C[Choose Tier]
    C --> D[Enter Name + Email]
    D --> E{Authenticated?}
    E -->|Yes| F[Use existing user]
    E -->|No| G[Create/find by email]
    F --> H[Check Capacity]
    G --> H
    H -->|Available| I[Create Booking]
    H -->|Sold Out| J[Show Error]
    I --> K[Confirmation]
```

---

## 🧪 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Database commands
npx prisma generate      # Generate client
npx prisma db push       # Push schema changes
npx prisma db seed       # Seed sample data
npx prisma studio        # Open database GUI
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `api-spec.yaml` | API specification for Swagger (OpenAPI 3.0) |
| `DATABASE_DIAGRAM.md` | Database ER diagram |
| `Implementation.md` | Implementation plan |
| `Tasks.md` | Task checklist |
| `.env` | Environment variables |

---

## 🔧 Environment Variables

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/login

# Database
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...
```

---

## 📝 Changelog

| Date | Changes |
|------|---------|
| 2026-02-03 | Added OpenAPI spec, database diagram, GEMINI.md |
| 2026-02-01 | Initial project setup with core features |

---

## 🚀 Next Steps

- [ ] Add confirmation email notifications
- [ ] Implement event search and filters
- [ ] Add organizer dashboard
- [ ] Payment integration
- [ ] Ticket QR codes
