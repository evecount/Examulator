
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, BookMarked } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useParams } from 'next/navigation';

const ratios = [
  { category: 'I. Liquidity (Immediate Cash)', name: 'Liquidity Ratio', formula: 'Liquid Assets / Monthly Expenses', principle: 'Assesses the number of months a client can cover expenses if income stops (the emergency fund buffer).', goal: '3 to 6 months' },
  { category: 'I. Liquidity (Immediate Cash)', name: 'Quick Ratio (Acid-Test)', formula: '(Current Assets - Inventory) / Current Liabilities', principle: 'Measures immediate ability to cover short-term debt by excluding illiquid assets (like inventory) from the calculation.', goal: 'N/A (Comparative Tool)' },
  { category: 'I. Liquidity (Immediate Cash)', name: 'Liquid Assets to Net Worth', formula: 'Liquid Assets / Net Worth', principle: 'Measures the percentage of wealth that is readily accessible cash (liquidity vs. capital accumulation).', goal: '≥ 15%' },
  { category: 'II. Solvency (Debt/Structural Stability)', name: 'Debt-to-Asset Ratio', formula: 'Total Liabilities / Total Assets', principle: 'Measures the percentage of assets financed by debt. A lower ratio means greater financial security.', goal: '≤ 50%' },
  { category: 'II. Solvency (Debt/Structural Stability)', name: 'Solvency Ratio', formula: 'Net Worth / Total Assets', principle: 'Measures how much of the assets belong to the client (i.e., how far assets can fall before the client becomes technically insolvent).', goal: 'N/A (Goal is positive)' },
  { category: 'II. Solvency (Debt/Structural Stability)', name: 'Debt Service Ratio', formula: 'Annual Loan Payments / Annual Take-Home Pay', principle: 'Measures the percentage of income used purely for debt service (mortgage, car loans). A high ratio creates high cash flow friction.', goal: '≤ 35%' },
  { category: 'III. Performance (Savings/Flow)', name: 'Savings Ratio', formula: '(Savings + Investments) / Total Income', principle: 'Measures the percentage of annual income dedicated to future capital accumulation (the client\'s financial discipline).', goal: '≥ 10%' },
  { category: 'III. Performance (Savings/Flow)', name: 'Investment Assets to Net Worth', formula: 'Investment Assets / Net Worth', principle: 'Measures the percentage of net worth committed to investments (capital growth). This should increase with age.', goal: '≥ 50%' },
  { category: 'III. Performance (Savings/Flow)', name: 'Net Profit Margin', formula: 'Net Income / Revenue', principle: 'Measures profitability; the percentage of revenue remaining after all expenses.', goal: 'N/A (Goal is positive)' },
];

export default function RatiosPage() {
  const params = useParams();
  const examId = params.examId as string;

  const groupedRatios = ratios.reduce((acc, ratio) => {
    const category = ratio.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(ratio);
    return acc;
  }, {} as Record<string, typeof ratios>);

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <Card className="w-full max-w-6xl mx-auto">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
                <CardTitle className="font-headline text-2xl flex items-center">
                    <BookMarked className="mr-3 h-7 w-7 text-primary"/>
                    Chapter 23: Financial Ratios Reference
                </CardTitle>
                <CardDescription>A coherent breakdown of key financial ratios for RES5.</CardDescription>
            </div>
            <Link href={`/exam/${examId}`} passHref>
                <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Exam Selection
                </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {Object.entries(groupedRatios).map(([category, items]) => (
            <div key={category} className="mb-12 last:mb-0">
                <h2 className="font-headline text-xl font-bold mb-4 border-b pb-2">{category}</h2>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[15%]">Ratio Name</TableHead>
                            <TableHead className="w-[25%]">The Formula</TableHead>
                            <TableHead className="w-[45%]">The Coherent Principle (What it Measures)</TableHead>
                            <TableHead className="text-right w-[15%]">Goal / Guideline</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {items.map((ratio) => (
                            <TableRow key={ratio.name}>
                                <TableCell className="font-medium">{ratio.name}</TableCell>
                                <TableCell className="font-mono text-sm">{ratio.formula}</TableCell>
                                <TableCell>{ratio.principle}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={ratio.goal.startsWith('N/A') ? 'secondary' : 'default'} className="text-sm">
                                        {ratio.goal}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
