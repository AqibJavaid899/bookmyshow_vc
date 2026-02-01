import Link from 'next/link';
import { UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/nextjs';
import { Button } from './ui/button';
import { Ticket } from 'lucide-react';

export function Navbar() {
    return (
        <nav className="border-b bg-white/75 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
                    <Ticket className="w-6 h-6" />
                    <span>TicketMaster</span>
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/bookings" className="text-sm font-medium hover:text-primary transition-colors">
                        Browse Events
                    </Link>

                    <SignedIn>
                        <Link href="/create-event" className="text-sm font-medium hover:text-primary transition-colors">
                            Organize
                        </Link>
                        <Link href="/profile" className="text-sm font-medium hover:text-primary transition-colors">
                            My Bookings
                        </Link>
                        <div className="ml-2">
                            <UserButton afterSignOutUrl="/" />
                        </div>
                    </SignedIn>

                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button variant="default" size="sm">Sign In</Button>
                        </SignInButton>
                    </SignedOut>
                </div>
            </div>
        </nav>
    );
}
