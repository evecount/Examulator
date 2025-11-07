
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, BrainCircuit } from 'lucide-react';
import { useUser } from '@/firebase';

export default function Header() {
  const { user, loading } = useUser();

  return (
    <header className="bg-gray-900 text-gray-200 shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="flex items-center gap-2 text-white">
                <BrainCircuit className="h-7 w-7" />
                <span className="font-headline text-xl font-bold">EXAMULATOR</span>
            </Link>
            <Link href="/cfmas" className="text-gray-300 hover:text-white transition-colors">CFMAS Exams</Link>
            <Link href="/learn" className="text-gray-300 hover:text-white transition-colors">Why Learning is Hard</Link>
            <Link href="/methodology" className="text-gray-300 hover:text-white transition-colors">Our Method</Link>
            <Link href="/for-parents" className="text-gray-300 hover:text-white transition-colors">For Parents</Link>
          </nav>
          <div>
            {loading ? (
              <Button variant="outline" size="icon" disabled className="bg-gray-800 border-gray-700">
                <User className="h-5 w-5" />
              </Button>
            ) : user && !user.isAnonymous ? (
              <Link href="/profile" passHref>
                <Button variant="outline" size="icon" className="bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700 hover:text-white">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" passHref>
                  <Button variant="ghost" className="text-gray-300 hover:bg-gray-700 hover:text-white">Login</Button>
                </Link>
                <Link href="/join" passHref>
                  <Button variant="secondary" className="bg-blue-500 hover:bg-blue-600 text-white">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
