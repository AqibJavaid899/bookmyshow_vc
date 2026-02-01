"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useUser } from "@clerk/nextjs";

interface TicketTier {
    id: string;
    name: string;
    price: number;
    capacity: number;
}

export function BookingForm({ eventId, tiers }: { eventId: string, tiers: TicketTier[] }) {
    const { user, isLoaded } = useUser();
    const [selectedTier, setSelectedTier] = useState<string>(tiers[0]?.id || "");
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleBook = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/bookings/create", {
                method: "POST",
                body: JSON.stringify({
                    eventId,
                    tierId: selectedTier,
                    quantity,
                    name: user?.fullName || "Guest",
                    email: user?.primaryEmailAddress?.emailAddress || "guest@example.com"
                })
            });
            if (res.ok) {
                alert("Booking successful! Check your email.");
            } else {
                const data = await res.json();
                alert("Booking failed: " + data.error);
            }
        } catch (e) {
            alert("Error booking");
        } finally {
            setLoading(false);
        }
    };

    if (!isLoaded) return <div>Loading...</div>;

    const currentTier = tiers.find(t => t.id === selectedTier);

    return (
        <div className="space-y-4 border p-4 rounded-lg bg-gray-50 shadow-sm">
            <h3 className="font-bold text-lg">Book Tickets</h3>

            <div>
                <label className="block text-sm font-medium mb-1">Select Tier</label>
                <select
                    className="w-full border rounded-md p-2 bg-white"
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value)}
                >
                    {tiers.map(t => (
                        <option key={t.id} value={t.id}>
                            {t.name} - ${t.price}
                        </option>
                    ))}
                </select>
                {currentTier && (
                    <p className="text-xs text-gray-500 mt-1">Available: {currentTier.capacity}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <Input
                    type="number"
                    min={1}
                    max={10}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                />
                <p className="text-sm font-semibold mt-2 text-right">
                    Total: ${currentTier ? currentTier.price * quantity : 0}
                </p>
            </div>

            <Button onClick={handleBook} disabled={loading} className="w-full">
                {loading ? "Processing..." : "Confirm Booking"}
            </Button>

            <p className="text-xs text-gray-500 text-center">
                {user ? `Booking as ${user.fullName}` : "Booking as Guest"}
            </p>
        </div>
    );
}
