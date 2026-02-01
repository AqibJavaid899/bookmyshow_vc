import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Calendar, MapPin } from 'lucide-react';

interface EventCardProps {
    id: string;
    name: string;
    description: string;
    location: string;
    date: Date;
    minPrice: number;
    imageUrl?: string;
}

export function EventCard({ id, name, description, location, date, minPrice, imageUrl }: EventCardProps) {
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
            {imageUrl && (
                <div className="w-full h-48 bg-gray-200 relative shrink-0">
                    <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
                </div>
            )}
            <CardHeader>
                <CardTitle className="line-clamp-1">{name}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(date).toLocaleDateString()}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    {location}
                </p>
                <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center border-t bg-gray-50 p-4 mt-auto">
                <div>
                    <span className="text-xs text-muted-foreground">From</span>
                    <p className="font-bold text-lg">${minPrice}</p>
                </div>
                <Button asChild>
                    <Link href={`/bookings/${id}`}>Book Now</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
