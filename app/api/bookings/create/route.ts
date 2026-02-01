import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import Joi from "joi";

const createBookingSchema = Joi.object({
    eventId: Joi.string().required(),
    tierId: Joi.string().required(),
    quantity: Joi.number().min(1).default(1),
    name: Joi.string().required(),
    email: Joi.string().email().required()
});

export async function POST(req: NextRequest) {
    try {
        const { userId } = auth();

        const body = await req.json();
        const { error, value } = createBookingSchema.validate(body);

        if (error) {
            return NextResponse.json({ error: error.details[0].message }, { status: 400 });
        }

        // Transaction to ensure capacity
        const booking = await prisma.$transaction(async (tx) => {
            const tier = await tx.ticketTier.findUnique({
                where: { id: value.tierId },
                include: { event: true }
            });

            if (!tier) throw new Error("Tier not found");
            if (tier.eventId !== value.eventId) throw new Error("Invalid tier for event");

            // Check capacity
            const soldCount = await tx.booking.count({
                where: { tierId: value.tierId, status: 'CONFIRMED' }
            });

            if (soldCount + value.quantity > tier.capacity) {
                throw new Error("Sold out");
            }

            // Handle User (Guest or Authenticated)
            let targetUserDbId: string;

            if (userId) {
                const user = await tx.user.findUnique({ where: { clerkId: userId } });
                if (!user) {
                    // Auto-create if missing (should be handled by webhook ideally)
                    const newUser = await tx.user.create({
                        data: {
                            clerkId: userId,
                            email: value.email, // fallback
                            name: value.name
                        }
                    });
                    targetUserDbId = newUser.id;
                } else {
                    targetUserDbId = user.id;
                }
            } else {
                // Guest flow
                let user = await tx.user.findUnique({ where: { email: value.email } });
                if (!user) {
                    user = await tx.user.create({
                        data: {
                            email: value.email,
                            name: value.name,
                            clerkId: `guest_${Date.now()}_${Math.random()}`,
                            role: 'CUSTOMER'
                        }
                    });
                }
                targetUserDbId = user.id;
            }

            return await tx.booking.create({
                data: {
                    userId: targetUserDbId,
                    eventId: value.eventId,
                    tierId: value.tierId,
                    quantity: value.quantity,
                    totalPrice: tier.price * value.quantity,
                    status: 'CONFIRMED'
                }
            });
        });

        return NextResponse.json(booking, { status: 201 });

    } catch (error: any) {
        console.error("Booking error:", error);
        return NextResponse.json({ error: error.message || "Booking failed" }, { status: 400 });
    }
}
