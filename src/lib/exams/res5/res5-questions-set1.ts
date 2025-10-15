
import type { QuestionWithAnswer } from '../../types';

const answerKey: { [key: number]: { correct: string, explanation: string } } = {
    1: { correct: 'C', explanation: 'Rote: Conflict of interest disclosure is 7 days.' },
    2: { correct: 'D', explanation: 'Omission makes an otherwise true statement misleading.' },
    3: { correct: 'D', explanation: '"Close associate" is too vague; Spouse/Children are designated.' },
    4: { correct: 'D', explanation: 'MRA is a simple life policy; others are debt products.' },
    5: { correct: 'B', explanation: 'Rote: Deadline for reporting fraud/incidents is 5 working days.' },
    6: { correct: 'A', explanation: 'Rote: Form for Suspicious Incidents/Fraud is Form F1.' },
    7: { correct: 'D', explanation: 'Rote: The comprehensive audit uses 8 categories/risk areas.' },
    8: { correct: 'D', explanation: 'Rote: New FAR supplementary CPD requirement is 24 hours.' },
    9: { correct: 'B', explanation: 'Rote: CDD record retention after termination is 5 years.' },
    10: { correct: 'C', explanation: 'MAS uses a Principle-based approach for conduct rules (FAA-G05).' },
    11: { correct: 'C', explanation: 'Avoiding influence to make fair recommendations is about Objectivity.' },
    12: { correct: 'B', explanation: 'Rote: Fit and Proper has 3 core criteria.' },
    13: { correct: 'B', explanation: 'Integrity is the high-level standard for maintaining good faith/public trust.' },
    14: { correct: 'B', explanation: 'Unsuitable product is a failure of Outcome 2 (Products & Services).' },
    15: { correct: 'C', explanation: 'Pre-transaction check to prevent sales is Front-end monitoring.' },
    16: { correct: 'B', explanation: 'Rote: Remediation for Grade E requires 5 accompanied sales.' },
    17: { correct: 'C', explanation: 'Rote: Financial soundness look-back is 10 years.' },
    18: { correct: 'C', explanation: 'Exemption requires No discrete fee for the advice (must be bundled).' },
    19: { correct: 'B', explanation: 'Rote: ACMF corporate track record minimum is 5 years.' },
    20: { correct: 'D', explanation: 'Rote: MAS Guideline FSG-G02 has 12 market conduct safeguards.' },
    21: { correct: 'B', explanation: 'Unsatisfactory leads to lowest SVI and mandatory senior management review.' },
    22: { correct: 'C', explanation: 'CPD completion is the primary proof of continuing Competence.' },
    23: { correct: 'C', explanation: 'MAS Notices are Mandatory Tertiary Requirements.' },
    24: { correct: 'C', explanation: 'Rote: The SFA defines 7 types of prohibited market misconduct.' },
    25: { correct: 'B', explanation: 'Omission defeats informed choice, which is actively misleading, regardless of intent.' },
    26: { correct: 'B', explanation: 'Matched Orders involve two or more colluding parties.' },
    27: { correct: 'C', explanation: 'Wash Sale: No change in ownership. Matched Order: Deceitful change.' },
    28: { correct: 'B', explanation: 'Rote: Criminal/Regulatory action look-back is 5 years.' },
    29: { correct: 'B', explanation: 'Rote: Standard annual CPD for experienced rep is 15 hours.' },
    30: { correct: 'B', explanation: 'Rote: FIDReC adjudication limit is S$100,000.' },
    31: { correct: 'B', explanation: 'Integrity encompasses honesty, fairness, and maintaining public trust.' },
    32: { correct: 'B', explanation: 'Front-end checks stop high-risk activities like switching (churning).' },
    33: { correct: 'D', explanation: 'Conventional advisers rely on human FARs, not client-facing tools.' },
    34: { correct: 'C', explanation: 'Avoiding situations that affect "fair recommendations" maintains Objectivity.' },
    35: { correct: 'B', explanation: 'Unsuitable product is a failure of Outcome 2 (Products & Services).' },
    36: { correct: 'B', explanation: 'The RR must be accompanied by an authorized employee of the Singapore Entity at all times.' },
    37: { correct: 'B', explanation: 'Rote: Managerial competence track record is typically 3 years.' },
    38: { correct: 'B', explanation: 'Low supervisor grade triggers mandatory review by senior management.' },
    39: { correct: 'B', explanation: 'Errors/obsolete provisions are administrative and do not require 75% vote.' },
    40: { correct: 'C', explanation: 'Mandatory disclosure of identity and firm represented (FSG-G02).' },
    41: { correct: 'C', explanation: 'CI is a Benefit Policy (Contingency); Indemnity is for actual loss.' },
    42: { correct: 'C', explanation: 'Trust Nomination legally removes proceeds from the estate; Revocable does not.' },
    43: { correct: 'B', explanation: 'Rote: Witnesses for nominations must be 21 years old.' },
    44: { correct: 'C', explanation: 'Standard incontestability period is 2 years.' },
    45: { correct: 'A', explanation: 'After 1.5 years (over the 1-year period), the clause has expired, requiring full sum assured payment.' },
    46: { correct: 'C', explanation: 'Standard grace period is 30 or 31 days.' },
    47: { correct: 'C', explanation: 'Minimum period to acquire non-forfeiture options is typically 3 years.' },
    48: { correct: 'C', explanation: 'Rote: Max advance without probate is S$150,000.' },
    49: { correct: 'C', explanation: 'Utmost Good Faith requires both parties to disclose all material facts.' },
    50: { correct: 'D', explanation: 'Whole Life policies mature at Age 100.' },
    51: { correct: 'C', explanation: 'A Rider provides additional coverage or modifies benefits for an extra premium.' },
    52: { correct: 'A', explanation: 'Group premiums are based on the average age of the group.' },
    53: { correct: 'D', explanation: 'Rote: DPI document review frequency is Annually.' },
    54: { correct: 'C', explanation: 'Standard reinstatement period is typically 3 years.' },
    55: { correct: 'C', explanation: 'HPS covers outstanding HDB housing loans against death/incapacity.' },
    56: { correct: 'B', explanation: 'Participating policies share in the insurer\'s surplus/profits.' },
    57: { correct: 'B', explanation: 'Convertibility is the right to switch without evidence of insurability.' },
    58: { correct: 'C', explanation: 'Term Life provides temporary coverage with no cash value.' },
    59: { correct: 'D', explanation: 'Non-disclosure is a breach of Utmost Good Faith.' },
    60: { correct: 'C', explanation: 'ILP risk is primarily borne by the policy owner.' },
    61: { correct: 'C', explanation: 'An "organised market" must be open to the public, not just high worth investors.' },
    62: { correct: 'B', explanation: 'Fund-of-funds requires T+7 settlement due to the underlying transaction.' },
    63: { correct: 'B', explanation: 'The Second Method (Type 2 Report) evaluates operating effectiveness over a period.' },
    64: { correct: 'A', explanation: 'Rote: Audit certificate must be provided within 7 days of request.' },
    65: { correct: 'B', explanation: 'Rote: CIS temporary borrowing limit is 10% of NAV.' },
    66: { correct: 'D', explanation: 'Outstanding credit card loans are not permissible CIS investments.' },
    67: { correct_id: 'B', explanation: 'HWM ensures fees are on new gains only.' },
    68: { correct: 'B', explanation: 'The two approaches are Commitment (simple) and Value-at-Risk (VaR) (advanced).' },
    69: { correct: 'C', explanation: 'Rote: Minimum dealing frequency is at least once a month.' },
    70: { correct: 'B', explanation: 'Rote: 5-9 exceptions fall into the Yellow Zone (warning).' },
    71: { correct: 'C', explanation: 'Rote: S$500 million is the minimum AUM for this arrangement.' },
    72: { correct: 'B', explanation: 'Rote: Trustee must notify MAS within 2 weeks of maturity.' },
    73: { correct: 'D', explanation: 'Releasing the manager from responsibility fundamentally alters risk and requires participant vote.' },
    74: { correct: 'D', explanation: 'Publicly offered CIS/ILP sub-funds must have at least daily valuation.' },
    75: { correct: 'B', explanation: 'Property is an illiquid asset, justifying a longer redemption period.' },
    76: { correct: 'B', explanation: 'HWM prevents managers from being paid for simply recovering historical losses.' },
    77: { correct: 'B', explanation: 'The use of direct client-facing tools defines a Digital Adviser.' },
    78: { correct: 'B', explanation: 'The Hurdle Rate must be beaten before any performance fee can be charged.' },
    79: { correct: 'B', explanation: 'Second Method proves operating effectiveness over a period.' },
    80: { correct: 'B', explanation: 'VaR requires demonstration of model rigor through stress testing and back-testing.' },
    81: { correct: 'C', explanation: 'Spoofing is placing (and cancelling) orders to deceive traders.' },
    82: { correct: 'B', explanation: 'Immediate disclosure prevents the rep from making biased recommendations (Utmost Good Faith).' },
    83: { correct: 'B', explanation: 'S$500m AUM tests competence and scale for complex arrangements.' },
    84: { correct: 'C', explanation: 'Wash Sale creates a false appearance without changing beneficial ownership.' },
    85: { correct: 'C', explanation: 'Initials prevent the substitution or removal of warning pages after the transaction.' },
    86: { correct: 'C', explanation: 'Rote: S$20,000 is the minimum to keep in OA.' },
    87: { correct: 'C', explanation: 'Rote: S$40,000 is the minimum to keep in SA.' },
    88: { correct: 'C', explanation: 'Rote: AWL for 71+ is S$900.' },
    89: { correct: 'B', explanation: 'Rote: AWL for 41-70 is S$600.' },
    90: { correct: 'C', explanation: 'Rote: 35% is the maximum for shares, bonds, and property funds.' },
    91: { correct: 'C', explanation: 'MediSave Account is the only account for direct hospitalization expenses.' },
    92: { correct: 'A', explanation: 'False: CareShield Life replaced ElderShield.' },
    93: { correct: 'D', explanation: 'Rote: Income Plan was a legacy plan and is no longer offered.' },
    94: { correct: 'C', explanation: 'The Escalating Plan\'s 2% annual increase hedges against inflation.' },
    95: { correct: 'C', explanation: 'SA is for retirement savings, so investments must be lower-risk.' },
    96: { correct: 'C', explanation: 'Regular Premium is not allowed for CPF ILP.' },
    97: { correct: 'C', explanation: 'ElderShield had a limited payout (5/6 years); CareShield Life is lifelong.' },
    98: { correct: 'A', explanation: 'Trust Nominations conflict with the CPF requirement for the member to retain ownership rights and control.' },
    99: { correct: 'C', explanation: 'MediShield Life provides basic coverage for large hospital bills.' },
    100: { correct: 'D', explanation: 'Deferment increases payouts by 7% per year deferred.' },
    101: { correct: 'D', explanation: 'Whole Life must be single premium when using SA.' },
    102: { correct: 'B', explanation: 'CPF Nomination covers only CPF assets; a Will covers all other assets.' },
    103: { correct: 'B', explanation: 'SA balance exceeds S$40k minimum; investment is permissible if UT is low-risk.' },
    104: { correct: 'C', explanation: 'Recurrent Single Premium means lump sums paid periodically at owner\'s discretion.' },
    105: { correct: 'C', explanation: 'Additional Withdrawal Limit.' },
    106: { correct: 'B', explanation: 'Emigration allows for withdrawal of remaining CPF savings and the value of the CPF LIFE premium.' },
    107: { correct: 'B', explanation: 'FIDReC sets the maximum financial liability imposed on the FI for consumer disputes.' },
    108: { correct: 'C', explanation: 'Churning is a Category 1 Infraction (impinging on integrity).' },
    109: { correct: 'C', explanation: 'Contingency (Benefit Policy) allows full payout from multiple policies.' },
    110: { correct: 'A', explanation: 'Policy owner must be at least 18 years old to make a valid contract and Revocable Nomination.' },
    111: { correct: 'A', explanation: 'Conflict of Interest: Thomas\'s private interest (commission) conflicts with his duty to the association.' },
    112: { correct: 'A', explanation: 'Conflict of Interest: Advising one client (Andy) to shelter assets is a direct breach of fiduciary duty to the other client (Emma).' },
    113: { correct: 'D', explanation: 'Violating customer privacy is a clear act of prioritizing self-interest over the client\'s rights (Misaligned Interest).' },
    114: { correct: 'D', explanation: 'Mutual benefit rule encapsulates the idea that disclosure should lead to a beneficial outcome for both parties.' },
    115: { correct: 'C', explanation: 'External factor: Customer choice is a function of the market, not internal service quality.' },
    116: { correct: 'D', explanation: 'Personal insurance (like PA) is often exempt from the full Life Insurance Form.' },
    117: { correct: 'B', explanation: 'Bankruptcy occurs when liabilities exceed assets (insolvency). CPF funds are statutorily protected from creditors, unlike SRS or Revocable policies.' },
    118: { correct: 'D', explanation: 'Savings Ratio formula: Savings/Investments divided by Total Income.' },
    119: { correct: 'D', explanation: 'T-Bills offer the highest capital preservation (suitable for vulnerable retirees).' },
    120: { correct: 'D', explanation: 'Independence = Fee-Only; No incentives (commissions) from manufacturers.' },
    121: { correct: 'D', explanation: 'TVM definition: Money today is worth more due to earning potential (compounding).' },
    122: { correct: 'D', explanation: 'Incontestability/Suicide MUST reset. Renewability is a contract term unlikely to be reset as it\'s defined by the new contract.' },
    123: { correct: 'D', explanation: 'The Final Recommendation is the act of naming the specific product (DIP).' },
    124: { correct: 'B', explanation: 'Liquidity Ratio ($15k / $3k = 5); measures months of expenses covered.' },
    125: { correct: 'C', explanation: 'DSR = $20,000 / $60,000 = 33.3%.' },
    126: { correct: 'C', explanation: 'Insurance Act (Section 132) grants creditor protection for Trust Nominations.' },
    127: { correct: 'D', explanation: 'Documentation failures fall under Documentation Standards/Professional Conduct (KPI 4/5).' },
    128: { correct: 'C', explanation: 'The insurer is bound by the agent\'s Apparent Authority even if no Express Authority was given.' },
    129: { correct: 'C', explanation: 'Moral hazard is the incentive for dishonesty (e.g., over-insuring relative to income).' },
    130: { correct: 'C', explanation: 'Reinstatement requires the resetting of the Incontestability and Suicide clauses.' },
    131: { correct: 'C', explanation: 'The Yellow Zone is a warning, requiring explanation and remedial action.' },
    132: { correct: 'B', explanation: 'Basic Plan payouts decline because the extra interest on the first S$60k declines as the balance is paid out.' },
    133: { correct: 'C', explanation: 'Goals must be SMART (Specific, Measurable, etc.).' },
    134: { correct: 'B', explanation: 'Insider Trading: Trading based on non-public, price-sensitive information.' },
    135: { correct: 'C', explanation: 'Trustees are legally responsible for holding the funds for the minor until they reach majority.' },
    136: { correct: 'B', explanation: 'Rote: Sub-Fund Management Fee range is 0.5% to 2%.' },
    137: { correct: 'C', explanation: 'Rote: 75% SVI entitlement is the threshold for a Satisfactory grade.' },
    138: { correct: 'B', explanation: 'Escalating Plan starts with a lower initial payout to fund the annual increases.' },
    139: { correct: 'C', explanation: 'Back-end monitoring involves auditing past transactions and tracking trends.' },
    140: { correct: 'B', explanation: 'Regulatory action look-back is 5 years.' },
    141: { correct: 'B', explanation: 'ILP risk = Market Risk (NAV decline) and Inflation Risk (return less than inflation).' },
    142: { correct: 'B', explanation: 'Process order: Define Goals, Analyze Data, Develop Recommendations.' },
    143: { correct: 'C', explanation: 'Omission of a material fact is a breach of Utmost Good Faith.' },
    144: { correct: 'B', explanation: 'Matched Orders deceive by creating false appearance of genuine supply and demand.' },
    145: { correct: 'C', explanation: 'Missing initials/signatures are Documentation Standards failures.' },
    146: { correct: 'B', explanation: 'MediSave can be used for Integrated Shield Plans (IPs).' },
    147: { correct: 'C', explanation: 'Subsequent marriage automatically revokes an existing CPF Nomination.' },
    148: { correct: 'C', explanation: 'The 2% annual increase is the inflation hedge feature.' },
    149: { correct: 'C', explanation: 'Superficial fact-find is a breach of Reasonable Care and Judgment.' },
    150: { correct: 'C', explanation: 'Trust Nomination (Section 132(2)) is legally restricted to Spouse and/or children only.' }
};

const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'Peter is a representative of a licensed financial adviser. He has acquired a shareholding interest in a listed specified product. What is the timeframe for Peter to enter this Interest in the Register of Interest in Listed Specified Products?',
        options: ['A. Within 5 working days', 'B. Within 6 days', 'C. Within 7 days', 'D. Within 10 days']
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'You omit to disclose a matter material to the statements you made to a customer during the sale process. What is the regulatory classification of this action?',
        options: ['A. Careless statement', 'B. Reckless statement', 'C. Fraudulent statement', 'D. Misleading statement']
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'Which of the following is NOT a \'director\' under Regulation 18(2) of the Financial Advisers Regulations in relation to the granting of unsecured loans and unsecured facilities to a director of a licensed financial adviser?',
        options: ['A. Spouse', 'B. Adopted son', 'C. Step-daughter', 'D. Close associate']
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'John provides advisory services on simple life policies sold as an ancillary product to loans. Which of the following is the simple life policy that the Notice on Recommendations (FAA-N16) will be applicable to?',
        options: ['A. Car loans', 'B. Personal loans', 'C. Credit card balances', 'D. Mortgage reducing assurance plans']
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'In reporting a suspicious incident or incident of fraud to the relevant authority, what is the maximum timeframe for lodging the report?',
        options: ['A. Within 2 working days', 'B. Within 5 working days', 'C. Within 7 calendar days', 'D. Within 10 calendar days']
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'In reporting suspicious activities and incidents of fraud, which of the following forms shall be lodged with the relevant authority?',
        options: ['A. Form F1', 'B. Form F4', 'C. Form F6', 'D. Form F8']
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'How many total categories of non-sales Key Performance Indicators (infractions) are there under the Balanced Scorecard Framework audit scope?',
        options: ['A. 4', 'B. 6', 'C. 7', 'D. 8']
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'Peter is a new representative arranging life insurance contracts. What is the Minimum Supplementary Continuing Professional Development (CPD) hours requirement for him in the first year?',
        options: ['A. 8 hours', 'B. 15 hours', 'C. 20 hours', 'D. 24 hours']
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'What is the minimum period for retaining customer due diligence (CDD) records after the termination of the business relationship for the purpose of preventing money laundering?',
        options: ['A. 3 years', 'B. 5 years', 'C. 6 years', 'D. 7 years']
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'The MAS Guideline FAA-G05 sets out the guidelines for using the term "Independent." Which overarching approach is adopted by the guidelines for managing conduct and independence?',
        options: ['A. Detailed prescriptive-based', 'B. Circumstances-based', 'C. Principle-based', 'D. Facilitative-based']
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'Guideline No. FAA-G04 outlines the Standard of Conduct requiring representatives to exercise reasonable care and judgment while avoiding situations that could affect their ability to make fair recommendations. Which specific standard does this uphold?',
        options: ['A. Integrity', 'B. Confidentiality', 'C. Objectivity', 'D. Due Care and Diligence']
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'How many main criteria must an individual satisfy under the "fit and proper test" as set out under the Guideline No: FSG-G01?',
        options: ['A. 2', 'B. 3', 'C. 4', 'D. 5']
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'Which standard of conduct is a representative referring to when they must maintain good faith and preserve the public trust in the financial services industry?',
        options: ['A. Objectivity', 'B. Integrity', 'C. Confidentiality', 'D. Due care and diligence']
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'A representative at a road show sold an investment product that was later found to be unsuitable and did not match the client\'s risk profile. Which Fair Dealing Outcome did the financial institution fail to deliver?',
        options: ['A. Fair Dealing Outcome 1 (Culture)', 'B. Fair Dealing Outcome 2 (Products & Services)', 'C. Fair Dealing Outcome 3 (Competency)', 'D. Fair Dealing Outcome 4 (Disclosure)']
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'A financial adviser requires the supervisor of the representative to review a switching recommendation and indicate agreement before submission. Which monitoring procedure does this describe?',
        options: ['A. Back-end monitoring', 'B. Submission process monitoring', 'C. Front-end monitoring', 'D. Churning monitoring']
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'A supervisor of a representative assigned a Balanced Scorecard Grade of "E" must accompany the representative during the advisory sales process of a closed sale. What is the minimum number of closed sales the supervisor must accompany the representative on?',
        options: ['A. 3', 'B. 5', 'C. 8', 'D. 10']
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'What is the minimum number of past years a representative is required to self-declare their financial soundness (e.g., bankruptcy status) over?',
        options: ['A. Within the past 5 years', 'B. Within the past 7 years', 'C. Within the past 10 years', 'D. Within the past 12 years']
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'A dealer renders advice to a customer solely incidental to their execution activities. Which fee structure is mandatory for the dealer to qualify for the exemption from requiring a Financial Adviser\'s license?',
        options: ['A. A separate upfront fee must be charged for the advice.', 'B. A discrete fee is charged only if the advice results in a trade.', 'C. No discrete fee is charged specifically for the advice.', 'D. A performance fee based on the High Water Mark is charged.']
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'What is the minimum number of years of corporate track record a foreign firm must possess in the proposed financial advisory services to be approved for an arrangement under the ACMF Professional Mobility Framework?',
        options: ['A. 3 years', 'B. 5 years', 'C. 7 years', 'D. 10 years']
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'MAS Guideline FSG-G02 outlines the standards of marketing and distribution activities. How many market conduct safeguards are set out under the guideline?',
        options: ['A. 4', 'B. 8', 'C. 10', 'D. 12']
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'A supervisor receives an "Unsatisfactory" grade under the Balanced Scorecard Framework. What is the main regulatory consequence for the supervisor?',
        options: ['A. They are automatically disqualified from the Fit and Proper Test.', 'B. They receive the lowest variable income and senior management must review the adequacy of their oversight.', 'C. They must resign from all supervisory roles and face a cooling-off period.', 'D. They must personally compensate the clients affected by their team\'s infractions.']
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'Which of the following is an example of an individual satisfying the Competence and Capability criterion of the Fit and Proper Test?',
        options: ['A. Being an undischarged bankrupt', 'B. Possessing an excellent personal reputation for honesty', 'C. Completing the mandatory Continuing Professional Development (CPD) hours', 'D. Having no history of civil lawsuits in the past 10 years']
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'MAS Notices (e.g., FAA-N17) fall under which category of the regulatory hierarchy in Singapore?',
        options: ['A. Primary Legislation', 'B. Subsidiary or Secondary Legislation', 'C. Mandatory Tertiary Requirements', 'D. Advisory Guidelines and Circulars']
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'How many types of prohibited Market Misconduct are set out under the Securities and Futures Act (SFA)?',
        options: ['A. 5', 'B. 6', 'C. 7', 'D. 8']
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'Why is a statement that omits a material fact considered a "misleading statement" rather than a "careless statement" in regulatory terms?',
        options: ['A. Because all statements are legally held to be fraudulent unless proven otherwise.', 'B. Because omission of a material fact actively defeats the client’s ability to make an informed decision, regardless of intent.', 'C. Because a careless statement only applies to calculation errors, not facts.', 'D. Because the penalty for a misleading statement is always higher than for fraud.']
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'A fund manager and a co-conspirator agree to buy and sell a security to each other at a fixed price to create the illusion of genuine trading activity. This is an example of:',
        options: ['A. Wash Sale', 'B. Matched Order', 'C. Ramping', 'D. Cornering']
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'The primary difference between a Wash Sale and a Matched Order is whether:',
        options: ['A. The transaction is done on an exchange.', 'B. The transaction involves two colluding parties.', 'C. The beneficial ownership of the security changes hands.', 'D. The price is affected.']
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'What is the standard look-back period for a representative\'s declaration of criminal/civil proceedings and regulatory disciplinary actions under the Fit and Proper Test?',
        options: ['A. 3 years', 'B. 5 years', 'C. 7 years', 'D. 10 years']
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'What is the standard minimum annual CPD hour requirement for an experienced financial adviser representative?',
        options: ['A. 8 hours', 'B. 15 hours', 'C. 20 hours', 'D. 24 hours']
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'What is the maximum adjudication award amount per claim handled by the Financial Industry Disputes Resolution Centre (FIDReC) that an FA representative must memorize for the exam?',
        options: ['A. S$50,000', 'B. S$100,000', 'C. S$150,000', 'D. S$200,000']
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'Why does the standard of Integrity best represent the duty to "preserve the public trust in the financial services industry"?',
        options: ['A. Because Integrity is solely focused on commission structures.', 'B. Because it encompasses the overall honesty, fairness, and ethical conduct required to maintain confidence in the system.', 'C. Because it requires a university degree, which improves public trust.', 'D. Because it is the only standard that requires a 10-year look-back on financial history.']
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'A supervisor is required to sign off on a switching recommendation. This Front-End monitoring action is taken primarily because switching creates a high risk of:',
        options: ['A. Money laundering.', 'B. Customer detriment and churning.', 'C. Regulatory reporting failure (Form F1).', 'D. Breaching the 10% CIS borrowing limit.']
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Which of the following do NOT provide advice to clients on investment products through direct access to client-facing tools, relying instead on human interaction?',
        options: ['A. Digital advisers', 'B. Robo-advisers', 'C. Automated investment advisers', 'D. Conventional advisers']
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'The requirement that a financial adviser must avoid conflicts that affect their ability to make fair recommendations is aimed at maintaining which standard?',
        options: ['A. Integrity', 'B. Competence', 'C. Objectivity', 'D. Confidentiality']
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'A representative at a road show sold an investment product that was later found to be unsuitable and did not match the client\'s risk profile. Which Fair Dealing Outcome did the financial institution fail to deliver?',
        options: ['A. Fair Dealing Outcome 1 (Culture)', 'B. Fair Dealing Outcome 2 (Products & Services)', 'C. Fair Dealing Outcome 3 (Competency)', 'D. Fair Dealing Outcome 4 (Disclosure)']
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'A Recognised Representative (RR) under the ACMF Professional Mobility Framework is meeting a retail client. What is the mandatory oversight requirement for this meeting?',
        options: ['A. The RR must meet the client alone to preserve confidentiality.', 'B. The RR must be accompanied by an authorized employee of the Singapore Entity at all times.', 'C. The RR must only meet the client during standard business hours.', 'D. The meeting must be recorded via video and audio for MAS review.']
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'Which of the following timeframes is typically associated with the minimum relevant managerial experience required for a CEO or Director of a licensed financial adviser?',
        options: ['A. 1 year', 'B. 3 years', 'C. 5 years', 'D. 10 years']
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'A supervisor is assigned a grade of "Needs Improvement" (or Average) under the BSCF. What action must be triggered by this grade?',
        options: ['A. Automatic demotion to representative status.', 'B. Mandatory review and remedial action supervised by senior management.', 'C. Immediate revocation of the firm\'s FA license.', 'D. A $100,000 fine payable to the MAS.']
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'Why does the correction of manifest errors in a CIS Trust Deed typically not require an Extraordinary Resolution?',
        options: ['A. Because the correction is mandated by the SFA.', 'B. Because it is considered an administrative action that does not alter the fundamental risk or terms for the participants.', 'C. Because manifest errors are always corrected by the external auditor.', 'D. Because the manager is always liable for the error.']
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'In the context of Market Conduct Safeguard #6 (Disclosure of Identity), what is the mandatory requirement for a representative selling at a public roadshow?',
        options: ['A. They must disclose their CPF and NRIC number.', 'B. They must wear a uniform prescribed by the MAS.', 'C. They must clearly disclose their identity and the financial institution they represent upfront.', 'D. They must display their Grade \'A\' BSCF certificate.']
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'A client purchases two separate Critical Illness (CI) policies, each for S$200,000. Upon diagnosis of a covered illness, they claim S$200,000 from both insurers. This is permissible because CI policies are governed by which principle?',
        options: ['A. Principle of Indemnity (Payouts are proportional to loss).', 'B. Principle of Utmost Good Faith (Uberrima Fides).', 'C. Principle of Contingency (Payout is contingent on a defined event).', 'D. Principle of Insurable Interest (The client has a financial stake in their own life).']
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'What is the key difference between a Revocable Nomination and a Trust Nomination in life insurance?',
        options: ['A. A Trust Nomination can only be made for Term Life policies.', 'B. A Revocable Nomination can only be made for CPF-funded policies.', 'C. A Trust Nomination legally transfers the ownership of the policy proceeds from the policy owner\'s estate to the named beneficiaries/trustees.', 'D. A Revocable Nomination is irrevocable once filed with the insurer.']
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'For a policy owner to make a valid Trust Nomination, the two witnesses to the nomination must be at least what minimum age?',
        options: ['A. 18 years old', 'B. 21 years old', 'C. 25 years old', 'D. 30 years old']
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'A life insurance policy typically contains a clause stating that the insurer cannot contest the validity of the contract after a certain period, except in cases of fraud. What is the standard duration of this clause?',
        options: ['A. 6 months', 'B. 1 year', 'C. 2 years', 'D. 3 years']
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'If a policy owner dies by suicide one year and six months after the policy issue date, how will the insurer generally handle the claim?',
        options: ['A. The insurer will pay the full sum assured.', 'B. The insurer will refund all premiums paid, without interest.', 'C. The insurer will refund the cash value only.', 'D. The insurer will refund all premiums paid, plus 3% interest.']
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'What is the standard minimum grace period provided by an insurer for a policy owner to pay an overdue premium before the policy lapses?',
        options: ['A. 14 days', 'B. 21 days', 'C. 30 or 31 days', 'D. 60 days']
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'What is the minimum period a life policy must typically be in force to acquire surrender values and non-forfeiture options?',
        options: ['A. 1 year', 'B. 2 years', 'C. 3 years', 'D. 5 years']
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Under the Insurance Act, what is the maximum amount an insurer may advance to a proper claimant without requiring a Grant of Probate upon the death of the insured?',
        options: ['A. S$50,000', 'B. S$100,000', 'C. S$150,000', 'D. S$200,000']
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'The principle of Utmost Good Faith (Uberrima Fides) in insurance requires:',
        options: ['A. The insurer to pay all claims within 30 days.', 'B. The client to disclose only material facts relevant to the cause of death.', 'C. Both the insurer and the client to disclose all material facts honestly and completely.', 'D. The client to have a clear financial interest in the insured life.']
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'At what age does a typical Whole Life Insurance policy mature, meaning the cash value equals the death benefit?',
        options: ['A. Age 65', 'B. Age 85', 'C. Age 99', 'D. Age 100']
    },
    {
        id: 51,
        part: 'Part I',
        questionText: 'What is the primary function of a "Rider" or "Supplementary Benefit" attached to a basic life insurance policy?',
        options: ['A. To guarantee the interest rate on the policy\'s cash value.', 'B. To reduce the policy\'s premium.', 'C. To provide additional coverage or modify the benefits for an extra premium.', 'D. To extend the incontestability period.']
    },
    {
        id: 52,
        part: 'Part I',
        questionText: 'Which of the following is the key characteristic of Group Term Life Insurance?',
        options: ['A. Premiums are based on the average age of the group, not individual health.', 'B. It is typically a permanent life policy.', 'C. The policy contains cash value accumulation.', 'D. It is subject to full individual underwriting.']
    },
    {
        id: 53,
        part: 'Part I',
        questionText: 'How often must a senior manager review and update the mandatory disclosure documents for Direct Purchase Insurance (DPI) products?',
        options: ['A. Monthly', 'B. Quarterly', 'C. Half-yearly', 'D. Annually']
    },
    {
        id: 54,
        part: 'Part I',
        questionText: 'If a policy has lapsed due to non-payment of premiums, what is the maximum typical period the policy owner is generally allowed to reinstate the policy?',
        options: ['A. 6 months', 'B. 1 year', 'C. 3 years', 'D. 5 years']
    },
    {
        id: 55,
        part: 'Part I',
        questionText: 'What is the purpose of the Home Protection Scheme (HPS) in Singapore?',
        options: ['A. To cover hospitalisation costs for homeowners.', 'B. To protect CPF balances against market volatility.', 'C. To insure HDB flat owners against death or permanent incapacity, covering outstanding housing loans.', 'D. To provide a lump sum upon terminal illness diagnosis.']
    },
    {
        id: 56,
        part: 'Part I',
        questionText: 'What is meant by a "Participating Policy" in life insurance?',
        options: ['A. A policy where the sum assured increases by 2% annually.', 'B. A policy that allows the policy owner to participate in the investment profits (surplus) of the insurance company through non-guaranteed bonuses.', 'C. A policy where the premium is paid by both the policy owner and the employer.', 'D. A policy that offers both guaranteed and non-guaranteed surrender value.']
    },
    {
        id: 57,
        part: 'Part I',
        questionText: 'In the context of a term life policy, what does "Convertibility" mean?',
        options: ['A. The right to convert the policy into cash value at any time.', 'B. The right to convert the Term Life policy into a Whole Life or Endowment policy without further evidence of insurability.', 'C. The right to convert the sum assured to a different currency.', 'D. The right to change the premium payment frequency.']
    },
    {
        id: 58,
        part: 'Part I',
        questionText: 'Which type of life policy provides coverage for a specific period of time only and has no cash value accumulation?',
        options: ['A. Whole Life', 'B. Endowment', 'C. Term Life', 'D. Investment-Linked Policy (ILP)']
    },
    {
        id: 59,
        part: 'Part I',
        questionText: 'If a life insurance claim is disputed due to non-disclosure by the client, which fundamental principle of insurance law has been breached?',
        options: ['A. Principle of Subrogation', 'B. Principle of Contribution', 'C. Principle of Indemnity', 'D. Principle of Utmost Good Faith']
    },
    {
        id: 60,
        part: 'Part I',
        questionText: 'When does the financial risk of an Investment-Linked Policy (ILP) primarily sit?',
        options: ['A. Entirely with the insurer.', 'B. Shared equally between the insurer and the policy owner.', 'C. Primarily with the policy owner.', 'D. Primarily with the fund manager.']
    },
    {
        id: 61,
        part: 'Part I',
        questionText: 'Which one of the following is NOT an aspect of an "organised market" under Notice No. MAS 307 on investment-linked policies?',
        options: ['A. It is of good repute.', 'B. It is open to the public.', 'C. It is a market for high worth investors.', 'D. Financial instruments are regularly traded on it.']
    },
    {
        id: 62,
        part: 'Part I',
        questionText: 'An insurer receives a redemption request for an ILP sub-fund which invests all the assets in another collective investment scheme (fund-of-funds). On which of the following business days should the payout be done?',
        options: ['A. Within T + 4 business days', 'B. Within T + 7 business days', 'C. Within T + 10 business days', 'D. Within T + 30 calendar days']
    },
    {
        id: 63,
        part: 'Part I',
        questionText: 'An external auditor is hired to evaluate the design and operating effectiveness of an insurer\'s internal controls governing ILP sub-funds over a full calendar year. This comprehensive annual review is achieved by way of the:',
        options: ['A. Audit by way of the First Method (Type 1 Report).', 'B. Audit by way of the Second Method (Type 2 Report).', 'C. Audit by way of the Third Method (Financial Audit).', 'D. Audit by way of the Full Compliance Method.']
    },
    {
        id: 64,
        part: 'Part I',
        questionText: 'A policyholder requests an audit certificate from the insurer within 5 years of the ILP sub-fund\'s maturity. The insurer must make the audit certificate available to the policyholder within which timeframe?',
        options: ['A. Within 7 days of the request', 'B. Within 15 days of the request', 'C. Within 30 days of the request', 'D. Within 60 days of the request']
    },
    {
        id: 65,
        part: 'Part I',
        questionText: 'What is the maximum aggregate percentage of the scheme’s Net Asset Value (NAV) that a Collective Investment Scheme (CIS) may borrow on a temporary basis to meet a redemption obligation?',
        options: ['A. At maximum 5% of the scheme’s NAV', 'B. At maximum 10% of the scheme’s NAV', 'C. At maximum 20% of the scheme’s NAV', 'D. At maximum 30% of the scheme’s NAV']
    },
    {
        id: 66,
        part: 'Part I',
        questionText: 'A bank is designing a Collective Investment Scheme (CIS). Which of the following is NOT a permissible investment for a regulated retail CIS?',
        options: ['A. Deposits in licensed banks', 'B. Securities of a listed exchange', 'C. Money market securities', 'D. Outstanding credit card loans']
    },
    {
        id: 67,
        part: 'Part I',
        questionText: 'Which arrangement must a Collective Investment Scheme (CIS) use as a basis of calculation for a performance fee to ensure the manager only gets paid on new gains above the fund\'s highest previous value?',
        options: ['A. Moving average water mark', 'B. High water mark arrangement', 'C. Absolute water mark', 'D. Median water mark']
    },
    {
        id: 68,
        part: 'Part I',
        questionText: 'How many distinct regulatory approaches are there for a fund manager to calculate the global exposure of a Collective Investment Scheme (CIS) to financial derivatives (VaR and the simpler method)?',
        options: ['A. 1', 'B. 2', 'C. 3', 'D. 4']
    },
    {
        id: 69,
        part: 'Part I',
        questionText: 'Which of the following is the minimum frequency required for a manager to deal in units in a Collective Investment Scheme?',
        options: ['A. At least 1 dealing day a week', 'B. At least 1 dealing day a fortnight', 'C. At least 1 dealing day a month', 'D. At least 1 dealing day a quarter']
    },
    {
        id: 70,
        part: 'Part I',
        questionText: 'A CIS is using the Value-at-Risk (VaR) approach. The back-testing outcomes show exactly 5 exceptions over the 250-business-day observation period. This places the scheme in which color zone?',
        options: ['A. Green zone', 'B. Yellow zone', 'C. Red zone', 'D. White zone']
    },
    {
        id: 71,
        part: 'Part I',
        questionText: 'A scheme has more than 10% of its NAV sub-managed abroad. What is the minimum dollar value of discretionary funds the manager must already be managing in Singapore to undertake this complex arrangement?',
        options: ['A. S$300 million', 'B. S$400 million', 'C. S$500 million', 'D. S$600 million']
    },
    {
        id: 72,
        part: 'Part I',
        questionText: 'A CIS with a fixed maturity date has matured. Within which timeframe must the Trustee notify the relevant authority (MAS) of the scheme\'s maturity?',
        options: ['A. Within 5 business days of the maturity date.', 'B. Within 2 weeks of the maturity date of the scheme.', 'C. Within 30 days of the maturity date.', 'D. Within 60 days of the maturity date.']
    },
    {
        id: 73,
        part: 'Part I',
        questionText: 'Which of the following modifications of the trust deed under a collective investment scheme requires an extraordinary resolution of the participants, reflecting a fundamental shift in investor risk?',
        options: ['A. To correct manifest errors in the deed.', 'B. To remove obsolete provisions dictated by the regulator.', 'C. To follow official requirements set out by the MAS.', 'D. To release manager from responsibility.']
    },
    {
        id: 74,
        part: 'Part I',
        questionText: 'What is the standard minimum frequency required by the MAS Code on CIS for calculating the Net Asset Value (NAV) of a publicly offered CIS (Unit Trust or ILP Sub-Fund)?',
        options: ['A. Quarterly', 'B. Semi-Annually', 'C. At least weekly', 'D. At least daily']
    },
    {
        id: 75,
        part: 'Part I',
        questionText: 'What is the primary reason the redemption period for a CIS that invests predominantly in physical property assets can be significantly longer (e.g., up to 12 months) than the standard T+7 days?',
        options: ['A. Because the manager needs time to find a replacement investment.', 'B. Because property is an illiquid asset that cannot be quickly sold without market impact.', 'C. Because property funds are exempt from all MAS redemption rules.', 'D. Because the fund must wait for the property\'s annual valuation.']
    },
    {
        id: 76,
        part: 'Part I',
        questionText: 'What is the fundamental investor protection goal achieved by requiring a High Water Mark (HWM) arrangement for performance fees?',
        options: ['A. To ensure the fund is always diversified.', 'B. To prevent the manager from charging performance fees on historical losses (i.e., making the client pay twice to regain lost capital).', 'C. To ensure the fund\'s returns always beat the market benchmark.', 'D. To limit the overall size of the fund\'s Assets Under Management (AUM).']
    },
    {
        id: 77,
        part: 'Part I',
        questionText: 'The distinction between a "Conventional Adviser" and a "Digital Adviser" is primarily defined by:',
        options: ['A. The number of clients they serve.', 'B. Whether the advice is provided through direct access to client-facing tools.', 'C. The size of the commission earned.', 'D. The country in which they are licensed.']
    },
    {
        id: 78,
        part: 'Part I',
        questionText: 'A CIS manager sets a "Hurdle Rate" of 5% for its performance fee. What is the purpose of this rate?',
        options: ['A. It is the maximum fee the manager can charge.', 'B. The manager must beat this rate before any performance fee can be charged.', 'C. It is the highest historical value of the fund.', 'D. It is the minimum capital the investor must keep in the fund.']
    },
    {
        id: 79,
        part: 'Part I',
        questionText: 'The First Method of auditing ILP sub-fund controls only confirms the design of the controls on a specific date. Why is the Second Method required for a comprehensive annual audit?',
        options: ['A. Because only the Second Method provides the fund\'s financial statements.', 'B. Because the Second Method specifically evaluates the operating effectiveness of the controls over a period of time.', 'C. Because the Second Method is less expensive than the First Method.', 'D. Because the First Method is not recognized by the SFA.']
    },
    {
        id: 80,
        part: 'Part I',
        questionText: 'A fund manager wants to use the more sophisticated Value-at-Risk (VaR) approach for calculating derivatives exposure. What must the manager demonstrate to the MAS to use this approach?',
        options: ['A. That the fund never invests in equities.', 'B. That the VaR model has undergone rigorous stress testing and back-testing.', 'C. That the fund’s global exposure will not exceed 50% of NAV.', 'D. That all investors are Accredited Investors.']
    },
    {
        id: 81,
        part: 'Part I',
        questionText: 'Which type of market misconduct is characterized by the seller placing a large order with the intent of immediately cancelling it to deceive other traders about the true market demand?',
        options: ['A. Marking the Close', 'B. Cornering', 'C. Spoofing', 'D. Insider Trading']
    },
    {
        id: 82,
        part: 'Part I',
        questionText: 'A representative acquires 15% shareholding in a listed investment product. This automatically triggers a conflict of interest declaration. This rule enforces the core MAS principle of:',
        options: ['A. Encouraging investment in the Singapore market.', 'B. Utmost Good Faith (Uberrima Fides) and preventing bias in recommendations.', 'C. Limiting the representative’s total investment exposure.', 'D. Proving the representative is financially sound.']
    },
    {
        id: 83,
        part: 'Part I',
        questionText: 'Why is the S$500 million AUM threshold used for managers engaging in complex cross-border sub-management arrangements?',
        options: ['A. It ensures the manager meets the minimum capital required by the SFA.', 'B. It acts as a competence test, restricting complex arrangements to large, established fund managers.', 'C. It ensures the manager has adequate insurance coverage.', 'D. It prevents the manager from hiring foreign employees.']
    },
    {
        id: 84,
        part: 'Part I',
        questionText: 'Which characteristic of a Wash Sale makes it illegal under SFA Section 197?',
        options: ['A. The transaction is large and affects the closing price.', 'B. It involves two separate colluding parties.', 'C. It creates a false appearance of trading activity without changing beneficial ownership.', 'D. It uses non-public, price-sensitive information.']
    },
    {
        id: 85,
        part: 'Part I',
        questionText: 'What is the purpose of the mandatory initialing requirement on every page of a Benefits Illustration (BI) by both the client and the representative?',
        options: ['A. To guarantee the illustrated returns.', 'B. To confirm the client\'s educational level.', 'C. To prevent the substitution or removal of warning pages after the transaction.', 'D. To signify that the client understands the tax implications.']
    },
    {
        id: 86,
        part: 'Part I',
        questionText: 'What is the minimum amount a member needs to have in their CPF Ordinary Account (OA) that must be kept aside before investing the remaining balance under the CPFIS-OA?',
        options: ['A. S$5,000', 'B. S$10,000', 'C. S$20,000', 'D. S$40,000']
    },
    {
        id: 87,
        part: 'Part I',
        questionText: 'What is the minimum balance a member needs to have in their CPF Special Account (SA) that must be kept aside before investing the remaining balance under the CPFIS-SA?',
        options: ['A. S$10,000', 'B. S$20,000', 'C. S$40,000', 'D. S$60,000']
    },
    {
        id: 88,
        part: 'Part I',
        questionText: 'What is the Additional Withdrawal Limit (AWL) from MediSave for Integrated Shield Plan premiums applicable to a CPF member who is 71 years old or above?',
        options: ['A. S$300', 'B. S$600', 'C. S$900', 'D. S$1,200']
    },
    {
        id: 89,
        part: 'Part I',
        questionText: 'What is the Additional Withdrawal Limit (AWL) from MediSave for Integrated Shield Plan premiums applicable to a CPF member who is 45 years old?',
        options: ['A. S$300', 'B. S$600', 'C. S$900', 'D. S$1,200']
    },
    {
        id: 90,
        part: 'Part I',
        questionText: 'What is the maximum percentage of a member\'s CPF Ordinary Account (OA) Investible Savings that can be used for the purchase of shares, corporate bonds, and property funds (in aggregate)?',
        options: ['A. 10%', 'B. 25%', 'C. 35%', 'D. 50%']
    },
    {
        id: 91,
        part: 'Part I',
        questionText: 'Which of the following statements regarding the use of CPF funds for hospitalization expenses is CORRECT?',
        options: ['A. Funds from the Ordinary Account can be used for hospitalization.', 'B. Funds from the Special Account can be used for hospitalization.', 'C. Funds from CPF MediSave Account can be used for hospitalisation expenses.', 'D. Funds from the Retirement Account can be used for hospitalization.']
    },
    {
        id: 92,
        part: 'Part I',
        questionText: 'Which of the following statements about CareShield Life is FALSE?',
        options: ['A. CareShield Life is previously known as MediShield Life.', 'B. CareShield Life premiums can be fully payable by MediSave.', 'C. CareShield Life allows for payouts to increase over time until age 67.', 'D. CareShield Life provides lifetime cash payouts for as long as one is severely disabled.']
    },
    {
        id: 93,
        part: 'Part I',
        questionText: 'From 2016, which of the following plans are NOT offered to new members under the CPF LIFE scheme?',
        options: ['A. CPF LIFE Basic Plan', 'B. CPF LIFE Standard Plan', 'C. CPF LIFE Escalating Plan', 'D. CPF LIFE Income Plan']
    },
    {
        id: 94,
        part: 'Part I',
        questionText: 'What is the primary benefit of choosing the CPF LIFE Escalating Plan?',
        options: ['A. It provides the highest initial monthly payout.', 'B. It provides a guaranteed 4% interest rate on the premium.', 'C. It provides a fixed 2% annual increase in payouts to hedge against inflation.', 'D. It provides a lump-sum payment upon retirement.']
    },
    {
        id: 95,
        part: 'Part I',
        questionText: 'Why are products like shares and property funds generally prohibited from being purchased using CPFIS-SA funds?',
        options: ['A. Because the SA is restricted to only high-risk products.', 'B. Because the SA is reserved for housing payments.', 'C. Because the SA\'s high guaranteed interest rate (4%) requires the investment options to be lower-risk to preserve capital.', 'D. Because the SFA prohibits the use of SA for such products.']
    },
    {
        id: 96,
        part: 'Part I',
        questionText: 'Which premium structure is NOT allowed when purchasing an Investment-Linked Policy (ILP) using CPF funds?',
        options: ['A. Single Premium', 'B. Recurrent Single Premium', 'C. Regular Premium', 'D. All of the above are allowed.']
    },
    {
        id: 97,
        part: 'Part I',
        questionText: 'Which of the following correctly describes the main difference between ElderShield and CareShield Life?',
        options: ['A. ElderShield was managed by the Government, while CareShield Life is managed by private insurers.', 'B. ElderShield premiums were non-deductible, while CareShield Life premiums are fully tax-deductible.', 'C. ElderShield provided payouts for a limited period, while CareShield Life provides lifetime payouts.', 'D. ElderShield did not cover the inability to perform Activities of Daily Living (ADLs).']
    },
    {
        id: 98,
        part: 'Part I',
        questionText: 'Why is a Trust Nomination (under the Insurance Act) prohibited for a life insurance policy purchased using CPF funds?',
        options: ['A. Because the CPF member must retain full ownership rights over the funds.', 'B. Because it would violate the 35% cap on high-risk assets.', 'C. Because CPF funds must be subject to the CPF Nomination rules to ensure the funds return to the deceased member\'s estate.', 'D. Because the policy owner must be at least 21 years old.']
    },
    {
        id: 99,
        part: 'Part I',
        questionText: 'What is the primary function of the MediShield Life scheme?',
        options: ['A. To provide lifelong cash payouts for severe disability.', 'B. To fund the purchase of the private component of Integrated Shield Plans.', 'C. To provide basic health insurance coverage for large hospital bills.', 'D. To cover chronic disease management.']
    },
    {
        id: 100,
        part: 'Part I',
        questionText: 'A CPF member chooses to defer their CPF LIFE payouts from age 65 to age 70. For each year of deferment, their monthly payout increases by approximately what percentage?',
        options: ['A. 2%', 'B. 3.5%', 'C. 5%', 'D. 7%']
    },
    {
        id: 101,
        part: 'Part I',
        questionText: 'A representative is advising a client to purchase a Whole Life policy using her SA Investible Savings. What essential caution must the representative provide?',
        options: ['A. That the policy is subject to the S$20,000 OA minimum.', 'B. That the Whole Life policy is considered a high-risk investment under CPFIS-SA.', 'C. That the policy is non-participating and therefore has no cash value.', 'D. That the policy must be a single premium structure.']
    },
    {
        id: 102,
        part: 'Part I',
        questionText: 'What is the primary difference between a CPF Nomination and a Will regarding the distribution of CPF savings?',
        options: ['A. A Will supersedes a CPF Nomination.', 'B. A CPF Nomination only covers OA/SA/RA balances and is confidential, while a Will covers all other assets.', 'C. A CPF Nomination is automatically revoked by marriage.', 'D. A Will is generally faster than a CPF Nomination.']
    },
    {
        id: 103,
        part: 'Part I',
        questionText: 'John, aged 35, wants to invest S$5,000 of his SA balance into a Unit Trust. His current SA balance is S$42,000. Is this permissible?',
        options: ['A. No, because the investment amount is too small.', 'B. Yes, because his SA balance is above the S$40,000 minimum.', 'C. No, because Unit Trusts are prohibited in the SA.', 'D. Yes, but only if the Unit Trust is classified as high-risk.']
    },
    {
        id: 104,
        part: 'Part I',
        questionText: 'What does the term Recurrent Single Premium mean in the context of an ILP purchased with CPF funds?',
        options: ['A. The premium is paid monthly and is fixed.', 'B. The premium is paid in a lump sum but is subject to a 35% cap.', 'C. The premium is paid in lump sums periodically, at the discretion of the policy owner.', 'D. The premium is paid by the employer.']
    },
    {
        id: 105,
        part: 'Part I',
        questionText: 'MediSave funds can be used to pay for Integrated Shield Plan premiums subject to AWLs. What does the term AWL stand for?',
        options: ['A. Advance Withdrawal Limit', 'B. Annual Withdrawal Limit', 'C. Additional Withdrawal Limit', 'D. Account Withdrawal Level']
    },
    {
        id: 106,
        part: 'Part I',
        questionText: 'What happens to a member\'s CPF LIFE plan if they emigrate permanently from Singapore?',
        options: ['A. The CPF LIFE annuity automatically continues to pay out monthly.', 'B. The member can withdraw the remaining CPF savings and the value of the CPF LIFE premium.', 'C. The member is automatically enrolled in the Basic Plan.', 'D. The payouts are frozen until they return to Singapore.']
    },
    {
        id: 107,
        part: 'Part I',
        questionText: 'Why is the S$100,000 limit for FIDReC crucial to the financial advisory industry?',
        options: ['A. It is the minimum amount of capital required for an FA license.', 'B. It defines the maximum financial liability that FIDReC can legally impose on a financial institution for a consumer dispute.', 'C. It is the maximum allowable commission for a single policy.', 'D. It is the minimum balance required for a client to open an investment account.']
    },
    {
        id: 108,
        part: 'Part I',
        questionText: 'A representative encourages a client to switch their existing life policy to a new one solely because the new policy offers a higher upfront commission. Which specific Category of Infraction under the BSCF has the representative committed?',
        options: ['A. Category 2 (Incomplete documentation)', 'B. Category 2 (Inadequate disclosure)', 'C. Category 1 (Impinging on fitness and propriety)', 'D. Category 4 (KYC/AML failure)']
    },
    {
        id: 109,
        part: 'Part I',
        questionText: 'If a client needs S$300,000 in Critical Illness (CI) coverage, which insurance principle allows them to purchase three separate CI policies of S$100,000 each?',
        options: ['A. Indemnity', 'B. Subrogation', 'C. Contingency (Benefit Policy)', 'D. Insurable Interest']
    },
    {
        id: 110,
        part: 'Part I',
        questionText: 'What is the minimum age required for a person to be the owner of a life insurance policy and be able to make a valid Revocable Nomination?',
        options: ['A. 18 years old', 'B. 21 years old', 'C. 25 years old', 'D. 30 years old']
    },
    {
        id: 111,
        part: 'Part II',
        questionText: 'Thomas is a successful agency leader who also serves as the President of the management committee for an industry association. He directs the association\'s general manager to place the keyman insurance policy through his adviser, without disclosing this to the other members of the management committee. Which of the following ethical issues can Thomas be held accountable for?',
        options: ['A. Conflict of interest.', 'B. Cognitive bias over self interest.', 'C. Lack of professional judgment.', 'D. Lack of integrity.']
    },
    {
        id: 112,
        part: 'Part II',
        questionText: 'Roger is a licensed financial adviser representative. His clients, Andy and Emma (husband and wife) have recently filed for divorce. Roger advises Andy to buy a large insurance policy for his elderly parents and park the policy under a living trust so that he can pay a lower divorce settlement to his ex-wife. Which of the following statements correctly describes Roger\'s ethical behaviour?',
        options: ['A. Roger creates a conflict-of-interest situation by putting Emma in a worse-off situation.', 'B. Roger finds himself in a "built-in" unethical situation.', 'C. Roger\'s commission will be clawed back as such sales are considered unethical and not in the best interest for clients.', 'D. Roger\'s behaviour is ethical if he has declared the facts clearly to Roger\'s parents.']
    },
    {
        id: 113,
        part: 'Part II',
        questionText: 'Which of the following is a manifestation of misaligned interest in the financial industry?',
        options: ['A. Confuse customer with jargon.', 'B. Deny valid claims of customer.', 'C. Mishandle customer complaints.', 'D. Violate customer privacy.']
    },
    {
        id: 114,
        part: 'Part II',
        questionText: 'Which of the following disclosure rules is recommended for financial advisers as it aligns the interests of the adviser and the client?',
        options: ['A. Maximal information rule.', 'B. Minimal information rule.', 'C. Minimal returns rule.', 'D. Mutual benefit rule.']
    },
    {
        id: 115,
        part: 'Part II',
        questionText: 'Which of the following is NOT a benefit of providing good customer service in the financial industry?',
        options: ['A. Increasing productivity.', 'B. Attracting more new customers.', 'C. Increasing customer choice of financial advisers.', 'D. Reducing the time used to handle customer complaints.']
    },
    {
        id: 116,
        part: 'Part II',
        questionText: 'Which of the following would be your answer regarding the type(s) of insurance products where the guidelines under "The Life Insurance Form" is inapplicable?',
        options: ['A. Life insurance (Life policies).', 'B. Health insurance (Health products).', 'C. Accident insurance (Accident riders).', 'D. Personal insurance.']
    },
    {
        id: 117,
        part: 'Part II',
        questionText: 'Which of the following statements is CORRECT if the client defaults on his liabilities?',
        options: ['A. Client\'s CPF OA can be borrowed against to pay the creditors.', 'B. Client may become bankrupt if the amount exceeds the client\'s assets.', 'C. Client will lose all his trust nominated insurance policies.', 'D. Client\'s SRS will be terminated and the funds are transferred to his CPF.']
    },
    {
        id: 118,
        part: 'Part II',
        questionText: 'Which of the following statements regarding savings ratio is TRUE?',
        options: ['A. It is the savings divided by net worth.', 'B. It is the savings divided by total movable and immovable assets.', 'C. It is the savings divided by the total liabilities.', 'D. It is the savings (including investments) divided by the total income.']
    },
    {
        id: 119,
        part: 'Part II',
        questionText: 'Jack is a 70-year-old vulnerable customer with low financial literacy. Which of the following investment products would meet Jack\'s savings needs (prioritizing capital preservation)?',
        options: ['A. Real estate.', 'B. Options and futures.', 'C. Ordinary and preferred shares.', 'D. Treasury bills.']
    },
    {
        id: 120,
        part: 'Part II',
        questionText: 'Which of the following is a characteristic of an Independent Financial Adviser (IFA)?',
        options: ['A. IFA charges commission from clients.', 'B. IFA provides services to clients only through an appointed representative.', 'C. IFA provides services to clients based on a fee arrangement and commission.', 'D. IFA does not receive incentives from product manufacturers.']
    },
    {
        id: 121,
        part: 'Part II',
        questionText: 'Which of the following statements about time value of money is TRUE?',
        options: ['A. S$10 today is worth less than S$10 in the future.', 'B. S$10 today is worth exactly S$10 in the future.', 'C. S$10 today is worth less than S$10 in the future after accounting for inflation.', 'D. S$10 today is worth more than S$10 in the future.']
    },
    {
        id: 122,
        part: 'Part II',
        questionText: 'Mary would like to terminate her term policy and purchase a new one. Which of the following insurance clauses will UNLIKELY be re-set when a policy is terminated and replaced by a new policy?',
        options: ['A. Incontestability clause.', 'B. Suicide clause.', 'C. Waiting period (critical illness/riders).', 'D. Renewability clause.']
    },
    {
        id: 123,
        part: 'Part II',
        questionText: 'Which of the following statements correctly describes a Final Recommendation?',
        options: ['A. The fact finding and financial needs analysis.', 'B. The written statement of the basis for the recommendation.', 'C. The preparation of the illustration of future benefits.', 'D. The recommendation of a designated investment product (DIP) to a client.']
    },
    {
        id: 124,
        part: 'Part II',
        questionText: 'A client has S$15,000 in liquid assets and monthly expenses of S$3,000. What is their Liquidity Ratio, and what does it measure?',
        options: ['A. 5.0; Measures debt burden.', 'B. 5.0; Measures months of expenses covered.', 'C. 0.2; Measures savings discipline.', 'D. 3.0; Measures total investment exposure.']
    },
    {
        id: 125,
        part: 'Part II',
        questionText: 'A client has annual debt payments (excluding mortgage) of S$20,000 and an annual gross income of S$60,000. What is their Debt Service Ratio?',
        options: ['A. 15%', 'B. 25%', 'C. 33.3%', 'D. 40%']
    },
    {
        id: 126,
        part: 'Part II',
        questionText: 'A life insurance policy with a Trust Nomination is protected from creditors in the event of the policy owner\'s bankruptcy. This protection is granted by which specific piece of legislation?',
        options: ['A. Securities and Futures Act (SFA).', 'B. Insolvency, Restructuring and Dissolution Act (IRDA).', 'C. Insurance Act (Section 132).', 'D. Civil Law Act (Section 4).']
    },
    {
        id: 127,
        part: 'Part II',
        questionText: 'A representative committed three instances of failing to obtain a client signature on the Policy Illustration (a Category 2 Infraction). This action falls under the BSCF category most closely related to:',
        options: ['A. Fact-Finding/Needs Analysis (KPI 1).', 'B. Suitability of Recommendation (KPI 2).', 'C. Disclosure of Information (KPI 3).', 'D. Documentation Standards/Professional Conduct (KPI 4/5).']
    },
    {
        id: 128,
        part: 'Part II',
        questionText: 'An insurance agent, without the insurer\'s express authority, orally promises a client that the policy\'s surrender value will be S$20,000 higher than the policy illustration states. This promise results in a contract being formed. Who is ultimately bound by this promise?',
        options: ['A. The client is bound, as they should have checked the written document (Policy).', 'B. The agent is personally liable for acting outside their express authority.', 'C. The insurer is bound if the promise falls under the agent\'s apparent or usual authority.', 'D. The insurer is always exempt from liability for the agent\'s oral statements.']
    },
    {
        id: 129,
        part: 'Part II',
        questionText: 'In the context of underwriting, which of the following is the best example of a Moral Hazard?',
        options: ['A. A prospective insured suffering from high blood pressure.', 'B. A prospective insured being a deep-sea commercial diver.', 'C. A prospective insured applying for an excessively large sum assured relative to their income.', 'D. A prospective insured having a family history of critical illness.']
    },
    {
        id: 130,
        part: 'Part II',
        questionText: 'A policy owner attempts to reinstate a lapsed Whole Life policy 2.5 years after it lapsed. Besides paying all arrears and interest, what crucial provision is reactivated upon successful reinstatement?',
        options: ['A. The policy owner can now take a policy loan.', 'B. The premium is recalculated based on the insured\'s current age (Attained Age conversion).', 'C. The Incontestability and Suicide clauses begin a new 1- or 2-year period.', 'D. The policy automatically converts to a non-participating policy.']
    },
    {
        id: 131,
        part: 'Part II',
        questionText: 'The Yellow Zone in CIS Value-at-Risk (VaR) back-testing (which starts at 5 exceptions) serves what primary purpose for the regulator?',
        options: ['A. To trigger an automatic closure of the fund.', 'B. To indicate the fund must immediately stop trading derivatives.', 'C. To serve as a formal warning, requiring the fund manager to explain the exceptions and implement remedial action.', 'D. To mandate that the fund\'s NAV must be reduced by 5%.']
    },
    {
        id: 132,
        part: 'Part II',
        questionText: 'What is the fundamental reason the CPF LIFE Basic Plan\'s monthly payout gets progressively lower after a member\'s combined CPF balance falls below S$60,000?',
        options: ['A. The plan uses a fixed percentage drawdown schedule that reduces over time.', 'B. The plan relies on the extra interest earned on the first S$60,000 of combined balances, which declines as the balance is paid out.', 'C. The member is required to switch to the Standard Plan after the balance hits the threshold.', 'D. The Basic Plan is an indemnity policy that reduces payout as costs decline.']
    },
    {
        id: 133,
        part: 'Part II',
        questionText: 'When setting a financial goal, what must an FA ensure is true of the goal?',
        options: ['A. It must be highly aggressive to encourage client commitment.', 'B. It must be based entirely on investment returns over the past 5 years.', 'C. It must be Specific, Measurable, Achievable, Realistic, and Time-bound (SMART).', 'D. It must exceed the client\'s current net worth.']
    },
    {
        id: 134,
        part: 'Part II',
        questionText: 'What is the core prohibition of Insider Trading under the SFA?',
        options: ['A. Selling a security you do not own.', 'B. Trading based on non-public, price-sensitive information (inside information).', 'C. Placing and cancelling large orders to deceive the market.', 'D. Creating a false appearance of active trading volume.']
    },
    {
        id: 135,
        part: 'Part II',
        questionText: 'If a policy owner nominates their 10-year-old child as a beneficiary under a Trust Nomination, who is legally responsible for holding and managing the policy proceeds until the child reaches the age of majority?',
        options: ['A. The Official Assignee.', 'B. The policy owner (even after death).', 'C. The Trustees named in the nomination.', 'D. The insurer.']
    },
    {
        id: 136,
        part: 'Part II',
        questionText: 'What is the typical annual percentage range for the Sub-Fund Management Fee (calculated on Assets Under Management - AUM) for a standard ILP sub-fund?',
        options: ['A. 0.1% to 0.4%', 'B. 0.5% to 2%', 'C. 3% to 5%', 'D. 7% to 10%']
    },
    {
        id: 137,
        part: 'Part II',
        questionText: 'Peter is a supervisor who achieved 75% of the total specified variable income of his team. What is his minimum assigned Balanced Scorecard Grade?',
        options: ['A. Unsatisfactory', 'B. Needs Improvement', 'C. Satisfactory', 'D. Excellent']
    },
    {
        id: 138,
        part: 'Part II',
        questionText: 'If a member chooses the CPF LIFE Escalating Plan over the Standard Plan, what is the immediate effect on their initial monthly payout at age 65?',
        options: ['A. The initial payout will be higher than the Standard Plan.', 'B. The initial payout will be lower than the Standard Plan.', 'C. The initial payout will be the same as the Standard Plan.', 'D. The payout will not start until age 70.']
    },
    {
        id: 139,
        part: 'Part II',
        questionText: 'Which of the following is an example of a Back-end monitoring procedure?',
        options: ['A. A supervisor pre-approving a switching transaction.', 'B. A system check preventing a transaction that violates the 35% cap.', 'C. The Independent Sales Audit (ISA) tracking the firm\'s volume of switching transactions over the past quarter.', 'D. The representative obtaining the client\'s signature on the fact-find form.']
    },
    {
        id: 140,
        part: 'Part II',
        questionText: 'A licensed FA firm discovers that a former representative was found guilty of regulatory misconduct 4 years ago. This fact falls under which compliance timeframe for mandatory disclosure on the Fit and Proper Test?',
        options: ['A. 3 years', 'B. 5 years', 'C. 10 years', 'D. Lifetime disclosure']
    },
    {
        id: 141,
        part: 'Part II',
        questionText: 'The fact that an ILP\'s cash value is determined by the performance of the underlying sub-funds means the policy owner faces which two primary types of risk?',
        options: ['A. Interest Rate Risk and Credit Risk.', 'B. Market Risk and Inflation Risk.', 'C. Longevity Risk and Morbidity Risk.', 'D. Operational Risk and Political Risk.']
    },
    {
        id: 142,
        part: 'Part II',
        questionText: 'What is the correct logical order of the first three steps in the financial planning process?',
        options: ['A. Define Goals, Analyze Data, Implement Plan.', 'B. Define Goals, Analyze Data, Develop Recommendations.', 'C. Analyze Data, Define Goals, Implement Plan.', 'D. Implement Plan, Define Goals, Review Plan.']
    },
    {
        id: 143,
        part: 'Part II',
        questionText: 'A misleading statement by omission, as defined in FAA regulations, is a failure to comply with which core life insurance principle?',
        options: ['A. Indemnity.', 'B. Subrogation.', 'C. Utmost Good Faith (Uberrima Fides).', 'D. Insurable Interest.']
    },
    {
        id: 144,
        part: 'Part II',
        questionText: 'Matched Orders are a breach of SFA Section 197 because they create a false or misleading appearance of:',
        options: ['A. The competence of the fund manager.', 'B. Genuine supply and demand in the market.', 'C. The accuracy of the fund\'s NAV.', 'D. The financial soundness of the FA firm.']
    },
    {
        id: 145,
        part: 'Part II',
        questionText: 'Failing to obtain a client\'s initials on all pages of the Product Summary is a failure under which BSCF KPI/Audit Category?',
        options: ['A. Fact-Finding (KPI 1).', 'B. Suitability (KPI 2).', 'C. Documentation Standards (KPI 4/5).', 'D. AML/KYC (KPI 4/5).']
    },
    {
        id: 146,
        part: 'Part II',
        questionText: 'MediSave funds can be used to pay premiums for which of the following insurance plans?',
        options: ['A. Term Life Policy (Death Benefit only).', 'B. Integrated Shield Plans (IPs).', 'C. Endowment Policy (Savings element).', 'D. Whole Life Policy.']
    },
    {
        id: 147,
        part: 'Part II',
        questionText: 'Which life event automatically revokes an existing CPF Nomination?',
        options: ['A. Divorce.', 'B. The birth of a child.', 'C. Subsequent marriage.', 'D. The death of a nominated beneficiary.']
    },
    {
        id: 148,
        part: 'Part II',
        questionText: 'A client is concerned about outliving their savings and inflation. Which feature of the CPF LIFE Escalating Plan is designed to address inflation risk?',
        options: ['A. The S$20,000 protected floor.', 'B. The 7% payout increase for deferment.', 'C. The 2% annual increase in payouts.', 'D. The fact that the payout is not guaranteed.']
    },
    {
        id: 149,
        part: 'Part II',
        questionText: 'A financial adviser representative recommends a product to a client based on a superficial "fact-find" done on a single bus ride. This is a clear breach of the duty to exercise:',
        options: ['A. Confidentiality.', 'B. Integrity.', 'C. Reasonable Care and Judgment.', 'D. Objectivity.']
    },
    {
        id: 150,
        part: 'Part II',
        questionText: 'Which of the following people are eligible to be beneficiaries in a Trust Nomination (Section 132(2)) under the Insurance Act?',
        options: ['A. Siblings and parents.', 'B. Any friend or business partner.', 'C. Spouse and/or children only.', 'D. Any blood relative.']
    }
];

export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    const answerInfo = answerKey[q.id];

    if (!answerInfo) {
        console.error(`Missing answer for question ID: ${q.id}`);
        // Return a default structure to avoid crashing
        return {
            ...q,
            correctAnswer: q.options[0],
            explanation: 'Answer key data is missing for this question.'
        };
    }

    const correctOption = q.options.find(opt => opt.startsWith(answerInfo.correct + '.'));

    if (!correctOption) {
         console.error(`Could not find correct option for question ID: ${q.id} with letter ${answerInfo.correct}`);
         return {
            ...q,
            correctAnswer: q.options[0],
            explanation: `Could not map answer. Expected letter: ${answerInfo.correct}`
        };
    }

    return {
        ...q,
        correctAnswer: correctOption,
        explanation: answerInfo.explanation
    };
});

    