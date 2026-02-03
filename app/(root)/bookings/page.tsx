import { EventCard } from "@/components/EventCard";
import prisma from "@/lib/db";

export default async function BookingsPage() {
    // Fetch events from database with their tiers
    const events = await prisma.event.findMany({
        include: {
            tiers: true,
        },
        orderBy: {
            startDate: 'asc',
        },
    });
    console.log("Events data is: ", events)

    // Transform events to include minPrice from tiers
    const eventsWithMinPrice = events.map((event) => ({
        id: event.id,
        name: event.name,
        description: event.description,
        location: event.location,
        startDate: event.startDate,
        imageUrl: event.imageUrl,
        minPrice: event.tiers.length > 0
            ? Math.min(...event.tiers.map((tier) => tier.price))
            : 0,
    }));

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Upcoming Events</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {eventsWithMinPrice.map((event) => (
                    <EventCard
                        key={event.id}
                        id={event.id}
                        name={event.name}
                        description={event.description}
                        location={event.location}
                        date={event.startDate}
                        minPrice={event.minPrice}
                        imageUrl={event.imageUrl || undefined}
                    />
                ))}
            </div>
        </div>
    );
}
