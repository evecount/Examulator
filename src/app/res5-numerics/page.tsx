
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Home, ListOrdered } from 'lucide-react';
import Link from 'next/link';

const res5RoteLearning = [
  { topic: 'Conflict of Interest', requirement: 'Timeframe for a rep to register personal shareholding interest in a listed specified product.', figure: 'Within 7 days', context: 'Core FA Code of Conduct rule for managing conflicts of interest.' },
  { topic: 'AML/CFT Reporting', requirement: 'Timeframe to report a suspicious incident or fraud to the relevant authority (MAS) under MAS Notice FAA-N17.', figure: 'Within 5 working days', context: 'Regulatory timeline for reporting serious incidents.' },
  { topic: 'AML/CFT Forms', requirement: 'Form required to be lodged for reporting suspicious activities and fraud.', figure: 'Form F1', context: "MAS Notice FAA-N17's prescribed form for incident reporting." },
  { topic: 'Record Retention', requirement: 'Minimum period to retain CDD records after termination of a business relationship.', figure: '5 years', context: 'Statutory minimum under MAS AML/CFT Notice (FAA-N06).' },
  { topic: 'CPD Hours (New)', requirement: 'Minimum Supplementary CPD hours for a new life insurance representative.', figure: '24 hours', context: 'Specific requirement for new entrants under MAS Notice FAA-N13/related guidelines.' },
  { topic: 'CPD Hours (Experienced)', requirement: 'Standard Minimum Annual CPD hours for an experienced FAR.', figure: '15 hours', context: 'Standard requirement (after the initial period).' },
  { topic: 'BSCF Infractions', requirement: 'Total number of categories of infractions (non-sales KPIs) under the Balanced Scorecard Framework (FAA-N20).', figure: '8', context: 'The comprehensive set of audit categories used for assessing compliance.' },
  { topic: 'Market Conduct', requirement: 'Number of market conduct safeguards in FSG-G02.', figure: '12', context: 'MAS Guideline FSG-G02 sets out 12 specific safeguards for marketing activities at retailers and public places.' },
  { topic: 'Supervisor BSCF Grade', requirement: 'SVI Entitlement range for a supervisor to receive an "Average" grade (or "Needs Improvement").', figure: '50% to < 75%', context: 'Specific grading threshold for supervisors under MAS Notice FAA-N20.' },
  { topic: 'BSCF Infractions (Severity)', requirement: 'Infraction that "impinges on the fitness and propriety" of the representative.', figure: 'Category 1', context: 'Definition of the most severe breach of conduct under MAS Notice FAA-N20.' },
  { topic: 'MAS Disclosure', requirement: 'Mandatory review frequency for Direct Purchase Insurance (DPI) documents.', figure: 'Annually', context: 'Requirement for regular review of product documents (Guideline No: ID01/17).' },
  { topic: 'Discretionary Fund AUM', requirement: 'Minimum AUM a manager must already be managing in Singapore when > 10% of a scheme is sub-managed abroad.', figure: 'S$500 million', context: 'CIS Code requirement for retaining local oversight on outsourced management (Q86).' },
  { topic: 'CIS Borrowing Limit', requirement: 'Maximum aggregate borrowing limit for a collective investment scheme (for temporary liquidity purposes).', figure: 'At maximum 10% of NAV', context: 'Strict limit to prevent leveraging for investment purposes (CIS Code, Q79).' },
  { topic: 'Trustee Reporting', requirement: "Deadline for Trustee to notify MAS of a CIS's maturity.", figure: 'Within 2 weeks (14 days)', context: 'CIS Code requirement for timely notification of scheme maturity (Q87).' },
  { topic: 'MAS Claim Advance', requirement: 'Max amount insurer may advance to a proper claimant without probate (under Section 150(2) of Insurance Act 1966).', figure: 'S$150,000', context: 'Prescribed amount under Insurance (General Provisions) Regulations 2004.' },
  { topic: 'FIDReC Jurisdiction', requirement: 'Maximum claim amount for disputes between insureds and insurance companies.', figure: 'S$100,000', context: 'Financial Industry Disputes Resolution Centre claim limit (pre-July 2024 exam version).' },
  { topic: 'Incontestability Clause', requirement: 'Period after which the insurer cannot contest the policy\'s validity (except for fraud/non-payment of premiums).', figure: '2 years', context: 'Standard contract provision.' },
  { topic: 'Suicide Clause', requirement: 'Period during which death by suicide voids the policy (limited premium refund).', figure: '1 year', context: 'Standard contract provision. Applies from issue or reinstatement date.' },
  { topic: 'Free-Look Period', requirement: 'Client\'s time to review and cancel a policy after delivery.', figure: '14 days', context: 'Statutory cooling-off period.' },
  { topic: 'Non-Forfeiture', requirement: 'Minimum period a life policy must be in force to acquire surrender values/non-forfeiture options.', figure: '3 years', context: 'Standard industry practice for policies to build cash value.' },
  { topic: 'Whole Life Maturity', requirement: 'The age at which a traditional Whole Life policy is designed to mature (cash value equals death benefit).', figure: 'Age 100', context: 'Actuarial basis for most traditional whole life contracts.' },
  { topic: 'ILP Management Fee', requirement: 'Typical annual percentage range for the Sub-Fund Management Fee (calculated on AUM).', figure: '0.5% to 2%', context: 'Standard fee charged by the fund manager for portfolio supervision.' },
  { topic: 'Policy Owner Age', requirement: 'Minimum age a person must be to be the policy owner and make a Revocable Nomination.', figure: '18 years old', context: 'Aligns with the age of contractual capacity under the Civil Law Act.' },
  { topic: 'Trustee Age', requirement: 'Minimum age for a person to be named as a Trustee in a Trust Nomination.', figure: '18 years old', context: 'They must be capable of managing the benefit on behalf of minor nominees.' },
  { topic: 'Witness Age', requirement: 'Minimum age for the two witnesses required for making an insurance nomination.', figure: '21 years old', context: 'Ensures the witnesses have full legal capacity.' },
  { topic: 'SFA Market Misconduct', requirement: 'Total number of prohibited Market Misconduct types under the Securities and Futures Act.', figure: '7', context: 'Enumerated list of civil market misconduct offenses (insider trading, false trading, etc.).' },
];


export default function Res5NumericsPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <header className="text-center mb-8 md:mb-12 relative">
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                    RES5 Numerical Rote Learning List
                </h1>
                <p className="text-primary mt-2 text-lg flex items-center justify-center">
                    <ListOrdered className="w-5 h-5 mr-2" />
                    The must-know numbers, timeframes, and limits for the RES5 exam.
                </p>
                <Link href="/" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" />
                        Hub
                    </Button>
                </Link>
            </header>
            <div className="w-full max-w-5xl mx-auto space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Key Figures and Timeframes</CardTitle>
                        <CardDescription>Memorize these critical numbers to master the RES5 exam content.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Topic / Area</TableHead>
                                    <TableHead>Requirement</TableHead>
                                    <TableHead>Key Figure</TableHead>
                                    <TableHead>Context / Rationale</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {res5RoteLearning.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-bold">{item.topic}</TableCell>
                                        <TableCell>{item.requirement}</TableCell>
                                        <TableCell className="font-bold text-primary">{item.figure}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{item.context}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
