
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Home, BrainCircuit, ShieldBan } from 'lucide-react';
import Link from 'next/link';

const cpfAcronyms = [
    { acronym: 'CPF', name: 'Central Provident Fund', rules: 'Mandatory social security savings scheme for citizens/PRs.', figures: 'N/A (General Scheme)' },
    { acronym: 'OA', name: 'Ordinary Account', rules: 'Used for housing, education, insurance (like HPS/DPS), and general investments.', figures: 'Minimum to KEEP: S$20,000 (Q97) Investible: Balance above S$20,000.' },
    { acronym: 'SA', name: 'Special Account', rules: 'Used for retirement savings and retirement-related investments.', figures: 'Minimum to KEEP: S$40,000' },
    { acronym: 'MA', name: 'MediSave Account', rules: 'Used for healthcare and medical insurance premiums.', figures: 'Cannot be used for ILP/Unit Trust investments.' },
    { acronym: 'RA', name: 'Retirement Account', rules: 'Formed at age 55 by consolidating OA/SA balances to fund CPF LIFE.', figures: 'Cannot be used for general ILP/Unit Trust investments.' },
    { acronym: 'CPFIS', name: 'CPF Investment Scheme', rules: 'The scheme that allows members to invest OA and SA savings in approved products.', figures: 'N/A (Scheme Name)' },
    { acronym: 'SRS', name: 'Supplementary Retirement Scheme', rules: 'Voluntary savings scheme offering tax relief on contributions.', figures: 'Interest Rate: 0.05% p.a. (Default). Must invest to earn meaningful returns.' },
    { acronym: 'CPF LIFE', name: 'CPF Lifelong Income For The Elderly', rules: 'National annuity scheme providing lifelong monthly payouts from age 65.', figures: 'Escalating Plan: Payouts increase by 2% annually.' },
];

const ilpCaveats = [
    { rule: 'Investment Limits', oa: 'No cap on ILP investment (after keeping S$20k), but there are limits for specific assets (e.g., Shares/REITs/Corporate Bonds: 35% of investible savings; Gold: 10% of investible savings).', sa: 'No cap on ILP investment (after keeping S$40k).', general: 'Only Single Premium and Recurrent Single Premium ILPs and Annuities are permitted.' },
    { rule: 'Product Risk', oa: 'Higher-risk investment products are generally allowed (e.g., listed shares, most ETFs).', sa: 'Only lower-risk investments are permitted (Higher-risk unit trusts and ILPs are excluded).', general: '' },
    { rule: 'Payout Deferment', oa: 'N/A', sa: 'N/A', general: 'Payouts can be deferred up to age 70, increasing the monthly payout by up to 7% for each year deferred.' },
    { rule: 'Nomination', oa: 'CPF Nomination is used (not the Insurance Act Trust Nomination).', sa: 'CPF Nomination is used.', general: 'Trust Nominations are NOT allowed for CPF-funded policies, as the CPF member must retain control over the funds.' },
    { rule: 'Investment Account', oa: 'Requires the member to open a CPF Investment Account (CPFIA) with an agent bank (DBS, OCBC, or UOB).', sa: 'Does NOT require a separate CPFIA; investments are made directly with the product provider.', general: 'N/A' },
];

const awlTiers = [
    { age: '40 years and below', limit: 'S$300', rationale: 'Premiums are lowest for younger individuals; minimal MediSave withdrawal is needed.' },
    { age: '41 to 70 years', limit: 'S$600', rationale: 'Standard working age tier; premiums are higher, requiring an increased MediSave cap.' },
    { age: '71 years and above', limit: 'S$900', rationale: 'Premiums are highest at older ages, necessitating the highest withdrawal limit to assist with payment.' },
];

const schemeComparison = [
    { scheme: 'MediShield Life', covers: 'Hospital bills and selected costly outpatient treatments.', replaced: 'MediShield', payout: 'Direct payment to the hospital/clinic for subsidised bills.' },
    { scheme: 'CareShield Life', covers: 'Long-term care costs due to severe disability.', replaced: 'ElderShield', payout: 'Monthly cash payouts to the individual for care arrangements.' },
];

const assetProtectionConcept = {
  title: 'Statutory Asset Protection Status',
  description: 'Understanding the client\'s liabilities position and the risk of bankruptcy is critical. This reviews which assets are protected from creditors by law.',
  rationale: {
    definition: 'Under the Insolvency, Restructuring and Dissolution Act (IRDA), bankruptcy is the legal status assigned when an individual is unable to pay their debts, typically because their total liabilities exceed their realizable assets.',
    incorrectAlternatives: [
      { statement: 'Client\'s CPF OA can be borrowed against to pay the creditors:', reason: 'FALSE. Funds held in any CPF account (OA, SA, MA, RA) are statutorily protected from the claims of creditors under the CPF Act.' },
      { statement: 'Client will lose all his trust nominated insurance policies:', reason: 'FALSE. A life policy with a valid Trust Nomination (under Section 132(2) of the Insurance Act) is creditor-protected.' },
      { statement: 'Client\'s SRS will be terminated and the funds are transferred to his CPF:', reason: 'FALSE. Funds in the Supplementary Retirement Scheme (SRS) are generally NOT protected from creditors and are liquidated, not transferred to CPF.' },
    ],
  },
  protectionStatus: [
    { asset: 'CPF Funds (OA, SA, MA, RA)', protected: 'YES', legislation: 'CPF Act' },
    { asset: 'Trust Nomination (Sec 132 Policy)', protected: 'YES', legislation: 'Insurance Act (for spouse/children)' },
    { asset: 'Revocable Nomination', protected: 'NO', legislation: 'Policy proceeds can be claimed by the Official Assignee.' },
    { asset: 'Supplementary Retirement Scheme (SRS)', protected: 'NO', legislation: 'SRS funds are generally liquidatable for creditors.' },
  ],
};


export default function CpfPage() {
    return (
        <main className="container mx-auto px-4 py-8 md:py-12">
            <header className="text-center mb-8 md:mb-12 relative">
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                    CPF Reference Guide
                </h1>
                <p className="text-indigo-600 mt-2 text-lg flex items-center justify-center">
                    <BrainCircuit className="w-5 h-5 mr-2" />
                    Key facts and figures for CPF and related schemes.
                </p>
                <Link href="/cfmas" passHref className="absolute top-0 left-0">
                    <Button variant="outline">
                        <Home className="mr-2 h-4 w-4" />
                        Hub
                    </Button>
                </Link>
            </header>
            <div className="w-full max-w-6xl mx-auto space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Master Acronyms & Investment Rules</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Acronym</TableHead>
                                    <TableHead>Full Name & Purpose</TableHead>
                                    <TableHead>Investment Rules for ILP/Unit Trusts</TableHead>
                                    <TableHead>Key Rote-Learning Figures</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cpfAcronyms.map((item) => (
                                    <TableRow key={item.acronym}>
                                        <TableCell className="font-bold">{item.acronym}</TableCell>
                                        <TableCell>{item.name}</TableCell>
                                        <TableCell>{item.rules}</TableCell>
                                        <TableCell>{item.figures}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Key Investment and Payout Caveats for ILPs</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Rule / Caveat</TableHead>
                                    <TableHead>Ordinary Account (OA)</TableHead>
                                    <TableHead>Special Account (SA)</TableHead>
                                    <TableHead>General ILP Rules (Both Accounts)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ilpCaveats.map((item) => (
                                    <TableRow key={item.rule}>
                                        <TableCell className="font-bold">{item.rule}</TableCell>
                                        <TableCell>{item.oa}</TableCell>
                                        <TableCell>{item.sa}</TableCell>
                                        <TableCell>{item.general}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center">
                            <ShieldBan className="mr-3 h-7 w-7 text-primary"/>
                            {assetProtectionConcept.title}
                        </CardTitle>
                        <CardDescription>{assetProtectionConcept.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="font-headline text-lg font-semibold mb-2">Rationale: Default & Bankruptcy Risk</h3>
                            <p className="text-sm text-muted-foreground mb-4">{assetProtectionConcept.rationale.definition}</p>
                            <ul className="list-disc pl-5 space-y-2 text-sm">
                                {assetProtectionConcept.rationale.incorrectAlternatives.map((alt, index) => (
                                    <li key={index}><strong className="text-foreground">{alt.statement}</strong> <span className="text-muted-foreground">{alt.reason}</span></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-headline text-lg font-semibold mb-2">Asset Protection Summary</h3>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[35%]">Asset/Policy Type</TableHead>
                                        <TableHead className="w-[15%]">Creditor Protected?</TableHead>
                                        <TableHead>Relevant Legislation/Rule</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {assetProtectionConcept.protectionStatus.map(item => (
                                        <TableRow key={item.asset}>
                                            <TableCell className="font-bold">{item.asset}</TableCell>
                                            <TableCell className={`font-bold ${item.protected === 'YES' ? 'text-green-600' : 'text-destructive'}`}>{item.protected}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">{item.legislation}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>MediSave Additional Withdrawal Limits (AWL) for Integrated Shield Plans</CardTitle>
                        <CardDescription>
                            These limits govern the amount of MediSave a member can use annually to pay the premium for the additional private insurance component of their Integrated Shield Plan (IP).
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Age Next Birthday (ANB)</TableHead>
                                    <TableHead>Additional Withdrawal Limit (AWL)</TableHead>
                                    <TableHead>Rationale</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {awlTiers.map((tier) => (
                                    <TableRow key={tier.age}>
                                        <TableCell className="font-bold">{tier.age}</TableCell>
                                        <TableCell>{tier.limit}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{tier.rationale}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>CareShield Life vs. MediShield Life</CardTitle>
                        <CardDescription>
                            Distinguishing between the two national insurance schemes.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Scheme</TableHead>
                                    <TableHead>What It Covers</TableHead>
                                    <TableHead>What It Replaced</TableHead>
                                    <TableHead>Payout Structure</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {schemeComparison.map((scheme) => (
                                    <TableRow key={scheme.scheme}>
                                        <TableCell className="font-bold">{scheme.scheme}</TableCell>
                                        <TableCell>{scheme.covers}</TableCell>
                                        <TableCell>{scheme.replaced}</TableCell>
                                        <TableCell>{scheme.payout}</TableCell>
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
