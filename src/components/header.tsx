
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, BrainCircuit } from 'lucide-react';
import { useUser } from '@/firebase';

export default function Header() {
  const { user, loading } = useUser();

  return (
    <header className="bg-card text-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="flex items-center gap-2 text-foreground">
                <BrainCircuit className="h-7 w-7 text-primary" />
                <span className="font-headline text-xl font-bold">EXAMULATOR</span>
            </Link>
            <Link href="/learn" className="text-muted-foreground hover:text-primary transition-colors">Why Learning is Hard</Link>
            <Link href="/methodology" className="text-muted-foreground hover:text-primary transition-colors">Our Method</Link>
            <Link href="/for-parents" className="text-muted-foreground hover:text-primary transition-colors">For Parents</Link>
          </nav>
          <div>
            {loading ? (
              <Button variant="outline" size="icon" disabled>
                <User className="h-5 w-5" />
              </Button>
            ) : user && !user.isAnonymous ? (
              <Link href="/profile" passHref>
                <Button variant="outline" size="icon">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" passHref>
                  <Button variant="ghost" className="text-muted-foreground hover:text-primary">Login</Button>
                </Link>
                <Link href="/join" passHref>
                  <Button variant="default">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
