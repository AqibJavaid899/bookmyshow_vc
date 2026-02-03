import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
import { Calendar, MapPin } from "lucide-react";

export default async function EventDetailPage({ params }: { params: { id: string } }) {
    const paramsData = await params;

    const event = await prisma.event.findUnique({
        where: { id: paramsData.id },
        include: { tiers: true }
    });
    if (!event) {
        return notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <div className="relative h-64 w-full bg-gray-200 rounded-lg overflow-hidden mb-6">
                        {event.imageUrl && <img src={event.imageUrl} alt={event.name} className="object-cover w-full h-full" />}
                    </div>
                    <h1 className="text-4xl font-bold mb-4">{event.name}</h1>

                    <div className="flex flex-col gap-2 mb-6 text-gray-600">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>{new Date(event.startDate).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5" />
                            <span>{event.location}</span>
                        </div>
                    </div>

                    <div className="prose max-w-none">
                        <h3 className="text-xl font-semibold mb-2">About the Event</h3>
                        <p>{event.description}</p>
                    </div>
                </div>

                <div>
                    <div className="sticky top-24">
                        <BookingForm eventId={event.id} tiers={event.tiers} />
                    </div>
                </div>
            </div>
        </div>
    );
}
