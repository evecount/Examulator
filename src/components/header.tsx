
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, BrainCircuit, Search, Menu } from 'lucide-react';
import { useUser } from '@/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from './ui/separator';

const mainNavLinks = [
  { href: '/methodology', text: 'Our Method' },
  { href: '/learn', text: 'Why Learning is Hard' },
  { href: '/for-parents', text: 'For Parents' },
  { href: '/partner', text: 'For Institutions' },
];

const utilityNavLinks = [
    { href: 'https://www.linkedin.com/company/examulator/', text: 'Contact Us' },
];


export default function Header() {
  const { user, loading } = useUser();

  return (
    <header className="bg-card text-card-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Utility Bar */}
        <div className="flex justify-end items-center text-xs text-muted-foreground">
            {utilityNavLinks.map(link => (
                 <Link key={link.href} href={link.href} className="hover:text-primary transition-colors px-3 py-1">
                    {link.text}
                 </Link>
            ))}

            <Separator orientation="vertical" className="h-4 mx-2" />

             {loading ? (
                <div className="h-6 w-16 bg-muted rounded-md animate-pulse" />
            ) : user && !user.isAnonymous ? (
              <Link href="/profile" passHref>
                <Button variant="ghost" size="sm" className="text-xs h-7">
                  <User className="mr-1.5 h-4 w-4" />
                  My Profile
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-1">
                <Link href="/login" passHref>
                  <Button variant="ghost" size="sm" className="text-xs h-7">Login</Button>
                </Link>
                 <Separator orientation="vertical" className="h-4" />
                <Link href="/join" passHref>
                  <Button variant="ghost" size="sm" className="text-xs h-7">Sign Up</Button>
                </Link>
              </div>
            )}
             <Separator orientation="vertical" className="h-4 mx-2" />
             <Button variant="ghost" size="sm" className="text-xs h-7">
                <Search className="mr-1.5 h-4 w-4" />
                Search
             </Button>
        </div>

        <Separator />

        {/* Bottom Main Nav */}
        <div className="flex justify-between items-center py-2">
          <Link href="/" className="flex items-center gap-2 text-foreground">
              <BrainCircuit className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold tracking-tight">EXAMULATOR</span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
             {mainNavLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-muted text-sm font-medium">
                {link.text}
              </Link>
            ))}
          </nav>

           {/* Mobile Nav */}
          <div className="md:hidden">
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                 {mainNavLinks.map((link) => (
                    <DropdownMenuItem key={link.href} asChild>
                        <Link href={link.href}>{link.text}</Link>
                    </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

        </div>
      </div>
    </header>
  );
}
