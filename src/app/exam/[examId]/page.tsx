

'use client';

import React, { useState, useMemo } from 'react';
import ExamView from '@/components/exam-view';
import MatchingGame from '@/components/matching-game';
import type { QuestionWithAnswer, MatchingQuestion, AIGeneratedQuestion } from '@/lib/types';
import { BrainCircuit, Loader2, Home, Calculator, Star, Clock, Scale, BookText, ClipboardCheck, AlertTriangle, Shield, Handshake, Repeat, Repeat1, FileText, Award, UserCheck, Globe, ShoppingCart, Library, Ban, Eye, ShieldBan, FileCheck, Package, ListTree, Zap, ShieldCheck as ShieldCheckIcon, DollarSign, BarChart, Heart, ScrollText, LinkIcon, TrendingUp, Key, MinusCircle, Waypoints, ShieldAlert, GitCompare, Landmark, BookLock, Link2, TrendingDown, BookOpen, Share2 } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';
import AIQuizView from '@/components/ai-quiz-view';
import { getExamData } from '@/lib/exams';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

type ExamState = {
  questions: QuestionWithAnswer[];
  part: 'Part I' | 'Part II' | 'M9A Exam Mastery';
  questionSet: string;
  type: 'quiz';
} | {
  questions: MatchingQuestion[];
  part: 'Part II';
  questionSet: string;

  type: 'matching';
} | {
    type: 'ai-quiz';
    part: 'AI Speed Quiz';
    questionSet: 'Randomized AI';
};

// Helper function to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[randomIndex]];
  }
  return array;
}

const hiAcronyms = {
    title: "HI Exam: Key Acronyms & Schemes",
    sections: [
        {
            title: 'I. National Healthcare & Long-Term Care Schemes (CPF/Government Administered)',
            items: [
                { acronym: 'MS', name: 'MediSave Account', purpose: 'A compulsory individual CPF savings account used primarily for healthcare expenses, including payment of premiums for approved health insurance plans, subject to withdrawal limits.' },
                { acronym: 'MSL', name: 'MediShield Life Scheme', purpose: 'Compulsory basic healthcare insurance scheme providing universal coverage to all Singapore Citizens (SCs) and Permanent Residents (PRs). Designed for subsidized B2 and C wards of public hospitals. Administered by the CPF Board.' },
                { acronym: 'IP', name: 'Integrated Shield Plan', purpose: 'MediSave-approved hospitalization insurance plans consisting of two parts: the mandatory MediShield Life component and Additional Private Insurance Coverage component. Provides enhanced coverage, typically for Class A/B1 wards or private hospitals. Optional and purchased from approved private insurers.' },
                { acronym: 'ES', name: 'ElderShield', purpose: 'Opt-out Long-Term Care (LTC) insurance scheme launched in 2002. Provides basic financial protection against severe disability (inability to perform at least 3 out of 6 ADLs). Payout duration is limited (e.g., 60 months for ES300, 72 months for ES400).' },
                { acronym: 'CSL', name: 'CareShield Life', purpose: 'Compulsory LTC scheme launched in 2020, administered by the Government. Provides better protection than ElderShield, with cash pay-outs starting at $600/month (2020) and lasting for the entire duration of disability (for life).' },
                { acronym: 'ESS/CSLS', name: 'ElderShield/CareShield Life Supplement', purpose: 'Optional policies purchased from private insurers to provide higher or longer LTC payouts beyond the basic ES/CSL schemes. Premiums are payable via MediSave, subject to a limit (e.g., S$600 per year for CSLS).' },
                { acronym: 'BHS', name: 'Basic Healthcare Sum', purpose: 'The maximum amount of money a CPF member is allowed to keep in their MediSave Account, set aside for future healthcare needs, which is announced annually by the government. (e.g., S$71,500 for members turning 65 in 2024).' },
                { acronym: 'ADLs', name: 'Activities of Daily Living', purpose: 'The six essential actions (Washing, Dressing, Feeding, Toileting, Mobility, Transferring) used to define severe disability. Inability to perform at least three out of six ADLs is typically the benefit trigger for LTC policies like ElderShield and CareShield Life.' },
                { acronym: 'MHC', name: 'Managed Healthcare', purpose: 'An overall strategy aiming to contain medical care costs while assuring appropriate care. In Singapore, MHC is primarily available as group MHC insurance.' },
            ]
        },
        {
            title: 'II. Insurance Products and Policy Types',
            items: [
                { acronym: 'MEI', name: 'Medical Expense Insurance', purpose: 'Insurance providing reimbursement for expenses incurred due to medical treatment or hospitalization. Also known as Hospital and Surgical insurance.' },
                { acronym: 'DII', name: 'Disability Income Insurance', purpose: 'An income replacement product paid out regularly (usually monthly) when the insured is unable to work due to accident or illness.' },
                { acronym: 'LTC/LTCI', name: 'Long-Term Care (Insurance)', purpose: 'Insurance designed to provide funding or income to help meet the costs of care for a person who cannot physically function independently (severe disability).' },
                { acronym: 'CI', name: 'Critical Illness Insurance', purpose: 'Provides a lump sum benefit if the insured is diagnosed with a critical illness or undergoes a surgical procedure specified in the policy.' },
                { acronym: 'HCI', name: 'Hospital Cash (Income) Insurance', purpose: 'Provides a fixed daily cash amount for each day spent hospitalized, irrespective of the actual medical expenses incurred. Can be claimed alongside MEI/IP.' },
                { acronym: 'TPD', name: 'Total and Permanent Disability', purpose: 'A benefit (often lump sum) included in Life Insurance policies, paid out upon the insured becoming totally and permanently disabled (e.g., loss of limbs or eyesight). Differentiated from DII, which provides income replacement.' },
                { acronym: 'GHS', name: 'Group Hospital & Surgical', purpose: 'Group insurance policy purchased by employers to cover multiple individuals under one master policy.' },
                { acronym: 'GTL', name: 'Group Term Life', purpose: 'Group insurance policy providing a death benefit (and often TPD benefit) for employees.' },
                { acronym: 'HMO', name: 'Health Maintenance Organisation', purpose: 'A type of Managed Healthcare plan. Considered the most restrictive; typically requires members to use a specific network of providers and elect a Primary Care Physician (PCP). Highest cost control.' },
                { acronym: 'PPO', name: 'Preferred Provider Organisation', purpose: 'A type of Managed Healthcare plan offering a higher degree of choice compared to HMO and POS.' },
                { acronym: 'POS', name: 'Point-of-Service Plan', purpose: 'A type of Managed Healthcare plan which is a combination of HMO and PPO features.' },
            ]
        },
        {
            title: 'III. Government Assistance and Financing Programs (Targeted Aid)',
            items: [
                { acronym: 'CHAS', name: 'Community Health Assist Scheme', purpose: 'A scheme that allows Singaporeans to access subsidized medical and/or dental care at participating GP and dental clinics. Card colours (Blue, Orange, Green) denote subsidy tiers.' },
                { acronym: 'CDMP', name: 'Chronic Disease Management Programme', purpose: 'A program listing approved chronic conditions (23 mentioned) for which MediSave can be used for outpatient treatment.' },
                { acronym: 'MF', name: 'MediFund', purpose: 'A government endowment fund that acts as a safety net for needy Singaporeans facing difficulties paying their remaining healthcare bills after utilizing subsidies, insurance, and MediSave. Must be a Singaporean.' },
                { acronym: 'IDAPE', name: 'Interim Disability Assistance Programme for the Elderly', purpose: 'Cash assistance (S$150/month or S$250/month) for low-income SCs who developed severe disability but were ineligible for ElderShield due to age or pre-existing conditions in 2002. Payout is limited to 72 months.' },
                { acronym: 'EF', name: 'ElderFund', purpose: 'Discretionary assistance scheme for lower-income SCs aged 30 and above with severe disability who are not eligible for CSL, ES, or IDAPE. Provides cash assistance (S$150/S$250 per month) with no fixed payout period.' },
                { acronym: 'PioneerDAS', name: 'Pioneer Disability Assistance Scheme', purpose: 'Lifelong cash assistance (S$100 per month) for moderately disabled seniors under the Pioneer Generation Package.' },
                { acronym: 'SMF', name: 'Seniors Mobility and Enabling Fund', purpose: 'Provides means-tested subsidies for assistive devices (e.g., wheelchairs, walking devices) to help seniors with mobility.' },
                { acronym: 'PMBS', name: 'Portable Medical Benefits Scheme', purpose: 'Allows employers to make additional contributions to employees’ MediSave Accounts for the employee to purchase a MediSave-approved policy (like an IP) on their own.' },
                { acronym: 'TMIS', name: 'Transferable Medical Insurance Scheme', purpose: 'Allows employees leaving a company to continue or transfer their group health benefits by carrying their Group H&S coverage to the next employer or converting it to an individual policy.' },
            ]
        },
        {
            title: 'IV. Regulatory and Underwriting Concepts',
            items: [
                { acronym: 'A&H', name: 'Accident & Health', purpose: 'General term referring to accident and health insurance policies.' },
                { acronym: 'MAS Notice 120', name: 'Monetary Authority of Singapore Notice 120', purpose: 'Regulation containing mandatory requirements and best practice standards concerning disclosure of information and provision of advice for A&H policies. Division 4 specifically covers requirements on provision of advice (e.g., Needs Analysis).' },
                { acronym: 'MAS Notice 117', name: 'Monetary Authority of Singapore Notice 117', purpose: 'Sets out minimum examination and Continuing Professional Development (CPD) requirements for shield plans.' },
                { acronym: 'LIA', name: 'Life Insurance Association', purpose: 'Industry body that sets standards, such as the Critical Illness (CI) Framework (2019).' },
                { acronym: 'SDIC/PPF Scheme', name: 'Singapore Deposit Insurance Corporation / Policy Owners’ Protection Scheme', purpose: 'SDIC administers the PPF Scheme, which provides automatic coverage to protect policy owners in the event of failure of a financial institution.' },
                { acronym: 'GIO', name: 'Guaranteed Issuance Offer', purpose: 'An underwriting method where coverage is immediate and no medical questions are asked, typically used for simple products like hospital cash income.' },
                { acronym: 'SIO', name: 'Simplified Issuance Offer', purpose: 'An underwriting method requiring simple questions, often resulting in a faster process, but acceptance is not guaranteed.' },
                { acronym: 'TMIC', name: 'Transferable Medical Insurance Certificate', purpose: 'Certificate issued to an employee when they leave a TMIS-adopting employer, allowing them to transfer or continue benefits.' },
            ]
        }
    ]
};

const pmbsTmisComparison = [
  { feature: 'Framework/Mechanism', pmbs: 'Rides on the **MediSave/MediShield Life framework**. It involves cash contributions to a mandatory savings account.', tmis: 'An **enhancement of existing employer-sponsored Group Medical Expense Insurance (GHS)**. It is **outside of the CPF MediSave framework**.' },
  { feature: 'Employer Action', pmbs: 'Makes **additional monthly contributions** to the employee\'s MediSave Account.', tmis: '**Purchases the policy** (GHS plan with enhanced benefits) and must pay **100% of the premium** for the Group MEI coverage.' },
  { feature: 'Employee’s Insurance', pmbs: 'The employee uses the MediSave contributions to **purchase a MediSave-approved policy**, such as an **Integrated Shield Plan (IP)**.', tmis: 'The employee is covered under the employer\'s enhanced **Group H&S Insurance policy**. The plan is **not restricted** to MediSave-approved policies.' },
  { feature: 'Duration of Coverage', pmbs: 'The coverage is **for life** for most Integrated Shield Plans (IPs), provided the premiums are paid. It reduces duplication of insurance plans and premium payments.', tmis: 'Coverage provides **continuation of coverage** up to **12 months** when the employee leaves employment, or until statutory retirement age.' },
  { feature: 'Employee Choice/Control', pmbs: 'The employee **chooses which IP** to purchase from the approved private insurers. Any **surplus MediSave contribution will accumulate** in the employee\'s account and generate interest.', tmis: 'Employees are **not given the option** to choose whether they wish to be insured under the Group MEI plan.' },
  { feature: 'Minimum Group Size', pmbs: 'No minimum size required for the employer to participate.', tmis: 'Employer must have a group size of **11 or more employees**. Must insure at least **50% of local employees**.' },
  { feature: 'Tax Deduction for Employer', pmbs: 'Employer enjoys a higher tax deduction of **up to 2%** of total employees’ remuneration for adopting the scheme.', tmis: 'Employer enjoys a higher tax deduction of **up to 2%** of total employees’ remuneration. The additional premium is **partially offset** by this higher tax deduction.' },
  { feature: 'Pre-Existing Conditions', pmbs: 'Handling of pre-existing conditions is at the **discretion of the private IP insurer**, who may exclude conditions or charge extra premiums.', tmis: 'Provides **waiver of exclusion** on pre-existing conditions if the employee has been continuously insured under TMIS plans for **12 months** before joining a new TMIS employer.' },
  { feature: 'Policy Coverage Type', pmbs: 'Limited to MediSave-approved Medical Insurance policies (e.g., IPs).', tmis: 'Can purchase **any Group Hospital & Surgical (GHS) Insurance policy** offered in the market (other than those approved under the MediSave Scheme).' },
  { feature: 'Special Features', pmbs: 'N/A (Coverage is through existing national schemes).', tmis: 'Has two main features: **Continuation benefit** and **Transferability benefit**. Requires the issuance of a **Transferable Medical Insurance Certificate (TMIC)** upon employment termination.' },
];


const hiCalculationFormulas = {
    title: 'HI Exam: Core Calculation Concepts',
    description: 'A compilation of the essential formulae and calculation sequences for the HI exam, covering MEI claims, needs analysis, and premium calculations.',
    sections: [
        {
            title: 'I. Medical Expense Insurance (MEI) Claim Calculations',
            description: 'The calculation sequence for expense participation must follow the order: Proration Factor → Deductible → Co-insurance.',
            table: [
                { concept: 'Proration Factor', calculation: '**Pro-rated amount** = Total Medical Expenses × Proration Factor. Applies if admitted to a higher ward than entitled.' },
                { concept: 'Deductible Application', calculation: '**Balance (Claimable Amount)** = Pro-rated amount - Deductible amount.' },
                { concept: 'Co-insurance', calculation: 'A percentage of eligible medical expenses, *in excess of the deductible*, that the insured must personally pay.' },
                { concept: 'Insurer Payout (Post-Deductible)', calculation: '**Insurer Pays** = Balance (Claimable Amount) - Co-insurance payment.' },
                { concept: 'Policyowner Outlay', calculation: '**Policyowner Pays** = Total Medical Expenses - Insurer Pays.' },
                { concept: 'Q8, QSet 2 Total Cash Payout', calculation: 'Total Cash Paid = Sum of deductible portion + Co-insurance portion. *Example: S$1,400 (Bill 1) + S$100 (Remaining Deductible) + S$75 (Co-insurance) = S$1,575*.' },
            ]
        },
        {
            title: 'II. Needs Quantification (Lump Sum / Monthly Income)',
            subSections: [
                {
                    title: 'A. Maintenance Costs (LTC/TPD)',
                    description: 'Provides a lump sum benefit needed to sustain living expenses in the event of TPD.',
                    table: [
                        { concept: 'Net Adjusted Returns', calculation: 'Expected Rate of Return - Annual Inflation Rate. *Example: 4% return - 2% inflation = 2% net adjusted return*.' },
                        { concept: 'Lump Sum Required (Present Value)', calculation: '**Estimated Funds Required** = Yearly Income Needed × **Present Value of an Annuity Due Factor (PVAD)**. *PVAD is from Table A2*.' },
                        { concept: 'Shortfall Amount', calculation: '**Additional Amount Required** = Estimated Funds Required - (Funds available + Existing Insurance with TPD benefit).' },
                    ]
                },
                {
                    title: 'B. Disability Income Insurance (DII) and Hospital Cash',
                    description: 'DII is an income replacement product paid on a regular basis.',
                    table: [
                        { concept: 'DII Protection Needs (Income Method)', calculation: '**DII Protection** = **75% × monthly income** - Existing disability benefit per month.' },
                        { concept: 'Hospital Cash Income Required', calculation: '**Required Daily Benefit** = (Total monthly expenses ÷ 30 days).' },
                        { concept: 'Partial Disability Benefit', calculation: '**Partial Disability Benefit** = [ (PDE - CE) / PDE ] × TDB. (PDE=Pre-disability Earnings, CE=Current Earnings, TDB=Total Disability Benefit).' },
                        { concept: 'Future Value of DII Payout (Escalation)', calculation: '**Total Amount Received** = Monthly benefit × 12 × Duration × **Future Value of Annuity Factor (FVA)**. *FVA is from Table A1*.' },
                    ]
                },
                {
                    title: 'C. Critical Illness (CI) Coverage',
                    table: [
                        { concept: 'CI Adequacy Rule', calculation: 'Recommended Minimum CI Coverage = **4 times** annual income (after considering debts).' },
                    ]
                }
            ]
        },
        {
            title: 'III. Premium and Withdrawal Limits',
            table: [
                { concept: 'Additional Cover (AC) Premium', calculation: 'AC Premium = Total IP Premium - MediShield Life Component Premium.' },
                { concept: 'Cash Outlay for Premiums', calculation: '**Cash Outlay** = Additional Cover Premium - Applicable MediSave Withdrawal Limit (MWL).' },
                { concept: 'MediSave Withdrawal Limits (MWL)', calculation: 'Limits depend on age band. **IP Additional Cover (Age 41-70):** S$600. **CareShield Life Supplement:** S$600 per year.' },
            ]
        },
    ],
    summary: {
        title: 'Summary: Future Value vs. Present Value',
        description: 'Distinguishing between these two concepts is key to selecting the correct formula.',
        table: [
            { concept: 'Expense Participation', purpose: 'Determines the final claim payout amount and the portion borne by the insured.', formula: 'Multi-step process (Proration → Deductible → Co-insurance).' },
            { concept: 'Present Value of Annuity Due (PVAD)', purpose: 'Used to quantify the **lump sum** amount required for long-term maintenance costs (LTC/TPD needs).', formula: 'Table A2' },
            { concept: 'Future Value of Annuity (FVA)', purpose: 'Used to calculate the total accumulated benefits received over time for income replacement products like DII.', formula: 'Table A1' },
            { concept: 'Partial Disability Calculation', purpose: 'Determines the reduced monthly benefit when the insured returns to work with lower earnings.', formula: '(PDE - CE) / PDE × TDB' },
        ]
    }
};

const m9aFramework = {
    wrappers: [
        { name: 'Deposit', detail: 'Bank, No Deposit Insurance' },
        { name: 'Note', detail: 'Issuer Debt, Unsecured Creditor' },
        { name: 'Fund', detail: 'CIS Code, High Admin Cost' },
        { name: 'ILP', detail: 'Insurance Act, Tax Wrapper/Redemption Income' },
    ],
    productTypes: [
        { name: 'Capital Protection', mechanism: 'Zero-Coupon Bond + Long Option', risk: 'Credit Risk of Guarantor', style: 'bg-green-100 dark:bg-green-900/30 border-green-500' },
        { name: 'Yield Enhancement', mechanism: 'Short Put Option (Sell Protection)', risk: 'Principal Conversion (Loss of Cash)', style: 'bg-red-100 dark:bg-red-900/30 border-red-500' },
        { name: 'Participation', mechanism: 'Long Option + Barrier (Knock-Out)', risk: 'Loss of Downside Protection', style: 'bg-blue-100 dark:bg-blue-900/30 border-blue-500' },
    ],
    derivatives: [
        { name: 'Option', detail: 'Right (Buyer) / Obligation (Seller)' },
        { name: 'Future', detail: 'Obligation / Daily Margin' },
        { name: 'Forward', detail: 'Obligation / OTC Risk / No Margin' },
        { name: 'Swap', detail: 'Exchange Cash Flows' },
    ]
};

const m9Reminders = [
    { goal: 'Net Units Purchased', steps: '1. Calculate Allocated Premium (if RP). 2. Calculate Units Purchased (AP/OP). 3. Calculate Bid Price (OP×(1−BOS)). 4. Calculate Units Cancelled (Charges/BP). 5. Net Units = Step 2 - Step 4.' },
    { goal: 'DB4 Payout', steps: '1. Calculate Bid Price (BP). 2. Calculate Unit Value (Units×BP). 3. Calculate DB4 = Max(Unit Value, Sum Assured).' },
    { goal: 'Mortality Charge', steps: '1. Calculate NAR. (If DB3: NAR=Sum Assured. If DB4: NAR=Sum Assured−Unit Value). 2. Apply the rate: (q/1,000) × NAR.' },
]

const m9aReminders = [
    { concept: '1. Max Loss (Buyer)', rule: 'The maximum potential loss for any option buyer (Long Call/Put) is strictly Limited to the Premium Paid.', rationale: 'This is the fundamental benefit of buying an option (The Right).' },
    { concept: '2. Deposit Insurance', rule: 'Structured Deposits are NOT covered by the Deposit Insurance Scheme in Singapore.', rationale: 'They are legally classified as investment products, despite the name.' },
    { concept: '3. Principal Guarantee Risk', rule: 'Capital protection relies entirely on the Creditworthiness of the Bond Issuer. If the issuer defaults, the principal protection fails.', rationale: 'Structured Notes are unsecured debentures (debt).' },
    { concept: '4. Max Gain Strategy', rule: 'A Long Call is the only strategy that provides a bullish view with Limited Downside Risk and Maximum Gearing (Leverage).', rationale: 'The ideal instrument for speculation (Mock Q28).' },
    { concept: '5. Liquidation Priority (ILP)', rule: "In an insurer's liquidation, Policy Owners are granted priority claims over the General Unsecured Creditors under the Insurance Act.", rationale: 'This is the core regulatory safety advantage of an ILP.' },
    { concept: '6. Unsuitable Investor', rule: 'A client with High Risk Appetite but NO Investment Knowledge is generally UNSUITABLE for complex Structured ILPs.', rationale: 'High risk appetite does NOT override the FAA requirement for product comprehension.' },
    { concept: '7. Policy Statement Timeline', rule: 'The annual policy performance statement must be sent within 30 days after each policy anniversary.', rationale: 'This is the mandatory disclosure timeline (Rote Memory).' },
    { concept: '8. Hedge Fund Restriction', rule: 'Structured ILP retail sub-funds are strictly prohibited from investing in Hedge Funds or Funds of Hedge Funds.', rationale: 'This is due to the MAS requirement for daily valuation and liquidity.' },
    { concept: '9. Reinvestment Risk Cause', rule: 'This risk occurs when the issuer calls the bond (redeems it early) because interest rates have fallen.', rationale: 'The investor must then reinvest the principal at a lower, less favorable rate.' },
    { concept: '10. Contango', rule: 'The market condition where the Futures Price is GREATER than the Spot Price (resulting in a Negative Basis).', rationale: 'This reflects the Cost of Carry (storage, financing) included in the futures price (Mock Q21).' }
];

const m9aWrappers = [
    { wrapper: '1. Structured Deposits', issuer: 'Banks', legal: 'Classified as an Investment Product. Regulated by MAS.', feature: '**CRITICAL:** Explicitly **Excluded from the Deposit Insurance Scheme** (Mock Q5). The guarantee is bank-dependent.' },
    { wrapper: '2. Structured Notes', issuer: 'Banks / Financial Institutions', legal: 'Unsecured Debentures (Debt) of the issuer. Regulated by MAS and SGX (if listed).', feature: 'Provides the **Fullest Flexibility** in product design, but exposes the investor to high **Credit Risk** (Mock Q14).' },
    { wrapper: '3. Structured Funds', issuer: 'Fund Management Companies', legal: 'Collective Investment Schemes (CIS). Regulated by MAS Code on CIS.', feature: 'Must comply with **Liquidity/Diversification Rules** (MAS Notice 307), and assets are held in trust (high transparency).' },
    { wrapper: '4. Structured ILPs', issuer: 'Life Insurers Only', legal: 'Life Insurance Policy. Regulated by the Insurance Act and MAS Notice 307.', feature: 'Provides a **minimal death benefit** and policy owners receive **priority claims** over general creditors in liquidation.' },
];

const bondComparison = [
  {
    feature: 'Legal Status',
    conventional: 'A Debt Instrument. The investor is a creditor.',
    portfolio: 'An Insurance Policy that holds fund units.'
  },
  {
    feature: 'Primary Goal',
    conventional: 'Fixed Income & Capital Preservation.',
    portfolio: 'Long-Term Growth & Tax Planning/Asset Protection.'
  },
  {
    feature: 'Asset Type',
    conventional: "Issuer's direct debt obligation (the bond itself).",
    portfolio: 'Units in underlying, fluctuating investment funds (equities, property funds, or bond funds).'
  },
  {
    feature: 'Payout',
    conventional: 'Coupon Payments (Fixed Income) and Principal returned at maturity.',
    portfolio: 'Unit Redemption (selling off parts of the investment for cash) and a Death Benefit.'
  },
  {
    feature: 'Risk',
    conventional: 'Primarily Credit Risk (Issuer default) and Interest Rate Risk.',
    portfolio: 'Primarily Market Risk (NAV fluctuation) and Insurer Credit Risk.'
  }
];

const portfolioBondBreakdown = {
    title: "Portfolio Bonds: An Illustrative Breakdown",
    description: "A Portfolio Bond is formally defined as a Portfolio of Investments with an Insurance Element or an insurance wrapper. It is fundamentally a tax-efficient shell that holds a diverse portfolio of funds chosen by the client.",
    structure: {
        title: "1. The Structure: The Wrapper Concept",
        description: "Unlike a Unit Trust (where you buy units directly), a Portfolio Bond puts a protective layer around your assets.",
        table: [
            { component: 'The Shell (The Policy)', func: 'The Insurance Wrapper. This is a single-premium ILP.', significance: 'Facilitates Tax Planning (in applicable jurisdictions) and Succession Planning (nominating beneficiaries).' },
            { component: 'The Assets (The Interior)', func: 'A vast, flexible selection of funds (CIS, equities, bonds, cash).', significance: 'Provides the Wide Range of Investment Choices—the primary selling point.' },
            { component: 'The "Death Benefit"', func: 'A minimal life insurance component (e.g., 101% of premiums paid).', significance: 'The bare minimum required to legally qualify as a life insurance policy, thus enabling the tax wrapper status.' },
        ]
    },
    flexibility: {
        title: "2. Functional Flexibility: The 'Lifestyle' Policy",
        description: "The main appeal is its ability to adapt to a person's changing financial life without ever changing the policy itself.",
        table: [
            { stage: 'Early Career (Age 35)', goal: 'High Growth', action: 'You invest 100% into High-Risk Equity Funds within the wrapper.' },
            { stage: 'Pre-Retirement (Age 55)', goal: 'High Safety', action: 'You use the Free Switching feature to move 70% of the units from Equity Funds into Fixed Income Funds.' },
            { stage: 'Retirement (Age 65)', goal: 'Steady Income', action: 'You set up Regular Withdrawals by instructing the insurer to periodically redeem units (the source of regular income).' },
        ]
    },
    traps: {
        title: "3. The Unsuitability Traps (What the Exam Tests)",
        items: [
            { title: 'TRAP 1: Not a Bond', description: "The product is NOT a conventional bond, and there is no guarantee of principal." },
            { title: 'TRAP 2: Not for Short-Term', description: "The high initial Product Charges and ongoing fees mean it is unsuitable for investors with a three to five-year time horizon." },
            { title: 'TRAP 3: Income is Consumption', description: "The 'income' is sourced from redemption of units (selling your investment), not from a fixed coupon, meaning you are consuming your capital." }
        ]
    }
};

const participationCertificates = [
  { type: 'Tracker Certificate', downside: '**NO Protection.** Payoff is $1:1$ with the underlying asset.', profile: '**Purely Aggressive.** Tolerates **full, linear market loss** without conditional barriers.', risk: '**Highest** (Identical to stock)' },
  { type: 'Bonus Certificate', downside: '**Conditional Protection.** Pays a bonus unless a specific **Barrier** is touched (knock-out).', profile: '**Highly Aggressive/Experienced.** Accepts the risk that the protection can be **lost completely** if the market touches the barrier even once.', risk: '**Very High**' },
  { type: 'Airbag Certificate', downside: '**Smoothed Protection.** Reduces the rate of loss below the Airbag Level, avoiding a sudden drop in payoff.', profile: '**Moderately Aggressive/Slightly Risk-Averse.** Seeks full participation but demands a **"soft landing"** when the market crashes.', risk: '**High** (Smoothed Loss)' }
];

const m9aFeeComparison = [
    { category: 'I. Core Investment Management Charges (Internal)', charges: [
        { name: 'Management Fee', applies: 'ALL Funds (UT, Structured Funds, ILPs)', rationale: 'Paid to the investment manager for making trading decisions and managing the portfolio.' },
        { name: 'Trustee/Custodian Fee', applies: 'ALL Funds (UT, Structured Funds, ILPs)', rationale: 'Paid to the third party that legally holds the assets (the trust company) for safekeeping.' },
        { name: 'Investment Transaction Costs', applies: 'ALL Funds', rationale: 'Brokerage commissions and transaction taxes incurred when buying/selling assets within the fund.' }
    ]},
    { category: 'II. Acquisition and Exit Charges (External to Fund)', charges: [
        { name: 'Initial Sales Charge (ISC)', applies: 'Unit Trusts, Standard ILPs', rationale: 'Fee paid upfront by the investor to the distributor/adviser for buying the product.' },
        { name: 'Redemption / Exit Charge', applies: 'Unit Trusts, Standard ILPs', rationale: 'Fee paid by the investor for withdrawing capital, especially if redeemed before a specified period.' },
        { name: 'Switching Fee', applies: 'ALL Multi-Fund Products (ILPs, Portfolio Bonds)', rationale: 'Fee paid by the investor for moving money between one sub-fund and another.' }
    ]},
    { category: 'III. Wrapper-Specific Charges (ILP & Portfolio Bonds)', charges: [
        { name: 'Product Charge', applies: 'Portfolio Bonds / Structured ILPs', rationale: 'Administrative fee for setting up the legal insurance wrapper and maintaining the policy\'s structure.' },
        { name: 'Mortality Charge', applies: 'ALL ILPs (Structured & Traditional)', rationale: 'The cost of the insurance element (the minimal death benefit).' },
        { name: 'Early Withdrawal/Surrender Charge', applies: 'ILPs / Portfolio Bonds', rationale: 'Penalty fee for terminating the insurance contract before the full tenure is completed.' },
        { name: 'Valuation/Dealing Account Charges', applies: 'Portfolio Bonds (HNW Wrapper)', rationale: 'Fees levied for processing the high volume of custom transactions and rebalancing decisions.' }
    ]}
];

const trickyDistinction = {
    title: 'The "Tricky" Distinction: Sell Put vs. Covered Call',
    description: 'Many beginners mix these strategies. The difference lies in the timing of the purchase and the client\'s intent to own the stock at the start.',
    strategies: [
        {
            name: 'Covered Call',
            intent: 'Already Owns the stock.',
            acquisition: 'It\'s owned **before** the trade.',
            discount: 'The premium received only **lowers the break-even price** of the stock already held.'
        },
        {
            name: 'Sell a Naked Put',
            intent: 'Wants to Own (later/deferred purchase).',
            acquisition: 'It is acquired **in the future** if the put is exercised against them.',
            discount: 'The premium received acts as a **direct reduction of the purchase price**.'
        }
    ]
};

const interconnectedRiskFramework = {
    chainOfReasoning: {
        title: 'I. The Chain of Reasoning',
        description: 'The professional method links Market Drivers → Option Price → Risk Profile.',
        table: [
            { stage: 'Input (Pricing Factors)', component: 'Interest Rate, Share Price, Dividend, Exercise Price, Time, Volatility', application: 'The **Time Value** of an option is most sensitive to **Volatility** and **Time Remaining**. Increased volatility **increases** the premium for both Call and Put options.' },
            { stage: 'Product Structure', component: 'Intrinsic Value (IV) and Time Value (TV)', application: '**Option Premium = IV + TV**. IV is the immediate profit (always ≥ 0). TV is the cost of flexibility, which decays to zero at expiration.' },
            { stage: 'Output (Risk Profile)', component: 'P/L Payoff Diagram', application: 'The final price, relative to the strike, determines which party has gained or lost. This is where **Max Loss/Gain** is defined.' }
        ]
    },
    riskProfileSummary: {
        title: 'II. Top Four Option Positions: Risk Profile Summary',
        description: 'The ultimate goal is to instantly identify the risk/reward profile of the four fundamental strategies.',
        table: [
            { strategy: 'Long Call (Buy Right to Buy)', view: 'Bullish (Price ↑)', gain: 'Unlimited', loss: 'Limited (Premium Paid)', principle: 'Leverage/Gearing. You pay for the Right to exit if the price falls.' },
            { strategy: 'Long Put (Buy Right to Sell)', view: 'Bearish (Price ↓)', gain: 'Substantial (to zero)', loss: 'Limited (Premium Paid)', principle: 'Portfolio Insurance. Used to protect the value of a physical asset.' },
            { strategy: 'Short Call (Sell Obligation to Sell)', view: 'Bearish/Neutral', gain: 'Limited (Premium Received)', loss: 'UNLIMITED', principle: 'Maximum Risk. You sell the Obligation, exposing you to infinite loss if the price skyrockets.' },
            { strategy: 'Short Put (Sell Obligation to Buy)', view: 'Bullish/Neutral', gain: 'Limited (Premium Received)', loss: 'Substantial (to zero)', principle: 'Acquisition at Discount. You take the risk of acquiring the asset at the fixed strike price if the market crashes.' }
        ]
    }
};

const historicalTerminology = {
    longShort: [
        { term: 'Long', origin: 'Believed to have originated from an ancient accounting system where a \'stock\' (the long end of a tally stick) represented ownership or an asset. It represents a **natural** position where you buy first.', meaning: 'A position where you **own** the security, expecting its price to **rise**. You profit when the price moves up.' },
        { term: 'Short', origin: 'Relates to the position\'s duration or the idea of being "short" of an asset (i.e., owing it). Historically pioneered by those who wanted to profit from a down market.', meaning: 'A position where you have **sold an asset you do not own** (borrowed it), expecting its price to **fall**. You profit when the price moves down, allowing you to buy it back cheaper to return to the lender.' },
    ],
    callPut: [
        { term: 'Call', origin: 'The buyer has the right to **"call the stock away"** from the seller/writer.', meaning: 'The **Right to Buy** the underlying asset at the strike price. The buyer is *bullish* and expects the stock price to rise.' },
        { term: 'Put', origin: 'The buyer has the right to **"put"** (or sell) the stock to the seller/writer.', meaning: 'The **Right to Sell** the underlying asset at the strike price. The buyer is *bearish* and expects the stock price to decline.' }
    ]
};

const optionsStrategyNotecard = [
    { strategy: 'Long Call', action: 'Buy Call', outlook: 'Bullish (Expect stock to rise)', maxProfit: 'Unlimited', maxLoss: 'Premium Paid' },
    { strategy: 'Long Put', action: 'Buy Put', outlook: 'Bearish (Expect stock to fall)', maxProfit: 'Strike Price minus Premium', maxLoss: 'Premium Paid' },
    { strategy: 'Short Call (Naked)', action: 'Sell Call', outlook: 'Bearish/Neutral (Expect fall/flat)', maxProfit: 'Premium Received', maxLoss: '**Unlimited**' },
    { strategy: 'Short Put (Naked)', action: 'Sell Put', outlook: 'Bullish/Neutral (Expect rise/flat)', maxProfit: 'Premium Received', maxLoss: 'Strike Price minus Premium Received' },
    { strategy: 'Long Straddle (Bull Straddle)', action: 'Buy Call & Put @ Same Strike', outlook: 'High Volatility (Expect big move)', maxProfit: 'Unlimited', maxLoss: 'Total Premium Paid' },
    { strategy: 'Short Straddle (Bear Straddle)', action: 'Sell Call & Put @ Same Strike', outlook: 'Low Volatility (Expect little/no move)', maxProfit: 'Total Premium Received', maxLoss: '**Unlimited**' },
];

const exoticOptionsNotecard = [
    { option: 'Asian option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Payoff is determined by the **average price** of the underlying assets over a preset period of time.' },
    { option: 'Forward-start option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'The option **only comes into effect at a future date**.' },
    { option: 'Compound option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'An **option on an option**; the holder receives another option as settlement at expiry.' },
    { option: 'Chooser option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'The investor **chooses whether the option will become a call or a put** by a specified choice date.' },
    { option: 'Barrier option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Activation or termination **depends on the underlying assets crossing or reaching a given barrier level** (e.g., Up-and-out, Down-and-in).' },
    { option: 'Binary option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Pays off either **nothing** or a **predetermined amount**.' },
    { option: 'Rainbow option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Payoff depends on the **best or the worst of two or more risky underlying assets**.' },
    { option: 'Swaption', payoff: 'Max Loss: Limited to Premium Paid', feature: 'An option giving the right to enter into an underlying **swap agreement**.' },
    { option: 'Bermuda option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Can be exercised on **pre-set dates**, including the expiration date.' },
    { option: 'Lookback option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'The holder can choose the **most favourable price** of the underlying assets over the duration of the contract.' },
    { option: 'Extendible option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Enables either the buyer or seller to **extend the maturity date**.' },
    { option: 'Shout option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Holder can **lock in a profit** while still participating in future upside potential.' },
];

const barrierOptionsTerminology = [
    { type: 'Down-and-In', func: 'Activating Barrier', meaning: 'The option is **worthless** unless the asset price trades **DOWN** to the barrier level. Once hit, the option is **IN** (becomes active) .', application: 'Used in Yield Enhancement products to define the "kick-in" level where the downside risk (conversion to shares) begins.' },
    { type: 'Up-and-In', func: 'Activating Barrier', meaning: 'The option is **worthless** unless the asset price trades **UP** to the barrier level. Once hit, the option is **IN** (becomes active).', application: 'Often used to define a scenario where a capital protection feature activates only if the market shows initial strength.' },
    { type: 'Down-and-Out', func: 'Terminating Barrier', meaning: 'The option is **active** until the asset price trades **DOWN** to the barrier level. Once hit, the option is **OUT** (ceases to exist) .', application: 'Used in Participation Products where the option\'s downside protection is "knocked-out" if the market falls too far (e.g., a Bonus Certificate).' },
    { type: 'Up-and-Out', func: 'Terminating Barrier', meaning: 'The option is **active** until the asset price trades **UP** to the barrier level. Once hit, the option is **OUT** (ceases to exist).', application: 'Used to define the maximum profitable level (the cap) where the product automatically terminates (or is "called away").' }
];

const basicOptionStrategies = [
    {
        category: 'Bullish Strategies',
        strategies: [
            { name: '1. Long Calls', action: 'Buy a call option', outlook: 'Bullish (Expect stock to move higher)', reason: 'Attractive due to the combination of **leverage**, **limited downside**, and **unlimited upside** potential.' },
            { name: '2. Covered Calls', action: 'Write (sell) call options on stock **already owned**.', outlook: 'Bullish/Conservative', reason: 'Used by investors who are bullish for the long term but feel the upside is not promising in the near term, generating **additional income**.' },
            { name: '3. Protective Puts', action: 'Buy a put on stock that is **already owned**.', outlook: 'Bullish (But risk-averse)', reason: 'Benefits investors who are mainly bullish about the stock but nevertheless want **downside protection**.' },
            { name: '4. Selling Naked Puts', action: 'Sell a put option **without holding** an offsetting position.', outlook: 'Bullish (Willing to buy stock lower)', reason: 'Used by investors who **wish to own a stock at a discount** relative to its current price.' }
        ]
    },
    {
        category: 'Bearish Strategies',
        strategies: [
            { name: '1. Long Puts', action: 'Buy a put option.', outlook: 'Bearish (Expect stock to move lower)', reason: 'A safer strategy compared to short selling a stock naked, offering **limited downside** and potential for profit from a falling market.' },
            { name: '2. Naked Calls', action: 'Sell a call option **without owning** the underlying stock.', outlook: 'Bearish/Highly Risky (Expect stock to fall/flat)', reason: 'One of the riskiest strategies of all; downside is unlimited, the upside is limited to the premium received.' }
        ]
    }
];

const derivativesSummary = [
    { type: 'Futures and Forwards', explanation: 'Contracts giving the **obligation** to buy (a "call" contract) or sell (a "put" contract) an underlying asset at a specified price on a specified future date.', feature: '**Obligation** for both the buyer and the seller.' },
    { type: 'Options and Warrants', explanation: 'Contracts giving the **right**, but not the obligation, to buy (a "call" contract) or sell (a "put" contract) an underlying security at a specified price (strike price) on or before a specified date.', feature: '**Right, but not the obligation**, for the holder/buyer.' },
    { type: 'Swaps', explanation: 'An agreement where two parties agree to **exchange cash flows** at future dates based on a notional principal amount. Nothing is bought or sold.', feature: '**Mutual Obligation** to exchange cash flows.' },
    { type: 'Contract for Differences (CFD)', explanation: 'A contract between an investor and a provider (broker) allowing the investor to **speculate on the price movements** of an underlying security, typically on margin.', feature: '**No expiry dates**; renewed daily as long as margin is sufficient.' }
];

const assetRiskAssociation = [
    { source: 'Equity (Shares) Price Movement', risk: 'Market Risk (General)', impact: 'The inherent volatility from fluctuations in the stock market prices (e.g., a stock index falls).' },
    { source: 'Individual Company Stock/Bond', risk: 'Issuer-Specific Risk', impact: 'Risk factors that affect only that particular company, such as a credit rating downgrade or a major management scandal.' },
    { source: 'Bonds / Fixed Income', risk: 'Credit Risk (Default)', impact: 'The risk that the issuer of the bond (the guarantor of the principal) fails to meet its payment obligations (i.e., defaults).' },
    { source: 'Foreign Currency', risk: 'Foreign Exchange (FX) Risk', impact: 'The loss on principal when converting a payment denominated in a foreign currency back into the local currency.' },
    { source: 'Interest Rates', risk: 'General Market Risk', impact: 'The fluctuation caused by broad economic conditions, such as rising interest rates or inflation.' },
    { source: 'Fixed Payout Obligation', risk: 'Counterparty Risk', impact: 'The risk that the specific party you contracted with (the swap counterparty, the bond issuer) becomes unable to make the payment due.' },
    { source: 'Leveraged Instruments (e.g., Futures, CFDs)', risk: 'Structural Risk', impact: 'Risks inherent in the product\'s design, such as Gearing (Leverage), which magnifies both gains and losses.' },
];

const derivativeLossProfiles = [
    { instrument: 'Option/Warrant', party: 'Buyer / Holder', position: 'Long Call or Long Put', maxLoss: 'Limited to Cost of Premium', detail: 'The investor loses the entire premium paid to the option, but no more.' },
    { instrument: 'Option/Warrant', party: 'Seller / Writer', position: 'Short Call (Naked)', maxLoss: 'Unlimited', detail: 'Exposed to downside risk when the stock price goes up; downside is unlimited.' },
    { instrument: 'Option/Warrant', party: 'Seller / Writer', position: 'Short Put', maxLoss: 'Limited (Strike Price minus Premium)', detail: "Loss is limited to the underlying asset's price falling to zero." },
    { instrument: 'Futures Contract', party: 'Buyer (Long) or Seller (Short)', position: 'Long or Short', maxLoss: 'Unlimited', detail: 'The downside is unlimited, neither is your upside. The contracts are leveraged, and losses can be huge.' },
    { instrument: 'Contract for Differences (CFD)', party: 'Investor', position: 'Long or Short', maxLoss: 'Greater than Initial Margin', detail: 'CFD is leveraged, and the loss can be greater than the original margin amount.' }
];

const riskProtectionStrategies = [
    { strategy: 'Protective Put', instruments: '**Long Stock + Long Put**', goal: 'Protect the value of a stock already owned from falling prices.', mechanism: '**Caps the maximum loss** on the combined position to the net cost of the premium paid. Provides unlimited upside participation.' },
    { strategy: 'Covered Call', instruments: '**Long Stock + Short Call**', goal: 'Generate income and provide **partial downside protection** from the premium received.', mechanism: 'The **premium received** lowers the break-even price and offsets small market losses. Forgoes unlimited upside potential.' },
    { strategy: 'Short Hedging with Futures', instruments: '**Owns Portfolio + Sells Futures**', goal: 'Protect an existing portfolio of stocks from a market decline.', mechanism: 'Gains on the short futures position **offset losses** on the portfolio holdings. Eliminates the possibility of a gain from a price increase.' },
    { strategy: 'Products Designed to Protect Capital', instruments: '**Fixed Income Instrument + Call Option**', goal: 'Preserve all or a majority of the principal component at maturity.', mechanism: 'The **fixed income instrument** is structured to provide the return of principal. Downside protection is counterbalanced by possible loss of some upside potential.' },
    { strategy: 'Credit Default Swap (CDS)', instruments: '**Swap Agreement**', goal: 'Transfers the **credit risk** of a loan, bond, or note to another party.', mechanism: 'The protection seller pays the buyer the par value of the loan if a defined "credit event" (like default) occurs.' }
];

const swapComparisons = [
    { type: 'Interest Rate Swap', exchange: 'Interest payments on a loan (typically fixed-rate for floating-rate).', goal: "To exploit a party's **comparative advantage** in borrowing/lending markets.", netting: 'Cash flows on the same date **can be and are netted** (same currency).' },
    { type: 'Cross-Currency Swap', exchange: '**Both the principal and interest payments** (in different currencies).', goal: 'To manage **Foreign Exchange (FX) risk** for companies with loans in one currency and revenue in another.', netting: '**No netting**; both principal and interest payments are exchanged (different currencies).' },
    { type: 'Credit Default Swap (CDS)', exchange: '**Fees** (premium) in exchange for a **contingent payment** upon a credit event.', goal: 'To **transfer the credit risk** (default risk) of a credit instrument (bond, note, or loan) to another party.', netting: 'Does not involve netting of periodic interest cash flows, only fee payments and a contingent lump-sum payment upon default.' },
];

const betaConcept = {
    title: 'Beta (β) and Hedge Ratio Calculation',
    description: 'Beta (β) measures the sensitivity of a portfolio\'s price movement to the market\'s price movement. It tells you how volatile an investment is compared to the overall market.',
    betaTable: [
        { beta: 'β > 1', interpretation: 'The asset is **more volatile** than the market.', impact: 'If the market goes up 1%, the asset is expected to go up >1%.' },
        { beta: 'β = 1', interpretation: 'The asset\'s volatility is **the same** as the market.', impact: 'If the market moves 1%, the asset is expected to move 1%.' },
        { beta: '0 < β < 1', interpretation: 'The asset is **less volatile** than the market.', impact: 'If the market goes up 1%, the asset is expected to go up <1%.' },
        { beta: 'β < 0', interpretation: 'The asset moves **opposite** to the market.', impact: 'If the market goes up 1%, the asset is expected to fall.' }
    ],
    hedgeRatio: {
        title: 'Hedge Ratio Calculation (Short Hedging)',
        formula: 'Hedge Ratio = (Value of Portfolio / Price Coverage per Contract) × Portfolio Beta',
        example: {
            question: 'Jimmy, a fund manager, manages a $10,000,000 portfolio with a beta of 1.07. He wants to hedge against a market decline using STI Futures priced at 3000 points, with a $10 multiplier. What should he do?',
            steps: [
                '**Determine Position:** To hedge against a decline, **Sell** futures.',
                '**Calculate Price Coverage per Contract:** 3,000 points × $10/point = $30,000',
                '**Calculate Hedge Ratio:** ($10,000,000 / $30,000) × 1.07 = 333.333 × 1.07 = 356.666',
                '**Round and Conclude:** Round up to the nearest whole number. Jimmy must **Sell 357 STI Futures Contracts**.'
            ]
        }
    }
};

const derivativesForLeverage = {
    title: 'Derivatives for Leverage: Efficient Gearing',
    description: "A fund manager wants to achieve 1.3x leverage (S$13,000 exposure on a S$10,000 cash basis). While they could borrow cash directly from a bank, using derivatives is often cheaper, faster, and more efficient. The derivatives best suited to creating a high level of exposure (leverage/gearing) are those that require a small initial cash outlay (premium or margin) to control a large notional value.",
    leverageTable: [
        { derivative: '1. Futures Contracts', why: 'High Gearing, Low Cost. Futures require only a small Initial Margin to control a large contract value.', mechanism: 'A fund manager can buy a few futures contracts to immediately increase market exposure by S$3,000, paying only a fraction of that amount as margin.' },
        { derivative: '2. Options Contracts', why: 'Max Gearing, Defined Cost. Buying options (Long Calls) gives the buyer control over the asset for only the cost of the Premium.', mechanism: 'The manager pays a small premium to gain the upside exposure of a S$3,000 asset, providing huge leverage. *This is often preferred as the loss is capped at the premium.*' },
        { derivative: '3. Equity Swaps', why: 'Total Return Exposure. Swaps allow the exchange of asset performance without ever owning the underlying assets.', mechanism: 'The manager can gain the total return exposure of S$3,000 worth of stock by simply paying the financing charges on that notional value. This is highly efficient capital use.' }
    ]
};

const forwardPricingTVMRule = {
    title: 'Forward Pricing: The Time Value of Money Rule',
    description: "Explains why interest cost and storage cost in the Cost of Carry are calculated separately.",
    content: [
        "The reason we cannot simply add up interest rates and flat storage costs before applying the time period is because of the **Time Value of Money (TVM)**. Interest must be compounded on the principal (the Spot Price), while storage is a separate flat expense.",
        "**Correct Formula:**",
        "`Forward Price = Spot Price + (Interest Cost + Storage Cost)`",
        "Where `Interest Cost = Spot Price × Rate × Time`",
        "And `Storage Cost = Annual Storage Cost × Time`",
        "The components must be calculated separately to correctly account for the fact that interest is a charge on the principal amount being financed."
    ]
};

const structuredIlpComparison = [
    { feature: 'Fund Selection', standard: '**YES, Policy Owner Chooses.** The owner selects from a list of multiple available Unit Trusts.', structured: '**NO, Limited or NO Choice.** The owner chooses the ILP itself, which contains a single, fixed investment sub-fund.', rationale: 'The **Structure** (ZCB + Option) is highly complex and designed to achieve one specific payoff, so it cannot be diluted across external funds.' },
    { feature: 'Investment Risk', standard: 'Market risk of the chosen Unit Trusts.', structured: '**Counterparty Risk** and **Liquidity Risk** of the embedded derivatives.', rationale: 'The focus shifts from general **Market Risk** to specific **Structural Risk**.' },
    { feature: 'Complexity', standard: 'Low to Medium.', structured: '**High.** Requires specialized knowledge (M9A).', rationale: 'The high complexity dictates the strict suitability rules for these products.' },
];

const counterpartyRiskConcept = {
  title: 'Counterparty Risk: The Zero-Risk Scenario',
  description: 'Understanding how and when counterparty risk can be completely eliminated for derivatives.',
  definition: 'Counterparty Risk (CR) is the risk that the party on the other side of a transaction will default before the contract is settled. This risk is a primary structural concern in all structured products that use derivatives (options, swaps, forwards).',
  zeroRiskMechanism: 'CR is reduced to zero ONLY when a central entity guarantees the trade. For exchange-traded products like Futures, this role is performed by a Central Clearing House (CCH), which becomes the buyer to every seller and the seller to every buyer. Since the CCH is backed by strict collateral rules (margins), the risk of its default is considered negligible or zero.',
  comparison: [
    { type: 'Futures (Exchange-Traded)', cr: 'Zero (Guaranteed by Clearing House)' },
    { type: 'Forwards, Swaps, OTC Options', cr: 'High (Bilateral agreement, requires collateral to mitigate)' },
  ],
  examTrap: 'For Over-The-Counter (OTC) products, collateral only **reduces** CR but **does not eliminate** it, and introduces its own Collateral Risk. Only trading through a central exchange reduces CR to zero.'
};

const regulatoryInstruments = [
    { instrument: 'Insurance Act 1966', purpose: 'Governs Insurers and ILPs', impact: 'Provides the legal framework for all life insurance products, including ILPs. Crucially, it grants **policy owners priority claims** over general creditors (quasi trust status) in case of insurer liquidation.' },
    { instrument: 'Financial Advisers Act 2001 (FAA)', purpose: 'Governs the Sale and Advisory Process', impact: 'Ensures that financial advisers meet **suitability requirements** (Know Your Client/Product) and follow MAS Guidelines on Fair Dealing when recommending ILPs and structured products.' },
    { instrument: 'Code on Collective Investment Schemes (CIS Code)', purpose: 'Governs Investment Fund Management', impact: 'Fosters retail investor confidence by setting strict investment guidelines on issues like **liquidity, concentration, and counterparty risk limits** for Unit Trusts. It also applies to ILP funds via Notice No: MAS 307.' },
    { instrument: 'Notice No: MAS 307 (ILP Notice)', purpose: 'Applies CIS Rules to ILPs', impact: 'A specialized notice that ensures ILP sub-funds (which are not trusts) comply with the same **investment guidelines** as regular CIS funds to maintain regulatory consistency.' },
    { instrument: 'Collateral', purpose: 'Mitigates Counterparty Risk (OTC)', impact: 'Physical assets (cash, securities) deposited by a counterparty to cover potential losses if they default on their obligation in a private (OTC) transaction.' }
];

const ilpGovernanceRisks = [
  { category: '1. Liquidity Risk', definition: 'The risk that assets cannot be sold quickly enough at their fair value to meet policyholder redemptions.', mandate: '**Assets must be liquid** and subject to **reliable, verifiable valuation on a daily basis**. Funds are **prohibited from investing in hedge funds** (due to their illiquid nature).' },
  { category: '2. Concentration Risk', definition: 'The risk of excessive loss due to a large exposure to a single security, issuer, or market segment.', mandate: '**Capped at a certain percentage** of the fund’s Net Asset Value (NAV). This enforces diversification.' },
  { category: '3. Credit Risk on Securities Lending', definition: 'The risk that the borrower in a securities lending agreement defaults, leading to loss of the loaned security.', mandate: '**Borrower must meet a minimum credit rating.** Collateral (usually cash/liquid bonds) **must be greater than 100%** of the loaned securities\' value.' },
  { category: '4. Counterparty Risk on OTC Transactions', definition: 'The risk that the derivative counterparty (e.g., the bank providing the options/swaps) defaults.', mandate: '**Capped at a certain percentage** of the fund’s NAV. Derivatives used must be able to be **sold, liquidated, or closed by an offsetting transaction at any time at their fair value**.' },
  { category: '5. Financial Derivatives Risk', definition: 'The risk that the complex derivatives used cannot be fairly priced or easily exited.', mandate: 'Derivatives must be **liquid** and subject to **reliable and verifiable valuation on a daily basis**.' },
];

const disclosureMandates = {
    title: "ILP Disclosure Mandates (MAS Requirements)",
    description: "The two phases of disclosure: Point-of-Sale (before signing) and After-Sales (ongoing reporting).",
    pos: [
        { type: "Product Summary / PHS", purpose: "A concise, standardized summary of the product's objective, key features, and primary risks (Credit, Liquidity, Counterparty).", focus: "Provides a simplified, comparative tool for the client." },
        { type: "Benefit Illustration", purpose: "Projection of the potential policy cash values based on two different assumed investment rates (e.g., 4% and 8% returns).", focus: "Sets realistic expectations for long-term costs and non-guaranteed growth." },
        { type: "Policy Document", purpose: "The complete legal contract detailing all terms, conditions, and exclusions, including the legal obligations of the policy owner.", focus: "Defines the legal relationship and cancellation terms." },
        { type: "Fees and Charges", purpose: "Full itemization of all payable charges: Mortality, Surrender, Fund Management, Product Charges, and Dealing Fees.", focus: "Ensures full transparency regarding the high cost structure of the ILP." },
        { type: "Subscription, Redemption, Switching", purpose: "Details the pricing rules (Bid/Offer), procedures, and fees associated with moving money in, out, and between sub-funds.", focus: "Clarifies the costs associated with Liquidity and Investment Control." },
        { type: "Conditions for Suspension of Dealings", purpose: "Explains the specific scenarios (e.g., asset illiquidity, extreme market volatility) under which the insurer may temporarily stop valuing or trading units.", focus: "Discloses the risk of being unable to redeem during a crisis." }
    ],
    afterSales: [
        { type: "Policy Statements", purpose: "Statement on the policy's performance and current value.", focus: "Must be sent at least once a year, within 30 days after each policy anniversary." },
        { type: "Semi-Annual Fund Report", purpose: "Report on the fund's investment performance for the first half of the financial year.", focus: "Sent within 2 months of the financial half-year end." },
        { type: "Annual Audit Report / Fund Reports", purpose: "Reports audited financials, fund performance, and compliance status for the full year.", focus: "Sent within 3 months of the financial year-end." }
    ]
};

const wrapperDisadvantages = [
    { wrapper: '1. Structured Deposit', issuer: 'Banks', disadvantage: 'Returns are lower (in general) owing to the cost of providing return of capital.', rationale: 'The fixed-income component required to guarantee the principal costs money, which reduces the potential upside return available to the investor.'},
    { wrapper: '2. Structured Note', issuer: 'Issuers', disadvantage: 'Investors are unsecured creditors of the issuer in the event of liquidation.', rationale: 'Notes are typically unsecured debentures. If the issuer defaults, the noteholder has no collateral backing their claim.'},
    { wrapper: '3. Structured Fund', issuer: 'Fund Managers (CIS)', disadvantage: 'Administrative cost is higher due to operating cost of the fund.', rationale: 'Funds require a prospectus and involve operating costs for the fund structure itself (trustee, administration), leading to higher overall fees.'},
    { wrapper: '4. Structured ILP', issuer: 'Life Insurers', disadvantage: 'Insurers typically outsource the structuring, which adds an additional layer of cost.', rationale: 'The life insurer often relies on a third-party investment bank for the complex derivative structuring, adding an extra layer of cost compared to a simpler Unit Trust.'}
];


const res5Reminders = [
    { topic: 'FAR', requirement: 'Registering personal interest in a listed specified product', timeframe: 'Within 7 days', context: 'MAS regulation to manage conflicts of interest.' },
    { topic: 'FAA-N17 (Suspicious Incidents)', requirement: 'Reporting a suspicious incident', timeframe: 'Within 5 working days', context: 'Requirement for FAs to report incidents to MAS.' },
    { topic: 'CPD Hours (New FAR)', requirement: 'Minimum Supplementary CPD hours', timeframe: '24 hours', context: 'First-year training requirement for a new life insurance representative.' },
    { topic: 'CPD Hours (Experienced FAR)', requirement: 'Standard Minimum Annual CPD hours', timeframe: '15 hours', context: 'Total minimum annual training after the first year.' },
    { topic: 'AML/CFT Record Retention', requirement: 'Minimum period to retain CDD records after termination', timeframe: '5 years', context: 'Statutory minimum under MAS AML/CFT Notice (e.g., FAA-N06).' },
    { topic: 'Free-Look Period', requirement: 'Client\'s right to cancel an insurance policy', timeframe: '14 days', context: 'Statutory cooling-off period after policy delivery.' },
    { topic: 'Incontestability Clause', requirement: 'Time period policy remains open to contest', timeframe: 'Typically 2 years', context: 'Common contractual term from issue or reinstatement date.' },
    { topic: 'Suicide Clause', requirement: 'Time period during which death by suicide voids the policy', timeframe: '1 year', context: 'Common contractual term.' },
    { topic: 'Policy Lapsation', requirement: 'Grace period for paying overdue premium', timeframe: '30 or 31 days', context: 'Standard contractual period to keep policy in force.' },
    { topic: 'Reinstatement', requirement: 'Max period to reinstate a lapsed policy', timeframe: 'Usually 2 or 3 years', context: 'Varies by insurer, but typically 2-3 years from lapse date.' },
];

const res5Hierarchy = [
    { level: '1. Primary Legislation (The Acts)', type: 'Example: Financial Advisers Act (FAA), Insurance Act.', status: 'Statutory Law', compliance: 'Mandatory. The foundational laws passed by Parliament that grant power to MAS.' },
    { level: '2. Secondary Legislation (Regulations)', type: 'Example: Financial Advisers Regulations (FAR).', status: 'Statutory Instruments', compliance: 'Mandatory. Rules created by the Minister or MAS with the full force of law.' },
    { level: '3A. Tertiary (Notices)', type: 'Example: FAA-N20 (Balanced Scorecard), FAA-N17 (Suspicious Incidents).', status: 'Mandatory Requirements', compliance: 'Mandatory. Direct instructions from MAS. Failure to comply is a breach of the Act.' },
    { level: '3B. Tertiary (Guidelines & Circulars)', type: 'Example: Circulars on disclosure standards, risk management guides.', status: 'Best Practice/Advisory', compliance: 'Expected. Not legally binding, but MAS may cite non-adherence as evidence of a breach of a higher-level statutory duty.' }
];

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

const bscfAuditCategories = [
    { id: 1, category: 'Fact-Finding & Needs Analysis', kpi: 'KPI 1 (Understanding Needs)', focus: 'Completeness and accuracy of client data, risk profile, and financial objectives.' },
    { id: 2, category: 'Product Suitability', kpi: 'KPI 2 (Suitability)', focus: 'The product recommended is appropriate for the client\'s needs, risk profile, and investment time horizon.' },
    { id: 3, category: 'Disclosure & Transparency', kpi: 'KPI 3 (Adequacy of Disclosure)', focus: 'All material facts, risks, costs, and policy features were fully explained and documented (e.g., non-guaranteed benefits).' },
    { id: 4, category: 'Documentation Standards', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'All forms are signed, dated, and complete; the basis of recommendation is clearly recorded.' },
    { id: 5, category: 'Anti-Money Laundering (AML) / KYC', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'Verification of identity, source of funds/wealth, and screening against watchlists.' },
    { id: 6, category: 'Complaint Handling', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'Complaints were properly recorded, investigated, and handled according to firm and regulatory timelines.' },
    { id: 7, category: 'Ethical Breaches / Misconduct', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'General ethical failures, misrepresentation, or unauthorized transactions (these often lead to Category 1 infractions).' },
    { id: 8, 'category': 'General Regulatory Compliance', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'Compliance with other technical statutory requirements (e.g., proper representative licensing status).' },
];

const bscfInfractionCategories = [
    { category: 'Category 1 (Cat 1)', severity: 'Most Severe Breaches. Conduct that has a material adverse impact on the client\'s interests OR impinges on the fitness and propriety (integrity) of the representative.', consequence: 'Automatic Grade \'E\' (Lowest Score). Results in maximum financial penalty (near 0% SVI entitlement) and mandatory severe remediation.', examples: 'Churning (unsuitable switching), falsification of client signatures, misrepresentation (e.g., calling an ILP a guaranteed savings plan).' },
    { category: 'Category 2 (Cat 2)', severity: 'Less Severe Breaches. Failures that do not fall under Category 1 (i.e., technical or less material breaches that do not question the representative\'s basic honesty).', consequence: 'Graded based on volume. The final BSC Grade (e.g., B, C, or D) depends on the number or percentage of cases found with Category 2 infractions.', examples: 'Minor omission of product feature disclosure, incomplete documentation (e.g., missing a date), failure to fully record basis of recommendation (but recommendation was suitable).' },
];

const redemptionDeadlines = [
    { type: 'Complex/Funds-of-Funds', deadline: 'T + 7 business days', rationale: "Applies when an ILP sub-fund invests in another scheme, requiring extra time for the underlying transaction to settle. This is the maximum standard period for most complex funds." },
    { type: 'Bond and Money Market', deadline: 'T + 4 business days', rationale: 'Standard period for highly liquid, low-risk funds, as they settle quickly.' },
    { type: 'All Other ILP Sub-Funds', deadline: 'Within 6 business days', rationale: "A default or general period for sub-funds that don't fit the T+4 or T+7 categories." },
    { type: 'Property Funds', deadline: 'Up to 12 months', rationale: 'Property is illiquid. Managers can defer redemptions for much longer because physical assets cannot be liquidated quickly.' },
];

const standardOfConduct = [
    { duty: 'Duty of Care & Skill', term: 'Reasonable Care and Judgment', requirement: 'FAs must exercise the care, skill, and diligence that a prudent person would exercise when providing advice.', guideline: 'FAA-G04' },
    { duty: 'Duty of Impartiality', term: 'Objectivity', requirement: "FAs must act without bias or conflict of interest, ensuring recommendations are fair and based solely on the client's needs.", guideline: 'FAA-G04' },
    { duty: 'Highest Duty', term: 'Utmost Good Faith (Uberrima Fides)', requirement: 'All parties (insurer and client) must disclose all material facts honestly.', guideline: 'Insurance Act' },
    { duty: 'Core Client Focus', term: "Act in the Client's Best Interest", requirement: "The adviser's actions and recommendations must prioritize the client's financial well-being.", guideline: 'Financial Advisers Act (FAA)' },
    { duty: 'Risk Mitigation', term: 'Know Your Client (KYC)', requirement: "A comprehensive understanding of the client's financial situation, risk appetite, knowledge, and investment objectives.", guideline: 'FAA-N06 (AML/CFT)' },
    { duty: 'Process Integrity', term: 'Suitability', requirement: 'The recommendation must be appropriate for the client, based on the information gathered during KYC/Fact-Finding.', guideline: 'FAA-N16' },
];

const fairDealingOutcomes = [
  { outcome: 'Outcome 1', focus: 'Culture', definition: 'Clients are dealing with financial institutions where fair dealing is their core culture.' },
  { outcome: 'Outcome 2', focus: 'Products & Services', definition: 'Financial institutions offer products and services that are suitable for their target segments.' },
  { outcome: 'Outcome 3', focus: 'Competency', definition: 'Financial institutions have competent representatives to provide appropriate recommendations.' },
  { outcome: 'Outcome 4', focus: 'Disclosure', definition: 'Customers receive clear, relevant, and timely information to make informed financial decisions.' },
  { outcome: 'Outcome 5', focus: 'Complaints', definition: 'Financial institutions handle customer complaints in an independent, effective, and prompt manner.' },
];

const churningSwitching = [
    { term: 'Switching', definition: 'The act of replacing an existing product with a new one.', status: 'Legal, but Highly Regulated', focus: 'Only acceptable if it demonstrably puts the client in a better position (e.g., lower cost, better benefits).' },
    { term: 'Churning', definition: 'Unethical switching where the primary motivation is to generate new commission at the client\'s expense.', status: 'Illegal/Unethical (Category 1 Infraction)', focus: 'A severe breach of the FAA and Code of Conduct, often causing financial detriment to the client.' }
];

const indemnityVsBenefit = [
    { feature: 'Legal Principle', indemnity: 'Indemnity (You cannot profit from a loss).', benefit: 'Contingency (Payment is contingent on a defined event).' },
    { feature: 'Purpose of Payout', indemnity: 'To restore the policyholder to the financial position they were in immediately before the loss occurred.', benefit: 'To pay a fixed, agreed-upon sum (the sum assured) upon the happening of a specific event.' },
    { feature: 'Claim Payout Rule', indemnity: 'Proportionality applies. If the loss is covered by multiple policies, the total claim is split proportionally among all insurers, so the total payout does not exceed the loss.', benefit: 'No Proportionality. Each policy pays its full sum assured, regardless of other policies or the exact financial loss incurred.' },
    { feature: 'Proof Required', indemnity: 'Proof of the actual financial loss (e.g., repair bills, medical invoices).', benefit: 'Proof of the occurrence of the event (e.g., death certificate, doctor\'s diagnosis of a covered illness).' },
    { feature: 'MAS Policy Status', indemnity: 'Often classified as General Insurance or Indemnity Health Insurance (like Integrated Shield Plans).', benefit: 'Classified as Life Insurance or Benefit Health Insurance.' },
];

const bscfGrading = [
    { range: '75% and above', grade: 'Satisfactory', mockTerm: 'Good, Excellent', meaning: 'Standard Compliance. The supervisor has met the required standards of oversight. They receive their full (or near-full) specified variable income.' },
    { range: '50% to < 75%', grade: 'Needs Improvement', mockTerm: 'Average', meaning: 'Warning/Remediation Required. The supervisor\'s oversight is deficient. They receive a reduced specified variable income and must undergo mandatory review and take remedial action on their team.' },
    { range: 'Less than 50%', grade: 'Unsatisfactory', mockTerm: 'Acceptable, Poor', meaning: 'Severe Breach. The supervisor has consistently failed to oversee their team\'s compliance. They receive the lowest possible variable income and face stringent remediation, potentially including demotion or removal from a supervisory role.' }
];

const fitAndProperTimeframes = [
    { criterion: 'Financial Soundness', requirement: 'Declaration regarding bankruptcy, ability to meet financial obligations, and financial mismanagement.', timeframe: 'Within the past 10 years', rationale: 'Measures sustained financial stability and integrity.' },
    { criterion: 'Criminal/Civil Proceedings', requirement: 'Declaration regarding involvement in civil proceedings (e.g., fraud, dishonesty) and criminal convictions.', timeframe: 'Within the past 5 years', rationale: 'Assesses recent history of dishonesty or non-compliance.' },
    { criterion: 'Regulatory Action', requirement: 'Declaration of disciplinary actions, withdrawal of licenses, or adverse findings by other financial regulators.', timeframe: 'Within the past 5 years', rationale: 'Assesses recent history of regulatory non-compliance.' },
    { criterion: 'Previous Employment History', requirement: 'Declaration of employment history, focusing on periods of unemployment or termination due to misconduct.', timeframe: 'Within the past 5 years', rationale: 'Tracks the continuous professional career path.' },
    { criterion: 'ACMF Corporate Track Record', requirement: 'Minimum proven track record for a foreign entity (ABC) seeking approval under the ASEAN Professional Mobility Framework.', timeframe: '5 years', rationale: 'Ensures the entity has a stable operational history before being granted cross-border privileges.' },
    { criterion: 'Competence (Managerial)', requirement: 'Minimum relevant managerial experience for a CEO, Director, or high-level Fund Manager.', timeframe: '3 years', rationale: 'Ensures adequate, current expertise to manage the business or investment strategy.' },
];

const acmfCriteria = [
    { focus: 'Foreign Firm (ACMF Participant)', criteria: 'Financial Soundness', rationale: 'The foreign firm must demonstrate it is financially sound and has conducted business in an efficient, honest, and fair manner.', timeframe: '5 years (Corporate Track Record)' },
    { focus: 'Foreign Firm (Regulatory Status)', criteria: 'Licensed Status', rationale: 'The firm must be licensed or otherwise authorised to conduct relevant financial advisory services in a participating ASEAN country and be subject to supervision.', timeframe: 'N/A' },
    { focus: 'Recognised Representative (Age)', criteria: 'Minimum Age', rationale: 'The individual who is a Recognised Representative (RR) must meet the fundamental age requirement.', timeframe: 'At least 21 years old' },
    { focus: 'Recognised Representative (Fit & Proper)', criteria: 'Fit & Proper Criteria', rationale: 'The individual RR must satisfy the Fit and Proper criteria set out under MAS guidelines (FSG-G01), covering integrity, competence, and financial soundness.', timeframe: '5 & 10 years (Declaration Look-back)' },
    { focus: 'Permitted Activity Scope', criteria: 'Limited Advice Scope', rationale: 'The RR is restricted. They are permitted to: 1. Issue research analysis/reports 2. Give general advice to investors. PROHIBITED from giving personalized advice.', timeframe: 'No personalized advice' },
    { focus: 'Singapore Entity (Oversight)', criteria: 'Local Supervision', rationale: 'The Singapore Entity (licensed or exempt FA) that partners with the foreign firm must ensure the RR is attached to them and a full supervision.', timeframe: 'N<A' },
    { focus: 'Retail Client Requirement', criteria: 'Accompanying Employee', rationale: 'If the RR is meeting any retail client (i.e., not an Accredited or Expert Investor), the Singapore Entity must ensure the RR is accompanied at all times by an authorized employee or representative of the Singapore Entity.', timeframe: '"At all times" with retail clients' },
];

const marketConductSafeguards = [
    { id: 1, focus: 'Post-Sale Assurance', requirement: 'Conduct call-backs or surveys to all customers prospected at public places/retailers, before or during the free-look/cooling-off period, to ensure comprehension.', relevance: 'Mitigation for high-pressure sales/impulse purchases.' },
    { id: 2, focus: 'Oversight', requirement: 'Conduct regular mystery shopping and site visits to monitor representatives\' marketing, sales, and advisory practices.', relevance: 'Auditing the field marketing teams.' },
    { id: 3, focus: 'Marketing Material', requirement: 'Ensure marketing materials are clear, fair, and not misleading, and that they comply with all advertising regulations.', relevance: 'Ensuring honesty and clarity in collateral.' },
    { id: 4, focus: 'Location Management', requirement: 'Ensure the physical environment (e.g., booth size, lighting, noise) is adequate and conducive for conducting a proper sales and advisory session.', relevance: 'Controlling the physical sales environment.' },
    { id: 5, focus: 'Separation of Roles', requirement: 'Clearly differentiate the roles of the FI and any collaborating retailer (e.g., co-branded events) to avoid customer confusion.', relevance: 'Clarity on whose product is being sold.' },
    { id: 6, focus: 'Disclosure of Identity', requirement: 'Ensure representatives clearly disclose upfront their identities and the FI they represent (and the relationship with any third-party products).', relevance: 'Honesty and transparency from first contact.' },
    { id: 7, focus: 'Prospecting Boundaries', requirement: 'Representatives should only prospect in the immediate vicinity of the sales booth and must not be unreasonably persistent (anti-harassment).', relevance: 'Preventing aggressive or harassing sales tactics.' },
    { id: 8, focus: 'Handling of Cash/Cheques', requirement: 'Have adequate controls in place to secure any payments (cash or cheques) collected from customers at the sales location.', relevance: 'Preventing fraud and mishandling of customer assets.' },
    { id: 9, focus: 'Complaint Management', requirement: 'Ensure proper channels are available for customers to submit market conduct complaints, and handle them effectively and promptly.', relevance: 'Post-sale feedback loop.' },
    { id: 10, focus: 'Training and Competency', requirement: 'Ensure that all representatives engaging in marketing and distribution are adequately trained on the FSG-G02 guidelines and internal standards.', relevance: 'Ensuring the sales force is knowledgeable and compliant.' },
    { id: 11, focus: 'Gifts and Enticements', requirement: 'Ensure that any gift offered to customers does not influence the decision to purchase a product (gifts should not be prominently displayed or actively promoted).', relevance: 'Preventing sales from being driven by enticement/bribery rather than need.' },
    { id: 12, focus: 'Payment Security', requirement: 'Ensure that marketing and distribution arrangements, including payment and data handling, do not compromise the security or confidentiality of customer information.', relevance: 'Protecting customer data integrity during the sales process.' },
];

const marketMisconductTypes = [
    { id: 1, type: 'Insider Trading', description: 'Trading based on non-public, price-sensitive information.' },
    { id: 2, type: 'False Trading', description: 'Creating a misleading appearance of active trading (e.g., wash sales).' },
    { id: 3, type: 'Market Rigging', description: 'Artificially controlling or manipulating the price of securities.' },
    { id: 4, type: 'Market Manipulation', description: 'Artificially raising or lowering the price of securities through deceptive means.' },
    { id: 5, type: 'Deceptive Conduct', description: 'Engaging in conduct, in relation to any financial product, that is likely to deceive or mislead.' },
    { id: 6, type: 'Dissemination of False or Misleading Information', description: 'Circulating false information about a security that may affect its price.' },
    { id: 7, type: 'Fraudulently Inducing Trading', description: 'Making dishonest statements, promises, or forecasts to encourage trading.' },
];

const cisConcepts = {
    title: 'Collective Investment Schemes (CIS) & ILP Sub-Funds',
    description: 'Rules governing Unit Trusts, ILP sub-funds, and their management under the MAS Code on CIS.',
    definition: 'A CIS pools money from multiple investors to invest in a portfolio of assets. Unit Trusts and ILP sub-funds are common examples. They are regulated to ensure investor protection.',
    sections: [
        {
            title: 'ILP Sub-Fund Investment Restrictions (Retail)',
            points: [
                '**Prohibited Investments:** Retail ILP sub-funds are strictly prohibited from investing in Hedge Funds or Funds of Hedge Funds. This is due to liquidity concerns and the difficulty of daily valuation required by MAS.',
                '**Derivatives:** Use of derivatives is generally limited to hedging purposes. Any derivatives used must be liquid and able to be closed out at fair value at any time.',
            ],
        },
        {
            title: 'Performance Fee Calculation: HWM vs. Other Methods',
            points: [
                '**High Water Mark (HWM):** The HWM is the highest Net Asset Value (NAV) per unit the fund has ever achieved. This is the **standard regulatory requirement** for calculating performance fees. A fee can **only** be charged if the current NAV exceeds the HWM, preventing managers from earning fees for recovering prior losses.',
                '**Fulcrum Fee:** A fee that adjusts symmetrically (up or down) based on the fund\'s performance relative to a pre-defined benchmark or index. Not the standard for CIS.',
                '**Hurdle Rate:** A minimum rate of return (e.g., 5%) that a fund must achieve before any performance fee can be charged. Often used in conjunction with HWM.',
                '**Exam Note:** If a question asks for the basis of a performance fee calculation for a CIS, the answer is the **"High water mark arrangement"**.',
            ],
        },
        {
            title: 'Risk Management: Global Exposure Calculation (NAV & VaR)',
            points: [
                '**Commitment Approach (Default):** This simpler method converts all derivative positions into an equivalent position in the underlying asset. It imposes a hard leverage limit of **100% of the scheme\'s Net Asset Value (NAV)**, meaning the fund\'s total exposure cannot exceed its NAV.',
                '**Value-at-Risk (VaR) Approach (Advanced):** This sophisticated method uses advanced statistical models to estimate the potential loss to the fund at a given probability over a specific time. Funds using complex derivative strategies **must** use the VaR approach.',
                '**Back-Testing & Color Zones:** To ensure VaR models are accurate, managers must perform back-testing. When actual losses exceed the VaR estimate, it\'s an "exception". The number of exceptions over 250 days determines the zone: <ul><li class="ml-4"><span role="img" aria-label="Green circle">🟢</span> **Green Zone (0-4 exceptions):** Acceptable.</li><li class="ml-4"><span role="img" aria-label="Yellow circle">🟡</span> **Yellow Zone (5-9 exceptions):** Warning. Requires explanation.</li><li class="ml-4"><span role="img" aria-label="Red circle">🔴</span> **Red Zone (10+ exceptions):** Model failure, leading to penalties.</li></ul>'
            ]
        },
        {
            title: 'Dealing Frequency (Liquidity)',
            points: [
                '**The Rule:** To ensure investor protection and liquidity, the MAS Code on CIS mandates a minimum dealing frequency. For a typical CIS offered to retail investors, the fund must have a policy for dealing **at least once a month**.',
                '**Context:** While most highly liquid funds deal daily, this monthly minimum covers funds with less liquid assets, like certain structured products or unlisted securities.',
                '**Exception (Property):** Funds that invest in highly illiquid assets, such as property, have special provisions allowing for **deferred redemption** for up to **12 months**.'
            ]
        }
    ],
};

const misalignedInterestConcept = {
  title: 'Core Concept: Misaligned Interest',
  description: 'This concept describes the root cause of misconduct, where an adviser\'s commercial gain is prioritized over the client\'s best interests.',
  definition: [
    { term: 'Aligned Interest (The Goal)', definition: "The financial adviser's interests (commissions, sales targets, firm profits) are aligned with the client's interests (getting suitable advice, achieving financial goals)." },
    { term: 'Misaligned Interest (The Failure)', definition: "Occurs when the adviser prioritizes their own, or their firm's, commercial gain over the client's interests. This misalignment is the root cause of misconduct like churning and misrepresentation." },
  ],
  alternatives: [
    { term: 'Confuse customer with jargon', classification: 'Failure of Disclosure & Fair Dealing Outcome 4 (Clear, relevant, and timely information).', rationale: 'This is a failure of communication/competency, not necessarily a personal gain/privacy violation.' },
    { term: 'Deny valid claims of customer', classification: 'Failure of Claims Process & Fair Dealing Outcome 5 (Prompt and effective complaint/claim handling).', rationale: 'This is a failure of administration/claims processing, usually after the sale.' },
    { term: 'Mishandle customer complaints', classification: 'Failure of Complaints Procedure (Covered under BSCF Infraction Category 6).', rationale: 'This is an operational/procedural failure, not the misuse of private information for personal gain.' },
  ],
  rationale: '<b>Violating customer privacy</b> is a direct manifestation of an adviser prioritizing their own interest (e.g., selling client data or using it for personal gain) over the client’s fundamental right to confidentiality. This is a clear example of misaligned interest.'
};

const lifeInsuranceFormConcept = {
    title: 'Concept: Applicability of the Life Insurance Form',
    description: 'Understanding which insurance products require the full, regulated "Life Insurance Form" and which are exempt.',
    definition: 'The official "Life Insurance Form" (related to the Proposal Form and Product Summary) is mandatory for policies where the core benefit is based on mortality or long-term morbidity risk, requiring comprehensive medical and financial underwriting.',
    sections: [
        {
            title: 'Products COVERED by the Life Insurance Form',
            points: [
                '**Life Insurance (Term, Whole Life, Endowment):** These are the primary products, directly tied to mortality risk and financial planning.',
                '**Health Insurance (Medical, Critical Illness):** These products involve significant medical underwriting and are issued by life insurers.',
                '**Accident Insurance (Riders/Standalone):** When issued by life insurers, these often fall under the same regulatory forms due to their connection with mortality/morbidity risk assessment.'
            ],
        },
        {
            title: 'Products Generally EXCLUDED (Inapplicable)',
            points: [
                '**Personal Insurance / Personal Accident (PA) Policies:** These are often the key exception. PA policies focus solely on accidental injury/death and typically have much simpler underwriting. They are often issued by General Insurers or under non-life forms, making the full "Life Insurance Form" inapplicable.'
            ]
        }
    ],
    rationale: 'The core takeaway is that the "Life Insurance Form" is generally required for products involving <b>medical underwriting</b> and <b>financial planning</b> based on mortality and long-term health risk, but often excludes simpler, purely <b>accidental</b> covers.'
};

const storCkaCarConcept = {
  title: 'STOR, CKA & CAR Explained',
  stor: {
    title: '1. Suspicious Transaction Reporting (STOR)',
    description: 'STOR is a core component of the Anti-Money Laundering and Countering the Financing of Terrorism (AML/CFT) framework.',
    table: [
      { acronym: 'STOR', name: 'Suspicious Transaction Report', purpose: 'This is the statutory obligation under the Corruption, Drug Trafficking and other Serious Crimes (Confiscation of Benefits) Act (CDSA) for financial institutions to report any transaction that they know, suspect, or have reasonable grounds to suspect is related to money laundering or terrorism financing.', figure: 'The report must be lodged using Form F1 and filed within 5 working days of the suspicion being raised.' }
    ]
  },
  ckaCar: {
    title: '2. Investment Knowledge Requirements (CKA vs. CAR)',
    description: 'The acronyms CKA and CAR refer to the two different ways a client can prove they have sufficient investment knowledge to purchase specific, complex investment products without receiving advice.',
    cka: 'CKA stands for Client Knowledge Assessment. This is a mandated test that must be administered by the financial adviser (FA) or firm. If a client wishes to purchase a specific complex investment product (like certain derivatives or structured funds) without receiving advice, they must pass the CKA to demonstrate they understand the product\'s features, risks, and structure. If they fail, they cannot purchase it without receiving advice.',
    car: 'CAR stands for Customer Account Review. This is an alternative method of demonstrating investment knowledge that avoids the CKA test. The client can skip the CKA if they have executed at least 6 transactions involving the same category of investment product in the three years leading up to the transaction.',
    summaryTable: [
        { acronym: 'CKA', type: 'Direct Test of knowledge.', action: 'FA must administer the test and the client must pass.' },
        { acronym: 'CAR', type: 'Indirect Proof via experience.', action: 'FA must review the client\'s account history (6 trades in 3 years) to validate the client\'s expertise.' }
    ]
  }
};

const auditMethodsConcept = {
    title: 'ILP Sub-Fund Audit Methods (SOC Reports)',
    description: 'Understanding the two methods external auditors use to assess the internal controls of ILP sub-funds, as required for governance and compliance.',
    methods: [
        {
            method: 'First Method (Type 1 Report)',
            focus: 'Reviews the <b>design</b> of internal controls and their suitability <b>at a specific point in time</b> (a snapshot).',
            purpose: 'Confirms that the described controls, if operated as specified, are suitably designed to achieve their objectives. It is a "point-in-time" assessment and does <b>not</b> test effectiveness over a period.'
        },
        {
            method: 'Second Method (Type 2 Report)',
            focus: 'Reviews the controls\' design <b>AND</b> their <b>operating effectiveness</b> over a <b>specified period</b> (e.g., one year).',
            purpose: 'This is the comprehensive annual audit standard. It provides assurance that the controls were not only designed well but also operated effectively throughout the entire year.'
        }
    ]
};


export default function ExamPage() {
  const [examState, setExamState] = useState<ExamState | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const params = useParams();
  const examId = params.examId as string;

  const { questionSets, matchingQuestionSets, textbookContent, examName } = getExamData(examId);

  const handleStartExam = (part: 'Part I' | 'Part II' | 'M9A Exam Mastery', questionSet: string) => {
    if (matchingQuestionSets && matchingQuestionSets[questionSet] && part === 'Part II') {
      const shuffledQuestions = shuffleArray(matchingQuestionSets[questionSet]);
      setExamState({
        questions: shuffledQuestions,
        part: part,
        questionSet: questionSet,
        type: 'matching',
      });
    } else {
      const questionsForSet = questionSets[questionSet] || [];
      const questionsForPart = part === 'M9A Exam Mastery' ? questionsForSet : questionsForSet.filter(q => q.part === part);
      const shuffledQuestions = shuffleArray(questionsForPart);
      setExamState({
        questions: shuffledQuestions,
        part,
        questionSet,
        type: 'quiz'
      });
    }
  };
  
  const handleStartAiQuiz = () => {
    setExamState({
        type: 'ai-quiz',
        part: 'AI Speed Quiz',
        questionSet: 'Randomized AI',
    });
  };

  const handleGoBack = () => {
    setExamState(null);
  };

  const renderContent = () => {
    if (isGenerating) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-8">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Generating your quiz...</p>
                <p className="text-muted-foreground">This may take a moment.</p>
            </div>
        )
    }

    if (!examState) {
      return (
        <>
            <div className="flex flex-col gap-8 items-center">
                <ExamSelection 
                onStartExam={handleStartExam} 
                examId={examId}
                questionSets={questionSets}
                matchingQuestionSets={matchingQuestionSets}
                onStartAiQuiz={handleStartAiQuiz}
                hasAiQuiz={examId !== 'm9'}
                />
            </div>
            <div className="mt-8 w-full max-w-6xl mx-auto space-y-8">
                {examId === 'm9' && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <Calculator className="mr-3 h-7 w-7 text-primary"/>
                                Coherence Reminders: M9 Calculations
                            </CardTitle>
                            <CardDescription>A quick reference for the core calculation sequences.</CardDescription>
                        </CardHeader>
                        <CardContent>
                                <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Goal</TableHead>
                                        <TableHead>Sequence of Steps</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {m9Reminders.map(reminder => (
                                        <TableRow key={reminder.goal}>
                                            <TableCell className="font-bold">{reminder.goal}</TableCell>
                                            <TableCell>{reminder.steps}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}
                {examId === 'm9a' && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <Star className="mr-3 h-7 w-7 text-primary"/>
                                M9A Rote Learning: Top 10 Must-Know Facts
                            </CardTitle>
                            <CardDescription>Frequently tested concepts requiring exact recall.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[20%]">Concept</TableHead>
                                        <TableHead className="w-[40%]">The Rule to Memorize</TableHead>
                                        <TableHead className="w-[40%]">Rationale/Context</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {m9aReminders.map(reminder => (
                                        <TableRow key={reminder.concept}>
                                            <TableCell className="font-bold">{reminder.concept}</TableCell>
                                            <TableCell className="font-sans text-sm" dangerouslySetInnerHTML={{ __html: reminder.rule.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            <TableCell className="text-sm text-muted-foreground">{reminder.rationale}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}
                {examId === 'hi' && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <Calculator className="mr-3 h-7 w-7 text-primary"/>
                                {hiCalculationFormulas.title}
                            </CardTitle>
                            <CardDescription>{hiCalculationFormulas.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {hiCalculationFormulas.sections.map((section, index) => (
                                <div key={index}>
                                    <h3 className="font-headline text-xl font-semibold mb-2">{section.title}</h3>
                                    {section.description && <p className="text-sm text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: section.description.replace(/\*(.*?)\*/g, '<strong>$1</strong>') }} />}
                                    
                                    {section.table && (
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead className="w-[30%]">Concept</TableHead>
                                                    <TableHead>Calculation / Application</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {section.table.map((item, itemIndex) => (
                                                    <TableRow key={itemIndex}>
                                                        <TableCell className="font-semibold">{item.concept}</TableCell>
                                                        <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.calculation.replace(/\*(.*?)\*/g, '<strong>$1</strong>') }} />
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    )}
                                    
                                    {section.subSections && section.subSections.map((subSection, subIndex) => (
                                        <div key={subIndex} className="mt-6">
                                            <h4 className="font-headline text-lg font-semibold mb-2">{subSection.title}</h4>
                                            {subSection.description && <p className="text-sm text-muted-foreground mb-4">{subSection.description}</p>}
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead className="w-[30%]">Concept</TableHead>
                                                        <TableHead>Calculation / Application</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {subSection.table.map((item, itemIndex) => (
                                                        <TableRow key={itemIndex}>
                                                            <TableCell className="font-semibold">{item.concept}</TableCell>
                                                            <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.calculation.replace(/\*(.*?)\*/g, '<strong>$1</strong>') }} />
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    ))}
                                </div>
                            ))}
                            <div className="mt-8">
                                <h3 className="font-headline text-xl font-semibold mb-2">{hiCalculationFormulas.summary.title}</h3>
                                <p className="text-sm text-muted-foreground mb-4">{hiCalculationFormulas.summary.description}</p>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[25%]">Concept</TableHead>
                                            <TableHead className="w-[45%]">Purpose</TableHead>
                                            <TableHead className="w-[30%]">Formula Reference</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {hiCalculationFormulas.summary.table.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-semibold">{item.concept}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                                <TableCell className="text-sm font-mono text-muted-foreground">{item.formula}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                )}
                 {examId === 'hi' && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <BookOpen className="mr-3 h-7 w-7 text-primary"/>
                                {hiAcronyms.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {hiAcronyms.sections.map((section, index) => (
                                <div key={index}>
                                    <h3 className="font-headline text-xl font-semibold mb-2">{section.title}</h3>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[15%]">Acronym/Program</TableHead>
                                                <TableHead className="w-[25%]">Full Name</TableHead>
                                                <TableHead className="w-[60%]">Purpose & Key Features</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {section.items.map((item, itemIndex) => (
                                                <TableRow key={itemIndex}>
                                                    <TableCell className="font-bold">{item.acronym}</TableCell>
                                                    <TableCell className="text-sm font-semibold">{item.name}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.purpose.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                 )}
                 {examId === 'hi' && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <Repeat className="mr-3 h-7 w-7 text-primary"/>
                                PMBS vs. TMIS: A Detailed Comparison
                            </CardTitle>
                            <CardDescription>
                                Understanding the two fundamentally different approaches an employer can take to provide portable medical coverage: PMBS (MediSave-based) and TMIS (private group insurance-based).
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[15%]">Feature</TableHead>
                                        <TableHead className="w-[42.5%]">Portable Medical Benefits Scheme (PMBS)</TableHead>
                                        <TableHead className="w-[42.5%]">Transferable Medical Insurance Scheme (TMIS)</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {pmbsTmisComparison.map(item => (
                                        <TableRow key={item.feature}>
                                            <TableCell className="font-bold">{item.feature}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.pmbs }} />
                                            <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.tmis }} />
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                                <h4 className="font-bold text-base flex items-center"><Star className="mr-2 h-5 w-5 text-yellow-500" />Key Takeaway on Portability</h4>
                                <p className="text-sm text-muted-foreground mt-2">
                                    **PMBS** achieves portability by turning the employer's contribution into the employee's personal asset (MediSave funds), which the employee uses for their own long-term, individual policy (IP).
                                </p>
                                <p className="text-sm text-muted-foreground mt-2">
                                    **TMIS** achieves portability by extending the life of the **group policy coverage** for a limited time (12 months) and facilitating automatic transfer to a new TMIS employer's group policy.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )}
                {examId === 'res5' && (
                    <div className="w-full max-w-6xl mx-auto space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <BookText className="mr-3 h-7 w-7 text-primary"/>
                                RES5 Rote Learning: Key Facts & Figures
                            </CardTitle>
                            <CardDescription>Crucial figures, timeframes, and facts for exam recall.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[15%]">Topic/Regulation</TableHead>
                                        <TableHead className="w-[30%]">Specific Requirement</TableHead>
                                        <TableHead className="w-[20%]">Exact Figure (Value to Memorize)</TableHead>
                                        <TableHead className="w-[35%]">Source/Context</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {res5RoteLearning.map(item => (
                                        <TableRow key={item.topic}>
                                            <TableCell className="font-bold">{item.topic}</TableCell>
                                            <TableCell className="font-sans text-sm">{item.requirement}</TableCell>
                                            <TableCell className="font-sans text-sm font-bold">{item.figure}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">{item.context}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <Library className="mr-3 h-7 w-7 text-primary"/>
                                {cisConcepts.title}
                            </CardTitle>
                            <CardDescription>{cisConcepts.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h3 className="font-headline text-lg font-semibold mb-2">What is a CIS?</h3>
                                <p className="text-sm text-muted-foreground">{cisConcepts.definition}</p>
                            </div>
                            {cisConcepts.sections.map((section, index) => (
                                <div key={index}>
                                    <h3 className="font-headline text-lg font-semibold mb-2">{section.title}</h3>
                                    <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                                        {section.points.map((point, pIndex) => (
                                            <li key={pIndex} dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <FileText className="mr-3 h-7 w-7 text-primary"/>
                                {auditMethodsConcept.title}
                            </CardTitle>
                            <CardDescription>{auditMethodsConcept.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[30%]">Audit Method</TableHead>
                                        <TableHead className="w-[35%]">Focus of Audit</TableHead>
                                        <TableHead className="w-[35%]">Purpose & Why It Matters</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {auditMethodsConcept.methods.map(item => (
                                        <TableRow key={item.method}>
                                            <TableCell className="font-bold">{item.method}</TableCell>
                                            <TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: item.focus.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                                <h4 className="font-bold text-base flex items-center"><Star className="mr-2 h-5 w-5 text-yellow-500" />Key Exam Takeaway</h4>
                                <p className="text-sm text-muted-foreground mt-2">
                                    If an exam question asks about an <b>annual audit</b> of <b>internal controls and processes</b>, the correct answer is always the <b>Second Method</b> because it is the only one that tests for <b>operating effectiveness over a period</b>.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center">
                                <AlertTriangle className="mr-3 h-7 w-7 text-primary"/>
                                {storCkaCarConcept.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {/* STOR Section */}
                            <div>
                                <h3 className="font-headline text-xl font-semibold mb-2">{storCkaCarConcept.stor.title}</h3>
                                <p className="text-sm text-muted-foreground mb-4">{storCkaCarConcept.stor.description}</p>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[10%]">Acronym</TableHead>
                                            <TableHead className="w-[15%]">Full Name</TableHead>
                                            <TableHead className="w-[50%]">Purpose & Context</TableHead>
                                            <TableHead className="w-[25%]">Key Rote-Learning Figure</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {storCkaCarConcept.stor.table.map(item => (
                                            <TableRow key={item.acronym}>
                                                <TableCell className="font-bold">{item.acronym}</TableCell>
                                                <TableCell className="font-sans text-sm">{item.name}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.purpose}</TableCell>
                                                <TableCell className="text-sm font-semibold">{item.figure}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                            {/* CKA vs CAR Section */}
                            <div>
                                <h3 className="font-headline text-xl font-semibold mb-2">{storCkaCarConcept.ckaCar.title}</h3>
                                <p className="text-sm text-muted-foreground mb-4">{storCkaCarConcept.ckaCar.description}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div className="p-4 bg-secondary/30 rounded-lg">
                                        <h4 className="font-bold text-base flex items-center">Client Knowledge Assessment (CKA)</h4>
                                        <p className="text-sm text-muted-foreground mt-2">{storCkaCarConcept.ckaCar.cka}</p>
                                    </div>
                                    <div className="p-4 bg-secondary/30 rounded-lg">
                                        <h4 className="font-bold text-base flex items-center">Customer Account Review (CAR)</h4>
                                        <p className="text-sm text-muted-foreground mt-2">{storCkaCarConcept.ckaCar.car}</p>
                                    </div>
                                </div>
                                <h4 className="font-headline text-lg font-semibold mb-2">Summary of Subtlety</h4>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Acronym</TableHead>
                                            <TableHead className="w-[40%]">Type of Proof</TableHead>
                                            <TableHead className="w-[45%]">Required Action by FA</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {storCkaCarConcept.ckaCar.summaryTable.map(item => (
                                            <TableRow key={item.acronym}>
                                                <TableCell className="font-bold">{item.acronym}</TableCell>
                                                <TableCell className="font-sans text-sm">{item.type}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.action}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                    
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <FileCheck className="mr-3 h-7 w-7 text-primary"/>
                                    {lifeInsuranceFormConcept.title}
                                </CardTitle>
                                <CardDescription>{lifeInsuranceFormConcept.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">Defining the Scope</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{lifeInsuranceFormConcept.definition}</p>
                                </div>
                                {lifeInsuranceFormConcept.sections.map((section, index) => (
                                    <div key={index}>
                                        <h3 className="font-headline text-lg font-semibold mb-2">{section.title}</h3>
                                        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                                            {section.points.map((point, pIndex) => (
                                                <li key={pIndex} dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                                <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                                    <h4 className="font-bold text-base flex items-center"><AlertTriangle className="mr-2 h-5 w-5 text-destructive" />Key Rote Learning Point</h4>
                                    <p className="text-sm text-muted-foreground mt-2" dangerouslySetInnerHTML={{ __html: lifeInsuranceFormConcept.rationale }} />
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <ShieldBan className="mr-3 h-7 w-7 text-primary"/>
                                    {misalignedInterestConcept.title}
                                </CardTitle>
                                <CardDescription>{misalignedInterestConcept.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">Defining the Concept</h3>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[30%]">Term</TableHead>
                                                <TableHead>Definition in Context</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {misalignedInterestConcept.definition.map(item => (
                                                <TableRow key={item.term}>
                                                    <TableCell className="font-bold">{item.term}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">{item.definition}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">How Primary Failures Differ</h3>
                                    <p className="text-sm text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: misalignedInterestConcept.rationale }} />
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Alternative Failure Type</TableHead>
                                                <TableHead>Primary Classification</TableHead>
                                                <TableHead>Why it is NOT a direct example</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {misalignedInterestConcept.alternatives.map(item => (
                                                <TableRow key={item.term}>
                                                    <TableCell className="font-bold">{item.term}</TableCell>
                                                    <TableCell className="font-sans text-sm">{item.classification}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">{item.rationale}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Ban className="mr-3 h-7 w-7 text-primary"/>
                                    The 7 Types of Prohibited Market Misconduct (SFA)
                                </CardTitle>
                                <CardDescription>The seven categories of civil market misconduct prohibited under the Securities and Futures Act.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[5%]">#</TableHead>
                                            <TableHead className="w-[30%]">Type of Misconduct</TableHead>
                                            <TableHead className="w-[65%]">Description</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {marketMisconductTypes.map(item => (
                                            <TableRow key={item.id}>
                                                <TableCell className="font-bold text-center">{item.id}</TableCell>
                                                <TableCell className="font-sans text-sm font-semibold">{item.type}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.description}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <ShoppingCart className="mr-3 h-7 w-7 text-primary"/>
                                    The 12 Market Conduct Safeguards (FSG-G02)
                                </CardTitle>
                                <CardDescription>Rules for marketing financial products at retailers and public places.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[5%]">#</TableHead>
                                            <TableHead className="w-[15%]">Focus Area</TableHead>
                                            <TableHead className="w-[45%]">Requirement</TableHead>
                                            <TableHead className="w-[35%]">Marketing Relevance</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {marketConductSafeguards.map(item => (
                                            <TableRow key={item.id}>
                                                <TableCell className="font-bold text-center">{item.id}</TableCell>
                                                <TableCell className="font-sans text-sm font-semibold">{item.focus}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.requirement}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.relevance}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Globe className="mr-3 h-7 w-7 text-primary"/>
                                    ACMF Professional Mobility Framework
                                </CardTitle>
                                <CardDescription>Key criteria for cross-border financial advisory services within ASEAN.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Requirement Focus</TableHead>
                                            <TableHead className="w-[20%]">Criteria</TableHead>
                                            <TableHead className="w-[45%]">Rationale</TableHead>
                                            <TableHead className="w-[20%]">Timeframe/Figure</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {acmfCriteria.map(item => (
                                            <TableRow key={item.focus}>
                                                <TableCell className="font-bold">{item.focus}</TableCell>
                                                <TableCell className="font-sans text-sm">{item.criteria}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.rationale}</TableCell>
                                                <TableCell className="font-sans text-sm font-semibold">{item.timeframe}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <UserCheck className="mr-3 h-7 w-7 text-primary"/>
                                    Fit and Proper Declaration Timeframes
                                </CardTitle>
                                <CardDescription>Key "look-back" periods for assessing competence, integrity, and financial soundness under MAS Guidelines.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[20%]">Criterion</TableHead>
                                            <TableHead className="w-[40%]">Requirement / Declaration</TableHead>
                                            <TableHead className="w-[15%]">Look-back Period</TableHead>
                                            <TableHead className="w-[25%]">Rationale</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {fitAndProperTimeframes.map(item => (
                                            <TableRow key={item.criterion}>
                                                <TableCell className="font-bold">{item.criterion}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.requirement}</TableCell>
                                                <TableCell className="font-sans text-sm font-bold">{item.timeframe}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.rationale}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Award className="mr-3 h-7 w-7 text-primary"/>
                                    BSCF Supervisor Grading (FAA-N20)
                                </CardTitle>
                                <CardDescription>Mapping SVI entitlement percentages to supervisor grades and their consequences.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">SVI Entitlement Range</TableHead>
                                            <TableHead className="w-[15%]">Official MAS Grade</TableHead>
                                            <TableHead className="w-[15%]">Common Mock Exam Term</TableHead>
                                            <TableHead className="w-[55%]">Meaning & Consequence</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {bscfGrading.map(item => (
                                            <TableRow key={item.grade}>
                                                <TableCell className="font-bold">{item.range}</TableCell>
                                                <TableCell className="font-sans text-sm font-semibold">{item.grade}</TableCell>
                                                <TableCell className="font-sans text-sm">{item.mockTerm}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.meaning}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <FileText className="mr-3 h-7 w-7 text-primary"/>
                                    Indemnity vs. Benefit Policies
                                </CardTitle>
                                <CardDescription>Understanding the legal principles governing insurance payouts.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Feature</TableHead>
                                            <TableHead className="w-[42.5%]">Indemnity Policies</TableHead>
                                            <TableHead className="w-[42.5%]">Benefit Policies</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {indemnityVsBenefit.map(item => (
                                            <TableRow key={item.feature}>
                                                <TableCell className="font-bold">{item.feature}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.indemnity}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.benefit}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Repeat1 className="mr-3 h-7 w-7 text-primary"/>
                                    Churning vs. Switching: Regulatory Breakdown
                                </CardTitle>
                                <CardDescription>Understanding the critical difference between legitimate policy replacement and unethical sales practices.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Terminology</TableHead>
                                            <TableHead className="w-[30%]">Definition</TableHead>
                                            <TableHead className="w-[20%]">Regulatory Status</TableHead>
                                            <TableHead className="w-[35%]">MAS Focus (Why it's monitored)</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {churningSwitching.map(item => (
                                            <TableRow key={item.term}>
                                                <TableCell className="font-bold">{item.term}</TableCell>
                                                <TableCell className="font-sans text-sm">{item.definition}</TableCell>
                                                <TableCell className="font-sans text-sm font-bold">{item.status}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.focus}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 space-y-4 text-sm">
                                    <div>
                                        <h4 className="font-bold text-base">Why Switching is So Closely Monitored</h4>
                                        <ul className="list-disc pl-5 mt-2 text-muted-foreground space-y-1">
                                            <li><b>Loss of Guarantees/Benefits:</b> Old policies may have valuable guarantees or lower premium rates that are lost upon cancellation.</li>
                                            <li><b>New Fees/Charges:</b> The client typically incurs new initial charges, transaction costs, and sometimes new waiting periods.</li>
                                            <li><b>Reset of Clauses:</b> The 2-year incontestability and 1-year suicide clauses are reset, creating new risk periods for the client.</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-base">Regulatory Requirements for Switching</h4>
                                        <ul className="list-disc pl-5 mt-2 text-muted-foreground space-y-1">
                                            <li><b>Demonstrate Benefit:</b> The representative must prove the client will be better off after the switch.</li>
                                            <li><b>Full Written Disclosure:</b> A clear written statement of all implications (lost benefits, new charges, reset clauses) is mandatory.</li>
                                            <li><b>Supervisory Review:</b> Recommendations must be reviewed and signed off by a supervisor as a front-end monitoring procedure to prevent churning.</li>
                                        </ul>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Shield className="mr-3 h-7 w-7 text-primary"/>
                                    The Five Fair Dealing Outcomes (MAS)
                                </CardTitle>
                                <CardDescription>The standards of conduct FIs are expected to meet at every stage of engagement with customers.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Outcome</TableHead>
                                            <TableHead className="w-[20%]">Focus / Principle</TableHead>
                                            <TableHead className="w-[65%]">Definition (The Requirement)</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {fairDealingOutcomes.map(item => (
                                            <TableRow key={item.outcome}>
                                                <TableCell className="font-bold">{item.outcome}</TableCell>
                                                <TableCell className="font-sans text-sm font-semibold">{item.focus}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.definition}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Handshake className="mr-3 h-7 w-7 text-primary"/>
                                    Standard of Conduct: Key Duties
                                </CardTitle>
                                <CardDescription>The core duties and terminology defining the conduct of a financial adviser.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Core Duty</TableHead>
                                            <TableHead className="w-[20%]">Specific Terminology</TableHead>
                                            <TableHead className="w-[45%]">Key Requirement/Principle</TableHead>
                                            <TableHead className="w-[20%]">Relevant Notice/Guideline</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {standardOfConduct.map(item => (
                                            <TableRow key={item.duty}>
                                                <TableCell className="font-bold">{item.duty}</TableCell>
                                                <TableCell className="font-sans text-sm font-semibold">{item.term}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.requirement}</TableCell>
                                                <TableCell className="font-mono text-xs">{item.guideline}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <ClipboardCheck className="mr-3 h-7 w-7 text-primary"/>
                                    Balanced Scorecard Framework (BSCF)
                                </CardTitle>
                                <CardDescription>The 8 audit categories used by ISA, and the two types of infractions.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <h3 className="font-headline text-lg font-semibold mb-2">8 Audit Categories (The "How")</h3>
                                <p className="text-sm text-muted-foreground mb-4">The 8 specific audit categories used by the Independent Sales Audit (ISA) unit to check for infractions against the 4 core non-sales KPIs.</p>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[5%]">#</TableHead>
                                            <TableHead className="w-[20%]">Audit Category / Risk Area</TableHead>
                                            <TableHead className="w-[25%]">Alignment with Core 4 KPIs</TableHead>
                                            <TableHead className="w-[50%]">Focus of Audit Check</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {bscfAuditCategories.map(item => (
                                            <TableRow key={item.id}>
                                                <TableCell className="font-bold text-center">{item.id}</TableCell>
                                                <TableCell className="font-medium">{item.category}</TableCell>
                                                <TableCell className="font-sans text-sm">{item.kpi}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.focus}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <h3 className="font-headline text-lg font-semibold mt-8 mb-2">BSCF Infractions: Category 1 vs. Category 2</h3>
                                <p className="text-sm text-muted-foreground mb-4">The key difference is the impact on the client and the representative's integrity.</p>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Infraction Category</TableHead>
                                            <TableHead className="w-[35%]">Severity & Definition</TableHead>
                                            <TableHead className="w-[25%]">Consequence & Impact</TableHead>
                                            <TableHead className="w-[25%]">Testable Examples</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {bscfInfractionCategories.map(item => (
                                            <TableRow key={item.category}>
                                                <TableCell className="font-bold">{item.category}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.severity}</TableCell>
                                                <TableCell className="font-sans text-sm font-semibold">{item.consequence}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.examples}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                                    <h4 className="font-bold text-base flex items-center"><AlertTriangle className="mr-2 h-5 w-5 text-destructive" />Key Rote Learning Point</h4>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        For the exam, if the question uses the words: "Impinges on the fitness and propriety", "Fraud" or "Dishonesty", "Churning", or "Material adverse impact" — the answer is <b>Category 1</b>.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Clock className="mr-3 h-7 w-7 text-primary"/>
                                    RES5 Timeframes: General & ILP Redemption
                                </CardTitle>
                                <CardDescription>Crucial "days," "years," and "hours" mandates for financial advisers, including ILP T+X deadlines.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <h3 className="font-headline text-lg font-semibold mb-2">General Regulatory Timeframes</h3>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Topic/Regulation</TableHead>
                                            <TableHead className="w-[25%]">Requirement</TableHead>
                                            <TableHead className="w-[20%]">Timeframe (Value to Memorize)</TableHead>
                                            <TableHead className="w-[40%]">Source/Context</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {res5Reminders.map(reminder => (
                                            <TableRow key={reminder.topic}>
                                                <TableCell className="font-bold">{reminder.topic}</TableCell>
                                                <TableCell className="font-sans text-sm">{reminder.requirement}</TableCell>
                                                <TableCell className="font-sans text-sm font-bold">{reminder.timeframe}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{reminder.context}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <h3 className="font-headline text-lg font-semibold mt-8 mb-2">ILP Redemption Deadlines (T+X Days)</h3>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[20%]">Fund Type</TableHead>
                                            <TableHead className="w-[20%]">Redemption Deadline</TableHead>
                                            <TableHead className="w-[60%]">Rationale (Why)</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {redemptionDeadlines.map(item => (
                                            <TableRow key={item.type}>
                                                <TableCell className="font-bold">{item.type}</TableCell>
                                                <TableCell className="font-sans text-sm font-bold">{item.deadline}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.rationale}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Scale className="mr-3 h-7 w-7 text-primary"/>
                                    Hierarchy of Financial Regulation
                                </CardTitle>
                                <CardDescription>Understanding the structure of financial laws in Singapore.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[20%]">Level</TableHead>
                                            <TableHead className="w-[25%]">Type / Example</TableHead>
                                            <TableHead className="w-[15%]">Status</TableHead>
                                            <TableHead className="w-[40%]">Compliance Standard</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {res5Hierarchy.map(item => (
                                            <TableRow key={item.level}>
                                                <TableCell className="font-bold">{item.level}</TableCell>
                                                <TableCell className="font-sans text-sm">{item.type}</TableCell>
                                                <TableCell className="font-sans text-sm font-bold">{item.status}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.compliance}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                )}
                {examId === 'm9a' && (
                    <div className="w-full max-w-6xl space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Share2 className="mr-3 h-7 w-7 text-primary"/>
                                    M9A Exam Mastery: The Complete Framework
                                </CardTitle>
                                <CardDescription>A visual map connecting Wrappers, Product Types, and Derivative Mechanisms.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="font-bold text-lg mb-2">1. The 4 Wrappers (Governance & Issuer)</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {m9aFramework.wrappers.map(item => (
                                            <div key={item.name} className="p-3 rounded-md border bg-secondary/50 text-center">
                                                <p className="font-bold">{item.name}</p>
                                                <p className="text-xs text-muted-foreground">{item.detail}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg mb-2">2. The 3 Product Types (Risk Goal & Mechanism)</h3>
                                    <div className="space-y-4">
                                        {m9aFramework.productTypes.map(item => (
                                            <div key={item.name} className={cn("p-4 rounded-lg border-2", item.style)}>
                                                <p className="font-bold text-base">{item.name}</p>
                                                <p className="text-sm"><span className="font-semibold">Mechanism:</span> {item.mechanism}</p>
                                                <p className="text-sm text-destructive"><span className="font-semibold text-destructive/80">Primary Risk:</span> {item.risk}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2">3. The 4 Core Derivatives (Building Blocks)</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {m9aFramework.derivatives.map(item => (
                                            <div key={item.name} className="p-3 rounded-md border bg-secondary/50">
                                                <p className="font-bold text-center">{item.name}</p>
                                                <p className="text-xs text-muted-foreground text-center">{item.detail}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <BookLock className="mr-3 h-7 w-7 text-primary" />
                                    M9A Regulatory Instruments Summary
                                </CardTitle>
                                <CardDescription>Explaining the purpose of the key regulations for the M9A exam.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Regulation / Instrument</TableHead>
                                            <TableHead>Primary Purpose</TableHead>
                                            <TableHead>Scope & Impact</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {regulatoryInstruments.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.instrument}</TableCell>
                                                <TableCell>{item.purpose}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.impact }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Landmark className="mr-3 h-7 w-7 text-primary"/>
                                    Historical Context: Trading Floor Terminology
                                </CardTitle>
                                <CardDescription>Understanding the historical and functional origins of core trading terms.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">1. Long and Short Positions</h3>
                                    <p className="text-sm text-muted-foreground mb-4">The terms relate to whether the trader <b>owns</b> an asset or <b>owes</b> an asset.</p>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[20%]">Term</TableHead>
                                                <TableHead className="w-[40%]">Historical/Etymological Origin</TableHead>
                                                <TableHead className="w-[40%]">Functional Meaning (Today)</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {historicalTerminology.longShort.map(item => (
                                                <TableRow key={item.term}>
                                                    <TableCell className="font-bold">{item.term}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.origin }} />
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.meaning }} />
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">2. Call and Put Options</h3>
                                    <p className="text-sm text-muted-foreground mb-4">The names define the action the <b>buyer/holder</b> has the <em>right</em> to initiate against the seller/writer.</p>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[20%]">Term</TableHead>
                                                <TableHead className="w-[40%]">Etymological Origin</TableHead>
                                                <TableHead className="w-[40%]">Functional Right (Option Holder)</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {historicalTerminology.callPut.map(item => (
                                                <TableRow key={item.term}>
                                                    <TableCell className="font-bold">{item.term}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.origin }} />
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.meaning }} />
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Key className="mr-3 h-7 w-7 text-primary" />
                                    {trickyDistinction.title}
                                </CardTitle>
                                <CardDescription>{trickyDistinction.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Strategy</TableHead>
                                            <TableHead>Client's Intent to Own</TableHead>
                                            <TableHead>When is Stock Acquired?</TableHead>
                                            <TableHead>What is the "Discount"?</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {trickyDistinction.strategies.map((s, i) => (
                                            <TableRow key={i}>
                                                <TableCell className="font-bold">{s.name}</TableCell>
                                                <TableCell dangerouslySetInnerHTML={{ __html: s.intent }} />
                                                <TableCell dangerouslySetInnerHTML={{ __html: s.acquisition }} />
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: s.discount }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <LinkIcon className="mr-3 h-7 w-7 text-primary"/>
                                    Chapter 3 Mastery: Interconnected Risk Framework
                                </CardTitle>
                                <CardDescription>
                                    A professional framework linking market drivers, option pricing, and risk profiles to replace simplistic analogies.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">{interconnectedRiskFramework.chainOfReasoning.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{interconnectedRiskFramework.chainOfReasoning.description}</p>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Stage</TableHead>
                                                <TableHead>Financial Component</TableHead>
                                                <TableHead>Key M9A Application</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {interconnectedRiskFramework.chainOfReasoning.table.map((item, index) => (
                                                <TableRow key={index}>
                                                    <TableCell className="font-bold">{item.stage}</TableCell>
                                                    <TableCell className="text-sm">{item.component}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.application.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">{interconnectedRiskFramework.riskProfileSummary.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{interconnectedRiskFramework.riskProfileSummary.description}</p>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Strategy (Action)</TableHead>
                                                <TableHead>Market View</TableHead>
                                                <TableHead>Max Potential Gain</TableHead>
                                                <TableHead>Max Potential Loss</TableHead>
                                                <TableHead>Core Principle/Risk Source</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {interconnectedRiskFramework.riskProfileSummary.table.map((item, index) => (
                                                <TableRow key={index}>
                                                    <TableCell className="font-bold">{item.strategy}</TableCell>
                                                    <TableCell className="text-sm">{item.view}</TableCell>
                                                    <TableCell className="text-sm">{item.gain}</TableCell>
                                                    <TableCell className="text-sm font-semibold">{item.loss}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">{item.principle}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Star className="mr-3 h-7 w-7 text-yellow-500" />
                                    M9A Options Strategy Notecard
                                </CardTitle>
                                <CardDescription>A quick-reference table for the core option strategies, their outlook, and risk profiles.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Strategy</TableHead>
                                            <TableHead>Action</TableHead>
                                            <TableHead>Market Outlook</TableHead>
                                            <TableHead>Max Profit</TableHead>
                                            <TableHead>Max Loss</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {optionsStrategyNotecard.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.strategy}</TableCell>
                                                <TableCell>{item.action}</TableCell>
                                                <TableCell>{item.outlook}</TableCell>
                                                <TableCell>{item.maxProfit}</TableCell>
                                                <TableCell className="font-semibold" dangerouslySetInnerHTML={{ __html: item.maxLoss }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Star className="mr-3 h-7 w-7 text-yellow-500" />
                                    M9A Exotic Options Study Card
                                </CardTitle>
                                <CardDescription>A quick-reference table for exotic options and their distinguishing features.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Exotic Option</TableHead>
                                            <TableHead>Payoff/Loss Profile (Buyer/Long Position)</TableHead>
                                            <TableHead>Key Distinguishing Feature</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {exoticOptionsNotecard.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.option}</TableCell>
                                                <TableCell>{item.payoff}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.feature }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Key className="mr-3 h-7 w-7 text-primary" />
                                    M9A Core Derivatives Summary
                                </CardTitle>
                                <CardDescription>A summary of the four core derivative types and their key features.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Derivative Type</TableHead>
                                            <TableHead>Basic Explanation</TableHead>
                                            <TableHead>Key Feature (Obligation vs. Right)</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {derivativesSummary.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.type}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.explanation }} />
                                                <TableCell className="text-sm font-semibold" dangerouslySetInnerHTML={{ __html: item.feature }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Link2 className="mr-3 h-7 w-7 text-primary"/>
                                    Asset-Risk Association Study Card
                                </CardTitle>
                                <CardDescription>Connecting assets to their primary associated risks.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Source / Asset Type</TableHead>
                                            <TableHead>Closely Related Risk Category</TableHead>
                                            <TableHead>Primary Impact / Why the Risk Exists</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {assetRiskAssociation.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.source}</TableCell>
                                                <TableCell>{item.risk}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.impact}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <MinusCircle className="mr-3 h-7 w-7 text-destructive" />
                                    Derivative Maximum Loss Profiles
                                </CardTitle>
                                <CardDescription>A summary table detailing the maximum loss for both the buyer/holder (Long) and the seller/writer (Short) of key derivatives.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Instrument</TableHead>
                                            <TableHead>Party</TableHead>
                                            <TableHead>Position</TableHead>
                                            <TableHead>Maximum Potential Loss</TableHead>
                                            <TableHead>Supporting Detail</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {derivativeLossProfiles.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-semibold">{item.instrument}</TableCell>
                                                <TableCell>{item.party}</TableCell>
                                                <TableCell>{item.position}</TableCell>
                                                <TableCell className="font-bold text-destructive">{item.maxLoss}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.detail}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 p-4 bg-secondary/50 rounded-lg space-y-2">
                                    <h4 className="font-bold text-base">Additional Context on Leverage and Loss:</h4>
                                    <p className="text-sm text-muted-foreground">The reason Futures and Naked Short Options/CFDs carry unlimited or greater-than-initial-cost losses is primarily due to:</p>
                                    <ul className="list-decimal pl-5 space-y-1 text-sm text-muted-foreground">
                                        <li><b>Leverage/Margin:</b> These instruments only require an initial margin (a fraction of the full contract value). While this magnifies gains, it also magnifies losses.</li>
                                        <li><b>Obligation vs. Right:</b>
                                            <ul className="list-disc pl-5">
                                                <li>Buyers of Options have the <em>right</em> to walk away, limiting their loss to the premium paid.</li>
                                                <li>Futures participants and Option Sellers have an <em>obligation</em> that must be fulfilled, even if the loss is catastrophic.</li>
                                            </ul>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Waypoints className="mr-3 h-7 w-7 text-primary" />
                                    M9A Basic Option Trading Strategies 🐂🐻
                                </CardTitle>
                                <CardDescription>A summary of bullish and bearish option strategies and why they are used.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Strategy</TableHead>
                                            <TableHead>Action (Position)</TableHead>
                                            <TableHead>Market Outlook</TableHead>
                                            <TableHead>Why It's Used</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {basicOptionStrategies.map((section, sectionIndex) => (
                                            <React.Fragment key={sectionIndex}>
                                                <TableRow className="bg-secondary">
                                                    <TableCell colSpan={4} className="font-bold text-secondary-foreground">{section.category}</TableCell>
                                                </TableRow>
                                                {section.strategies.map(strategy => (
                                                    <TableRow key={strategy.name}>
                                                        <TableCell className="font-semibold">{strategy.name}</TableCell>
                                                        <TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: strategy.action }} />
                                                        <TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: strategy.outlook }} />
                                                        <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: strategy.reason }} />
                                                    </TableRow>
                                                ))}
                                            </React.Fragment>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <ShieldAlert className="mr-3 h-7 w-7 text-primary" />
                                    M9A Risk Protection Strategies Table 🛡️
                                </CardTitle>
                                <CardDescription>A consolidated table of strategies designed specifically for risk protection.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Strategy / Product</TableHead>
                                            <TableHead>Instrument(s) Used</TableHead>
                                            <TableHead>Primary Goal</TableHead>
                                            <TableHead>Protection Mechanism & Key Feature</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {riskProtectionStrategies.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-semibold">{item.strategy}</TableCell>
                                                <TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: item.instruments }} />
                                                <TableCell className="text-sm text-muted-foreground">{item.goal}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.mechanism }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <GitCompare className="mr-3 h-7 w-7 text-primary"/>
                                    Swap Comparisons for Beginners 🔄
                                </CardTitle>
                                <CardDescription>A comparison of the three main types of Swaps for the M9A exam.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Swap Type</TableHead>
                                            <TableHead>What is Exchanged?</TableHead>
                                            <TableHead>Key Goal / Use</TableHead>
                                            <TableHead>Netting Feature</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {swapComparisons.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.type}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.exchange }} />
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.goal }} />
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.netting }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <TrendingUp className="mr-3 h-7 w-7 text-primary" />
                                    {betaConcept.title}
                                </CardTitle>
                                <CardDescription>{betaConcept.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Beta Value</TableHead>
                                            <TableHead>Interpretation</TableHead>
                                            <TableHead>Investor Impact</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {betaConcept.betaTable.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-mono font-bold">{item.beta}</TableCell>
                                                <TableCell dangerouslySetInnerHTML={{ __html: item.interpretation }} />
                                                <TableCell className="text-sm text-muted-foreground">{item.impact}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">{betaConcept.hedgeRatio.title}</h3>
                                    <div className="p-4 bg-muted rounded-md text-center font-mono text-sm sm:text-base mb-4">
                                        {betaConcept.hedgeRatio.formula}
                                    </div>
                                    <div className="p-4 border rounded-lg">
                                        <h4 className="font-semibold">Example: Question 20 of 50</h4>
                                        <p className="text-sm text-muted-foreground mt-2 mb-4">{betaConcept.hedgeRatio.example.question}</p>
                                        <ul className="list-decimal pl-5 space-y-2 text-sm">
                                            {betaConcept.hedgeRatio.example.steps.map((step, i) => (
                                                <li key={i} dangerouslySetInnerHTML={{ __html: step}} />
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <TrendingDown className="mr-3 h-7 w-7 text-primary" />
                                    {derivativesForLeverage.title}
                                </CardTitle>
                                <CardDescription>{derivativesForLeverage.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Derivative</TableHead>
                                            <TableHead>Why it's Used for Leverage</TableHead>
                                            <TableHead>Leverage Mechanism</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {derivativesForLeverage.leverageTable.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.derivative}</TableCell>
                                                <TableCell className="text-sm">{item.why}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.mechanism.replace(/\*(.*?)\*/g, '<em>$1</em>') }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Clock className="mr-3 h-7 w-7 text-primary" />
                                    {forwardPricingTVMRule.title}
                                </CardTitle>
                                <CardDescription>{forwardPricingTVMRule.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {forwardPricingTVMRule.content.map((paragraph, index) => {
                                    if (paragraph.startsWith('`')) {
                                        return (
                                            <div key={index} className="p-4 bg-muted rounded-md font-mono text-sm">
                                                {paragraph.replace(/`/g, '')}
                                            </div>
                                        );
                                    }
                                    return (
                                        <p key={index} className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                    );
                                })}
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <ListTree className="mr-3 h-7 w-7 text-primary"/>
                                    Standard vs. Structured ILP: The Fund Choice Distinction
                                </CardTitle>
                                <CardDescription>Understanding why Structured ILPs fundamentally limit investor choice.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[15%]">Feature</TableHead>
                                            <TableHead className="w-[30%]">Standard ILP (The Choice Model)</TableHead>
                                            <TableHead className="w-[30%]">Structured ILP (The Pre-Built Model)</TableHead>
                                            <TableHead className="w-[25%]">Rationale</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {structuredIlpComparison.map(item => (
                                            <TableRow key={item.feature}>
                                                <TableCell className="font-bold">{item.feature}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.standard.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.structured.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                <TableCell className="text-sm text-muted-foreground">{item.rationale}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 space-y-4">
                                    <h3 className="font-headline text-lg font-semibold">What Choice Does the Policy Owner Have?</h3>
                                    <p className="text-sm text-muted-foreground">The policy owner doesn't choose the <em>fund</em>; they choose the <b>payoff profile</b> (the product itself). For example, an insurer might offer:</p>
                                    <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                                        <li><b>Series A (Capital Protected):</b> By choosing this, the client is choosing the pre-built fund containing the ZCB.</li>
                                        <li><b>Series B (Yield Enhancement):</b> By choosing this, the client is accepting the higher risk profile of that specific structure.</li>
                                    </ul>
                                    <p className="text-sm text-muted-foreground">This choice is the final commitment—the policy owner chooses the level of risk they are willing to bear upfront.</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Package className="mr-3 h-7 w-7 text-primary"/>
                                    M9A Wrapper Comparison: Core Distinctions
                                </CardTitle>
                                <CardDescription>The legal structure, regulator, and key features of the four primary product wrappers.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-[15%]">Wrapper</TableHead>
                                                <TableHead className="w-[15%]">Primary Issuer</TableHead>
                                                <TableHead className="w-[25%]">Legal Status & Regulator</TableHead>
                                                <TableHead className="w-[45%]">Key Differentiating Feature</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {m9aWrappers.map(item => (
                                                <TableRow key={item.wrapper}>
                                                    <TableCell className="font-bold">{item.wrapper}</TableCell>
                                                    <TableCell className="font-sans text-sm">{item.issuer}</TableCell>
                                                    <TableCell className="font-sans text-sm">{item.legal}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.feature.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                    <div className="mt-6 space-y-4">
                                        <h3 className="font-headline text-lg font-semibold">The Three Critical Indicators</h3>
                                        <ul className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground">
                                            <li><b>Who Issued It?</b> If the issuer is a <b>Life Insurer</b>, it <b>MUST</b> be an <b>ILP</b>.</li>
                                            <li><b>Is the Principal Protected?</b> If the product is not covered by deposit insurance, it is likely a <b>Structured Deposit</b> (testing the legal trap).</li>
                                            <li><b>Does it have Policyholder Priority?</b> If yes, it is an <b>ILP</b> (Insurance Act benefit).</li>
                                        </ul>
                                    </div>
                                </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Shield className="mr-3 h-7 w-7 text-primary"/>
                                    M9A Chill Review: Wrapper Disadvantages 🛡️
                                </CardTitle>
                                <CardDescription>A quick-reference table for the most critical disadvantage for each of the four main structured product wrappers.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Wrapper Type</TableHead>
                                            <TableHead>Who Issues It</TableHead>
                                            <TableHead>Most Critical Disadvantage</TableHead>
                                            <TableHead>Rationale / Key Takeaway</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {wrapperDisadvantages.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-bold">{item.wrapper}</TableCell>
                                                <TableCell>{item.issuer}</TableCell>
                                                <TableCell className="font-semibold text-destructive">{item.disadvantage}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground">{item.rationale}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                <GitCompare className="mr-3 h-7 w-7 text-primary"/>
                                Conventional Bond vs. Portfolio Bond: Core Differences
                                </CardTitle>
                                <CardDescription>
                                A Portfolio Bond is NOT a real bond; it's an insurance wrapper. This table clarifies the fundamental differences.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead className="w-1/4">Feature</TableHead>
                                    <TableHead className="w-3/8">Conventional Bond (e.g., Corporate Bond)</TableHead>
                                    <TableHead className="w-3/8">Portfolio Bond (Insurance Wrapper/ILP)</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {bondComparison.map((item) => (
                                    <TableRow key={item.feature}>
                                        <TableCell className="font-bold">{item.feature}</TableCell>
                                        <TableCell>{item.conventional}</TableCell>
                                        <TableCell>{item.portfolio}</TableCell>
                                    </TableRow>
                                    ))}
                                </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <BookOpen className="mr-3 h-7 w-7 text-primary"/>
                                    {portfolioBondBreakdown.title}
                                </CardTitle>
                                <CardDescription>{portfolioBondBreakdown.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">{portfolioBondBreakdown.structure.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{portfolioBondBreakdown.structure.description}</p>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Component</TableHead>
                                                <TableHead>Function</TableHead>
                                                <TableHead>M9A Significance</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {portfolioBondBreakdown.structure.table.map(item => (
                                                <TableRow key={item.component}>
                                                    <TableCell className="font-bold">{item.component}</TableCell>
                                                    <TableCell className="text-sm">{item.func}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.significance.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">{portfolioBondBreakdown.flexibility.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{portfolioBondBreakdown.flexibility.description}</p>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Stage of Life</TableHead>
                                                <TableHead>Investment Goal</TableHead>
                                                <TableHead>Portfolio Bond Action</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {portfolioBondBreakdown.flexibility.table.map(item => (
                                                <TableRow key={item.stage}>
                                                    <TableCell className="font-semibold">{item.stage}</TableCell>
                                                    <TableCell className="text-sm">{item.goal}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">{item.action}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                                <div>
                                    <h3 className="font-headline text-lg font-semibold text-destructive mb-2">{portfolioBondBreakdown.traps.title}</h3>
                                    <ul className="space-y-4">
                                    {portfolioBondBreakdown.traps.items.map(trap => (
                                        <li key={trap.title} className="p-4 bg-destructive/10 border-l-4 border-destructive rounded-r-md">
                                            <h4 className="font-bold text-destructive">{trap.title}</h4>
                                            <p className="text-sm text-destructive/90">{trap.description}</p>
                                        </li>
                                    ))}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <BarChart className="mr-3 h-7 w-7 text-primary"/>
                                    Participation Certificates: Investor Risk Profile
                                </CardTitle>
                                <CardDescription>Participation Products are for Aggressive Investors, offering full upside with NO principal guarantee. The key is the quality of downside risk management.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[20%]">Certificate Type</TableHead>
                                            <TableHead className="w-[30%]">Structure (Downside Feature)</TableHead>
                                            <TableHead className="w-[35%]">Target Investor Profile</TableHead>
                                            <TableHead className="w-[15%]">Risk Level</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {participationCertificates.map(item => (
                                            <TableRow key={item.type}>
                                                <TableCell className="font-bold">{item.type}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.downside.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.profile.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                <TableCell className="font-semibold" dangerouslySetInnerHTML={{ __html: item.risk.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                                    <h4 className="font-bold text-base flex items-center"><Star className="mr-2 h-5 w-5 text-yellow-500" />Exam Conclusion</h4>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        When asked about an investor who is aggressive but wants the <b>lowest risk</b> within this category, the <b>Airbag Certificate</b> is correct because it offers a "soft landing" by reducing the rate of loss, unlike the all-or-nothing protection of the other types.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Zap className="mr-3 h-7 w-7 text-yellow-500" />
                                    Barrier Options: The Full Terminology Study Card
                                </CardTitle>
                                <CardDescription>
                                    Barrier options are defined by the interaction between the underlying asset's price and a specific, pre-set price level (the barrier).
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Barrier Type</TableHead>
                                            <TableHead>Function</TableHead>
                                            <TableHead>Meaning</TableHead>
                                            <TableHead>Application in Structured Products</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {barrierOptionsTerminology.map((item) => (
                                            <TableRow key={item.type}>
                                                <TableCell className="font-bold">{item.type}</TableCell>
                                                <TableCell>{item.func}</TableCell>
                                                <TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.meaning }} />
                                                <TableCell className="text-sm text-muted-foreground">{item.application}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                                <h4 className="font-bold text-base flex items-center"><Star className="mr-2 h-5 w-5 text-yellow-500" />The Critical Distinction for the Exam</h4>
                                <ul className="list-decimal pl-5 mt-2 text-sm text-muted-foreground space-y-1">
                                        <li>**"In"** means the option **comes alive** when the barrier is touched.</li>
                                        <li>**"Out"** means the option **dies** when the barrier is touched.</li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <DollarSign className="mr-3 h-7 w-7 text-primary"/>
                                    M9A Fee Comparison: All Investment Products
                                </CardTitle>
                                <CardDescription>Common charges across Unit Trusts, Structured Products, and ILPs.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[25%]">Charge Category / Name</TableHead>
                                            <TableHead className="w-[25%]">Product Where It Applies</TableHead>
                                            <TableHead className="w-[50%]">M9A Rationale (Why it Exists)</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {m9aFeeComparison.map((section, sectionIndex) => (
                                            <React.Fragment key={sectionIndex}>
                                                <TableRow className="bg-secondary">
                                                    <TableCell colSpan={3} className="font-bold text-secondary-foreground">{section.category}</TableCell>
                                                </TableRow>
                                                {section.charges.map(charge => (
                                                    <TableRow key={charge.name}>
                                                        <TableCell className="font-semibold">{charge.name}</TableCell>
                                                        <TableCell className="text-sm text-muted-foreground">{charge.applies}</TableCell>
                                                        <TableCell className="text-sm text-muted-foreground">{charge.rationale}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </React.Fragment>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 p-4 bg-secondary/50 rounded-lg space-y-4">
                                    <h4 className="font-bold text-base flex items-center"><AlertTriangle className="mr-2 h-5 w-5 text-destructive" />Key Exam Traps</h4>
                                    <ol className="list-decimal pl-5 text-sm text-muted-foreground space-y-1">
                                        <li><b>Expense Ratio:</b> This metric measures the Fund's internal costs (Management, Admin) relative to its NAV, but <b>EXCLUDES</b> external costs like the ISC and Redemption Fees.</li>
                                        <li><b>Portfolio Bonds:</b> This HNW wrapper includes <b>ALL</b> categories of fees (Product, Fund, Mortality, and Dealing) due to its specialized, high-service nature.</li>
                                    </ol>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Shield className="mr-3 h-7 w-7 text-primary"/>
                                    {counterpartyRiskConcept.title}
                                </CardTitle>
                                <CardDescription>{counterpartyRiskConcept.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">Defining Counterparty Risk (CR)</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{counterpartyRiskConcept.definition}</p>
                                </div>
                                <div>
                                    <h3 className="font-headline text-lg font-semibold mb-2">The Zero-Risk Mechanism: Central Clearing House (CCH)</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{counterpartyRiskConcept.zeroRiskMechanism}</p>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Product Type</TableHead>
                                                <TableHead>Counterparty Risk Level</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {counterpartyRiskConcept.comparison.map(item => (
                                                <TableRow key={item.type}>
                                                    <TableCell className="font-bold">{item.type}</TableCell>
                                                    <TableCell className={`font-sans text-sm font-semibold ${item.cr.startsWith('Zero') ? 'text-green-600' : 'text-destructive'}`}>{item.cr}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                                <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                                    <h4 className="font-bold text-base flex items-center"><Zap className="mr-2 h-5 w-5 text-yellow-500" />Key Exam Trap</h4>
                                    <p className="text-sm text-muted-foreground mt-2" dangerouslySetInnerHTML={{ __html: counterpartyRiskConcept.examTrap }} />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </>
      );
    }

    if (examState.type === 'matching') {
      return (
        <MatchingGame
          partName={`${examState.questionSet} - ${examState.part}`}
          items={examState.questions}
          onGoBack={handleGoBack}
        />
      );
    }
    
    if (examState.type === 'ai-quiz') {
        return (
            <AIQuizView
                partName={examState.part}
                onGoBack={handleGoBack}
                textbookContent={textbookContent}
                examId={examId}
                allQuestions={Object.values(questionSets).flat()}
            />
        );
    }

    return (
      <ExamView
        partName={`${examState.questionSet} - ${examState.part}`}
        questions={examState.questions}
        duration={examState.part === 'Part I' ? 110 : (examState.part === 'Speed Quiz' ? 20 : 40)}
        onGoBack={handleGoBack}
        textbookContent={textbookContent}
        examId={examId}
      />
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12 md:mb-16 relative">
        <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-gray-900">
          {examName} Mock Exam
        </h1>
        <p className="text-primary mt-2 text-lg">
          A digital version of your mock exam.
        </p>
        <Link href="/cfmas" passHref className="absolute top-0 left-0">
            <Button variant="outline">
                <Home className="mr-2 h-4 w-4" />
                Hub
            </Button>
        </Link>
      </header>
      {renderContent()}
    </main>
  );
}





      






    

    

    

