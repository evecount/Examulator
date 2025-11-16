
import Link from 'next/link';
import { BrainCircuit, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const footerLinks = {
    "Exams & Learning": [
        { href: '/cfmas', text: 'CFMAS Exam Hub' },
        { href: '/learn', text: 'Why Learning is Hard' },
        { href: '/methodology', text: 'Our Method' },
    ],
    "Company": [
        { href: '/for-parents', text: 'For Parents' },
        { href: '/partner', text: 'For Institutions' },
        { href: '/research', text: 'Our Research' },
        { href: '/whitepaper', text: 'Manifesto' },
        { href: '/empirical-inputs', text: 'Empirical Inputs' },
        { href: '/plm-profile', text: 'PLP Profile' },
        { href: '/mandate', text: 'Agentic Mandate' },
    ],
    "Free Resources": [
        { href: '/diagnostic/assessment', text: 'AI Diagnostic' },
        { href: '/res5-numerics', text: 'RES5 Numerics List' },
        { href: '/flashcards', text: 'Free Flashcards' },
        { href: '/cpf', text: 'CPF Reference Guide' },
        { href: '/ratios', text: 'Financial Ratios' },
    ],
    "Account & Legal": [
        { href: '/profile', text: 'My Profile' },
        { href: '/join', text: 'Join' },
        { href: 'https://www.linkedin.com/company/examulator/', text: 'Contact Us (LinkedIn)' },
    ]
}

export default function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 py-12">
                <div className="border-b border-gray-700 pb-8 mb-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                        <div className='text-center sm:text-left'>
                            <Link href="/" className="flex items-center justify-center sm:justify-start gap-2 text-white">
                                <BrainCircuit className="h-7 w-7" />
                                <span className="font-headline text-xl font-bold">EXAMULATOR</span>
                            </Link>
                            <p className="mt-2 text-sm text-gray-400">
                                A bespoke ML engine for human learning.
                            </p>
                        </div>
                        <Link href="/pitchdeck">
                            <Button variant="outline" className="bg-transparent border-gray-600 text-white hover:bg-gray-800 hover:text-white">
                                <BookOpen className="mr-2 h-4 w-4" />
                                View Pitch Deck for Institutions
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h3 className="font-headline text-base font-semibold text-white tracking-wider uppercase">{title}</h3>
                            <ul className="mt-4 space-y-3">
                                {links.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors duration-200">
                                            {link.text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} A property of Eve Count Pte Ltd. All rights reserved.</p>
                     <p className="mt-2">
                        <Link href="https://www.evecount.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            www.evecount.com
                        </Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}
