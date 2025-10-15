
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, BookHeart, DollarSign, Hospital, ShieldAlert, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const acronyms = [
  { acronym: 'CPF', name: 'Central Provident Fund', rules: 'Mandatory social security savings scheme for citizens/PRs.', figures: 'N/A' },
  { acronym: 'OA', name: 'Ordinary Account', rules: 'Used for housing, education, insurance (HPS/DPS), and general investments.', figures: 'Minimum to KEEP: S$20,000' },
  { acronym: 'SA', name: 'Special Account', rules: 'Used for retirement savings and retirement-related investments.', figures: 'Minimum to KEEP: S$40,000' },
  { acronym: 'MA', name: 'MediSave Account', rules: 'Used for healthcare and medical insurance premiums.', figures: 'Cannot be used for ILP/Unit Trust' },
  { acronym: 'RA', name: 'Retirement Account', rules: 'Formed at age 55 by consolidating OA/SA balances to fund CPF LIFE.', figures: 'Cannot be used for general investments' },
  { acronym: 'CPFIS', name: 'CPF Investment Scheme', rules: 'The scheme that allows members to invest OA and SA savings.', figures: 'N/A' },
  { acronym: 'SRS', name: 'Supplementary Retirement Scheme', rules: 'Voluntary savings scheme offering tax relief on contributions.', figures: 'Default Interest: 0.05% p.a.' },
  { acronym: 'CPF LIFE', name: 'CPF Lifelong Income For The Elderly', rules: 'National annuity scheme providing lifelong monthly payouts from age 65.', figures: 'Escalating Plan: +2% annually' },
];

const caveats = [
    { rule: 'Investment Limits (OA)', oa: 'No cap on ILP investment, but shares/REITs/bonds limited to 35% of investible savings; gold limited to 10%.', sa: 'No cap on ILP investment.', general: 'Only Single Premium and Recurrent Single Premium ILPs/Annuities are permitted.' },
    { rule: 'Product Risk', oa: 'Higher-risk products are generally allowed (e.g., listed shares).', sa: 'Only lower-risk investments are permitted (higher-risk unit trusts and ILPs excluded).', general: '' },
    { rule: 'Payout Deferment', oa: 'N/A', sa: 'N/A', general: 'Payouts can be deferred up to age 70, increasing the monthly payout by up to 7% for each year deferred.' },
    { rule: 'Nomination', oa: 'CPF Nomination is used.', sa: 'CPF Nomination is used.', general: 'Trust Nominations are NOT allowed for CPF-funded policies.' },
    { rule: 'Investment Account', oa: 'Requires a CPF Investment Account (CPFIA) with an agent bank (DBS, OCBC, or UOB).', sa: 'Does NOT require a separate CPFIA.', general: '' },
];

const awlTiers = [
  { age: '40 years and below', limit: 'S$300' },
  { age: '41 to 70 years', limit: 'S$600' },
  { age: '71 years and above', limit: 'S$900' },
];

const schemeComparison = [
  { feature: 'Coverage', medishield: 'Hospital bills and selected costly outpatient treatments.', careshield: 'Long-term care costs due to severe disability.' },
  { feature: 'Replaced Scheme', medishield: 'MediShield', careshield: 'ElderShield' },
  { feature: 'Payout Structure', medishield: 'Direct payment to hospital/clinic for subsidised bills.', careshield: 'Monthly cash payouts to the individual for care arrangements.' },
];

export default function CpfPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <Card className="w-full max-w-6xl mx-auto">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
                <CardTitle className="font-headline text-2xl flex items-center">
                    <DollarSign className="mr-3 h-7 w-7 text-primary"/>
                    CPF & SRS Master Reference
                </CardTitle>
                <CardDescription>A coherent breakdown of key CPF and SRS rules for RES5.</CardDescription>
            </div>
            <Link href="/" passHref>
                <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Hub
                </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-12">
            
            <section>
                <h2 className="font-headline text-xl font-bold mb-4 border-b pb-2 flex items-center"><Users className="mr-3 h-6 w-6 text-primary/80"/>Master Acronyms & Investment Rules</h2>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[10%]">Acronym</TableHead>
                            <TableHead className="w-[25%]">Full Name & Purpose</TableHead>
                            <TableHead className="w-[40%]">Investment Rules for ILP/Unit Trusts</TableHead>
                            <TableHead className="text-right w-[25%]">Key Rote-Learning Figures</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {acronyms.map((item) => (
                            <TableRow key={item.acronym}>
                                <TableCell className="font-bold font-mono">{item.acronym}</TableCell>
                                <TableCell>{item.name}</TableCell>
                                <TableCell className="text-sm text-muted-foreground">{item.rules}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={item.figures.startsWith('N/A') ? 'secondary' : 'default'} className="text-sm">{item.figures}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </section>

            <section>
                <h2 className="font-headline text-xl font-bold mb-4 border-b pb-2 flex items-center"><BookHeart className="mr-3 h-6 w-6 text-primary/80"/>Key ILP Investment & Payout Caveats</h2>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[15%]">Rule / Caveat</TableHead>
                            <TableHead className="w-[28.3%]">Ordinary Account (OA)</TableHead>
                            <TableHead className="w-[28.3%]">Special Account (SA)</TableHead>
                            <TableHead className="w-[28.3%]">General ILP Rules</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {caveats.map((item) => (
                            <TableRow key={item.rule}>
                                <TableCell className="font-bold">{item.rule}</TableCell>
                                <TableCell className="text-sm text-muted-foreground">{item.oa}</TableCell>
                                <TableCell className="text-sm text-muted-foreground">{item.sa}</TableCell>
                                <TableCell className="text-sm text-muted-foreground">{item.general}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </section>
            
            <div className="grid md:grid-cols-2 gap-8">
                <section>
                    <h2 className="font-headline text-xl font-bold mb-4 border-b pb-2 flex items-center"><Hospital className="mr-3 h-6 w-6 text-primary/80"/>MediSave AWL for IPs</h2>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Age Next Birthday (ANB)</TableHead>
                                <TableHead className="text-right">Additional Withdrawal Limit (AWL)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {awlTiers.map((item) => (
                                <TableRow key={item.age}>
                                    <TableCell className="font-medium">{item.age}</TableCell>
                                    <TableCell className="text-right font-bold"><Badge>{item.limit}</Badge></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </section>
                <section>
                    <h2 className="font-headline text-xl font-bold mb-4 border-b pb-2 flex items-center"><ShieldAlert className="mr-3 h-6 w-6 text-primary/80"/>CareShield vs. MediShield</h2>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Feature</TableHead>
                                <TableHead>MediShield Life</TableHead>
                                <TableHead>CareShield Life</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {schemeComparison.map((item) => (
                                <TableRow key={item.feature}>
                                    <TableCell className="font-bold">{item.feature}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{item.medishield}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{item.careshield}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </section>
            </div>

        </CardContent>
      </Card>
    </main>
  );
}
