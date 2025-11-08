
import type { QuestionWithAnswer, MatchingQuestion } from '../../types';

const answerKeyPart1_Set3: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'D', explanation: 'The 1 principal rule ensures close supervision (FAA S.27).', chapter: 'Licensing & Representatives' },
    2: { correct: 'C', explanation: 'Fitness and propriety is the primary criterion for granting an FA license.', chapter: 'Licensing & Representatives' },
    3: { correct: 'A', explanation: 'RNF applies to licensed FAs and their representatives.', chapter: 'Licensing & Representatives' },
    4: { correct: 'D', explanation: 'FA licenses are now perpetual and do not require renewal, subject to ongoing compliance.', chapter: 'Licensing & Representatives' },
    5: { correct: 'B', explanation: 'Client insurance premiums must be held in a separate account with a bank licensed under the Banking Act.', chapter: 'FAA & Regulations' },
    6: { correct: 'C', explanation: 'A prohibition order bars an individual from acting as a substantial shareholder of an FA.', chapter: 'FAA & Regulations' },
    7: { correct: 'A', explanation: 'Client funds must be deposited into the FA\'s designated client account.', chapter: 'FAA & Regulations' },
    8: { correct: 'C', explanation: 'The maximum imprisonment term for an officer failing to secure compliance is 2 years.', chapter: 'FAA & Regulations' },
    9: { correct: 'B', explanation: 'The client must be informed of the payment amount and frequency required for the product.', chapter: 'Needs Analysis & Recommendations' },
    10: { correct: 'D', explanation: 'Transactions to reduce existing positions do not count as investment experience for CAR purposes.', chapter: 'Needs Analysis & Recommendations' },
    11: { correct: 'B', explanation: 'CAR is valid for 3 years, after which a new assessment is needed.', chapter: 'Needs Analysis & Recommendations' },
    12: { correct: 'C', explanation: 'The Board and Senior Management are responsible for designing and implementing the BSC framework.', chapter: 'Supervision' },
    13: { correct: 'B', explanation: 'Minor clerical errors that do not impact the recommendation outcome may be disregarded as infractions.', chapter: 'Supervision' },
    14: { correct: 'C', explanation: 'A provisional representative is given 3 months to pass the required CMFAS exams.', chapter: 'Licensing & Representatives' },
    15: { correct: 'A', explanation: 'A \'C\' grade corresponds to a SVI entitlement of 50% to <75%.', chapter: 'Supervision' },
    16: { correct: 'D', explanation: 'CPD hours are pro-rated. (6 hours * 120/365) = approx 2 hours.', chapter: 'Licensing & Representatives' },
    17: { correct: 'B', explanation: 'A national identity card is a primary document for identifying a natural person.', chapter: 'Conduct & Ethics' },
    18: { correct: 'C', explanation: 'CDD is required whenever a financial adviser establishes business relations with any customer.', chapter: 'Conduct & Ethics' },
    19: { correct: 'C', explanation: 'Suspicious Transaction Reports (STRs) are filed with the STRO, which is part of the CAD.', chapter: 'Conduct & Ethics' },
    20: { correct: 'A', explanation: 'An account with full, unrestricted privileges is an administrative account.', chapter: 'Technology Risk' },
    21: { correct: 'C', explanation: 'The maximum unscheduled downtime for a critical system is 4 hours over a 12-month period.', chapter: 'Technology Risk' },
    22: { correct: 'D', explanation: 'A root cause and impact analysis report must be submitted to MAS within 14 days.', chapter: 'Technology Risk' },
    23: { correct: 'B', explanation: 'The insurer appoints the external auditor for the ILP sub-funds.', chapter: 'CIS & ILPs' },
    24: { correct: 'A', explanation: 'A Product Highlights Sheet must be prepared for every ILP sub-fund, alongside the Product Summary.', chapter: 'CIS & ILPs' },
    25: { correct: 'D', explanation: 'Deposits with a licensed bank are permissible; the others represent conflicts of interest.', chapter: 'CIS & ILPs' },
    26: { correct: 'D', explanation: 'An audit certificate must be prepared for all terminated sub-funds.', chapter: 'CIS & ILPs' },
    27: { correct: 'A', explanation: 'Soft dollars are non-cash benefits received in exchange for brokerage business, such as research.', chapter: 'CIS & ILPs' },
    28: { correct: 'B', explanation: 'A CEO must have at least 3 years of managerial experience.', chapter: 'Licensing & Representatives' },
    29: { correct: 'C', explanation: 'An adverse declaration requires a follow-up to assess the individual\'s fitness and propriety.', chapter: 'Licensing & Representatives' },
    30: { correct: 'C', explanation: 'The standards of conduct require processing orders promptly and on the best available terms.', chapter: 'Conduct & Ethics' },
    31: { correct: 'A', explanation: 'Advising on futures contracts requires a minimum paid-up capital of S$300,000.', chapter: 'Licensing & Representatives' },
    32: { correct: 'A', explanation: 'An FA is not considered independent if commissions from a single provider exceed 50% of its total revenue.', chapter: 'Conduct & Ethics' },
    33: { correct: 'C', explanation: 'A structured deposit is not insured and carries risks, unlike a traditional fixed deposit.', chapter: 'Market Conduct' },
    34: { correct: 'D', explanation: 'MAS uses customer surveys and mystery shopping to assess fair dealing practices.', chapter: 'Supervision' },
    35: { correct: 'C', explanation: 'Influencing a client\'s risk profile is a breach of KPI 1 (Needs Analysis) and KPI 2 (Suitability).', chapter: 'Supervision' },
    36: { correct: 'D', explanation: 'Two consecutive \'Unsatisfactory\' gradings result in a minimum 1-year ban from supervisory roles.', chapter: 'Supervision' },
    37: { correct: 'A', explanation: 'Failing to explain the risk of principal loss is a breach of Fair Dealing Outcome 4 (Clear Information).', chapter: 'Conduct & Ethics' },
    38: { correct: 'B', explanation: 'Digital advisers that go beyond simple rebalancing require a full CMS licence.', chapter: 'FAA & Regulations' },
    39: { correct: 'C', explanation: 'ACMF stands for ASEAN Capital Market Professional Mobility Framework.', chapter: 'FAA & Regulations' },
    40: { correct: 'B', explanation: 'Internal policies must address conflicts arising from reporting lines and analyst compensation.', chapter: 'Conduct & Ethics' },
    41: { correct: 'A', explanation: 'The Hosting Platform Operator is the Singapore entity making the research available.', chapter: 'Licensing & Representatives' },
    42: { 'correct': 'A', 'explanation': 'Digital advisers that go beyond portfolio rebalancing are required to hold a Capital Markets Services (CMS) license.', 'chapter': 'FAA & Regulations' },
    43: { 'correct': 'C', 'explanation': 'A CIS must have an appointed trustee to hold the assets, which is not a requirement for an ILP.', 'chapter': 'CIS & ILPs' },
    44: { 'correct': 'D', 'explanation': 'The Trustee is responsible for notifying MAS upon completion of compensation for valuation errors.', 'chapter': 'CIS & ILPs' },
    45: { 'correct': 'D', 'explanation': 'The two methods for calculating global exposure are the Commitment Approach and the Value at Risk (VaR) Approach.', 'chapter': 'CIS & ILPs' },
    46: { 'correct': 'B', 'explanation': 'A VCC Director has a fiduciary duty to avoid any actual or potential conflicts of interest.', 'chapter': 'CIS & ILPs' },
    47: { 'correct': 'B', 'explanation': 'Back-testing outcomes are classified into three zones: Green, Yellow, and Red.', 'chapter': 'CIS & ILPs' },
    48: { 'correct': 'C', 'explanation': 'If more than 10% of NAV is sub-managed abroad, the manager must manage at least S$500 million of discretionary funds in Singapore.', 'chapter': 'CIS & ILPs' },
    49: { 'correct': 'A', 'explanation': 'The guarantee for a capital guaranteed fund is 100% of the capital invested, less any initial sales charges.', 'chapter': 'CIS & ILPs' },
    50: { 'correct': 'B', 'explanation': 'An eligible guarantor must have a minimum long-term rating of "AA" by Standard and Poor’s.', 'chapter': 'CIS & ILPs' },
    51: { 'correct': 'C', 'explanation': 'Securities market manipulation is a prohibited market conduct under the SFA.', 'chapter': 'Market Conduct' },
    52: { 'correct': 'D', 'explanation': 'This describes a wash trade, where there is no change in beneficial ownership, creating a false impression of trading activity.', 'chapter': 'Market Conduct' },
    53: { 'correct': 'C', 'explanation': 'This describes a matching order, where two parties collude to create artificial trading volume.', 'chapter': 'Market Conduct' },
    54: { 'correct': 'D', 'explanation': 'The prohibition on disseminating false information applies to any medium, including research papers, media, and word of mouth.', 'chapter': 'Market Conduct' },
    55: { 'correct': 'A', 'explanation': 'A substantial shareholder is considered a "connected person" and is presumed to have access to inside information.', 'chapter': 'Market Conduct' },
    56: { 'correct': 'C', 'explanation': 'Eddie breached his duty of confidentiality by sharing his client\'s material, non-public information with a third party.', 'chapter': 'Conduct & Ethics' },
    57: { 'correct': 'B', 'explanation': 'Self-employed individuals with an annual trade income exceeding S$6,000 must contribute to their MediSave accounts.', 'chapter': 'CPF & Schemes' },
    58: { 'correct': 'C', 'explanation': 'CPF members aged 55 and above earn an extra 2% interest on the first S$30,000 of their combined balances.', 'chapter': 'CPF & Schemes' },
    59: { 'correct': 'A', 'explanation': 'Joe meets the age requirement and has more than the S$40,000 minimum in his SA.', 'chapter': 'CPF & Schemes' },
    60: { 'correct': 'D', 'explanation': 'A CPF member will start receiving their CPF LIFE payouts from their Payout Eligibility Age.', 'chapter': 'CPF & Schemes' },
    61: { 'correct': 'B', 'explanation': 'To be eligible for the MRSS, a senior must have an average monthly income of not more than S$4,000.', 'chapter': 'CPF & Schemes' },
    62: { 'correct': 'B', 'explanation': 'The Standard Plan provides level payouts, which would suit a modest lifestyle expectation.', 'chapter': 'CPF & Schemes' },
    63: { 'correct': 'C', 'explanation': 'Greg can buy an IP for higher ward coverage, but it is not guaranteed and subject to underwriting.', 'chapter': 'CPF & Schemes' },
    64: { 'correct': 'A', 'explanation': 'The existing property for the SHB can be a private property with an AV of ≤S$13,000.', 'chapter': 'CPF & Schemes' },
    65: { 'correct': 'C', 'explanation': 'Eddie was physically present but not mentally engaged, which is compliant but unethical.', 'chapter': 'Ethics & Professionalism' },
    66: { 'correct': 'D', 'explanation': 'The financial services industry is built on trust, making ethics paramount.', 'chapter': 'Ethics & Professionalism' },
    67: { 'correct': 'C', 'explanation': 'The three motivations for good conduct are self-interest, affection (care for others), and moral principles.', 'chapter': 'Ethics & Professionalism' },
    68: { 'correct': 'B', 'explanation': 'A professional listens, knows their products, and maintains client relationships.', 'chapter': 'Ethics & Professionalism' },
    69: { 'correct': 'D', 'explanation': 'Being fair is a core value of the LIA Code of Conduct.', 'chapter': 'Ethics & Professionalism' },
    70: { 'correct': 'A', 'explanation': 'Failing to follow up demonstrates a lack of integrity and diligence.', 'chapter': 'Ethics & Professionalism' },
    71: { 'correct': 'C', 'explanation': 'Equality in fairness means that any differential treatment must be justified with good reasons.', 'chapter': 'Ethics & Professionalism' },
    72: { 'correct': 'A', 'explanation': 'The PDPA governs the collection, use, and disclosure of personal data.', 'chapter': 'Conduct & Ethics' },
    73: { 'correct': 'B', 'explanation': 'Failing to disclose the consequences of replacing a policy is an unethical act of omission.', 'chapter': 'Market Conduct' },
    74: { 'correct': 'C', 'explanation': 'Twisting is the act of inducing a client to replace a policy with one from another insurer to the client\'s detriment.', 'chapter': 'Market Conduct' },
    75: { 'correct': 'D', 'explanation': 'The relationship between a client and their financial adviser is a fiduciary one, based on trust.', 'chapter': 'Ethics & Professionalism' },
    76: { 'correct': 'D', 'explanation': 'Misappropriating client funds is a clear act of fraud.', 'chapter': 'Conduct & Ethics' },
    77: { 'correct': 'A', 'explanation': 'Transparency standards cover the disclosure of fees and charges.', 'chapter': 'Ethics & Professionalism' },
    78: { 'correct': 'C', 'explanation': 'An ethical sales process includes explaining both the advantages and disadvantages of a product.', 'chapter': 'Conduct & Ethics' },
    79: { 'correct': 'D', 'explanation': 'Omission is leaving out an important fact to create a misconception.', 'chapter': 'Conduct & Ethics' },
    80: { 'correct': 'B', 'explanation': 'The Fairness Rule obligates the seller to inform the buyer of risks they couldn\'t reasonably be expected to know.', 'chapter': 'Ethics & Professionalism' },
    81: { 'correct': 'A', 'explanation': 'The three main ethical pitfalls are conflict of interest, misrepresentation, and selling unsuitable products.', 'chapter': 'Ethics & Professionalism' },
    82: { 'correct': 'C', 'explanation': 'Using technical jargon to sound professional can confuse clients and is poor service.', 'chapter': 'Conduct & Ethics' },
    83: { 'correct': 'B', 'explanation': 'When a client is upset, the first step is to listen actively and empathize before seeking a solution.', 'chapter': 'Conduct & Ethics' },
    84: { 'correct': 'B', 'explanation': 'A professional approach to complaints involves identifying the problem and its cause before proposing solutions.', 'chapter': 'Conduct & Ethics' },
    85: { 'correct': 'A', 'explanation': 'Support years: Wife (88-35=53), Son (25-8=17). The age 88 is from the life expectancy table.', 'chapter': 'Financial Planning' },
    86: { 'correct': 'C', 'explanation': 'A "selected client" is aged 62 or over and is not proficient in spoken or written English.', 'chapter': 'Needs Analysis & Recommendations' },
    87: { 'correct': 'D', 'explanation': 'Property is not a liquid asset as it cannot be converted to cash quickly.', 'chapter': 'Financial Planning' },
    88: { 'correct': 'B', 'explanation': 'A whole life policy is suitable for a long-term goal like retirement for someone with a low-risk profile.', 'chapter': 'Financial Planning' },
    89: { 'correct': 'B', 'explanation': 'Utilities are a necessary, essential expenditure.', 'chapter': 'Financial Planning' },
    90: { 'correct': 'C', 'explanation': 'A balance sheet provides a snapshot of an individual\'s financial health at a specific point in time.', 'chapter': 'Financial Planning' },
    91: { 'correct': 'A', 'explanation': 'DSR = Annual Loan Repayment / Annual Take-Home Pay = 22,000 / 50,000 = 44%.', 'chapter': 'Financial Planning' },
    92: { 'correct': 'D', 'explanation': 'Professional qualifications are not needed to construct a cash flow statement.', 'chapter': 'Financial Planning' },
    93: { correct: 'C', explanation: 'Singapore Savings Bonds are liquid, low-risk, and suitable for emergency funds.', chapter: 'Financial Planning' },
    94: { correct: 'C', explanation: 'The guide recommends 9x annual income for death protection, and 4-5x for CI.', chapter: 'Financial Planning' },
    95: { correct: 'B', explanation: 'The Product Summary must be given at the point of sale.', chapter: 'Needs Analysis & Recommendations' },
    96: { correct: 'D', explanation: 'An LPA allows you to appoint a donee to make decisions on your behalf if you lose mental capacity.', chapter: 'Financial Planning' },
    97: { correct: 'A', explanation: 'The birth of a child is a significant change in personal circumstances that warrants a client review.', chapter: 'Needs Analysis & Recommendations' },
    98: { correct: 'A', explanation: 'A new policy will reset key clauses like the Incontestability and Suicide clauses.', chapter: 'Market Conduct' },
    99: { correct: 'B', explanation: 'The rule of thumb is to set aside at least 10% of income for retirement and other goals.', chapter: 'Financial Planning' },
    100: { correct: 'D', explanation: 'The Basic Financial Planning Guide covers rules of thumb, government schemes, and simple product options.', chapter: 'Financial Planning' }
};

export const rawQuestions_Set3: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'The rule that an appointed or provisional representative can act only for one principal at any  one time aims to',
        options: [
            'A. avoid any contract requirements misunderstanding for the representative.', 'B. reduce the number of RNF identifications issued.', 'C. avoid the ease of filing complaints for the investors.', 'D. ensure that the financial advisers closely monitor and supervise their representatives at all  times.'
        ]
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'In assessing an application for a financial adviser’s licence, the MAS takes into  consideration',
        options: [
            'A. its business growth in the last 3 years.', 'B. the number of board members.', 'C. its fitness and propriety.', 'D. the number of representatives with at least 5 years of relevant experience.'
        ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'The Representative Notification Framework (RNF) regime applies to',
        options: [
            'A. licensed financial advisers.', 'B. accredited investors', 'C. foreign entities.', 'D. excluded financial advisers.'
        ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'How often does an existing financial adviser’s licence have to be renewed?',
        options: [
            'A. Annually.', 'B. Biannually.', 'C. Every 3 years.', 'D. No renewal is needed.'
        ]
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'When a licensed FA receives any insurance moneys it shall establish and maintain a separate  account for its life insurance broking premiums maintained by a bank licensed under the  _________ Act.',
        options: [
            'A. Merchant Bank', 'B. Banking', 'C. MAS', 'D. Financial Advisers'
        ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'Any person served with a prohibition order will not be allowed to engage in any financial  advisory services regulated under the FA Act. Other engagements disallowed include',
        options: [
            'A. taking part in the management of his family-run business.', 'B. buying shares of a licensed financial adviser.', 'C. acting as a substantial shareholder of an exempt financial adviser.', 'D. buying life insurance policies.'
        ]
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'When Raj closed the sale, his client gave him a sum of money to invest. But the client’s  instruction to Raj was to invest the money 2 weeks’ later. What should Raj do?',
        options: [
            'A. Follow the client’s instruction and deposit the money in the separate bank account which  his FA has opened and maintained.', 'B. Deposit the money in his personal bank account and withdraw the money to invest for  his client 2 weeks later as instructed.', 'C. Advise his client to hand him the money in 2 weeks’ time instead.', 'D. If it is to the advantage of the client, Raj can take the initiative to proceed to invest for his  client.'
        ]
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'Section 84 (1) of the FAA stipulates that any officer of a licensed financial adviser who fails to  take all reasonable steps to secure compliance with any provision of the FAA is guilty of an  offence. He can be liable to imprisonment of up to',
        options: [
            'A. 6 months.', 'B. 1 year.', 'C. 2 years.', 'D. 5 years.'
        ]
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'When recommending a designated investment product to a client, the FA must disclose and  explain the commitment required of the client. What needs to be disclosed?',
        options: [
            'A. The amount in the benefits that will be paid to the client.', 'B. The amount of, and frequency with which the payment for the product must be  made.', 'C. For a life policy, the guaranteed cash value payable from the product.', 'D. The fees and charges payable by the product provider to the FA, in respect of  the product recommended.'
        ]
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'The investment objective of an FA’s client who is an existing Relevant Participant of an EIP-CIS  has changed where the units are now classified as a Listed Specified Investment Product (SIP).  Which statement is TRUE?',
        options: [
            'A. The FA must conduct a CKA.', 'B. The existing Relevant Participant must terminate the product.', 'C. The FA can take the initiative to make some transactions to reduce the existing position  of the Relevant Participant in the EIP-CIS.', 'D. Instructions given by the Relevant Participant to the FA to execute a transaction on his  behalf to reduce his existing position in the EIP-CIS will not count as ‘investment  experience’.'
        ]
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'No licensed FA shall make a recommendation to a client to transact in a Listed SIP after ____  years have expired from the date of the conduct of the CAR for the client concerned unless conditions are met.',
        options: [
            'A. 2', 'B. 3', 'C. 4', 'D. 5'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'The design and implementation of the balanced scorecard is the responsibility of the',
        options: [
            'A. Monetary Authority of Singapore.', 'B. Association of Financial Advisers (Singapore).', 'C. Board of Directors and Senior Management of the financial adviser.', 'D. Life Insurance Association of Singapore.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'Which of the following may be disregarded as an infraction under the balanced scorecard  framework?',
        options: [
            'A. Rex did not complete the segment on the risk tolerance and investment time horizon of  his client. Client purchased an ILP, investing in an equity sub-fund.', 'B. Ray had omitted to fill in the postal code during the fact-find. It did not affect the results  of his financial needs analysis of the client.', 'C. Rachel had recommended a product that met the client’s investment objective and  financial needs. But 4 months later, the policy lapsed as the client could not keep up with  the regular premium payment.', 'D. Rick did not disclose material information on the product’s contract provisions when he  recommended the product to his client.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'Which statement about a provisional representative is TRUE?',
        options: [
            'A. He is a Singaporean or a Singapore Permanent Resident.', 'B. He is experienced in providing financial advisory serve under the FAA, and he is not  required to satisfy any examination requirements.', 'C. He may provide financial advisory service while given a grace period of 3 months to pass  the relevant examinations.', 'D. He provides financial advisory service under the FAA on behalf of different licensed FAs  or exempt FAs.'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'Damian was given a ‘C’ grading at the last quarterly assessment by the Independent Sales  Audit (ISA) unit. This means that',
        options: [
            'A. the percentage of specified variable income that he is entitled to is in the 50% to less  than 75% range.', 'B. Damian will not be allowed to give any financial advisory service for 3 months.', 'C. the ISA unit will sample a minimum of 30% of Damian’s cases in the next quarterly post transaction check.', 'D. Damian will be restricted to recommend only a certain type of investment products.'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Agnes was appointed for an aggregate period of 120 days out of 365 days. The minimum  number of core Continuing Professional Development (CPD) hours that she is required to  complete is',
        options: [
            'A. 10', 'B. 6', 'C. 4', 'D. 2'
        ]
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'In identifying a customer who is a natural person, which document is acceptable?',
        options: [
            'A. Utilities bill.', 'B. National identity card.', 'C. Credit card statement.', 'D. Bank statement.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'Customer Due Diligence measures will be required ______',
        options: [
            'A. only for customers above a certain age.', 'B. only for customers who are self-employed.', 'C. when the financial adviser establishes business relations with any customer.', 'D. if the customer is investing a big sum of money.'
        ]
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'When an employee raises a suspicion to the FA, it has to decide if that warrants filing a suspicious  transact report to',
        options: [
            'A. the Corrupt Practices Investigation Bureau (CPIB).', 'B. the CEO of the FA.', 'C. the Suspicious Transaction Reporting Office (STRO), Commercial Affairs Department of the  Singapore Police Force.', 'D. Financial Action Task Force (FATF).'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'Any user account that has full privileges and unrestricted access to a data base, or an operating  system is referred to as a/an _______ account.',
        options: [
            'A. administrative', 'B. personal', 'C. customer', 'D. private'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'The maximum unscheduled downtime for each critical system should not exceed _____ hours  over a 12-month period.',
        options: [
            'A. 2', 'B. 3', 'C. 4', 'D. 7'
        ]
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'From the discovery of any system malfunction or IT security incident, an FA must submit a report  detailing the root cause and impact analysis to the Authority within',
        options: [
            'A. 24 hours.', 'B. 5 working days.', 'C. 7 working days.', 'D. 14 days.'
        ]
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'An external auditor is appointed annually by the _______ to audit the ILP sub-funds.',
        options: [
            'A. Authority', 'B. insurer', 'C. manager', 'D. trustee'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'An insurer must prepare the Product Highlights Sheet (PHS) for every ILP sub-fund, together  with the',
        options: [
            'A. product summary.', 'B. policy illustration.', 'C. cover page.', 'D. contract.'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'Which type of transaction made by the manager is acceptable?',
        options: [
            'A. Investing the funds under its management in either the insurer or the manager’s own securities or their related corporations.', 'B. Lending monies of the sub-fund under its management to related corporations of the insurer or  the manager.', 'C. Purchase, for or on behalf of the sub-fund any real estate assets owned by the insurer or the  manager.', 'D. A deposit made with a bank licensed under the Banking Act (Cap.19) to carry on their business in  finance.'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'Which of the following sub-funds need to have an audit certificate prepared?',
        options: [
            'A. An existing money market sub-fund.', 'B. A new bond sub-fund launched.', 'C. A global equity sub-fund exposed to the technology sector.', 'D. A managed sub-fund that is terminated.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'When the sub-fund manager makes investment transactions through a broker in return for  portfolio analyses and market analyses, the sub-fund manager is said to receive',
        options: [
            'A. soft dollars.', 'B. hard dollars.', 'C. goodwill.', 'D. performance fees.'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'The appointment of the CEO is subjected to requirements being met. Which is one of the  requirements?',
        options: [
            'A. He must have at 10 years of experience in the financial services industry.', 'B. He must have at least 3 years in a managerial capacity.', 'C. He need not reside in Singapore.', 'D. His experience in financial advisory service can be different from that of the corporation  that is being licensed.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'When the FA notices an adverse self-declaration by a proposed representative, it',
        options: [
            'A. should not appoint him.', 'B. can appoint that individual without any mention in the documents sent to MAS for  appointment.', 'C. has to follow-up with the individual to assess if he can be considered fit and proper to be  appointed.', 'D. may appoint him after 1 year.'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'Financial advisers and their representatives are expected to have regard to the Guidelines on  Standards of Conduct for Financial Advisers and Representatives which includes',
        options: [
            'A. conducting its business in accordance to its business goals and profit margins.', 'B. acting with the required level of competence at entry level.', 'C. taking reasonable steps to process client orders promptly, in accordance with  the client’s instructions and on the best available terms.', 'D. not spending unnecessary time and effort on complaints at the expense of securing new  business.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'Wealth Financial Planners is licensed to provide financial advisory services concerning futures  contracts, and life insurance contracts. What is the minimum paid-up capital required?',
        options: [
            'A. S$300 000.', 'B. S$200 000.', 'C. S$150 000.', 'D. S$100 000.'
        ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'If a financial adviser (FA) remuneration in commissions or other benefits are significant relative  to its total revenue, it is not considered independent. What constitutes ‘significant’?',
        options: [
            'A. More than 50%.', 'B. More than 20%.', 'C. More than 15%.', 'D. More than 10%'
        ]
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Which statement about a structured deposit is TRUE?',
        options: [
            'A. It is a safe investment, suitable for low-risk investors.', 'B. The risks and returns are similar to traditional fixed deposits.', 'C. It is not an insured deposit, and therefore does not come under the Policy Owners’  Protection Schemes Act (Cap.77B).', 'D. The client may get a partial refund of his principal sum if his investment is terminated  before maturity.'
        ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'What supervisory action/s will MAS take to assess financial institutions on their observation of  the Guidelines on Fair Dealing?',
        options: [
            'A. Regular checks on the supervisors of their representatives.', 'B. Review financial reports submitted by the financial institutions.', 'C. Assessing the number of complaints received over a 12-month period.', 'D. Customer surveys and mystery shopping exercises.'
        ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'A representative influenced a client’s answers to the risk profiling questions such that the client’s  risk profile is suitable for the investment product that the representative was trying to sell.  Which infraction of the non-sales key performance indicators is this?',
        options: [
            'A. KPI 1.', 'B. KPI 2.', 'C. KPI 1 & 2.', 'D. KPI 2 & 3.'
        ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'Tony has been a manager for 4 years. At the last 2 consecutive calendar quarters, he was given  an ‘Unsatisfactory’ grading and is not allowed to perform any managerial role. Which of the  following statements is TRUE?',
        options: [
            'A. Tony can stay with his current FA as a supervisor.', 'B. His FA must terminate his contract.', 'C. Tony can leave his current FA to join another FA as a supervisor.', 'D. Tony will be barred from performing any managerial or supervisory role for at least a year  from the date of the second grading.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'A customer wanted to purchase an investment product with high potential returns. She told the  representative that her primary objective is to preserve capital. She purchased a single premium  investment-linked policy which the representative recommended. A few months later, she  realised that the representative did not explain to her that she may lose a portion of or the entire  principal amount.  Which Fair Dealing Outcome has the representative breached?',
        options: [
            'A. Fair Dealing Outcome 4.', 'B. Fair Dealing Outcome 3.', 'C. Fair Dealing Outcome 2.', 'D. Fair Dealing Outcome 1.'
        ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'Investments offered by digital advisers include',
        options: [
            'A. OTC financial derivatives.', 'B. portfolios that comprise of all collective investment schemes (CIS).', 'C. spot forex trading contracts.', 'D futures contracts.'
        ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'ACMF Pass is an arrangement between a Singapore entity and a relevant entity approved under  Regulation 32CB for the provision of financial advisory service. ACMF stands for',
        options: [
            'A. Asian Capital Market Professional Mobility Framework.', 'B. Asian Countries Mobility Framework.', 'C. ASEAN Capital Market Professional Mobility Framework.', 'D. ASEAN Countries Mobility Framework.'
        ]
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Financial institutions should establish and implement written policies to manage conflicts of  interest effectively. Internal policies should address conflicts of interest arising from',
        options: [
            'A. Recruitment and selection of suitable individuals to be representatives.', 'B. Reporting lines and compensation of analysts.', 'C. Trading activities of customers.', 'D. Influence from connected parties within the financial institution.'
        ]
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'Under a Cross-Border Publication of Research Report Arrangement, the host entity making  available research reports, containing advice by a ACMF participant concerning any Specified  ASEAN capital markets products to investors in Singapore is the',
        options: [
            'A. Hosting Platform Operator.', 'B. Singapore Entity.', 'C. Recognised representative of the relevant entity.', 'D. Recognised ACMF member.'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'Digital advisers that go beyond portfolio rebalancing are required to hold a _____ licence.',
        options: [
            'A. Capital Markets Services (CMS)', 'B. Financial Advisers (FA)', 'C. Fund Manager', 'D. Investment Dealer'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'A collective investment scheme (CIS) is different from an investment-linked policy (ILP) in that',
        options: [
            'A. the investment risk in a CIS is higher.', 'B. investments in a CIS are more diversified.', 'C. a CIS has an appointed trustee.', 'D. the investor of a CIS bears 100% of the investment risk.'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'If participants of a CIS have to be compensated due to valuation errors, who would notify MAS  when the compensation is completed?',
        options: [
            'A. Participants.', 'B. Manager.', 'C. Counterparties.', 'D. Trustee.'
        ]
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'The manager can calculate the global exposure of a scheme based on the',
        options: [
            'A. Expenses Approach.', 'B. Liability Approach.', 'C. Replacement Ratio Approach.', 'D. Value at Risk Approach.'
        ]
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'A Variable Capital Company (VCC) Director',
        options: [
            'A. should be a substantial shareholder.', 'B. should avoid any situation where actual or potential conflicts of interest may arise.', 'C. may not conduct any transactions for a scheme.', 'D. can also be a VCC Custodian.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Back-testing outcomes can be classified into ____ zones.',
        options: [
            'A. 2', 'B. 3', 'C. 4', 'D. 5'
        ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Where more than 10% of the scheme’s NAV is sub-managed abroad, the manager should,  together with its related corporations, be managing at least ________ of discretionary funds in  Singapore.',
        options: [
            'A. S$100 million', 'B. S$300 million', 'C. S$500 million', 'D. S$550 million'
        ]
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'The unconditional guarantee that is provided by the guarantor to the trustee of a CIS in a written  agreement is',
        options: [
            'A. 100% of the capital invested by the participants, less initial sales charges or front-end   loads.', 'B. 100% of the capital invested by the participants.', 'C. 100% of the capital invested by the participants, less all fund management fees.', 'D. Not less than 90% of the capital invested by the participants.'
        ]
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'For a capital guaranteed fund, a financial institution is considered an eligible guarantor if it has  a minimum long-term rating of _______by Standard and Poor’s.',
        options: [
            'A. Aa', 'B. AA', 'C. AAA', 'D. AB'
        ]
    }
];

export const allQuestions_Set3: QuestionWithAnswer[] = rawQuestions_Set3.map(q => {
    const answerInfo = answerKeyPart1_Set3[q.id];

    if (!answerInfo) {
        // Fallback for missing answer key entry
        return {
            ...q,
            part: q.part as 'Part I' | 'Part II' | 'M9A Exam Mastery',
            chapter: 'Unknown',
            correctAnswer: q.options[0],
            explanation: "No explanation available."
        };
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${answerInfo.correct}.`));
    
    return {
        ...q,
        part: q.part as 'Part I' | 'Part II' | 'M9A Exam Mastery',
        chapter: answerInfo.chapter,
        correctAnswer: correctOption || q.options[0],
        explanation: answerInfo.explanation
    };
});


export const matchingQuestions_Set3: MatchingQuestion[] = [
  {
    id: 'FAA-N03',
    notice: 'FAA-N03',
    content: 'Disclosure | Requires disclosure documents to be kept up-to-date and reviewed **at least annually** (Chapter 3).',
    chapter: 'Disclosure'
  },
  {
    id: 'FAA-N05',
    notice: 'FAA-N05',
    content: 'Switching | Mandatory disclosure and supervisor review required for **Replacement of Life Policies** (Chapter 9).',
    chapter: 'Switching'
  },
  {
    id: 'FAA-N06',
    notice: 'FAA-N06',
    content: 'Financial Integrity | **AML/CFT** rules. Requires CDD and transaction records to be retained for **5 years** following termination/completion (Chapter 5).',
    chapter: 'Financial Integrity'
  },
  {
    id: 'FAA-N10',
    notice: 'FAA-N10',
    content: 'Exempt Persons | Prohibits exempt persons (e.g., advising ≤ **30** AIs) from representing themselves as licensed (Chapter 7).',
    chapter: 'Exempt Persons'
  },
  {
    id: 'FAA-N11',
    notice: 'FAA-N11',
    content: 'High-Risk Products | Rules prohibiting the use of the term "**deposit**" for **Dual Currency Investments (DCI)** (Chapter 9).',
    chapter: 'High-Risk Products'
  },
  {
    id: 'FAA-N12',
    notice: 'FAA-N12',
    content: 'Provisional Reps | Sets the temporary period for a provisional representative appointment (**up to 3 months**) (Chapter 7).',
    chapter: 'Provisional Reps'
  },
  {
    id: 'FAA-N13',
    notice: 'FAA-N13',
    content: "Fit & Proper / Competency | Sets the minimum academic standard (**3 'O' Levels**) and the criteria for honesty, integrity, and financial soundness (Chapter 3).",
    chapter: 'Fit & Proper / Competency'
  },
  {
    id: 'FAA-N14',
    notice: 'FAA-N14',
    content: 'Misconduct | Sets the deadline for reporting misconduct to MAS (**14 days**) and requires submitting a copy of the **Police Report** for fraud (Chapter 4).',
    chapter: 'Misconduct'
  },
  {
    id: 'FAA-N16',
    notice: 'FAA-N16',
    content: 'Suitability | The **CKA/CAR** rule. Sets the transaction threshold (at least **6 times in 3 years**) and work experience rules for complex products (Chapter 3).',
    chapter: 'Suitability'
  },
  {
    id: 'FAA-N20',
    notice: 'FAA-N20',
    content: 'Remuneration | The **Balanced Scorecard (BSC)** rule. Links **60% (or 100%)** of variable income to non-sales KPIs. Sets the recovery period (**2 calendar quarters**) (Chapter 4).',
    chapter: 'Remuneration'
  },
  {
    id: 'FAA-N26',
    notice: 'FAA-N26',
    content: 'CPD | Sets the annual training requirement (**6 hours Core CPD** + Supplementary hours) and the exam validity period (**3 years**) (Chapter 4).',
    chapter: 'CPD'
  }
];

    