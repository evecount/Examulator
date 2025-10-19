
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Home, Percent } from 'lucide-react';
import Link from 'next/link';

const personalFinanceRatios = [
    {
        title: '1. Liquidity Ratio (Emergency Fund Health)',
        purpose: 'Measures the client\'s ability to cover short-term expenses if their income suddenly stops (e.g., job loss). It\'s a key gauge of emergency fund adequacy.',
        formula: 'Liquid Assets / Monthly Expenses',
        terms: [
            { term: 'Liquid Assets', description: 'Cash, bank accounts, money market funds, or readily marketable investments.' },
            { term: 'Monthly Expenses', description: 'All recurring, non-debt living expenses (food, utilities, transport, etc.).' }
        ],
        rule: 'A healthy ratio typically requires 3 to 6 months of expenses in liquid assets.'
    },
    {
        title: '2. Debt Service Ratio (DSR) (Debt Burden)',
        purpose: 'Measures the proportion of a client\'s income that is consumed by mandatory debt payments. This indicates the client\'s financial capacity to take on new loans or handle financial stress.',
        formula: 'Annual Debt Payments / Annual Gross Income',
        terms: [
            { term: 'Debt Payments', description: 'Monthly payments for all outstanding loans (credit cards, personal loans, car loans, *excluding* mortgage unless specified).' },
            { term: 'Gross Income', description: 'Total income before tax and deductions.' }
        ],
        rule: 'Generally, a healthy DSR (excluding housing loans) should be under 35% of gross income.'
    },
    {
        title: '3. Savings Ratio (Financial Discipline)',
        purpose: 'Measures the client\'s financial discipline by calculating the percentage of current income being put toward future wealth creation.',
        formula: 'Annual Savings and Investments / Annual Total Income',
        terms: [
            { term: 'Savings & Investments', description: 'All money put into retirement funds, insurance, ILPs, unit trusts, and bank accounts.' },
            { term: 'Total Income', description: 'Gross annual salary, bonuses, and other income sources.' }
        ],
        rule: 'A common target for young working professionals is 10% to 20% or more.'
    },
    {
        title: '4. Solvency Ratio (Net Worth)',
        purpose: 'Measures how much of a client\'s assets are truly theirs after all debts are paid off. It directly answers the question: "How much of my assets do I really own?"',
        formula: 'Net Worth / Total Assets',
        terms: [
            { term: 'Net Worth', description: 'Total Assets minus Total Liabilities. This is the value of what you own.' },
            { term: 'Total Assets', description: 'The total market value of everything the client owns (property, investments, cash, etc.).' }
        ],
        rule: 'A higher ratio indicates better financial health. A ratio below 50% suggests that more than half of the client\'s assets are financed by debt.'
    }
];

export default function RatiosPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <header className="text-center mb-8 md:mb-12 relative">
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                    Personal Finance Ratios
                </h1>
                <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
                    <Percent className="w-5 h-5 mr-2" />
                    Four essential ratios for financial health analysis.
                </p>
                <Link href="/cfmas" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" />
                        Hub
                    </Button>
                </Link>
            </header>
            <div className="w-full max-w-4xl mx-auto space-y-8">
                {personalFinanceRatios.map((ratio, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">{ratio.title}</CardTitle>
                            <CardDescription>{ratio.purpose}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h3 className="font-headline text-lg font-semibold mb-2">Formula</h3>
                                <div className="p-4 bg-muted rounded-md text-center font-mono text-sm sm:text-base">
                                    {ratio.formula}
                                </div>
                            </div>
                             <div>
                                <h3 className="font-headline text-lg font-semibold mb-2">Key Terms</h3>
                                <Table>
                                    <TableBody>
                                        {ratio.terms.map(item => (
                                            <TableRow key={item.term}>
                                                <TableCell className="font-bold w-1/3">{item.term}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.description}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                             <div>
                                <h3 className="font-headline text-lg font-semibold mb-2">Rule of Thumb</h3>
                                <p className="text-sm text-muted-foreground p-4 bg-secondary/50 rounded-lg">{ratio.rule}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
    );
}
