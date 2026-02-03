# Ticketing Application Tasks

- [/] **Project Initialization**
  - [ ] Initialize Next.js App (TypeScript, Tailwind, App Router)
  - [ ] Install Dependencies (Clerk, Prisma, Joi, Lucide React, etc.)
  - [ ] Setup Environment Variables (.env)

- [ ] **Database & Backend Setup**
  - [ ] Initialize Prisma Schema (User, Event, Ticket, Booking)
  - [ ] Create Database Client Utility
  - [ ] Setup API Route Handlers Structure

- [ ] **Core Components & Layout**
  - [ ] Create Main Layout (Navbar, Footer)
  - [ ] Implement UI Components (Button, Input, Card, Modal - using Shadcn/ui or custom)
  - [ ] Setup Global Styles & Theme

- [ ] **Feature: Authentication**
  - [ ] Implement `/login` page with Clerk
  - [ ] Handle User Roles (Metadata sync)

- [ ] **Feature: Event Management (Organizer)**
  - [ ] Create `/create-event` page
  - [ ] Implement Event Creation Form (Validation with Joi)
  - [ ] API: `POST /api/events/create`

- [ ] **Feature: Event Discovery (Public)**
  - [ ] Create `/bookings` (Event Explorer) page
  - [ ] Implement Event Cards & Filters
  - [ ] API: `GET /api/events`

- [ ] **Feature: Booking System**
  - [ ] Create Event Detail Page (Dynamic Route)
  - [ ] Implement Booking Flow (Date -> Tier -> User Info)
  - [ ] API: `POST /api/bookings/create`

- [ ] **Feature: User Profile**
  - [ ] Create `/profile` page
  - [ ] Implement Booking History (Current/Past)
  - [ ] API: `GET /api/bookings/user`

- [ ] **Verification & Polish**
  - [ ] Verify all flows (Organizer Create -> Public Book -> Customer View)
  - [ ] UI/UX Polish
  - [ ] Walkthrough Creation
