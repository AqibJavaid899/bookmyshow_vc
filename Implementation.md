# Implementation Plan - Ticketing Application

## Goal Description
Build a production-ready ticketing application using Next.js, Clerk, and Postgres (via Prisma). The app will allow organizers to create events and customers to book tickets.

## User Review Required
> [!IMPORTANT]
> - **Environment Variables**: I will need your Clerk Publishable Key, Secret Key, and Database Connection String (Postgres). I will create a `.env` file for you to fill in.
> - **Database**: I will set up Prisma with a default PostgreSQL schema.

## Proposed Changes

### Project Initialization
#### [NEW] [package.json](file:///c:/Users/Hp/Music/antigravity/ticketing_app/package.json)
- Initialize Next.js 14+ (App Router), TypeScript, Tailwind CSS.
- Add dependencies: `@clerk/nextjs`, `@prisma/client`, `prisma`, `joi`, `lucide-react`, `clsx`, `tailwind-merge`.

### Database
#### [NEW] [schema.prisma](file:///c:/Users/Hp/Music/antigravity/ticketing_app/prisma/schema.prisma)
- Define models: `User`, `Event`, `TicketTier`, `Booking`.

### Authentication
#### [NEW] [middleware.ts](file:///c:/Users/Hp/Music/antigravity/ticketing_app/middleware.ts)
- Configure Clerk middleware for route protection.

### Components
#### [NEW] [components](file:///c:/Users/Hp/Music/antigravity/ticketing_app/components)
- `Navbar.tsx`: Navigation with auth state.
- `EventCard.tsx`: Display event summary.
- `ui/`: Reusable UI components (Button, Input, Card, etc.).

### Pages (App Router)
#### [NEW] [app](file:///c:/Users/Hp/Music/antigravity/ticketing_app/app)
- `page.tsx`: Redirect to `/bookings` or landing.
- `layout.tsx`: Root layout with ClerkProvider and Navbar.
- `(auth)/login/[[...sign-in]]/page.tsx`: Clerk custom sign-in page.
- `(root)/bookings/page.tsx`: Public event listing.
- `(root)/bookings/[id]/page.tsx`: Event details & booking flow.
- `(secure)/create-event/page.tsx`: Organizer event creation form.
- `(secure)/profile/page.tsx`: User bookings dashboard.

### API Routes
#### [NEW] [app/api](file:///c:/Users/Hp/Music/antigravity/ticketing_app/app/api)
- `events/route.ts`: GET (list), POST (create).
- `bookings/create/route.ts`: POST (book ticket).
- `bookings/user/route.ts`: GET (user history).

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure type safety and build correctness.
- Run `npx prisma generate` to verify schema validity.

### Manual Verification
- **Startup**: Run `npm run dev` and verify localhost:3000 loads.
- **Auth**:
  - Sign up as a user (check Clerk dashboard if possible or verify session).
- **Flows**:
  1. **Organizer**: Navigate to `/create-event`, submit form, verify redirection/success message.
  2. **Customer**: Browse `/bookings`, click an event, complete booking flow. (Will need to mock DB or have actual DB connection).
  3. **Profile**: Check if bookings appear in `/profile`.
