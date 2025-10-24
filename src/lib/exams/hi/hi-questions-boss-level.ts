
import type { QuestionWithAnswer } from '../../types';

const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'D', chapter: 'Chapter 1', explanation: 'Personal responsibility emphasizes individual savings (MediSave), not free services or means-testing.' },
    2: { correct: 'C', chapter: 'Chapter 9/2', explanation: 'Order: Pro-ration -> Deductible -> Co-insurance.' },
    3: { correct: 'C', chapter: 'Chapter 9', explanation: 'The MediShield Life portion is fully MediSave-payable; cash is only required when the private premium exceeds the AWL.' },
    4: { correct: 'C', chapter: 'Chapter 9', explanation: 'MSL limits are sized for B2/C wards; higher wards require top-up via IP/cash.' },
    5: { correct: 'A', chapter: 'Chapter 9', explanation: 'MA is used in full for the last inpatient bill without limits, as the future need is gone.' },
    6: { correct: 'C', chapter: 'Chapter 9', explanation: 'The higher tax deduction excludes premiums for IP Riders.' },
    7: { correct: 'D', chapter: 'Chapter 9/3', explanation: 'PMBS uses the MediSave framework (individual IP); TMIS is a private group arrangement (not tied to MediSave).' },
    8: { correct: 'C', chapter: 'Chapter 9/3', explanation: 'TMIC must be submitted within 21 days. (Master Brief Rule).' },
    9: { correct: 'C', chapter: 'Chapter 9', explanation: 'Minimum co-payment cap is S$3,000 per policy year.' },
    10: { correct: 'D', chapter: 'Chapter 9', explanation: 'Claims Protocol (Order of Payer): External Insurance -> MSL/IP -> MediSave/Cash.' },
    11: { correct: 'C', chapter: 'Chapter 9', explanation: 'AWL for ANB 71+ is S$900.' },
    12: { correct: 'B', chapter: 'Chapter 9', explanation: '30-day reinstatement rule without underwriting to prevent detrimental switching.' },
    13: { correct: 'B', chapter: 'Chapter 9', explanation: 'Means-testing uses PCHI and Annual Value of Residence.' },
    14: { correct: 'C', chapter: 'Chapter 1', explanation: '"Beyond Hospital to Community" means focusing on primary care (GPs/PCNs) and ILTC.' },
    15: { correct: 'C', chapter: 'Chapter 9', explanation: 'MediFund is the discretionary safety net for those who have exhausted other options.' },
    16: { correct: 'C', chapter: 'Chapter 2', explanation: 'Claim documents prove the event (A, B, D), not the client\'s financial history (C).' },
    17: { correct: 'C', chapter: 'Chapter 4', explanation: 'Calculation: [(5,000 - 2,000) / 5,000] x 2,000 = 0.6 x 2,000 = S$1,200/month.' },
    18: { correct: 'B', chapter: 'Chapter 6', explanation: 'Additional Benefit pays on top of the basic SA; Acceleration reduces the basic SA.' },
    19: { correct: 'B', chapter: 'Chapter 12', explanation: 'Self-employed needs 3 years NOA/Audited Accounts for income stability.' },
    20: { correct: 'D', chapter: 'Chapter 7', explanation: 'The coverage usually extends to 90 days for local follow-up treatment.' },
    21: { correct: 'B', chapter: 'Chapter 4', explanation: 'DII replaces lost income; it requires an earned income.' },
    22: { correct: 'C', chapter: 'Chapter 6', explanation: 'The CI Framework is mandatory for the 37 severe stages. Terminal Illness is often issued under the basic life policy\'s standard benefits, falling outside the CI rider framework scope.' },
    23: { correct: 'C', chapter: 'Chapter 12', explanation: 'GIO has no medical questions but permanently excludes pre-existing conditions.' },
    24: { correct: 'C', chapter: 'Chapter 2', explanation: 'Per Disability/Per Claim is the most restrictive as the deductible resets every time there is a claim event.' },
    25: { correct: 'D', chapter: 'Chapter 6', explanation: 'The rule is 4 times annual income after debts.' },
    26: { correct: 'C', chapter: 'Chapter 4', explanation: 'TPD is a lump sum benefit from a Life policy and does not count toward the DII limitation clause (which only applies to income replacement sources).' },
    27: { correct: 'C', chapter: 'Chapter 7', explanation: 'Hospital Cash is a fixed indemnity benefit paid regardless of the actual medical cost.' },
    28: { correct: 'C', chapter: 'Chapter 12', explanation: 'Low participation suggests only unhealthy people enroll (Anti-selection).' },
    29: { correct: 'B', chapter: 'Chapter 2', explanation: 'HDU is not classified as ICU; it falls under Daily Room and Board/Other Services.' },
    30: { correct: 'C', chapter: 'Chapter 12', explanation: 'GIO = Guaranteed Acceptance; SIO = Simplified questions (faster, higher premium) but no guarantee.' },
    31: { correct: 'C', chapter: 'Chapter 13', explanation: 'Times New Roman, minimum 10-point or larger.' },
    32: { correct: 'C', chapter: 'Chapter 5', explanation: 'All three LTC schemes use the 3 ADL severe disability trigger.' },
    33: { correct: 'C', chapter: 'Chapter 13', explanation: 'Documentation of the Advisory Process (KYC, needs, client refusal) is managed under Division 4.' },
    34: { correct: 'C', chapter: 'Chapter 5', explanation: 'CSHL provides escalating payouts for life (the major enhancement).' },
    35: { correct: 'C', chapter: 'Chapter 10', explanation: 'Conditionally Renewable: Renewal conditional on non-health factors (age, employment), premium subject to class changes.' },
    36: { correct: 'B', chapter: 'Chapter 14', explanation: 'Lump Sum Maintenance Needs require the Present Value of an Annuity Due (PVAD) Factor (Table A2).' },
    37: { correct: 'D', chapter: 'Chapter 5', explanation: 'MediSave Care is a withdrawal scheme for severe disability (3 ADLs) and starts at age 30+.' },
    38: { correct: 'C', chapter: 'Chapter 13', explanation: 'Introducing a new exclusion/waiting period for a previously covered condition is explicitly listed as detrimental.' },
    39: { correct: 'C', chapter: 'Chapter 10', explanation: 'The Insuring Clause is the insurer\'s core promise to pay and defines the covered risks.' },
    40: { correct: 'C', chapter: 'Chapter 14', explanation: 'Self-employed needs income immediately; hence, they require a shorter deferred period.' },
    41: { correct: 'B', chapter: 'Chapter 10', explanation: 'Prevents over-insurance by limiting total payout to the cost incurred.' },
    42: { correct: 'C', chapter: 'Chapter 13', explanation: 'The word "Shield" is restricted to MediSave-approved policies only.' },
    43: { correct: 'C', chapter: 'Chapter 15', explanation: 'This is a Type 3 application, requiring the client to sign off, accepting responsibility.' },
    44: { correct: 'D', chapter: 'Chapter 10', explanation: 'Cancellable Policy allows the insurer to terminate at any time with notice and premium refund.' },
    45: { correct: 'C', chapter: 'Chapter 14', explanation: 'PDE = Pre-disability Earnings.' },
    46: { correct: 'C', chapter: 'Chapter 5', explanation: 'CSHL premiums for the compulsory cohort (1980+) are paid until Age 67.' },
    47: { correct: 'D', chapter: 'Chapter 8', explanation: 'Capitation is the fixed prepaid fee per member, regardless of usage.' },
    48: { correct: 'B', chapter: 'Chapter 14', explanation: 'Need: S$4,500 - S$1,500 = S$3,000/month. Daily Benefit: S$3,000 / 30 days = S$100/day.' },
    49: { correct: 'C', chapter: 'Chapter 10', explanation: 'Peacetime reservist duty is a common exception to the military exclusion.' },
    50: { correct: 'D', chapter: 'Chapter 12', explanation: 'Modifications (exclusions, loading) are the defining characteristic of a Sub-standard Risk acceptance.' }
};

const rawQuestions_BossLevel: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'The Singapore Government’s healthcare philosophy relies on five fundamental objectives. Which action best reflects the objective of promoting personal responsibility?',
        options: [
            'A. Launching MediShield Life, covering all citizens regardless of pre-existing conditions.',
            'B. Intervening directly in the sector when market failures lead to unsustainable cost growth.',
            'C. Designing subsidies to be means-tested based on income and property value.',
            'D. Encouraging contributions to MediSave, a compulsory individual health savings account.'
        ]
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'When calculating the final payout for an Integrated Shield Plan (IP) claim, which sequence correctly applies the expense participation components?',
        options: [
            'A. Deductible -> Pro-ration Factor -> Co-insurance.',
            'B. Pro-ration Factor -> Co-insurance -> Deductible.',
            'C. Pro-ration Factor -> Deductible -> Co-insurance.',
            'D. Co-insurance -> Deductible -> Pro-ration Factor.'
        ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'Mr. Lee holds an Integrated Shield Plan (IP). Which portion of his annual premium must be paid by cash if the total premium exceeds the MediSave limit for his age band?',
        options: [
            'A. The entire MediShield Life Component premium.',
            'B. The entire Additional Private Insurance Cover premium.',
            'C. The portion of the Additional Private Insurance Cover premium that exceeds the Additional Withdrawal Limit (AWL).',
            'D. The portion of the MediShield Life Component premium that exceeds the Basic Healthcare Sum (BHS).'
        ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'The claim limits for the compulsory MediShield Life scheme are primarily designed to cover bills incurred for hospitalisation in which ward class?',
        options: [
            'A. Class A and Private Hospitals, to maintain universal choice.',
            'B. Class B1, as this is the standard \'no-frills\' private option.',
            'C. Class B2 and C wards, to keep premiums affordable for the masses.',
            'D. All wards equally, provided the patient has met the full deductible.'
        ]
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'Mr. Quek passed away in hospital having authorized the use of his MediSave Account (MA) to pay his final bill. Which statement is TRUE regarding the use of his MA balance?',
        options: [
            'A. His MA balance will be used in full to pay the final bill, without being subject to the existing MediSave withdrawal limits.',
            'B. The MA can only be used up to the standard daily withdrawal limit of S$550/day.',
            'C. The remaining balance will immediately be transferred to his spouse\'s MA.',
            'D. His MA funds must be distributed according to his CPF nomination before being used for the final bill.'
        ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'An employer can claim a higher tax deduction of up to 2% of the total employees\' remuneration for medical expenses if they adopt the Portable Medical Benefits Scheme (PMBS) or Transferable Medical Insurance Scheme (TMIS). This tax deduction excludes premiums paid for:',
        options: [
            'A. The MediShield Life Component of an IP.',
            'B. The Basic Healthcare Sum (BHS).',
            'C. Riders attached to Integrated Shield Plans (IPs) that cover deductibles and co-insurance.',
            'D. The standard Group Hospital & Surgical (GHS) policy.'
        ]
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'Which statement correctly identifies the core difference between the Portable Medical Benefits Scheme (PMBS) and the Transferable Medical Insurance Scheme (TMIS)?',
        options: [
            'A. TMIS is built on the MediSave framework; PMBS is a private arrangement.',
            'B. PMBS requires a Transferable Medical Insurance Certificate (TMIC) upon job change; TMIS does not.',
            'C. PMIS covers pre-existing conditions by default; TMBS may impose exclusions.',
            'D. PMBS is built on the MediSave/MediShield Life framework, allowing the employee to maintain an individual IP.'
        ]
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'A key feature of the Transferable Medical Insurance Scheme (TMIS) is the transferability of benefits. When an employee moves to a new employer with a TMIS plan, the Transferable Medical Insurance Certificate (TMIC) must be submitted to the new insurer within how many days of the previous employment termination?',
        options: [
            'A. 7 days.',
            'B. 14 days.',
            'C. 21 days.',
            'D. 30 days.'
        ]
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'New Integrated Shield Plan (IP) riders sold on or after April 1, 2019, must include a minimum co-payment of 5% or more and a co-payment cap to encourage prudence. What is the minimum co-payment cap insurers can set per policy year for panel/pre-authorised treatment?',
        options: [
            'A. S$1,000.',
            'B. S$2,000.',
            'C. S$3,000.',
            'D. S$5,000.'
        ]
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'A patient is covered by MediShield Life, a private IP, and his employer\'s Group H&S policy. According to the claims protocol ("Last Payer Status"), which party is typically the last to pay for the bill?',
        options: [
            'A. MediShield Life.',
            'B. The Integrated Shield Plan (IP).',
            'C. The employer\'s Group H&S policy.',
            'D. The patient\'s MediSave/Cash component.'
        ]
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'Mr. Devi, 72 years old (ANB 73), is paying premiums for his IP\'s Additional Private Insurance Cover. What is the maximum annual amount he can use from his MediSave Account for this component?',
        options: [
            'A. S$300.',
            'B. S$600.',
            'C. S$900.',
            'D. Unlimited, provided his MA is below the BHS.'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'A policyholder terminates his IP with Insurer A to switch to a new IP with Insurer B. The new Insurer B subsequently declines his application. What is the policyholder\'s recourse under the 30-day rule?',
        options: [
            'A. The policyholder loses coverage until he finds a new plan, as the termination is final.',
            'B. The policyholder can reinstate his original IP with Insurer A within 30 days of the termination notice, without re-underwriting.',
            'C. The policyholder can reinstate his original IP with Insurer A within 30 days, but must provide a health declaration.',
            'D. The policyholder is automatically covered under the Standard IP.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'Singapore Citizens can receive premium subsidies for MediShield Life and CareShield Life. Eligibility for these subsidies is based on a means-test that considers two factors:',
        options: [
            'A. The patient\'s Age and Gender.',
            'B. The patient\'s Per Capita Household Income (PCHI) and Annual Value of Residence.',
            'C. The patient\'s MediSave Balance and Full Retirement Sum.',
            'D. The patient\'s Employment Status and Number of Dependants.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'The "3 Beyonds" strategy (Beyond Healthcare 2020) implemented by MOH focuses on strengthening the healthcare system. The principle of "Beyond Hospital to Community" primarily focuses on:',
        options: [
            'A. Increasing the number of beds in restructured hospitals.',
            'B. Ensuring healthcare expenditure is below 4.4% of GDP.',
            'C. Strengthening primary care and expanding community-based care (e.g., PCNs).',
            'D. Establishing the Agency for Care Effectiveness (ACE).'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'Which government-funded scheme acts as a discretionary safety net for needy Singaporeans who face difficulties paying for their remaining healthcare bills after subsidies, insurance, and MediSave have been utilized?',
        options: [
            'A. ElderFund.',
            'B. Interim Disability Assistance Programme for the Elderly (IDAPE).',
            'C. MediFund.',
            'D. Pioneer Generation Disability Assistance Scheme (PioneerDAS).'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Which of the following documents is generally NOT considered a standard mandatory document required for an insurer to assess a medical expense claim?',
        options: [
            'A. Physician\'s Statement by the attending doctor.',
            'B. Original itemized medical bills.',
            'C. Client\'s 3-year Notice of Assessment (NOA).',
            'D. Hospital Discharge Summary.'
        ]
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'An insured receives S$2,000/month Total Disability Benefit (TDB) under his DII policy. His pre-disability earnings (PDE) were S$5,000/month. He returns to work part-time earning S$2,000/month (Current Earnings, CE). Using the standard formula, what is his Partial Disability Benefit (PDB)?',
        options: [
            'A. S$400/month.',
            'B. S$800/month.',
            'C. S$1,200/month.',
            'D. S$1,600/month.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'A Critical Illness (CI) policy claim payout that does NOT affect the basic policy\'s Sum Assured and pays an amount in addition to the Death/TPD benefit is classified as:',
        options: [
            'A. Acceleration Benefit.',
            'B. Additional Benefit Rider.',
            'C. Severity-Based Benefit.',
            'D. Multiple Pay Benefit (only if subsequent).'
        ]
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'Mr. Ravi, who is self-employed, is applying for a large Disability Income Insurance (DII) policy. Which specific document is required for him to prove stability of income that is NOT typically required for a salaried employee?',
        options: [
            'A. Proposal Form and Medical Test Report.',
            'B. Notice of Assessment (NOA) for the last 3 years.',
            'C. Central Provident Fund (CPF) Statement for the last 6 months.',
            'D. Current year\'s Audited Company Accounts (1 year only).'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'A client buys a Travel Medical Expense Insurance policy. The medical expenses benefit typically covers injury or sickness treatment incurred overseas and for a follow-up period after returning to Singapore. What is the typical maximum duration for local follow-up treatment covered under the policy?',
        options: [
            'A. 7 days.',
            'B. 30 days.',
            'C. 60 days.',
            'D. 90 days.'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'The primary reason that students, homemakers, and the unemployed are generally NOT eligible to purchase a standard Disability Income Insurance (DII) policy is:',
        options: [
            'A. They pose an unacceptable anti-selection risk.',
            'B. DII is an income replacement product only available to those with earned income/salary.',
            'C. Their morbidity risk is uninsurable.',
            'D. They are only covered by TPD riders under Life Insurance.'
        ]
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'The LIA Critical Illness Framework 2019 (standardizing definitions for 37 severe stages) is mandatory for most CI products. Which policy feature is explicitly OUT of scope of the CI Framework?',
        options: [
            'A. A rider that pays 100% of the sum assured on diagnosis.',
            'B. A Group CI policy renewal.',
            'C. Terminal Illness (TI) issued under the general benefits of a basic plan.',
            'D. CI benefits issued as a standalone policy.'
        ]
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'Which underwriting method typically involves no medical questions but permanently excludes all pre-existing conditions due to the high risk of anti-selection?',
        options: [
            'A. Full Medical Underwriting (FMU).',
            'B. Simplified Issuance Offer (SIO).',
            'C. Guaranteed Issuance Offer (GIO).',
            'D. Moratorium Underwriting.'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'Which type of Deductible structure is considered the MOST RESTRICTIVE (most difficult/highest cost) for the policy owner, requiring them to satisfy the deductible amount for each medical expense event regardless of the policy year?',
        options: [
            'A. Per Annum Deductible.',
            'B. Per Disability (per year) Deductible.',
            'C. Per Disability (per claim) Deductible.',
            'D. Layered Deductible.'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'The industry rule of thumb states that Critical Illness (CI) coverage should provide for a minimum of:',
        options: [
            'A. The amount of all outstanding debts.',
            'B. Two times the insured\'s annual income.',
            'C. The sum of all annual medical expenses.',
            'D. Four years of income after taking into account all debts.'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'A DII policyholder has been receiving benefits for 12 months. Which of the following events will NOT cause the benefits under the policy to cease?',
        options: [
            'A. The insured reaches the maximum age covered by the policy.',
            'B. The insured is certified fit to return to work part-time.',
            'C. The insured is receiving payments from a Total Permanent Disability (TPD) rider.',
            'D. The insured passes away.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'A key feature of Hospital Cash (Income) Insurance that distinguishes it from MEI/IP is:',
        options: [
            'A. Premiums are fully payable by MediSave.',
            'B. It is subject to the Co-ordination of Benefits Clause.',
            'C. The benefit amount is a fixed cash amount independent of the actual hospital costs.',
            'D. It is guaranteed renewable and non-cancellable.'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'For a contributory Group Hospital & Surgical (GHS) plan, the underwriter is particularly concerned with the Level of Participation to guard against:',
        options: [
            'A. High mortality risk.',
            'B. High administrative costs.',
            'C. Anti-selection.',
            'D. Low persistency.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'In a Medical Expense Insurance policy, charges for confinement in a High Dependency Unit (HDU) are generally classified under:',
        options: [
            'A. Intensive Care Unit (ICU) charges.',
            'B. Daily Room and Board or Other Services.',
            'C. Surgical Fees.',
            'D. Ancillary Services.'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'Which statement correctly describes the difference between the Simplified Issuance Offer (SIO) and the Guaranteed Issuance Offer (GIO)?',
        options: [
            'A. GIO requires simplified health questions; SIO requires full medical exams.',
            'B. SIO guarantees acceptance; GIO does not.',
            'C. GIO gives immediate coverage regardless of health; SIO is a faster process but does not guarantee acceptance.',
            'D. SIO is used for large sum assured policies; GIO is used for riders only.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'According to MAS Notice 120, Division 3, what is the mandatory font and minimum size required for the Product Summary, Conditional Offer Letter, or Termination Letter for individual medical expense policies?',
        options: [
            'A. Arial, minimum 11-point.',
            'B. Times New Roman, minimum 8-point.',
            'C. Times New Roman, minimum 10-point.',
            'D. Any font, minimum 12-point.'
        ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'The eligibility criteria for receiving benefits from CareShield Life, ElderShield, and the MediSave Care withdrawal scheme is identical. This trigger is the inability to perform:',
        options: [
            'A. Any duties of one\'s own occupation.',
            'B. At least 4 out of the 6 Activities of Daily Living (ADLs).',
            'C. At least 3 out of the 6 Activities of Daily Living (ADLs).',
            'D. At least 2 out of 5 Instrumental Activities of Daily Living (IADLs).'
        ]
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'A representative is documenting the client\'s decision to refuse advice and proceed with a purchase anyway, informing the client that responsibility for suitability now lies with them. This mandatory documentation process falls under which specific Division of MAS Notice 120?',
        options: [
            'A. Division 1 (General Disclosure).',
            'B. Division 3 (Direct Insurer Requirements).',
            'C. Division 4 (Requirements on Provision of Advice).',
            'D. Part II (Best Practice Standards).'
        ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'The main enhancement that CareShield Life (CSHL) offers over the legacy ElderShield (ESH) is the payout structure, defined as:',
        options: [
            'A. Fixed payout (S$400/month) for a maximum of 72 months.',
            'B. Reimbursement of care costs up to the annual limit.',
            'C. Payouts that increase annually and are payable for the entire duration of severe disability (lifetime).',
            'D. Payouts that are restricted to use only for institutional care (e.g., nursing homes).'
        ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'Which policy type grants the insurer the right to refuse renewal only under specific non-health-related conditions (e.g., age or retirement status) but allows the insurer to increase premiums based on a class basis?',
        options: [
            'A. Cancellable Policy.',
            'B. Non-Cancellable Policy.',
            'C. Conditionally Renewable Policy.',
            'D. Guaranteed Renewable Policy.'
        ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'When calculating the lump sum required to cover a client\'s 15-year maintenance needs in the event of Total and Permanent Disability (TPD), the required formula uses which financial factor?',
        options: [
            'A. Future Value of Annuity (FVA) Factor (Table A1).',
            'B. Present Value of an Annuity Due (PVAD) Factor (Table A2).',
            'C. Single Sum Accumulation Factor.',
            'D. Simple Interest Factor.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'Ms. Chong, aged 76, is unable to perform 4 ADLs. Which LTC funding scheme is she automatically eligible to receive benefits from, regardless of her CSHL/ESH enrolment status?',
        options: [
            'A. ElderFund.',
            'B. PioneerDAS.',
            'C. CareShield Life Supplement.',
            'D. MediSave Care.'
        ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'The supervisor of an A&H representative reviews a switching recommendation. Which of the following, if true, would mean the switch is definitively detrimental (and thus prohibited) according to MAS Notice 120?',
        options: [
            'A. The replacement policy has a higher premium than the original policy.',
            'B. The policy owner will lose a small cash value from surrendering the original policy.',
            'C. The replacement policy imposes a new waiting period or exclusion for a previously covered condition.',
            'D. The representative received a higher commission from the replacement policy.'
        ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'The section of the policy contract that contains the insurer\'s promise to pay and defines the scope of coverage, conditions, and definitions is known as the:',
        options: [
            'A. Policy Schedule.',
            'B. Benefit Provisions.',
            'C. Insuring Clause.',
            'D. Entire Contract Clause.'
        ]
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Mr. Tan, a self-employed person, is determining the deferred period for his Disability Income Insurance (DII). Compared to a salaried employee, he is likely to require a:',
        options: [
            'A. Longer deferred period, as he has variable income.',
            'B. Standard 6-month deferred period, regardless of occupation.',
            'C. Shorter deferred period, as his income is immediately affected by his inability to work.',
            'D. Deferred period tied directly to the length of his last Notice of Assessment.'
        ]
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'The primary purpose of the Co-ordination of Benefits Clause found in Medical Expense Insurance policies is to ensure that:',
        options: [
            'A. The insurer has the right to adjust premiums based on claims history.',
            'B. The total claims paid from all sources (including other insurance/employee benefits) do not exceed the total actual medical expenses incurred.',
            'C. The patient\'s MediSave is fully utilized before the insurer pays out.',
            'D. The claim process is handled solely by one designated insurer.'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'A direct insurer is naming a new Accident and Health (A&H) policy. According to MAS Notice 120, the insurer must not use the word "Shield" in the policy name, description, or title unless the policy:',
        options: [
            'A. Offers both Accident and Health benefits.',
            'B. Is offered exclusively to Singapore Citizens.',
            'C. Is a MediSave-approved policy (e.g., an IP).',
            'D. Is a non-integrated shield plan.'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'A client insists they only want to buy a particular product and refuses to provide any information for a needs analysis. The representative proceeds with the purchase but documents the client\'s refusal. This scenario describes which mandatory Application Type (as per Chapter 14/15)?',
        options: [
            'A. Type 1: Comprehensive Planning.',
            'B. Type 2: Specific Needs Planning.',
            'C. Type 3: Customer Declines to Provide Information / Accepts Responsibility.',
            'D. Type 4: Simple Transaction Only.'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'A policy type where the insurer can cancel the policy at any time for any reason simply by providing written notice and refunding the unused premium is classified as:',
        options: [
            'A. Guaranteed Renewable.',
            'B. Conditionally Renewable.',
            'C. Optionally Renewable.',
            'D. Cancellable Policy.'
        ]
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'A Disability Income Insurance policy calculates the Partial Disability Benefit (PDB) as: PDB = $[(\\text{PDE} - \\text{CE}) / \\text{PDE}] \\times \\text{TDB}$. What does PDE stand for?',
        options: [
            'A. Permanent Disability Expense.',
            'B. Planned Duration of Earnings.',
            'C. Pre-disability Earnings.',
            'D. Partial Disability Equivalent.'
        ]
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'For Singapore Residents born in 1980 or later (compulsory cohort), CareShield Life premiums are paid:',
        options: [
            'A. Until age 65.',
            'B. Until age 75.',
            'C. Until age 67.',
            'D. For the lifetime of the severe disability.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Which Managed Healthcare (MHC) payment method compensates the provider a fixed amount per member per month, regardless of the number of times the member seeks medical attention?',
        options: [
            'A. Discounted-Fee-For-Service.',
            'B. Fee Schedule.',
            'C. Salary (Staff Model).',
            'D. Capitation.'
        ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'A client\'s total monthly family expenses are S$4,500. He already has S$1,500/month of existing hospital cash benefit. Based on Method 2 for quantifying needs, what is the required daily benefit for a new Hospital Cash policy he should consider? (Assume 30 days/month).',
        options: [
            'A. S$100/day.',
            'B. S$150/day.',
            'C. S$200/day.',
            'D. S$4,500/day.'
        ]
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'A typical Health Insurance policy (MEI or DII) generally excludes all claims related to injuries sustained from full-time service in any armed forces. However, an exception is usually made for:',
        options: [
            'A. Injuries sustained while travelling to a war zone.',
            'B. Injuries sustained during a civil commotion or riot.',
            'C. Peacetime National Service reservist duty or training.',
            'D. Any injury sustained during a period of unpaid leave.'
        ]
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'When an underwriter accepts a proposal with the terms of modifying the coverage (e.g., imposing an exclusion or charging an extra premium), the proposal is accepted as a:',
        options: [
            'A. Standard Risk.',
            'B. Declined Risk.',
            'C. Postponed Risk.',
            'D. Sub-standard Risk.'
        ]
    }
];

export const allQuestions_BossLevel: QuestionWithAnswer[] = rawQuestions_BossLevel.map(q => {
    const answerInfo = answerKey[q.id];
    if (!answerInfo) {
        return { ...q, correctAnswer: q.options[0], explanation: 'No explanation available.', chapter: 'Unknown' };
    }
    const correctOption = q.options.find(opt => opt.startsWith(answerInfo.correct + '.'));
    return {
        ...q,
        correctAnswer: correctOption || q.options[0],
        explanation: answerInfo.explanation,
        chapter: answerInfo.chapter
    };
});
