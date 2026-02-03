# Database Relationship Diagram

## Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ EVENT : organizes
    USER ||--o{ BOOKING : makes
    EVENT ||--o{ TICKET_TIER : has
    EVENT ||--o{ BOOKING : receives
    TICKET_TIER ||--o{ BOOKING : "used in"

    USER {
        string id PK "CUID"
        string clerkId UK "Clerk user ID"
        string email UK
        string name "nullable"
        enum role "CUSTOMER | ORGANIZER"
        datetime createdAt
        datetime updatedAt
    }

    EVENT {
        string id PK "CUID"
        string name
        string description
        string location
        string imageUrl "nullable"
        datetime startDate
        datetime endDate "nullable"
        string organizerId FK "-> User.id"
        datetime createdAt
        datetime updatedAt
    }

    TICKET_TIER {
        string id PK "CUID"
        string name "e.g. VIP, General"
        float price
        int capacity
        string eventId FK "-> Event.id"
    }

    BOOKING {
        string id PK "CUID"
        string userId FK "-> User.id"
        string eventId FK "-> Event.id"
        string tierId FK "-> TicketTier.id"
        int quantity "default: 1"
        float totalPrice
        enum status "PENDING | CONFIRMED | CANCELLED"
        datetime createdAt
    }
```

## Relationships Summary

| From | To | Relationship | Description |
|------|-----|--------------|-------------|
| `User` | `Event` | One-to-Many | An organizer can create multiple events |
| `User` | `Booking` | One-to-Many | A user can make multiple bookings |
| `Event` | `TicketTier` | One-to-Many | An event has multiple ticket tiers |
| `Event` | `Booking` | One-to-Many | An event receives multiple bookings |
| `TicketTier` | `Booking` | One-to-Many | A tier is used in multiple bookings |

## Indexes

| Table | Field | Type |
|-------|-------|------|
| User | `clerkId` | Unique |
| User | `email` | Unique |

## Enums

### UserRole
- `CUSTOMER` - Regular user who books tickets
- `ORGANIZER` - User who can create and manage events

### BookingStatus
- `PENDING` - Booking initiated but not confirmed
- `CONFIRMED` - Booking is confirmed (default)
- `CANCELLED` - Booking has been cancelled
