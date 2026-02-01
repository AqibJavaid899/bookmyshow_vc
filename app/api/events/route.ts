import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import Joi from "joi";

// Validation schema for creating an event
const createEventSchema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    imageUrl: Joi.string().uri().allow(''),
    startDate: Joi.date().iso().required(),
    endDate: Joi.date().iso().allow(null),
    tiers: Joi.array().items(
        Joi.object({
            name: Joi.string().required(),
            price: Joi.number().min(0).required(),
            capacity: Joi.number().min(1).required()
        })
    ).min(1).required()
});

export async function GET() {
    try {
        const events = await prisma.event.findMany({
            include: {
                tiers: true,
            },
            orderBy: {
                startDate: 'asc',
            }
        });
        return NextResponse.json(events);
    } catch (error) {
        console.error("Failed to fetch events:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const { userId } = auth();
        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // specific role check can be added here if synced to metadata

        const body = await req.json();
        const { error, value } = createEventSchema.validate(body);

        if (error) {
            return NextResponse.json({ error: error.details[0].message }, { status: 400 });
        }

        // Ensure user exists in DB (sync if needed)
        let user = await prisma.user.findUnique({ where: { clerkId: userId } });
        if (!user) {
            // Fallback sync if webhook didn't catch it
            // Note: Ideally valid email is needed, here we use placeholder or fetch from Clerk API
            // For now, assuming user creation via webhook, or create simplest entry
            // We really should have webhooks set up, but for this MVP we might checking existence
            return NextResponse.json({ error: "User not found in database. Please contact support." }, { status: 400 });
        }

        const event = await prisma.event.create({
            data: {
                name: value.name,
                description: value.description,
                location: value.location,
                imageUrl: value.imageUrl,
                startDate: new Date(value.startDate),
                endDate: value.endDate ? new Date(value.endDate) : null,
                organizerId: user.id,
                tiers: {
                    create: value.tiers
                }
            }
        });

        return NextResponse.json(event, { status: 201 });
    } catch (error) {
        console.error("Failed to create event:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
