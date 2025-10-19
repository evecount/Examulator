
import type { QuestionWithAnswer } from '../../types';

const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'C', explanation: 'Rote: Conflict of interest disclosure is 7 days.', chapter: 'Conduct & Ethics' },
    2: { correct: 'D', explanation: 'Omission makes an otherwise true statement misleading.', chapter: 'Market Conduct' },
    3: { correct: 'D', explanation: '"Close associate" is too vague; Spouse/Children are designated.', chapter: 'FAA & Regulations' },
    4: { correct: 'D', explanation: 'MRA is a simple life policy; others are debt products.', chapter: 'Needs Analysis & Recommendations' },
    5: { correct: 'B', explanation: 'Rote: Deadline for reporting fraud/incidents is 5 working days.', chapter: 'Conduct & Ethics' },
    6: { correct: 'A', explanation: 'Rote: Form for Suspicious Incidents/Fraud is Form F1.', chapter: 'Conduct & Ethics' },
    7: { correct: 'D', explanation: 'Rote: The comprehensive audit uses 8 categories/risk areas.', chapter: 'Conduct & Ethics' },
    8: { correct: 'D', explanation: 'Rote: New FAR supplementary CPD requirement is 24 hours.', chapter: 'Licensing & Representatives' },
    9: { correct: 'B', explanation: 'Rote: CDD record retention after termination is 5 years.', chapter: 'Conduct & Ethics' },
    10: { correct: 'C', explanation: 'MAS uses a Principle-based approach for conduct rules (FAA-G05).', chapter: 'FAA & Regulations' },
    11: { correct: 'C', explanation: 'Avoiding influence to make fair recommendations is about Objectivity.', chapter: 'Conduct & Ethics' },
    12: { correct: 'B', explanation: 'Rote: Fit and Proper has 3 core criteria.', chapter: 'Licensing & Representatives' },
    13: { correct: 'B', explanation: 'Integrity is the high-level standard for maintaining good faith/public trust.', chapter: 'Conduct & Ethics' },
    14: { correct: 'B', explanation: 'Unsuitable product is a failure of Outcome 2 (Products & Services).', chapter: 'Conduct & Ethics' },
    15: { correct: 'C', explanation: 'Pre-transaction check to prevent sales is Front-end monitoring.', chapter: 'Supervision' },
    16: { correct: 'B', explanation: 'Rote: Remediation for Grade E requires 5 accompanied sales.', chapter: 'Supervision' },
    17: { correct: 'C', explanation: 'Rote: Financial soundness look-back is 10 years.', chapter: 'Licensing & Representatives' },
    18: { correct: 'C', explanation: 'Exemption requires No discrete fee for the advice (must be bundled).', chapter: 'FAA & Regulations' },
    19: { correct: 'B', explanation: 'Rote: ACMF corporate track record minimum is 5 years.', chapter: 'Licensing & Representatives' },
    20: { correct: 'D', explanation: 'Rote: MAS Guideline FSG-G02 has 12 market conduct safeguards.', chapter: 'Market Conduct' },
    21: { correct: 'B', explanation: 'Unsatisfactory leads to lowest SVI and mandatory senior management review.', chapter: 'Supervision' },
    22: { correct: 'C', explanation: 'CPD completion is the primary proof of continuing Competence.', chapter: 'Licensing & Representatives' },
    23: { correct: 'C', explanation: 'MAS Notices are Mandatory Tertiary Requirements.', chapter: 'FAA & Regulations' },
    24: { correct: 'C', explanation: 'Rote: The SFA defines 7 types of prohibited market misconduct.', chapter: 'Market Conduct' },
    25: { correct: 'B', explanation: 'Omission defeats informed choice, which is actively misleading, regardless of intent.', chapter: 'Market Conduct' },
    26: { correct: 'B', explanation: 'Matched Orders involve two or more colluding parties.', chapter: 'Market Conduct' },
    27: { correct: 'C', explanation: 'Wash Sale: No change in ownership. Matched Order: Deceitful change.', chapter: 'Market Conduct' },
    28: { correct: 'B', explanation: 'Rote: Criminal/Regulatory action look-back is 5 years.', chapter: 'Licensing & Representatives' },
    29: { correct: 'B', explanation: 'Rote: Standard annual CPD for experienced rep is 15 hours.', chapter: 'Licensing & Representatives' },
    30: { correct: 'B', explanation: 'Rote: FIDReC adjudication limit is S$100,000.', chapter: 'FAA & Regulations' },
    31: { correct: 'B', explanation: 'Integrity encompasses honesty, fairness, and maintaining public trust.', chapter: 'Conduct & Ethics' },
    32: { correct: 'B', explanation: 'Front-end checks stop high-risk activities like switching (churning).', chapter: 'Supervision' },
    33: { correct: 'D', explanation: 'Conventional advisers rely on human FARs, not client-facing tools.', chapter: 'FAA & Regulations' },
    34: { correct: 'C', explanation: 'Avoiding situations that affect "fair recommendations" maintains Objectivity.', chapter: 'Conduct & Ethics' },
    35: { correct: 'B', explanation: 'Unsuitable product is a failure of Outcome 2 (Products & Services).', chapter: 'Conduct & Ethics' },
    36: { correct: 'B', explanation: 'The RR must be accompanied by an authorized employee of the Singapore Entity at all times.', chapter: 'Licensing & Representatives' },
    37: { correct: 'B', explanation: 'Rote: Managerial competence track record is typically 3 years.', chapter: 'Licensing & Representatives' },
    38: { correct: 'B', explanation: 'Low supervisor grade triggers mandatory review by senior management.', chapter: 'Supervision' },
    39: { correct: 'B', explanation: 'Errors/obsolete provisions are administrative and do not require 75% vote.', chapter: 'CIS & ILPs' },
    40: { correct: 'C', explanation: 'Mandatory disclosure of identity and firm represented (FSG-G02).', chapter: 'Market Conduct' },
    41: { correct: 'C', explanation: 'CI is a Benefit Policy (Contingency); Indemnity is for actual loss.', chapter: 'Insurance Concepts' },
    42: { correct: 'C', explanation: 'Trust Nomination legally removes proceeds from the estate; Revocable does not.', chapter: 'Insurance Concepts' },
    43: { correct: 'B', explanation: 'Rote: Witnesses for nominations must be 21 years old.', chapter: 'Insurance Concepts' },
    44: { correct: 'C', explanation: 'Standard incontestability period is 2 years.', chapter: 'Insurance Concepts' },
    45: { correct: 'A', explanation: 'After 1.5 years (over the 1-year period), the clause has expired, requiring full sum assured payment.', chapter: 'Insurance Concepts' },
    46: { correct: 'C', explanation: 'Standard grace period is 30 or 31 days.', chapter: 'Insurance Concepts' },
    47: { correct: 'C', explanation: 'Minimum period to acquire non-forfeiture options is typically 3 years.', chapter: 'Insurance Concepts' },
    48: { correct: 'C', explanation: 'Rote: Max advance without probate is S$150,000.', chapter: 'Insurance Concepts' },
    49: { correct: 'C', explanation: 'Utmost Good Faith requires both parties to disclose all material facts.', chapter: 'Insurance Concepts' },
    50: { correct: 'D', explanation: 'Whole Life policies mature at Age 100.', chapter: 'Insurance Concepts' },
    51: { correct: 'C', explanation: 'A Rider provides additional coverage or modifies benefits for an extra premium.', chapter: 'Insurance Concepts' },
    52: { correct: 'A', explanation: 'Group premiums are based on the average age of the group.', chapter: 'Insurance Concepts' },
    53: { correct: 'D', explanation: 'Rote: DPI document review frequency is Annually.', chapter: 'Needs Analysis & Recommendations' },
    54: { correct: 'C', explanation: 'Standard reinstatement period is typically 3 years.', chapter: 'Insurance Concepts' },
    55: { correct: 'C', explanation: 'HPS covers outstanding HDB housing loans against death/incapacity.', chapter: 'CPF & Schemes' },
    56: { correct: 'B', explanation: 'Participating policies share in the insurer\'s surplus/profits.', chapter: 'Insurance Concepts' },
    57: { correct: 'B', explanation: 'Convertibility is the right to switch without evidence of insurability.', chapter: 'Insurance Concepts' },
    58: { correct: 'C', explanation: 'Term Life provides temporary coverage with no cash value.', chapter: 'Insurance Concepts' },
    59: { correct: 'D', explanation: 'Non-disclosure is a breach of Utmost Good Faith.', chapter: 'Insurance Concepts' },
    60: { correct: 'C', explanation: 'ILP risk is primarily borne by the policy owner.', chapter: 'CIS & ILPs' },
    61: { correct: 'C', explanation: 'An "organised market" must be open to the public, not just high worth investors.', chapter: 'CIS & ILPs' },
    62: { correct: 'B', explanation: 'Fund-of-funds requires T+7 settlement due to the underlying transaction.', chapter: 'CIS & ILPs' },
    63: { correct: 'B', explanation: 'The Second Method (Type 2 Report) evaluates operating effectiveness over a period.', chapter: 'CIS & ILPs' },
    64: { correct: 'A', explanation: 'Rote: Audit certificate must be provided within 7 days of request.', chapter: 'CIS & ILPs' },
    65: { correct: 'B', explanation: 'Rote: CIS temporary borrowing limit is 10% of NAV.', chapter: 'CIS & ILPs' },
    66: { correct: 'D', explanation: 'Outstanding credit card loans are not permissible CIS investments.', chapter: 'CIS & ILPs' },
    67: { correct: 'B', explanation: 'HWM ensures fees are on new gains only.', chapter: 'CIS & ILPs' },
    68: { correct: 'B', explanation: 'The two approaches are Commitment (simple) and Value-at-Risk (VaR) (advanced).', chapter: 'CIS & ILPs' },
    69: { correct: 'C', explanation: 'Rote: Minimum dealing frequency is at least once a month.', chapter: 'CIS & ILPs' },
    70: { correct: 'B', explanation: 'Rote: 5-9 exceptions fall into the Yellow Zone (warning).', chapter: 'CIS & ILPs' },
    71: { correct: 'C', explanation: 'Rote: S$500 million is the minimum AUM for this arrangement.', chapter: 'CIS & ILPs' },
    72: { correct: 'B', explanation: 'Rote: Trustee must notify MAS within 2 weeks of maturity.', chapter: 'CIS & ILPs' },
    73: { correct: 'D', explanation: 'Releasing the manager from responsibility fundamentally alters risk and requires participant vote.', chapter: 'CIS & ILPs' },
    74: { correct: 'D', explanation: 'Publicly offered CIS/ILP sub-funds must have at least daily valuation.', chapter: 'CIS & ILPs' },
    75: { correct: 'B', explanation: 'Property is an illiquid asset, justifying a longer redemption period.', chapter: 'CIS & ILPs' },
    76: { correct: 'B', explanation: 'HWM prevents managers from being paid for simply recovering historical losses.', chapter: 'CIS & ILPs' },
    77: { correct: 'B', explanation: 'The use of direct client-facing tools defines a Digital Adviser.', chapter: 'FAA & Regulations' },
    78: { correct: 'B', explanation: 'The Hurdle Rate must be beaten before any performance fee can be charged.', chapter: 'CIS & ILPs' },
    79: { correct: 'B', explanation: 'Second Method proves operating effectiveness over a period.', chapter: 'CIS & ILPs' },
    80: { correct: 'B', explanation: 'VaR requires demonstration of model rigor through stress testing and back-testing.', chapter: 'CIS & ILPs' },
    81: { correct: 'C', explanation: 'Spoofing is placing (and cancelling) orders to deceive traders.', chapter: 'Market Conduct' },
    82: { correct: 'B', explanation: 'Immediate disclosure prevents the rep from making biased recommendations (Utmost Good Faith).', chapter: 'Conduct & Ethics' },
    83: { correct: 'B', explanation: 'S$500m AUM tests competence and scale for complex arrangements.', chapter: 'CIS & ILPs' },
    84: { correct: 'C', explanation: 'Wash Sale creates a false appearance without changing beneficial ownership.', chapter: 'Market Conduct' },
    85: { correct: 'C', explanation: 'Initials prevent the substitution or removal of warning pages after the transaction.', chapter: 'Needs Analysis & Recommendations' },
    86: { correct: 'C', explanation: 'Rote: S$20,000 is the minimum to keep in OA.', chapter: 'CPF & Schemes' },
    87: { correct: 'C', explanation: 'Rote: S$40,000 is the minimum to keep in SA.', chapter: 'CPF & Schemes' },
    88: { correct: 'C', explanation: 'Rote: AWL for 71+ is S$900.', chapter: 'CPF & Schemes' },
    89: { correct: 'B', explanation: 'Rote: AWL for 41-70 is S$600.', chapter: 'CPF & Schemes' },
    90: { correct: 'C', explanation: 'Rote: 35% is the maximum for shares, bonds, and property funds.', chapter: 'CPF & Schemes' },
    91: { correct: 'C', explanation: 'MediSave Account is the only account for direct hospitalization expenses.', chapter: 'CPF & Schemes' },
    92: { correct: 'A', explanation: 'False: CareShield Life replaced ElderShield.', chapter: 'CPF & Schemes' },
    93: { correct: 'D', explanation: 'Rote: Income Plan was a legacy plan and is no longer offered.', chapter: 'CPF & Schemes' },
    94: { correct: 'C', explanation: 'The Escalating Plan\'s 2% annual increase hedges against inflation.', chapter: 'CPF & Schemes' },
    95: { correct: 'C', explanation: 'SA is for retirement savings, so investments must be lower-risk.', chapter: 'CPF & Schemes' },
    96: { correct: 'C', explanation: 'Regular Premium is not allowed for CPF ILP.', chapter: 'CPF & Schemes' },
    97: { correct: 'C', explanation: 'ElderShield had a limited payout (5/6 years); CareShield Life is lifelong.', chapter: 'CPF & Schemes' },
    98: { correct: 'A', explanation: 'Trust Nominations conflict with the CPF requirement for the member to retain ownership rights and control.', chapter: 'CPF & Schemes' },
    99: { correct: 'C', explanation: 'MediShield Life provides basic coverage for large hospital bills.', chapter: 'CPF & Schemes' },
    100: { correct: 'D', explanation: 'Deferment increases payouts by 7% per year deferred.', chapter: 'CPF & Schemes' },
    101: { correct: 'D', explanation: 'Whole Life must be single premium when using SA.', chapter: 'CPF & Schemes' },
    102: { correct: 'B', explanation: 'CPF Nomination covers only CPF assets; a Will covers all other assets.', chapter: 'Financial Planning' },
    103: { correct: 'B', explanation: 'SA balance exceeds S$40k minimum; investment is permissible if UT is low-risk.', chapter: 'CPF & Schemes' },
    104: { correct: 'C', explanation: 'Recurrent Single Premium means lump sums paid periodically at owner\'s discretion.', chapter: 'Insurance Concepts' },
    105: { correct: 'C', explanation: 'Additional Withdrawal Limit.', chapter: 'CPF & Schemes' },
    106: { correct: 'B', explanation: 'Emigration allows for withdrawal of remaining CPF savings and the value of the CPF LIFE premium.', chapter: 'CPF & Schemes' },
    107: { correct: 'B', explanation: 'FIDReC sets the maximum financial liability imposed on the FI for consumer disputes.', chapter: 'FAA & Regulations' },
    108: { correct: 'C', explanation: 'Churning is a Category 1 Infraction (impinging on integrity).', chapter: 'Conduct & Ethics' },
    109: { correct: 'C', explanation: 'Contingency (Benefit Policy) allows full payout from multiple policies.', chapter: 'Insurance Concepts' },
    110: { correct: 'A', explanation: 'Policy owner must be at least 18 years old to make a valid contract and Revocable Nomination.', chapter: 'Insurance Concepts' },
    111: { correct: 'A', explanation: 'Conflict of Interest: Thomas\'s private interest (commission) conflicts with his duty to the association.', chapter: 'Conduct & Ethics' },
    112: { correct: 'A', explanation: 'Conflict of Interest: Advising one client (Andy) to shelter assets is a direct breach of fiduciary duty to the other client (Emma).', chapter: 'Conduct & Ethics' },
    113: { correct: 'D', explanation: 'Violating customer privacy is a clear act of prioritizing self-interest over the client\'s rights (Misaligned Interest).', chapter: 'Conduct & Ethics' },
    114: { correct: 'D', explanation: 'Mutual benefit rule encapsulates the idea that disclosure should lead to a beneficial outcome for both parties.', chapter: 'Needs Analysis & Recommendations' },
    115: { correct: 'C', explanation: 'External factor: Customer choice is a function of the market, not internal service quality.', chapter: 'Conduct & Ethics' },
    116: { correct: 'D', explanation: 'Personal insurance (like PA) is often exempt from the full Life Insurance Form.', chapter: 'Insurance Concepts' },
    117: { correct: 'B', explanation: 'Bankruptcy occurs when liabilities exceed assets (insolvency). CPF funds are statutorily protected from creditors, unlike SRS or Revocable policies.', chapter: 'Financial Planning' },
    118: { correct: 'D', explanation: 'Savings Ratio formula: Savings/Investments divided by Total Income.', chapter: 'Financial Planning' },
    119: { correct: 'D', explanation: 'T-Bills offer the highest capital preservation (suitable for vulnerable retirees).', chapter: 'Financial Planning' },
    120: { correct: 'D', explanation: 'Independence = Fee-Only; No incentives (commissions) from manufacturers.', chapter: 'Conduct & Ethics' },
    121: { correct: 'D', explanation: 'TVM definition: Money today is worth more due to earning potential (compounding).', chapter: 'Financial Planning' },
    122: { correct: 'D', explanation: 'Incontestability/Suicide MUST reset. Renewability is a contract term unlikely to be reset as it\'s defined by the new contract.', chapter: 'Insurance Concepts' },
    123: { correct: 'D', explanation: 'The Final Recommendation is the act of naming the specific product (DIP).', chapter: 'Needs Analysis & Recommendations' },
    124: { correct: 'B', explanation: 'Liquidity Ratio ($15k / $3k = 5); measures months of expenses covered.', chapter: 'Financial Planning' },
    125: { correct: 'C', explanation: 'DSR = $20,000 / $60,000 = 33.3%.', chapter: 'Financial Planning' },
    126: { correct: 'C', explanation: 'Insurance Act (Section 132) grants creditor protection for Trust Nominations.', chapter: 'Insurance Concepts' },
    127: { correct: 'D', explanation: 'Documentation failures fall under Documentation Standards/Professional Conduct (KPI 4/5).', chapter: 'Conduct & Ethics' },
    128: { correct: 'C', explanation: 'The insurer is bound by the agent\'s Apparent Authority even if no Express Authority was given.', chapter: 'Conduct & Ethics' },
    129: { correct: 'C', explanation: 'Moral hazard is the incentive for dishonesty (e.g., over-insuring relative to income).', chapter: 'Insurance Concepts' },
    130: { correct: 'C', explanation: 'Reinstatement requires the resetting of the Incontestability and Suicide clauses.', chapter: 'Insurance Concepts' },
    131: { correct: 'C', explanation: 'The Yellow Zone is a warning, requiring explanation and remedial action.', chapter: 'CIS & ILPs' },
    132: { correct: 'B', explanation: 'Basic Plan payouts decline because the extra interest on the first S$60k declines as the balance is paid out.', chapter: 'CPF & Schemes' },
    133: { correct: 'C', explanation: 'Goals must be SMART (Specific, Measurable, etc.).', chapter: 'Financial Planning' },
    134: { correct: 'B', explanation: 'Insider Trading: Trading based on non-public, price-sensitive information.', chapter: 'Market Conduct' },
    135: { correct: 'C', explanation: 'Trustees are legally responsible for holding the funds for the minor until they reach majority.', chapter: 'Insurance Concepts' },
    136: { correct: 'B', explanation: 'Rote: Sub-Fund Management Fee range is 0.5% to 2%.', chapter: 'CIS & ILPs' },
    137: { correct: 'C', explanation: 'Rote: 75% SVI entitlement is the threshold for a Satisfactory grade.', chapter: 'Supervision' },
    138: { correct: 'B', explanation: 'Escalating Plan starts with a lower initial payout to fund the annual increases.', chapter: 'CPF & Schemes' },
    139: { correct: 'C', explanation: 'Back-end monitoring involves auditing past transactions and tracking trends.', chapter: 'Supervision' },
    140: { correct: 'B', explanation: 'Regulatory action look-back is 5 years.', chapter: 'Licensing & Representatives' },
    141: { correct: 'B', explanation: 'ILP risk = Market Risk (NAV decline) and Inflation Risk (return less than inflation).', chapter: 'CIS & ILPs' },
    142: { correct: 'B', explanation: 'Process order: Define Goals, Analyze Data, Develop Recommendations.', chapter: 'Financial Planning' },
    143: { correct: 'C', explanation: 'Omission of a material fact is a breach of Utmost Good Faith.', chapter: 'Insurance Concepts' },
    144: { correct: 'B', explanation: 'Matched Orders deceive by creating a false appearance of genuine supply and demand.', chapter: 'Market Conduct' },
    145: { correct: 'C', explanation: 'Missing initials/signatures are Documentation Standards failures.', chapter: 'Conduct & Ethics' },
    146: { correct: 'B', explanation: 'MediSave can be used for Integrated Shield Plans (IPs).', chapter: 'CPF & Schemes' },
    147: { correct: 'C', explanation: 'Subsequent marriage automatically revokes an existing CPF Nomination.', chapter: 'CPF & Schemes' },
    148: { correct: 'C', explanation: 'The 2% annual increase is the inflation hedge feature.', chapter: 'CPF & Schemes' },
    149: { correct: 'C', explanation: 'Superficial fact-find is a breach of Reasonable Care and Judgment.', chapter: 'Needs Analysis & Recommendations' },
    150: { correct: 'C', explanation: 'Trust Nomination (Section 132(2)) is legally restricted to Spouse and/or children only.', chapter: 'Insurance Concepts' }
};

const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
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
        questionText: 'Where more than 10% of the scheme’s NAV is sub-managed abroad, the manager should,  together with its related corporations, be managing at least ________ of discretionary funds in  Singapore.',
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
    }
];

export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    const answerInfo = answerKey[q.id as keyof typeof answerKey];

    if (!answerInfo) {
        // Fallback for missing answer
        return {
            ...q,
            chapter: 'Unknown',
            correctAnswer: q.options[0],
            explanation: "No explanation available."
        };
    }

    const correctOption = q.options.find(opt => opt.startsWith(answerInfo.correct + '.'));

    return {
        ...q,
        chapter: answerInfo.chapter,
        correctAnswer: correctOption || q.options[0],
        explanation: answerInfo.explanation
    };
});
