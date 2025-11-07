

'use client';

import React, { useState, useMemo } from 'react';
import ExamView from '@/components/exam-view';
import MatchingGame from '@/components/matching-game';
import type { QuestionWithAnswer, MatchingQuestion, AIGeneratedQuestion } from '@/lib/types';
import { BrainCircuit, Loader2, Home, Calculator, Star, Clock, Scale, BookText, ClipboardCheck, AlertTriangle, Shield, Handshake, Repeat, Repeat1, FileText, Award, UserCheck, Globe, ShoppingCart, Library, Ban, Eye, ShieldBan, FileCheck, Package, ListTree, Zap, ShieldCheck as ShieldCheckIcon, DollarSign, BarChart, Heart, ScrollText, Link as LinkIcon, TrendingUp, Key, MinusCircle, Waypoints, ShieldAlert, GitCompare, Landmark, BookLock, Link2, TrendingDown, BookOpen, Share2, Building, PiggyBank, University, Users, Globe2 } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';
import AIQuizView from '@/components/ai-quiz-view';
import { getExamData } from '@/lib/exams';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

type ExamState = {
  questions: QuestionWithAnswer[];
  part: 'Part I' | 'Part II' | 'M9A Exam Mastery';
  questionSet: string;
  type: 'quiz';
  duration: number;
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
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};


const governmentSubsidyTiers = {
    title: 'Government Subsidy Tiers (Public Hospitals)',
    icon: Landmark,
    description: 'The level of government subsidy decreases as the patient chooses a ward class with higher amenities. Patients with an Integrated Shield Plan (IP) for private hospital or A/B1 ward coverage are not eligible for subsidies for that portion of their bill.',
    headers: ['Ward Class', 'Amenities / Comfort Level', 'Subsidy Range (Singapore Citizen)', 'Subsidy Range (Permanent Resident)'],
    rows: [
        { ward: '**Class C**', amenities: 'Basic amenities, up to 8-10 beds per room.', sc_subsidy: '**up to 80%**', pr_subsidy: 'up to 60%' },
        { ward: '**Class B2**', amenities: 'Basic amenities, 5-6 beds per room, with choice of doctor within a team.', sc_subsidy: '**up to 65%**', pr_subsidy: 'up to 45%' },
        { ward: '**Class B1**', amenities: '4-bedders with air-conditioning, with choice of doctor.', sc_subsidy: '**up to 20%**', pr_subsidy: 'up to 0%' },
        { ward: '**Class A / Private**', amenities: 'Single-bedded rooms, premium amenities, with choice of doctor.', sc_subsidy: '**0% (No Subsidy)**', pr_subsidy: '0% (No Subsidy)' },
    ]
};

const mas120StructureAndDisclosures = {
    title: 'MAS Notice 120: Mandatory Requirements and Disclosures',
    icon: ShieldBan,
    description: 'A deep dive into the structure of MAS Notice 120 and the specific definitions of its mandatory disclosure requirements, which are crucial for the HI exam.',
    sections: [
        {
            title: 'I. Structure of Mandatory Requirements (Part I)',
            description: 'The Mandatory Requirements are structured into Divisions to delineate rules for disclosure and advice.',
            table: {
                headers: ['Division', 'Focus Area', 'What It Governs'],
                rows: [
                    { division: '**Division 1**', focus: 'General Requirements for A&H Policies', governs: 'Prohibits the use of the word "**Shield**" unless the policy is a **MediSave-approved policy**.' },
                    { division: '**Division 1A**', focus: 'Disclosure Requirements for A&H Policies', governs: 'Mandatory disclosure of the intermediary\'s name, remuneration, conflicts of interest, and the nature/risks of the A&H policy.' },
                    { division: '**Division 2**', focus: 'Disclosure for Life Policies with A&H Benefits', governs: 'Specifies that disclosure rules apply to life policies if they contain A&H benefits (like a Critical Illness rider).' },
                    { division: '**Division 3**', focus: 'Additional Disclosure for Direct Insurers', governs: 'Rules for documentation (e.g., minimum font size of **10-point Times New Roman**), and disclosures required in letters for Integrated Shield Plans (IPs).' },
                    { division: '**Division 4**', focus: 'Requirements on Provision of Advice', governs: 'The mandatory three-step advisory process: **Know-Your-Client (KYC)**, **Needs Analysis**, and **Documentation and Record Keeping**.' }
                ]
            }
        },
        {
            title: 'II. Definition and Scope of Disclosures',
            description: 'This covers what "Disclosure" means and the specific information that must be revealed to the client.',
            subSections: [
                {
                    title: 'A. Disclosure of Intermediary Information',
                    table: {
                        headers: ['Disclosure Focus', 'Definition and Requirement', 'Why It Must Be Disclosed'],
                        rows: [
                             { focus: 'Intermediary\'s Identity', requirement: 'Disclosing the intermediary\'s **business name, address, and telephone number** and the name of the representative.', why: 'Ensures the client knows the legal entity they are contracting with and whom to contact.' },
                            { focus: 'Remuneration & Conflict', requirement: 'Disclosing all **remuneration** (commission, fees) received or to be received, and any actual or potential **conflict of interest**.', why: 'Addresses the financial incentive the intermediary has, ensuring the advice remains objective.' }
                        ]
                    }
                },
                {
                    title: 'B. Mandatory Disclosures for the Policy (The Product Contract)',
                    points: [
                        '**Nature and Objective:** Clearly state whether the policy is a **health policy** or a **personal accident policy**, and whether it provides reimbursement, income, or a lump sum.',
                        '**Contractual Rights and Obligations:** Explain the client\'s responsibility for **accuracy of information** and the consequences of **mis-statement or non-disclosure** (e.g., policy may be void).',
                        '**Benefits and Risks:** Disclose the **conditions** under which payments will and will not be made, and explain the risks (e.g., insurer may alter terms or decline renewal).',
                        '**Cost Structure:** Disclose whether the premium rate is **guaranteed or non-guaranteed**.',
                        '**Free-Look & Termination:** Explain the **free-look period** (time to reconsider purchase) and the procedures/restrictions on terminating the policy.',
                        '**Exclusions:** Disclose and explain all **warnings, exclusions, and disclaimers** clearly.'
                    ]
                },
                {
                    title: 'C. Additional Mandatory Disclosures (Regulatory)',
                    points: [
                        '**Prohibited Term Rule:** Direct insurers must disclose they **will not use the word "Shield"** unless the policy is **MediSave-approved**.',
                        '**IP Components:** For IPs, documents must disclose that the plan comprises the **MediShield Life Component** and the **additional private insurance coverage**.',
                        '**Written Amendments:** If an insurer amends the policy terms, they must notify the policy owner in writing **at least 30 days** before the change takes effect.'
                    ]
                }
            ]
        }
    ]
};


const mas120ComplianceTraps = {
    title: 'MAS Notice 120: Definitive Study Card for HI Exam',
    icon: ShieldBan,
    description: '"A&H" stands for Accident and Health. It is the umbrella term used by regulators (like MAS) and the insurance industry to classify policies that provide benefits in the event of illness, injury, or disability. This notice applies to all products with an A&H component.',
    headers: ['Area', 'Key Rule / Requirement', 'Rationale & Exam Focus (Why Distractors are Wrong)'],
    rows: [
        { area: 'Purpose and Scope', rule: 'Applies to: **Accident and Health (A&H) policies** and **Life policies that provide A&H benefits** (e.g., Life with CI rider).', rationale: 'Focus: Prevents consumer confusion by protecting terms associated with national schemes. **EXCLUDES** reinsurance and TPD-only benefits.' },
        { area: 'Prohibited Term', rule: '1. **The "Shield" Rule:** No direct insurer shall use the word "**Shield**" in a policy name unless it is a **MediSave-approved policy**.', rationale: 'Focus: Prevents consumer confusion by protecting terms associated with national schemes.' },
        { area: 'Advisory Process (KYC & Needs Analysis)', rule: '2. **Know Your Client (KYC) Mandate:** The intermediary must consider the client\'s **objectives**, **financial situation**, and **particular needs** to ensure the advice is suitable.', rationale: 'Focus: These financial details form the **Reasonable Basis** for recommendation.' },
        { area: 'Basis of Advice (Division 4)', rule: '3. **Basis of Advice:** The intermediary must highlight in writing that the **information provided by the policy owner** will be the **basis** on which the advice will be made.', rationale: 'Focus: Acknowledging the client\'s responsibility for the truthfulness of KYC data. This requirement **DOES NOT apply** when advising on any **ElderShield policy**.' },
        { area: 'Disclosure Quality (Part II - Best Practice)', rule: '4. **Plain Language/Jargon:** **Jargon and technical terms MUST be clearly explained** to the policy owner.', rationale: 'Focus: Ensures comprehension. Disclosure must not be limited to compliance but be **sufficient** for an informed decision.' },
        { area: 'Policy Switching', rule: '5. **Detrimental Switch Prohibited:** The intermediary cannot advise a client to switch from an old policy to a new one if it would be **detrimental** to the insured. Must **disclose** any fees, charges, and changes in benefits.', rationale: 'Focus: Protecting clients from unnecessary costs (penalties, new underwriting) and loss of valuable, existing benefits.' },
        { area: 'Record Keeping', rule: '6. **Documents** given to policy owners should be **kept up-to-date**.', rationale: 'Focus: Part II Best Practice standard (distracts from the mandatory requirements).' }
    ]
};

const nationalMFundsCard = {
    title: 'The National "M" Funds: Purpose and Tier of Support',
    description: "These three schemes form the core financial pillars (S+3Ms) that ensure no Singaporean is denied appropriate healthcare due to an inability to pay.",
    icon: University,
    table: {
        headers: ['Fund / Scheme', 'Primary Function / Goal', 'Funding Tier & Payout Mechanism', 'Rationale'],
        rows: [
            { scheme: '**Medifund**', func: '**The Final Safety Net** (Question 27).', mechanism: '**Tier 4 (Grant):** Provides a discretionary grant for **needy Singaporeans**.', rationale: 'Assists with **remaining medical bills** *after* all other means (subsidies, MediShield Life, MediSave) have been exhausted.' },
            { scheme: '**MediShield Life Fund**', func: '**National Insurance Pool**.', mechanism: '**Tier 2 (Insurance):** Holds premiums to pay **claims** for all policyholders for large medical bills.', rationale: 'Ensures universal and lifelong protection through **risk pooling**.' },
            { scheme: '**MediSave (MA)**', func: '**Individual Medical Savings Account**.', mechanism: '**Tier 3 (Savings):** Used for premiums, deductibles, co-insurance, and basic outpatient costs.', rationale: 'Promotes individual responsibility and provides funds for current and future healthcare needs.' }
        ]
    },
    analysis: {
        title: 'Analysis of Distractors (Question 27)',
        points: [
            '**MediShield Life Fund:** This pays claims for **everyone** who has paid premiums; it does not specifically target the "needy".',
            '**Community Health Assist Scheme (CHAS):** This provides **outpatient subsidies** at GP/dental clinics. It is not the ultimate fund for clearing residual hospital debt.',
            '**Pioneer Generation Disability Assistance Scheme:** This is a **fixed monthly cash grant** for severely disabled Pioneers. It is not a fund for residual medical bills.'
        ]
    }
};


const keyInstitutionsCard = {
    title: "Key National Institutions: Claims and Administration Roles",
    description: "This table summarizes the roles of the key national institutions regarding health and disability claims and administration. Knowing who handles what is crucial.",
    icon: Building,
    headers: ['Institution', 'Primary Function', 'Role in Claims Submission'],
    rows: [
        {
            institution: '**Agency for Integrated Care (AIC)**',
            func: 'Manages community care services and disability support schemes.',
            role: '**CORRECT ANSWER:** The insured submits **CareShield Life** and **ElderShield** disability claims here, along with the required assessor\'s report.'
        },
        {
            institution: '**Central Provident Fund (CPF) Board**',
            func: 'Manages national savings and insurance financing (MediSave and MediShield Life Fund).',
            role: '**Administers MediShield Life payouts**. Note: Hospitals typically submit the claim data to the CPF Board via the MediClaim system.'
        },
        {
            institution: '**Ministry of Health (MOH)**',
            func: 'Sets healthcare policy, regulations, and subsidies (the overall supervisor).',
            role: '**Sets claim rules and limits** for national schemes (like MSL and CSHL) but does not process individual claims submissions.'
        },
        {
            institution: '**Monetary Authority of Singapore (MAS)**',
            func: 'Regulates financial institutions (insurers, brokers) and sets market conduct rules (e.g., MAS Notice 120).',
            role: 'Does not handle insurance claims.'
        }
    ],
    takeaway: {
        title: "Key Distinction",
        description: 'For **hospital bills** (MSL/IP), the claim goes through the **CPF system** (via the hospital). For **disability** (CSHL/ESH), the claim goes through the **AIC**.',
        points: []
    }
};

const mediSaveLimitsCard = {
    title: "MediSave Withdrawal Limits Card (The Numbers to Know)",
    description: "A consolidated card for rote memorization of essential MediSave Withdrawal Limits (AWL) and specific claim caps.",
    icon: PiggyBank,
    headers: ['Category / Policy', 'Context', 'Limit / Rule'],
    rows: [
        { type: 'heading', title: 'I. Insurance Premiums (AWL)' },
        { category: '**CareShield Life Supplement**', context: 'Max amount of premium payable by MediSave per person per year.', limit: '**S$600** per calendar year.' },
        { category: '**IP Private Component (Age ≤ 40)**', context: 'Max MediSave withdrawal for Integrated Shield Plan (IP) premiums (Age Next Birthday).', limit: '**S$300** per year.' },
        { category: '**IP Private Component (Age 41-70)**', context: 'Max MediSave withdrawal for IP premiums (Age Next Birthday).', limit: '**S$600** per year.' },
        { category: '**IP Private Component (Age ≥ 71)**', context: 'Max MediSave withdrawal for IP premiums (Age Next Birthday).', limit: '**S$900** per year.' },
        { type: 'heading', title: 'II. Treatment Claim Limits' },
        { category: '**Inpatient Psychiatric Treatment**', context: 'Max claim per day (hospital charges).', limit: '**S$150** per day.' },
        { category: '**Inpatient Psychiatric Treatment**', context: 'Max claim total per year.', limit: '**S$5,000** per year.' },
        { category: '**Inpatient Stay (Daily Hospital)**', context: 'Limit per day for the 3rd day onwards.', limit: '**S$400** per day.' },
        { category: '**Day Surgery Episode**', context: 'Max claim limit for hospital charges.', limit: '**S$300** per day.' },
        { category: '**Chronic Disease Management (CDMP)**', context: 'Max claim limit per year for *complex* chronic conditions.', limit: '**S$700** per year.' },
        { category: '**Flexi-MediSave for Elderly**', context: 'Max claim limit per person per year.', limit: '**S$300** per year (for those aged 60 and above).' },
    ]
};


const policyDocumentsCard = {
    title: "Policy Documents and Unique Sections/Clauses",
    description: "The key for your exam is that the Schedule of Allowances is unique to Group Dental Care, while the Benefit Provisions and Exclusions are found across all types of policies.",
    icon: ScrollText,
    headers: ['Document/Section/Clause', 'Policy Type', 'Purpose and Key Inclusions/Exclusions'],
    rows: [
        {
            clause: '**Schedule of Allowances**',
            type: 'Group Dental Care',
            purpose: 'States the **benefits or procedures covered** and the **maximum dollar limit** (allowance) for each specific dental treatment (e.g., scale/polish, extraction).'
        },
        {
            clause: '**Benefit Provisions**',
            type: 'All Health Policies',
            purpose: 'Details the **nature and extent of benefits payable** (e.g., how the daily room and board is defined, or how a surgical benefits are paid).'
        },
        {
            clause: '**Exclusions**',
            type: 'All Policies',
            purpose: 'Lists conditions or services the policy **will NOT pay for**. Common examples include cosmetic surgery, war/riot injuries, self-inflicted injury, and specific pre-existing conditions.'
        },
        {
            clause: '**Insuring Clause**',
            type: 'All Policies',
            purpose: 'The operative clause that states the **purpose of the policy** and outlines the **conditions under which the policy will pay** (the fundamental agreement).'
        },
        {
            clause: '**Pro-ration Factor**',
            type: 'MEI / IPs',
            purpose: 'A clause defining the **percentage reduction** applied to the bill if the insured chooses a hospital/ward class higher than their entitlement.'
        },
        {
            clause: '**Table of Surgical Procedures (TOSP)**',
            type: 'MediSave / MEI',
            purpose: 'A fixed list that classifies surgical operations by complexity and assigns a corresponding **MediSave withdrawal limit** (used for calculating benefits).'
        },
        {
            clause: '**Co-ordination of Benefits**',
            type: 'MEI / IPs',
            purpose: 'Clause that prevents the insured from **profiting from a claim** by ensuring the total reimbursement from *all* sources does not exceed the actual loss.'
        },
        {
            clause: '**Cancer Drug List (CDL)**',
            type: 'MediShield Life / IPs',
            purpose: 'A dynamic list of clinically proven and cost-effective cancer drug treatments that are claimable under the policy, with specific **claim limits**.'
        }
    ]
};

const deductibleStructures = {
  title: "Deductible Structures Explained",
  description: "Understanding the different deductible types is key to analyzing a policy's cost-sharing features and its impact on the policyholder's out-of-pocket expenses.",
  icon: MinusCircle,
  headers: ['Deductible Type', 'Purpose for the Insured', 'Impact on Premium & Risk'],
  rows: [
    {
      type: '1. Per Annum Deductibles (Most Common)',
      purpose: 'Offers the least financial burden over the long run, as the insured only pays the deductible **once per year**, no matter how many times they claim.',
      impact: 'Appeals to consumers who expect multiple claims in a year and want stable, lower out-of-pocket risk for frequent medical issues.'
    },
    {
      type: '2. Per Disability (Per Claim) Deductibles',
      purpose: 'Forces the insured to bear the deductible for **each new claim**, regardless of whether it\'s in the same year.',
      impact: 'This structure is **most restrictive**. It significantly reduces the insurer\'s exposure to paying small or frequent claims and commands a **lower premium** compared to a "Per Annum" model.'
    },
    {
      type: '3. Per Disability (Per Year) Deductibles',
      purpose: 'Requires the deductible to be paid only if the expenses are related to the **same illness** within the policy year.',
      impact: 'This balances the risk. It protects the policyholder from paying multiple deductibles for a recurring condition, but requires payment if a totally new condition arises later in the year.'
    }
  ]
};

const hiBossLevelConcepts = {
    title: "HI Boss Level: Key Figures & Chapter Concepts",
    description: "A final consolidation of high-friction concepts, rote memorization figures, and key chapter-based rules.",
    icon: Star,
    sections: [
        {
            title: "Numerical Rote Memorization",
            content: "Mandatory numerical figures, percentages, ages, and timelines.",
            table: [
                { figure: '0%', fact: 'The subsidy for Class A/Private wards or for those with an IP covering those wards.' },
                { figure: '2%', fact: 'Maximum tax deduction percentage for employers adopting the Portable Medical Benefits Scheme (PMBS).' },
                { figure: '3', fact: 'Minimum number of Activities of Daily Living (ADLs) a person must be unable to perform to be considered severely disabled (CSHL, ESH, MediSave Care).' },
                { figure: '3', fact: 'Number of consecutive years of documentation a self-employed person must submit for DII underwriting (NOA or Audited Accounts).' },
                { figure: '4', fact: 'Minimum number of times annual income recommended for Critical Illness (CI) coverage (after debts).' },
                { figure: '5%', fact: 'The minimum required co-payment percentage for new Integrated Shield Plan (IP) riders (Co-payment cap is S$3,000).' },
                { figure: '6', fact: 'The total number of Activities of Daily Living (ADLs) used to define severe disability.' },
                { figure: '10', fact: 'The required minimum font size (in Times New Roman) for mandatory disclosure documents (MAS Notice 120, Division 3).' },
                { figure: '21 days', fact: 'The number of days within which the Transferable Medical Insurance Certificate (TMIC) must be submitted to the new insurer when switching employment.' },
                { figure: '30 years old', fact: 'The minimum age at which Singaporeans/PRs are eligible for MediSave Care withdrawals (provided they are severely disabled).' },
                { figure: '35%', fact: 'The maximum Pro-ration Factor (0.35) used when calculating MediShield Life claims for a Singapore Citizen staying in an A Ward.' },
                { figure: '60 months', fact: 'The standard payout duration (in months) for the original ElderShield300 scheme.' },
                { figure: '72 months', fact: 'The benefit duration (in months) for the Interim Disability Assistance Programme for the Elderly (IDAPE).' },
                { figure: '75%', fact: 'The Maximum Monthly Benefit allowed for DII as a percentage of the policyholder\'s current income to prevent moral hazard.' },
                { figure: 'S$100', fact: 'The monthly cash assistance amount for the PioneerDAS (Pioneer Generation Disability Assistance Scheme).' },
                { figure: 'S$2,800', fact: 'The maximum Per Capita Household Income (PCHI) threshold for families to receive premium subsidies for CSHL/MSL.' },
                { figure: 'S$60,000', fact: 'The compulsory medical insurance coverage limit (in S$1,000s) for migrant workers.' },
            ]
        },
        {
            title: "Chapter 2 & 10: MEI Mechanics and Policy Structure",
            table: [
                { concept: 'Payment Basis', fact: '**Reimbursement Basis**', focus: 'Pays the **actual cost** of the bill, subject to limits. The total payout cannot exceed the loss (Indemnity).' },
                { concept: 'Expense Participation Order', fact: '**1. Pro-ration -> 2. Deductible -> 3. Co-insurance**', focus: '**Must** be applied in this sequence. Pro-ration happens first to determine the **eligible bill size**.' },
                { concept: 'Daily Confinement Claim', fact: 'At least **8 hours**', focus: 'Minimum duration a patient must be admitted to the hospital to claim the MediSave **Inpatient Daily Hospital Limit**.' },
                { concept: 'Inpatient Psychiatric Limit', fact: 'Max **S$150 per day**, up to **S$5,000** per year', focus: 'Specific, mandatory MediSave withdrawal limits for mental health treatment.' },
            ]
        },
        {
            title: "Chapter 4 & 6: DII and CI (Disability/Illness Risk)",
            table: [
                 { concept: 'DII Payout Cap', fact: 'Max **75%** of the insured\'s income', focus: 'The **anti-moral hazard** rule: ensures the insured retains an incentive to return to work.' },
                 { concept: 'Underwriting Focus', fact: '**Financial Status** (Income Stability)', focus: 'Most crucial for **DII**. The underwriter assesses the risk of fraud based on income verification.' },
                 { concept: 'Waiting Period', fact: '**90 days**', focus: 'Mandatory Waiting Period for a **CI** diagnosis to be claimable after issue/reinstatement. Prevents **anti-selection**.' },
                 { concept: 'Stroke/Deficit Assessment', fact: 'Assessed after at least **6 weeks**', focus: 'Required period to confirm if the neurological damage is **Permanent**.' }
            ]
        },
        {
            title: "Chapter 5 & 9: LTC and CPF Financing",
             table: [
                { concept: 'CSHL Premium Term', fact: 'Pay until **Age 67** or for **10 years**, **whichever is LATER**', focus: 'Applies to older cohorts switching from ElderShield (the "catch-up" component).' },
                { concept: 'CSHL Benefit Trigger', fact: 'Inability to perform **3 of 6 ADLs**', focus: 'Standard medical threshold for **severe disability**.' },
                { concept: 'Flexi-MediSave Age', fact: '**Age 60 and above**', focus: 'Allows seniors to use an additional **S$300/year** for general outpatient medical treatments.' },
                { concept: 'IP Private Component (AWL)', fact: '**S$300 / S$600 / S$900**', focus: 'Age-tiered MediSave cap on the **IP private component** premium.' }
            ]
        },
        {
            title: "Chapter 7 & 8: Specialized Policies and MHO Models",
            table: [
                { concept: 'Maternity Waiting Period', fact: 'Typically **10 months**', focus: 'Enforced to prevent **anti-selection** (buying policy only after conception).' },
                { concept: 'MHO Model Ranking', fact: '**HMO -> POS -> PPO -> MEI**', focus: 'Ranking in descending order of **Cost Control** / ascending order of **Provider Choice**.' },
                { concept: 'MHO Payment Method', fact: '**Fee Schedule** (or Capitation/Discounted-FFS)', focus: 'Payment model used by the MHO to control provider costs (e.g., caps reimbursement per procedure).' }
            ]
        },
        {
            title: "Chapter 11: Premium Pricing Factors",
            table: [
                 { concept: 'Morbidity Rate', fact: '**Increases Premium.**', focus: 'The direct cost of expected claims (risk).' },
                 { concept: 'Investment Income', fact: '**Reduces Premium.**', focus: 'Auxiliary funding source from investing premiums.' },
                 { concept: 'Medical Inflation', fact: '**Increases Premium.**', focus: 'Ensures premium adequacy to cover rising costs over time.' }
            ]
        }
    ]
};

const philosophyTraps = {
    title: 'Foundational Philosophy Traps',
    icon: BrainCircuit,
    description: 'This card focuses on the core ethical and strategic concepts—"Needs Selling," Affordability, and the fundamental principle governing multiple claims—areas often tested conceptually to ensure the representative understands their duty to the client.',
    headers: ['Trap Concept', 'Precise Rule/Concept to Counter Confusion'],
    rows: [
        { trap: 'Needs Selling vs. Product Selling', rule: '**Needs selling** is the desired approach because it is **service-oriented**, **not pressure selling**, and **relationship-based**. The focus is on the client’s **situation**. **Product selling** focuses primarily on the features of the product itself.' },
        { trap: 'Affordability Requirement', rule: 'Affordability must be assessed not just on the present capacity to pay, but the **ability to afford the premium in the long term**. This guards against the policy lapsing, which is harmful to the client.' },
        { trap: 'Co-ordination of Benefits Clause (MEI Trap)', rule: 'The purpose of this clause is to ensure that the **total claims made by the policy owner cannot exceed the total actual medical expenses incurred**.' },
        { trap: 'Hospital Cash vs. MEI (Claim Trap)', rule: '**Hospital Cash Insurance** pays a fixed daily benefit and **is not a reimbursement** for medical expenses. Therefore, a claim from Hospital Cash Insurance will **not affect** claims from a reimbursement policy (Medical Expense Insurance).' },
        { trap: 'CI Adequacy Guide', rule: 'Adequate Critical Illness (CI) coverage should provide for a minimum of **four years of income**, after taking into account debt.' },
    ]
};

const underwritingPrecisionTraps = {
    title: 'Underwriting and Claims Document Precision',
    icon: FileCheck,
    description: 'Examiners frequently set traps around mandatory documentation and the specific underwriting requirements for different product types, testing precision in the advisory process.',
    headers: ['Trap Concept', 'Precise Rule/Requirement to Counter Confusion'],
    rows: [
        { trap: 'DII Proof for Self-Employed (The Documentation Trap)', rule: 'While a salaried employee can submit a CPF statement, a **self-employed** person must submit the **Notice of Assessment for the last three years** or **audited company\'s accounts for the last three years** to confirm stable income.' },
        { trap: 'CI Underwriting Focus', rule: 'Key underwriting factors for Critical Illness Insurance include **Family History** and **Smoking habit**. The non-medical limit for CI covers is typically **lower** (more stringent) than for basic life policies.' },
        { trap: 'Policy Renewability (The Risk Transfer Trap)', rule: 'Knowing the renewal type dictates the insurer\'s control over keeping the policy active: **Guaranteed Renewable** policies mean the insurer **must renew** but can increase premiums for the entire class of insureds. **Cancellable** policies allow the insurer to cancel at **any time** with prior notice.' },
        { trap: 'Standard Claim Documents', rule: 'The insurer requires these four **standard documents** to assess an MEI claim: **Claim form, Physician’s statement, Discharge summary, and Original medical bills**.' },
        { trap: 'Lien Acceptance Trap', rule: 'When coverage modification includes a **Lien**, the premium charged remains at the **standard risk premium rate**. The premium is **not** increased (loading).' },
    ]
};

const advisoryEthicalTraps = {
  title: 'Advisory and Ethical Traps (MAS 120 and Suitability)',
  icon: Handshake,
  description: 'This card focuses on the legal, ethical, and advisory obligations designed to prevent consumer harm. Examiners use this area to test precision in rules and understanding of the Needs Selling philosophy.',
  headers: ['Trap Concept', 'Precise Rule/Requirement to Overcome Confusion'],
  rows: [
    { trap: 'Affordability and Lapse (The Consumer Harm Trap)', rule: '**Affordability** is key because clients must be able to **sustain regular payments**, not just afford the initial premium. Early policy lapses harm the prospective client (losing coverage), the representative (losing goodwill/commission), and the insurer (absorbing high initial costs of underwriting).' },
    { trap: 'Switching Policies (The Detriment Trap)', rule: 'An A&H insurance intermediary **shall not** advise a client to switch policies in a manner that would be **detrimental to the insured**. Detrimental factors include: **suffering a penalty** for terminating the original policy, **incurring transaction costs** without gaining real benefit, or the replacement policy offering a **lower level of benefit at a higher cost** or the **same level of benefit at a higher cost**.' },
    { trap: 'Waiver of Advice (The Responsibility Trap)', rule: 'If a client ticks **Application Type III** on the Fact-Find Document, they explicitly state that they **did not undergo any needs analysis** and that **it is their responsibility** to ensure the selected product is suitable. The representative must proceed but **must document this decision**.' },
    { trap: 'Mandatory Disclosure Format (The Compliance Trap)', rule: 'The word **“Shield”** cannot be used in naming an A&H policy unless it is a **MediSave-approved policy**. Furthermore, documents like the Product Summary and Conditional Offer Letter must use a minimum font size of **Times New Roman 10-point or larger**.' },
  ]
};

const policyStatusTraps = {
  title: 'Policy Status and Risk Acceptance Traps',
  icon: GitCompare,
  description: 'This card focuses on the contractual power dynamics between the insurer and the insured, specifically regarding acceptance decisions and the five types of policy renewability, which determine whether an insured can lose coverage.',
  headers: ['Trap Concept', 'Precise Rule/Requirement to Overcome Confusion'],
  rows: [
    { trap: 'Underwriting Risk Modification (Lien vs. Loading Trap)', rule: 'When accepting a **substandard risk**: A **Lien** means the insurer pays **less than 100% of the benefits** for a claim within a specified period. **The premium charged is still based on the standard risk rate**. Charging a **premium loading** means the insured pays a higher premium, but receives the full benefit if a claim occurs.' },
    { trap: 'Underwriting Method Guarantees (GIO vs. SIO Trap)', rule: '**Guaranteed Issuance Offer (GIO):** Gives **immediate coverage** and asks **no medical questions** (used for simple products like hospital cash income). **Simplified Issuance Offer (SIO):** Requires **simple medical questions**, but **acceptance is not guaranteed**.' },
    { trap: 'Policy Renewability (The Coverage Risk Trap)', rule: '**Cancellable:** Insurer can cancel the policy at **any time** with prior notice. **Optionally Renewable:** Insurer has the **option to renew** on the renewal date. **Conditionally Renewable:** Insurer **must renew** unless one of the stated reasons for non-renewal (e.g., ceasing a profession) occurs. **Guaranteed Renewable:** Insurer **must renew** (cannot cancel), but premiums can be increased for the **entire class of insureds**. **Non-renewable:** Used for short-term policies (e.g., Travel Insurance), typically expires and is not renewed.' },
    { trap: 'Misstatement of Age Trap', rule: 'If the policyholder **overstates their age** (pays excess premium), the insurer only **refunds the excess premium without interest**. The insurer **will not increase the coverage** to match the higher premium paid, as this would encourage anti-selection.' },
  ]
};

const healthStrategyTraps = {
  title: 'Health Strategy and Needs Assessment Traps',
  icon: Waypoints,
  description: 'This card addresses the broader conceptual questions (often found in Chapter 1) and the critical steps required in the Financial Needs Analysis (Chapter 14) that link client profile to product recommendation.',
  headers: ['Trap Concept', 'Precise Rule/Concept'],
  rows: [
    { trap: 'Singapore’s Healthcare Strategy (The Conceptual Trap)', rule: 'The shift in strategic focus often appears in contextual questions: **Healthcare 2020 Masterplan Strategies:** Improved Accessibility, Improved Quality, Enhanced Affordability. **MOH\'s “3 Beyonds” (2016):** Beyond Healthcare to Health, Beyond Hospital to Community, Beyond Quality to Value.' },
    { trap: 'Needs Selling Rationale (The Philosophy Trap)', rule: '**Needs selling** is the desired approach because it is **service-oriented**, **not pressure selling**, and **relationship-based**. It focuses on the client’s situation and ensures the solution meets their budget and needs.' },
    { trap: 'Disability Income Proof (Self-Employed Trap)', rule: 'DII underwriting requires evidence of stable income. For a **self-employed** person, the unique documents required for proving income are the **Notice of Assessment (last 3 years)** and **Audited company\'s accounts (last 3 years)**.' },
    { trap: 'CI Adequacy Calculation (Income Replacement Trap)', rule: 'Factors for determining **adequacy of CI coverage** are a **"weak area"**. The general guideline for CI coverage (lump sum) is providing for a minimum of **four years of income** after debts. This must cover debts, recovery expenses, and dependent support.' },
    { trap: 'MAS Notice 120 Structure (The Division Trap)', rule: 'Candidates must distinguish the function of the MAS Notice 120 Divisions: **Division 4** covers the **Requirements on Provision of Advice** (KYC, Needs Analysis, Switching). **Division 1A, 2, and 3** cover **Disclosure Requirements**.' },
  ]
};


const pmbsTmisComparison = {
  title: 'PMBS vs. TMIS: A Detailed Comparison',
  icon: Repeat,
  description: 'The distinction between the Portable Medical Benefits Scheme (PMBS) and the Transferable Medical Insurance Scheme (TMIS) is highly important as they represent two fundamentally different approaches an employer can take to provide portable medical coverage. PMBS utilizes the national MediSave framework, while TMIS is a private, employer-sponsored group insurance product enhancement.',
  headers: ['Feature', 'Portable Medical Benefits Scheme (PMBS)', 'Transferable Medical Insurance Scheme (TMIS)'],
  rows: [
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
    { feature: 'Claim Eligibility (TMIS only)', pmbs: 'N/A (Standard IP rules apply).', tmis: '**Excluded** from TMIS special benefits are: pre/post hospitalisation outpatient, emergency outpatient accident, and outpatient kidney dialysis/cancer treatment expenses.' },
  ],
  takeaway: {
    title: 'Key Takeaway on Portability',
    description: 'The underlying goal of both schemes is to prevent the employee from losing coverage during unemployment or when switching jobs.',
    points: [
      '**PMBS** achieves portability by turning the employer\'s contribution into the employee\'s personal asset (MediSave funds), which the employee uses for their own long-term, individual policy (IP).',
      '**TMIS** achieves portability by extending the life of the **group policy coverage** for a limited time (12 months) and facilitating automatic transfer to a new TMIS employer\'s group policy.'
    ]
  }
};


const hiAcronyms = {
    title: "Definitive List of Government Healthcare Schemes and Funds",
    icon: ListTree,
    description: "This table covers MOH's social safety nets, savings schemes, and insurance programs.",
    sections: [
        {
            title: 'I. Insurance & Savings Pillars (3Ms)',
            items: [
                { acronym: 'MA', name: 'MediSave', purpose: 'Individual Savings: Mandatory national savings for medical needs. Used for premiums, deductibles, co-insurance, and certain outpatient costs.' },
                { acronym: 'MSL', name: 'MediShield Life', purpose: 'Basic Insurance: Mandatory, lifelong insurance against large hospital bills (B2/C wards). Annual limit: S$150,000 (old limit), no lifetime limit.' },
                { acronym: 'CSHL', name: 'CareShield Life', purpose: 'Long-Term Care Insurance: Mandatory scheme providing lifelong, escalating monthly cash payouts for severe disability (3/6 ADLs).' },
                { acronym: 'ESH', name: 'ElderShield', purpose: 'Older LTC Scheme: Provided fixed payouts (S$300 or S$400) for limited duration (60 or 72 months). Closed to new enrollment; replaced by CSHL.' },
            ]
        },
        {
            title: 'II. Subsidies, Grants, and Final Safety Nets',
            table: {
                headers: ['Scheme Name', 'Purpose / Function', 'Target Group & Key Rule'],
                rows: [
                    { scheme: '**Medifund**', func: '**Ultimate Safety Net:** Government endowment fund for the **needy**.', target: 'Provides grants to cover **remaining medical bills** *after* all subsidies and insurance are exhausted.' },
                    { scheme: '**CHAS**', func: '**Outpatient Subsidies:** Provides subsidies for GP/dental care.', target: 'All citizens are eligible for some tier of subsidy, based on PCHI.' },
                    { scheme: '**Flexi-MediSave**', func: '**Outpatient Relief for Elderly:** Allows additional MediSave use for outpatient treatments.', target: 'Patients aged **60 and above** (limit: S$300/year).' },
                    { scheme: '**IDAPE**', func: '**Grant for Non-Eligible Elderly:** Cash assistance for severely disabled elderly who missed ESH eligibility due to age/pre-existing condition.', target: 'Means-tested (S$150 or S$250/month for up to 72 months).' },
                    { scheme: '**ElderFund**', func: '**Discretionary LTC Grant:** Provides financial assistance to severely disabled, **lower-income** citizens who are not eligible for CSHL/ESH/IDAPE.', target: 'Cash assistance (up to S$250/month).' },
                    { scheme: '**Home Caregiving Grant (HCG)**', func: 'Cash payout to partially offset caregiving costs.', target: 'For care recipients requiring assistance with 3/6 ADLs.' },
                    { scheme: '**Pioneer Generation Package (PG Pkt)**', func: '**Subsidies/Top-ups:** Provides extra subsidies for medical bills and annual MediSave top-ups for Pioneers.', target: 'Target: Citizens born **on or before 1949**.' },
                    { scheme: '**Merdeka Generation Package (MG Pkt)**', func: '**Subsidies/Top-ups:** Provides extra subsidies for medical bills and annual MediSave top-ups for the MG cohort.', target: 'Target: Citizens born **1950 to 1959**.' },
                ]
            }
        }
    ]
};

const hiCalculationFormulas = {
    title: 'HI Exam: Core Calculation Concepts',
    icon: Calculator,
    description: 'A compilation of the essential formulae and calculation sequences for the HI exam, covering MEI claims, needs analysis, and premium calculations.',
    sections: [
        {
            title: 'I. Medical Expense Insurance (MEI) Claim Calculations',
            description: 'The calculation sequence for expense participation must follow the order: Proration Factor → Deductible → Co-insurance.',
            table: [
                { concept: 'Proration Factor', calculation: '**Pro-rated amount** = Total Medical Expenses × Proration Factor. Applies if admitted to a higher ward than entitled.' },
                { concept: 'Deductible Application', calculation: '**Balance (Claimable Amount)** = Pro-rated amount - Deductible amount.' },
                { concept: 'Co-insurance', calculation: 'A percentage of eligible medical expenses, *in excess of the deductible*, that the insured must personally pay.' },
                { concept: 'Layered Co-insurance Calculation', calculation: 'Calculated sequentially on predefined portions of the balance amount (e.g., 10% on first S$5k, 5% on next S$4.5k).' },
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
                    table: {
                        headers: ['Concept', 'Calculation'],
                        rows: [
                            { concept: 'Net Adjusted Returns', calculation: 'Expected Rate of Return - Annual Inflation Rate. *Example: 4% return - 2% inflation = 2% net adjusted return*.' },
                            { concept: 'Lump Sum Required (Present Value)', calculation: '**Estimated Funds Required** = Yearly Income Needed × **Present Value of an Annuity Due Factor (PVAD)**. *PVAD is from Table A2*.' },
                            { concept: 'Shortfall Amount', calculation: '**Additional Amount Required** = Estimated Funds Required - (Funds available + Existing Insurance with TPD benefit).' },
                        ]
                    }
                },
                {
                    title: 'B. Disability Income Insurance (DII) and Hospital Cash',
                    description: 'DII is an income replacement product paid on a regular basis.',
                    table: {
                         headers: ['Concept', 'Calculation'],
                        rows: [
                            { concept: 'DII Protection Needs (Income Method)', calculation: '**DII Protection** = **75% × monthly income** - Existing disability benefit per month.' },
                            { concept: 'Hospital Cash Income Required', calculation: '**Required Daily Benefit** = (Total monthly expenses ÷ 30 days).' },
                            { concept: 'Partial Disability Benefit', calculation: '**Partial Disability Benefit** = [ (PDE - CE) / PDE ] × TDB. (PDE=Pre-disability Earnings, CE=Current Earnings, TDB=Total Disability Benefit).' },
                            { concept: 'Future Value of DII Payout (Escalation)', calculation: '**Total Amount Received** = Monthly benefit × 12 × Duration × **Future Value of Annuity Factor (FVA)**. *FVA is from Table A1*.' },
                        ]
                    }
                },
                {
                    title: 'C. Critical Illness (CI) Coverage',
                    table: {
                         headers: ['Concept', 'Calculation'],
                        rows: [
                           { concept: 'CI Adequacy Rule', calculation: 'Recommended Minimum CI Coverage = **4 times** annual income (after considering debts).' },
                        ]
                    }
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

const mhoModelsCard = {
    title: "Managed Healthcare Organization (MHO) Models and Fee Structures",
    description: "This table summarizes the three main MHO models, their access/cost features, and the primary Fee Structure that governs how they pay doctors. The model determines the level of control, and the fee structure is the tool used to enforce that control.",
    icon: Building,
    headers: ['MHO Model', 'Patient Access & Control', 'Cost Control (Insurer\'s Goal)', 'Primary Fee Structure (Provider Payment)'],
    rows: [
        { model: '**Health Maintenance Organization (HMO)**', access: '**Most Restrictive.** Requires a PCP (gatekeeper) for referrals; little to no coverage for out-of-network care.', control: '**Highest Control.** Focus on prevention and volume control.', payment: '**Capitation** or **Salary** (Fixed payment to provider regardless of service volume).' },
        { model: '**Preferred Provider Organization (PPO)**', access: '**Less Restrictive.** Incentivizes using a preferred network, but allows out-of-network use at a higher cost.', control: '**Moderate Control.** Achieved via negotiated provider fees.', payment: '**Discounted-Fee-for-Service** (Pays a pre-negotiated percentage of the provider\'s usual fee).' },
        { model: '**Point-of-Service (POS) Plan**', access: '**Hybrid Model.** Combines HMO gatekeeper role with PPO out-of-network option.', control: '**Moderate Control.** Falls between HMO and PPO control.', payment: '**Mix of Methods** (Often utilizes **Fee Schedule** or Capitation for in-network providers).' }
    ]
};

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
            purpose: 'Confirms that the described controls, if they were operated as specified, are suitably designed to achieve their objectives. It is a "point-in-time" assessment and does <b>not</b> test effectiveness over a period.'
        },
        {
            method: 'Second Method (Type 2 Report)',
            focus: 'Reviews the controls\' design <b>AND</b> their <b>operating effectiveness</b> over a <b>specified period</b> (e.g., one year).',
            purpose: 'This is the comprehensive annual audit standard. It provides assurance that the controls were not only designed well but also operated effectively throughout the entire year.'
        }
    ]
};

const externalResources = {
    title: 'External Regulatory & Reference Links',
    icon: Globe2,
    description: 'Direct links to the official regulatory bodies, consumer resources, and key industry associations that govern financial advisory services in Singapore.',
    links: [
        { name: 'MAS - Financial Advisers Act (FAA)', url: 'https://sso.agc.gov.sg/Act/FAA2001', category: 'Legislation' },
        { name: 'MAS - Financial Advisers Regulations (FAR)', url: 'https://sso.agc.gov.sg/SL/FAA2001-RG2', category: 'Legislation' },
        { name: 'MAS Notices (for FAs)', url: 'https://www.mas.gov.sg/regulation/notices?fq=regulation_s:26611593-4523-441A-986D-77A47C1021A5', category: 'Regulation' },
        { name: 'MAS - Code on Collective Investment Schemes', url: 'https://www.mas.gov.sg/regulation/codes/code-on-collective-investment-schemes', category: 'Regulation' },
        { name: 'MoneySENSE - National Financial Education', url: 'https://www.moneysense.gov.sg/', category: 'Consumer Education' },
        { name: 'CPF Board Official Website', url: 'https://www.cpf.gov.sg/', category: 'National Schemes' },
        { name: 'FIDReC - Dispute Resolution', url: 'https://www.fidrec.com.sg/', category: 'Dispute Resolution' },
        { name: 'LifeSG - Government Services Portal', url: 'https://www.life.gov.sg/', category: 'Government Services' },
        { name: 'SIAS - Securities Investors Association', url: 'https://sias.org.sg/', category: 'Investor Advocacy' },
        { name: 'IMAS - Investment Management Association', url: 'https://www.imas.org.sg/', category: 'Industry Association' },
        { name: 'ABS - The Association of Banks in Singapore', url: 'https://abs.org.sg/', category: 'Industry Association' }
    ]
};

const studyCards = {
  hi: [
    governmentSubsidyTiers,
    mas120StructureAndDisclosures,
    nationalMFundsCard,
    keyInstitutionsCard,
    mediSaveLimitsCard,
    policyDocumentsCard,
    deductibleStructures,
    mhoModelsCard,
    hiCalculationFormulas,
    hiAcronyms,
    pmbsTmisComparison,
    advisoryEthicalTraps,
    policyStatusTraps,
    healthStrategyTraps,
    philosophyTraps,
    underwritingPrecisionTraps,
    mas120ComplianceTraps,
    hiBossLevelConcepts
  ],
  m9a: [
    m9aReminders,
    m9aWrappers,
    m9aFeeComparison,
    interconnectedRiskFramework,
    basicOptionStrategies,
    derivativesSummary,
    optionsStrategyNotecard,
    exoticOptionsNotecard,
    participationCertificates,
    barrierOptionsTerminology,
    trickyDistinction,
    assetRiskAssociation,
    derivativeLossProfiles,
    riskProtectionStrategies,
    swapComparisons,
    betaConcept,
    derivativesForLeverage,
    forwardPricingTVMRule,
    structuredIlpComparison,
    counterpartyRiskConcept,
    regulatoryInstruments,
    ilpGovernanceRisks,
    disclosureMandates,
    wrapperDisadvantages,
    historicalTerminology
  ],
  res5: [
    res5Reminders,
    res5RoteLearning,
    res5Hierarchy,
    bscfAuditCategories,
    bscfInfractionCategories,
    redemptionDeadlines,
    standardOfConduct,
    fairDealingOutcomes,
    churningSwitching,
    indemnityVsBenefit,
    bscfGrading,
    fitAndProperTimeframes,
acmfCriteria,
    marketConductSafeguards,
    marketMisconductTypes,
    cisConcepts,
    misalignedInterestConcept,
    lifeInsuranceFormConcept,
storCkaCarConcept,
    auditMethodsConcept,
    externalResources
  ],
  m9: [
    m9Reminders,
    portfolioBondBreakdown,
    bondComparison
  ]
};

export default function ExamPage() {
  const params = useParams();
  const examId = Array.isArray(params.examId) ? params.examId[0] : params.examId;
  const { questionSets, matchingQuestionSets, textbookContent, examName } = useMemo(() => getExamData(examId), [examId]);
  const [examState, setExamState] = useState<ExamState | null>(null);
  const { isAuthenticated } = useUser();

  const handleStartExam = (part: 'Part I' | 'Part II' | 'M9A Exam Mastery', questionSet: string) => {
    const allQuestionsForSet = questionSets[questionSet] || [];
    let partQuestions: QuestionWithAnswer[] = [];
    let examDuration = 75; // Default duration

    if (examId === 'res5' || examId === 'm9') {
        partQuestions = allQuestionsForSet.filter(q => q.part === part);
        examDuration = 75;
    } else {
        partQuestions = allQuestionsForSet; // For single-part exams
    }
    
    if (examId === 'm9a') {
        examDuration = 90;
    }

    const matchingItems = (matchingQuestionSets && matchingQuestionSets[questionSet]) || [];
    const partIIMatchingItems = matchingItems.filter(item => part === 'Part II');

    if (partIIMatchingItems.length > 0) {
        setExamState({ type: 'matching', questions: shuffleArray(partIIMatchingItems), part: 'Part II', questionSet });
    } else {
        setExamState({ type: 'quiz', questions: shuffleArray(partQuestions), part, questionSet, duration: examDuration });
    }
  };

  const handleStartAiQuiz = () => {
    setExamState({ type: 'ai-quiz', part: 'AI Speed Quiz', questionSet: 'Randomized AI' });
  };

  const handleGoBack = () => {
    setExamState(null);
  };

  const allQuestions = useMemo(() => Object.values(questionSets).flat(), [questionSets]);

  const currentStudyCards = studyCards[examId as keyof typeof studyCards] || [];

  const renderContent = () => {
    if (examState) {
      switch (examState.type) {
        case 'quiz':
          return (
            <ExamView
              partName={`${examState.questionSet} - ${examState.part}`}
              questions={examState.questions}
              duration={examState.duration}
              onGoBack={handleGoBack}
              textbookContent={textbookContent}
              examId={examId}
              isFreeTrial={!isAuthenticated}
            />
          );
        case 'matching':
          return (
            <MatchingGame
              partName={`${examState.questionSet} - ${examState.part} Matching`}
              items={examState.questions}
              onGoBack={handleGoBack}
            />
          );
        case 'ai-quiz':
            return (
                <AIQuizView 
                    partName={examState.part}
                    onGoBack={handleGoBack}
                    textbookContent={textbookContent}
                    examId={examId}
                    allQuestions={allQuestions}
                />
            );
        default:
          return null;
      }
    }

    return (
      <div className="flex flex-col gap-8 items-center">
        <ExamSelection 
          onStartExam={handleStartExam} 
          examId={examId}
          questionSets={questionSets}
          matchingQuestionSets={matchingQuestionSets}
          onStartAiQuiz={handleStartAiQuiz}
          hasAiQuiz={!!textbookContent}
        />
        
        {currentStudyCards.map((cardData: any, index) => (
            <Card key={index} className="w-full max-w-4xl shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-3">
                         {cardData.icon && <cardData.icon className="h-7 w-7 text-primary" />}
                        {cardData.title}
                    </CardTitle>
                    {cardData.description && <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: (cardData.description || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />}
                </CardHeader>
                <CardContent>
                    {cardData.definition && !Array.isArray(cardData.definition) && (
                        <div className="space-y-4">
                            <p className="text-sm text-muted-foreground">{cardData.definition}</p>
                             {cardData.zeroRiskMechanism && <p className="text-sm text-muted-foreground">{cardData.zeroRiskMechanism}</p>}
                             {cardData.comparison && (
                                <Table>
                                    <TableBody>
                                        {cardData.comparison.map((row: any, rIndex: number) => (
                                            <TableRow key={rIndex}>
                                                <TableCell className="font-bold w-1/3">{row.type}</TableCell>
                                                <TableCell>{row.cr}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             )}
                             {cardData.examTrap && <p className="text-sm p-3 bg-destructive/10 border border-destructive/50 rounded-md">{cardData.examTrap}</p>}

                        </div>
                    )}
                    {cardData.definition && Array.isArray(cardData.definition) && (
                         <div className="space-y-4">
                            {cardData.definition.map((def: any, dIndex: number) => (
                                <div key={dIndex}>
                                    <h3 className="font-semibold" dangerouslySetInnerHTML={{ __html: (def.term || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                    <p className="text-sm text-muted-foreground">{def.definition}</p>
                                </div>
                            ))}
                            {cardData.alternatives && (
                                <>
                                    <h4 className="font-headline text-md font-semibold pt-4">Common Incorrect Alternatives</h4>
                                    <ul className="list-disc pl-5 space-y-2 text-sm">
                                    {cardData.alternatives.map((alt: any, aIndex: number) => (
                                        <li key={aIndex}>
                                            <strong className="text-foreground">{alt.term}:</strong> <span className="text-muted-foreground">{alt.rationale}</span>
                                        </li>
                                    ))}
                                    </ul>
                                </>
                            )}
                            {cardData.rationale && <p className="text-sm mt-4 p-3 bg-secondary/50 rounded-lg" dangerouslySetInnerHTML={{ __html: (cardData.rationale || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />}
                        </div>
                    )}
                    {cardData.links && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {cardData.links.map((link: any, lIndex: number) => (
                                <Link key={lIndex} href={link.url} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg border hover:bg-muted transition-colors">
                                    <p className="font-semibold text-primary">{link.name}</p>
                                    <p className="text-xs text-muted-foreground">{link.category}</p>
                                </Link>
                            ))}
                        </div>
                    )}
                    {cardData.table && (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    {cardData.table.headers.map((header: string, hIndex: number) => <TableHead key={hIndex}>{header}</TableHead>)}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cardData.table.rows.map((row: any, rIndex: number) => (
                                     <TableRow key={rIndex}>
                                        {Object.values(row).map((cell: any, cIndex: number) => (
                                            <TableCell key={cIndex} dangerouslySetInnerHTML={{ __html: (String(cell) || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                     {cardData.analysis && (
                        <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                             <h3 className="font-headline text-lg font-semibold mb-2">{cardData.analysis.title}</h3>
                             {cardData.analysis.points && cardData.analysis.points.length > 0 && (
                                <ul className="list-disc pl-5 space-y-2 text-sm">
                                    {cardData.analysis.points.map((point: string, pIndex: number) => (
                                        <li key={pIndex} dangerouslySetInnerHTML={{ __html: (point || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                    ))}
                                </ul>
                             )}
                        </div>
                    )}

                    {cardData.headers && cardData.rows && !cardData.table && (
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    {cardData.headers.map((header: string, hIndex: number) => <TableHead key={hIndex}>{header}</TableHead>)}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {cardData.rows.map((row: any, rIndex: number) => {
                                    if (row.type === 'heading') {
                                        return (
                                            <TableRow key={rIndex} className="bg-secondary">
                                                <TableCell colSpan={cardData.headers.length} className="font-bold text-secondary-foreground">{row.title}</TableCell>
                                            </TableRow>
                                        );
                                    }
                                     return (
                                        <TableRow key={rIndex}>
                                            {Object.values(row).map((cell: any, cIndex: number) => (
                                                <TableCell key={cIndex} dangerouslySetInnerHTML={{ __html: (String(cell) || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            ))}
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                    {cardData.sections && cardData.sections.map((section: any, sIndex: number) => (
                        <div key={sIndex} className="mb-6">
                            <h3 className="font-headline text-lg font-semibold mb-2">{section.title}</h3>
                            {section.description && <p className="text-sm text-muted-foreground mb-4">{section.description}</p>}
                            {section.content && <p className="text-sm text-muted-foreground mb-4">{section.content}</p>}
                            {section.table && Array.isArray(section.table) && (
                                <Table>
                                    <TableBody>
                                        {section.table.map((row: any, rIndex: number) => (
                                            <TableRow key={rIndex}>
                                                <TableCell className="font-bold w-1/3">{row.concept || row.figure}</TableCell>
                                                 <TableCell dangerouslySetInnerHTML={{ __html: (String(row.calculation || row.fact || row.rule) || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                  {row.focus && <TableCell className="text-xs text-muted-foreground">{row.focus}</TableCell>}
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                             {section.table && !Array.isArray(section.table) && section.table.headers && section.table.rows && (
                                <Table>
                                    <TableHeader>
                                      <TableRow>
                                        {section.table.headers.map((header: string, hIndex: number) => <TableHead key={hIndex}>{header}</TableHead>)}
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {section.table.rows.map((row: any, rIndex: number) => (
                                            <TableRow key={rIndex}>
                                                {Object.values(row).map((cell: any, cIndex: number) => (
                                                  <TableCell key={cIndex} dangerouslySetInnerHTML={{ __html: (String(cell) || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                ))}
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                            {section.items && (
                                <Table>
                                    <TableBody>
                                        {section.items.map((item: any, iIndex: number) => (
                                            <TableRow key={iIndex}>
                                                <TableCell className="font-bold w-1/4">{item.acronym}</TableCell>
                                                <TableCell>
                                                    <p className="font-semibold">{item.name}</p>
                                                    <p className="text-sm text-muted-foreground mt-1" dangerouslySetInnerHTML={{ __html: (item.purpose || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                            {section.points && (
                                 <ul className="list-disc pl-5 space-y-2 text-sm" dangerouslySetInnerHTML={{ __html: section.points.map((point: string) => `<li>${(point || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`).join('') }} />
                            )}
                            {section.subSections && section.subSections.map((sub: any, subIndex: number) => (
                                <div key={subIndex} className="mt-4">
                                    <h4 className="font-headline text-md font-semibold mb-2">{sub.title}</h4>
                                    {sub.description && <p className="text-xs text-muted-foreground mb-2">{sub.description}</p>}
                                     {sub.table && sub.table.rows && !sub.table.headers && (
                                        <Table>
                                            <TableBody>
                                                {sub.table.rows.map((row: any, rIndex: number) => (
                                                    <TableRow key={rIndex}>
                                                        <TableCell className="font-bold w-1/3">{row.concept || row.figure}</TableCell>
                                                        <TableCell dangerouslySetInnerHTML={{ __html: (String(row.calculation || row.fact || row.rule) || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                     )}
                                     {sub.table && sub.table.headers && (
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    {sub.table.headers.map((header: string, hIndex: number) => <TableHead key={hIndex}>{header}</TableHead>)}
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {sub.table.rows.map((row: any, rIndex: number) => (
                                                    <TableRow key={rIndex}>
                                                        {Object.values(row).map((cell: any, cIndex: number) => (
                                                            <TableCell key={cIndex} dangerouslySetInnerHTML={{ __html: (String(cell) || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                        ))}
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                     )}
                                     {sub.points && (
                                        <ul className="list-disc pl-5 space-y-2 text-sm">
                                            {sub.points.map((point: string, pIndex: number) => (
                                                <li key={pIndex} dangerouslySetInnerHTML={{ __html: (point || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                    {cardData.summary && (
                        <div>
                            <h3 className="font-headline text-lg font-semibold mt-6 mb-2">{cardData.summary.title}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{cardData.summary.description}</p>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Concept</TableHead>
                                        <TableHead>Purpose</TableHead>
                                        <TableHead>Formula Reference</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {cardData.summary.table.map((row: any, rIndex: number) => (
                                        <TableRow key={rIndex}>
                                            <TableCell className="font-bold">{row.concept}</TableCell>
                                            <TableCell>{row.purpose}</TableCell>
                                            <TableCell>{row.formula}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                    {cardData.takeaway && (
                        <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                             <h3 className="font-headline text-lg font-semibold mb-2">{cardData.takeaway.title}</h3>
                             {cardData.takeaway.description && <p className="text-sm text-muted-foreground mb-3">{cardData.takeaway.description}</p>}
                             {cardData.takeaway.points && cardData.takeaway.points.length > 0 && (
                                <ul className="list-disc pl-5 space-y-2 text-sm">
                                    {cardData.takeaway.points.map((point: string, pIndex: number) => (
                                        <li key={pIndex} dangerouslySetInnerHTML={{ __html: (point || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                    ))}
                                </ul>
                             )}
                        </div>
                    )}
                     {cardData.methods && cardData.methods.map((method: any, mIndex: number) => (
                        <div key={mIndex} className="mb-4">
                            <h3 className="font-headline text-lg font-semibold mb-1" dangerouslySetInnerHTML={{ __html: (method.method || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                            <p className="text-sm text-muted-foreground"><strong className="text-foreground">Focus:</strong> <span dangerouslySetInnerHTML={{ __html: (method.focus || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} /></p>
                            <p className="text-sm text-muted-foreground mt-1"><strong className="text-foreground">Purpose:</strong> <span dangerouslySetInnerHTML={{ __html: (method.purpose || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} /></p>
                        </div>
                    ))}
                     

                     {cardData.stor && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-headline text-lg font-semibold">{cardData.stor.title}</h3>
                                <p className="text-sm text-muted-foreground mb-4">{cardData.stor.description}</p>
                                <Table>
                                    <TableBody>
                                        {cardData.stor.table.map((row: any, rIndex: number) => (
                                        <TableRow key={rIndex}>
                                            <TableCell className="font-bold w-1/5">{row.acronym}</TableCell>
                                            <TableCell>
                                                <p className="font-semibold">{row.name}</p>
                                                <p className="text-sm text-muted-foreground mt-1">{row.purpose}</p>
                                                <p className="text-sm text-primary font-medium mt-2">{row.figure}</p>
                                            </TableCell>
                                        </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                             <div>
                                <h3 className="font-headline text-lg font-semibold">{cardData.ckaCar.title}</h3>
                                <p className="text-sm text-muted-foreground mb-2">{cardData.ckaCar.description}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div className="p-4 bg-muted/50 rounded-lg">
                                        <h4 className="font-bold">CKA (Client Knowledge Assessment)</h4>
                                        <p className="text-sm text-muted-foreground mt-1">{cardData.ckaCar.cka}</p>
                                    </div>
                                    <div className="p-4 bg-muted/50 rounded-lg">
                                        <h4 className="font-bold">CAR (Customer Account Review)</h4>
                                        <p className="text-sm text-muted-foreground mt-1">{cardData.ckaCar.car}</p>
                                    </div>
                                </div>
                                <Table className="mt-4">
                                     <TableBody>
                                        {cardData.ckaCar.summaryTable.map((row: any, rIndex: number) => (
                                        <TableRow key={rIndex}>
                                            <TableCell className="font-bold w-1/5">{row.acronym}</TableCell>
                                            <TableCell className="w-2/5 font-semibold">{row.type}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">{row.action}</TableCell>
                                        </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                     )}

                </CardContent>
            </Card>
        ))}
      </div>
    );
  };
  
    if (!examId || !examName) {
    return <div>Loading...</div>;
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <header className="flex items-center justify-between mb-8 md:mb-12">
        <div className="flex items-center gap-4">
            <Link href="/" passHref>
                <Button variant="outline" size="icon">
                    <Home className="h-5 w-5" />
                </Button>
            </Link>
            <div>
                 <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900">
                    {examName} Exam
                </h1>
                <p className="text-muted-foreground">Practice exams and study materials.</p>
            </div>
        </div>
      </header>
      {renderContent()}
    </main>
  );
}
