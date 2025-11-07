
import Link from 'next/link';
import { BrainCircuit, BookOpen } from 'lucide-react';
import { Button } from './ui/button';

const footerLinks = {
    "Exams & Learning": [
        { href: '/exam/res5', text: 'RES5 Exam Hub' },
        { href: '/exam/m9a', text: 'M9A Exam Hub' },
        { href: '/exam/m9', text: 'M9 Exam Hub' },
        { href: '/exam/hi', text: 'HI Exam Hub' },
        { href: '/learn', text: 'Why Learning is Hard' },
        { href: '/methodology', text: 'The EXAMULATOR Method' },
    ],
    "Company": [
        { href: '/for-parents', text: 'For Parents' },
        { href: '/pitchdeck', text: 'For Institutions' },
        { href: 'https://www.linkedin.com/company/examulator/', text: 'Contact Us (LinkedIn)' },
        { href: '/research', text: 'Our Research' },
        { href: '/whitepaper', text: 'Manifesto' },
    ],
    "Free Resources": [
        { href: '/diagnostic', text: 'AI Diagnostic' },
        { href: '/survey', text: '3-Min Survey' },
        { href: '/res5-numerics', text: 'RES5 Numerics List' },
        { href: '/flashcards', text: 'Free Flashcards' },
        { href: '/cpf', text: 'CPF Reference Guide' },
        { href: '/ratios', text: 'Financial Ratios' },
    ],
    "Account": [
        { href: '/login', text: 'Login' },
        { href: '/join', text: 'Sign Up / Join' },
        { href: '/profile', text: 'My Profile' },
    ]
}

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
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
                    <p>&copy; {new Date().getFullYear()} The EXAMULATOR. All rights reserved.</p>
                    <p className="mt-2">An AI Architecture Project.</p>
                </div>
            </div>
        </footer>
    );
}
