
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, FileText, Percent, Zap } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Link from 'next/link';

const examLinks = [
  { id: 'res5', name: 'RES5 Exam', icon: BookOpen },
  { id: 'm9a', name: 'M9A Exam', icon: BookOpen },
  { id: 'm9', name: 'M9 Exam', icon: BookOpen },
  { id: 'hi', name: 'HI Exam', icon: BookOpen },
];

const referenceLinks = [
  { href: '/cpf', name: 'CPF Reference', description: 'Key facts for CPF & related schemes.', icon: FileText },
  { href: '/ratios', name: 'Financial Ratios', description: 'Essential personal finance ratios for client analysis.', icon: Percent },
]

const masterRoteLearning = [
  { figure: '1', requirement: 'Suicide Clause duration (Years).', source: 'Insurance Contract Provision' },
  { figure: '2', requirement: 'Incontestability Clause duration (Years).', source: 'Insurance Contract Provision' },
  { figure: '2%', requirement: 'Annual payout increase rate for the CPF LIFE Escalating Plan (Percentage).', source: 'CPF LIFE Scheme' },
  { figure: '3', requirement: 'Number of main criteria in the Fit and Proper Test (Honesty, Competence, Financial Soundness).', source: 'MAS Fit and Proper Test' },
  { figure: '3', requirement: 'Minimum number of years a policy must be in force to acquire non-forfeiture options.', source: 'Insurance Contract Provision' },
  { figure: '3', requirement: 'Typical minimum years of managerial experience required for FA leaders/CEOs.', source: 'MAS Fit and Proper / Licensing' },
  { figure: '3', requirement: 'Minimum years of overseas operational history for standard FA license application.', source: 'MAS Licensing Requirements' },
  { figure: '3 Months', requirement: "Maximum provisional term for a foreign representative under the ACMF Professional Mobility Framework.", source: 'MAS ACMF Framework' },
  { figure: '5', requirement: 'Minimum number of working days to file a Suspicious Transaction Report (STOR) for an incident or fraud (FAA-N17). This is an obligation under the CDSA.', source: 'MAS AML/CFT Notice / CDSA' },
  { figure: '5', requirement: 'Minimum number of closed sales a supervisor must accompany a Grade E rep on.', source: 'MAS BSCF (FAA-N20) Remediation' },
  { figure: '5', requirement: 'Minimum number of years for AML/CFT record retention after termination.', source: 'MAS AML/CFT Notice' },
  { figure: '5', requirement: 'Standard years look-back for regulatory/criminal actions (Fit & Proper).', source: 'MAS Fit and Proper Test' },
  { figure: '5', requirement: 'Minimum years of corporate track record for ACMF Professional Mobility Framework (high bar).', source: 'MAS ACMF Framework' },
  { figure: '6', requirement: 'Minimum years for record retention after an FA firm ceases a regulated activity (Cessation).', source: 'MAS Record Retention Rules' },
  { figure: '7', requirement: 'Days to register a personal interest in a listed specified product.', source: 'FAA Code of Conduct' },
  { figure: '7', requirement: 'Total number of prohibited Market Misconduct types under the SFA.', source: 'Securities and Futures Act' },
  { figure: '7%', requirement: 'Approximate annual payout increase rate for each year CPF LIFE deferment (Percentage).', source: 'CPF LIFE Scheme' },
  { figure: '8', requirement: 'Total number of infraction categories (non-sales KPIs) in the BSCF audit scope.', source: 'MAS BSCF (FAA-N20)' },
  { figure: '10', requirement: 'Minimum number of years look-back for financial soundness (bankruptcy/default).', source: 'MAS Fit and Proper Test' },
  { figure: '10%', requirement: 'Maximum aggregate borrowing limit (of NAV) for a CIS/ILP sub-fund.', source: 'MAS Code on CIS' },
  { figure: '10%', requirement: 'Maximum limit (of Investible Savings) for Gold investment in CPFIS-OA.', source: 'CPFIS Rules (OA)' },
  { figure: '12', requirement: 'Number of Market Conduct Safeguards required by FSG-G02.', source: 'MAS Market Conduct Guideline' },
  { figure: '14', requirement: 'Days to report representative misconduct to MAS (FAA-N14).', source: 'MAS Misconduct Reporting' },
  { figure: '14', requirement: 'Number of days for the policy\'s Free-Look Period.', source: 'Insurance Act / Contract Provision' },
  { figure: '15', requirement: 'Standard minimum annual CPD hours for an experienced FA representative.', source: 'MAS FAA-N13' },
  { figure: '21 Days', requirement: "Minimum period of advance notice that must be given to participants before a fundamental change to the fund or its management takes effect.", source: 'MAS Code on CIS' },
  { figure: '24', requirement: 'Minimum supplementary CPD hours required for a new FA representative.', source: 'MAS FAA-N13' },
  { figure: '30', requirement: 'Maximum number of days (or 31) for the policy grace period.', source: 'Insurance Contract Provision' },
  { figure: '30', requirement: 'Maximum number of days for an insurer to provide an Audit Certificate upon request.', source: 'MAS Notice 307' },
  { figure: '35%', requirement: 'Maximum limit (of Investible Savings) for Shares, Corporate Bonds, and Property Funds in CPFIS-OA.', source: 'CPFIS Rules (OA)' },
  { figure: '60 Days', requirement: 'Maximum number of days an overseas FA can operate in Singapore when advising eligible customers.', source: 'FAA Exemption Order' },
  { figure: '70', requirement: 'Maximum age for CPF LIFE deferment.', source: 'CPF LIFE Scheme' },
  { figure: 'S$20,000', requirement: 'Minimum balance to KEEP in CPF Ordinary Account (OA) before investing.', source: 'CPFIS Rules' },
  { figure: 'S$40,000', requirement: 'Minimum balance to KEEP in CPF Special Account (SA) before investing.', source: 'CPFIS Rules' },
  { figure: 'S$100,000', requirement: 'Maximum adjudication award limit for FIDReC.', source: 'Financial Industry Disputes Resolution Centre' },
  { figure: 'S$150,000', requirement: 'Maximum claim advance amount without probate (Insurance Act).', source: 'Insurance Act' },
  { figure: 'S$500 million', requirement: 'Minimum AUM for a manager engaging in complex cross-border sub-management.', source: 'MAS CIS Code / Licensing' },
  { figure: 'S$900', requirement: 'Maximum MediSave AWL for Integrated Shield Plans (ages 71 and above).', source: 'MOH / CPF Board Rules' },
  { figure: 'T+7', requirement: 'Maximum business days for redemption settlement of complex/fund-of-funds ILPs.', source: 'MAS Notice 307 / CIS Code' },
  { figure: 'T+4', requirement: 'Maximum business days for redemption settlement of simple/liquid ILPs.', source: 'MAS Notice 307 / CIS Code' },
  { figure: 'T+3 Months', requirement: 'Maximum period to notify participants of a significant change in the fund\'s management (Post-event notification).', source: 'MAS Code on CIS / Notice 307' },
];

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
          Examplify Hub
        </h1>
        <p className="text-indigo-600 mt-2 text-lg">
          Your central place for mock exams and study guides.
        </p>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {examLinks.map((exam) => (
            <Link key={exam.id} href={`/exam/${exam.id}`} passHref>
              <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <exam.icon className="w-6 h-6 text-primary" />
                    {exam.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>Practice questions and materials for the {exam.name}.</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}

          {referenceLinks.map((ref) => (
            <Link key={ref.href} href={ref.href} passHref>
              <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <ref.icon className="w-6 h-6 text-primary" />
                    {ref.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{ref.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12">
           <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center">
                    <Zap className="mr-3 h-7 w-7 text-primary"/>
                    Master Rote-Learning: Key Figures
                </CardTitle>
                <CardDescription>The most critical, high-frequency numbers that appear across all exams.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[15%]">Figure</TableHead>
                            <TableHead className="w-[55%]">Requirement / Context</TableHead>
                            <TableHead className="w-[30%]">Source</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {masterRoteLearning.map(item => (
                            <TableRow key={item.requirement}>
                                <TableCell className="font-bold font-mono text-lg">{item.figure}</TableCell>
                                <TableCell className="text-sm">{item.requirement}</TableCell>
                                <TableCell className="text-sm font-semibold text-muted-foreground">{item.source}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </CardContent>
           </Card>
        </div>

      </div>
    </main>
  );
}
