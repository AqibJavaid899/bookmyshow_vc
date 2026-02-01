import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // Create a sample organizer user
    const organizer = await prisma.user.upsert({
        where: { clerkId: 'sample-organizer-clerk-id' },
        update: {},
        create: {
            clerkId: 'sample-organizer-clerk-id',
            email: 'organizer@example.com',
            name: 'Event Organizer',
            role: 'ORGANIZER',
        },
    });

    console.log('Created organizer:', organizer.name);

    // Create sample events
    const events = [
        {
            name: 'Summer Music Festival 2026',
            description: 'An amazing outdoor music festival featuring top artists from around the world. Enjoy three days of non-stop music, food, and fun!',
            location: 'Central Park, New York',
            imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800',
            startDate: new Date('2026-07-15T18:00:00'),
            endDate: new Date('2026-07-17T23:00:00'),
            tiers: [
                { name: 'General Admission', price: 99.99, capacity: 1000 },
                { name: 'VIP', price: 249.99, capacity: 200 },
                { name: 'Backstage Pass', price: 499.99, capacity: 50 },
            ],
        },
        {
            name: 'Tech Conference 2026',
            description: 'Join industry leaders for the biggest tech conference of the year. Workshops, keynotes, and networking opportunities await.',
            location: 'Convention Center, San Francisco',
            imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
            startDate: new Date('2026-09-20T09:00:00'),
            endDate: new Date('2026-09-22T18:00:00'),
            tiers: [
                { name: 'Standard', price: 199.99, capacity: 500 },
                { name: 'Premium', price: 399.99, capacity: 150 },
            ],
        },
        {
            name: 'Jazz Night Live',
            description: 'An intimate evening of smooth jazz with acclaimed musicians in a beautiful venue.',
            location: 'Blue Note Jazz Club, Chicago',
            imageUrl: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800',
            startDate: new Date('2026-03-15T20:00:00'),
            tiers: [
                { name: 'Floor Seating', price: 75.00, capacity: 100 },
                { name: 'Balcony', price: 50.00, capacity: 80 },
            ],
        },
        {
            name: 'Comedy Night Extravaganza',
            description: 'Laugh until your sides hurt with the funniest comedians from around the country!',
            location: 'Laugh Factory, Los Angeles',
            imageUrl: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800',
            startDate: new Date('2026-04-10T19:30:00'),
            tiers: [
                { name: 'General', price: 35.00, capacity: 200 },
                { name: 'Front Row', price: 65.00, capacity: 30 },
            ],
        },
    ];

    for (const eventData of events) {
        const { tiers, ...eventInfo } = eventData;

        const event = await prisma.event.create({
            data: {
                ...eventInfo,
                organizerId: organizer.id,
                tiers: {
                    create: tiers,
                },
            },
            include: { tiers: true },
        });

        console.log(`Created event: ${event.name} with ${event.tiers.length} tiers`);
    }

    console.log('Seeding completed!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
