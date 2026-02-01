import { EventCard } from "@/components/EventCard";

export default async function BookingsPage() {
    // Mock data for initial view
    const events = [
        {
            id: "1",
            name: "Summer Music Festival",
            description: "A three-day festival featuring top artists from around the world. Experience the magic of live music under the stars.",
            location: "Central Park, NY",
            startDate: new Date('2024-07-15'),
            imageUrl: "https://images.unsplash.com/photo-1459749411177-229353b4800e?w=800&q=80",
            minPrice: 150
        },
        {
            id: "2",
            name: "Rock Concert: The Band",
            description: "Join us for an electrifying night of rock and roll legends.",
            location: "Madison Square Garden, NY",
            startDate: new Date('2024-08-20'),
            imageUrl: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80",
            minPrice: 85
        }
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Upcoming Events</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                    <EventCard
                        key={event.id}
                        id={event.id}
                        name={event.name}
                        description={event.description}
                        location={event.location}
                        date={event.startDate}
                        minPrice={event.minPrice}
                        imageUrl={event.imageUrl}
                    />
                ))}
            </div>
        </div>
    );
}
