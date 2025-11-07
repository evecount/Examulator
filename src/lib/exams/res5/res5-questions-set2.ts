
import type { QuestionWithAnswer } from '../../types';

const answerKeyPart1_Set2: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: "D", explanation: "Customers' interest is a core principle of the FAA.", chapter: "FAA & Regulations" },
    2: { correct: "B", explanation: "The SFA is a separate act that governs the broader securities and futures markets.", chapter: "FAA & Regulations" },
    3: { correct: "D", explanation: "The fit and proper criteria apply to key personnel with influence over the FA's operations, not all employees.", chapter: "Licensing & Representatives" },
    4: { correct: "A", explanation: "The limit for an exempt FA is 30 qualified/accredited investors.", chapter: "Licensing & Representatives" },
    5: { correct: "C", explanation: "DPI disclosure must warn clients that non-guaranteed benefits are not certain.", chapter: "Market Conduct" },
    6: { correct: "D", explanation: "Client insurance premiums must be held in a separate bank account.", chapter: "FAA & Regulations" },
    7: { correct: "A", explanation: "FAA-N16 requirements do not apply to simple life policies sold as ancillary products.", chapter: "Needs Analysis & Recommendations" },
    8: { correct: "D", explanation: "All three documents (Product Summary, Policy Illustration, PHS) are required for life policies.", chapter: "Needs Analysis & Recommendations" },
    9: { correct: "C", explanation: "Switching involves disposing of one investment to increase interest in another.", chapter: "Market Conduct" },
    10: { correct: "B", explanation: "The client is responsible for the accuracy of information provided, which forms the basis of advice.", chapter: "Conduct & Ethics" },
    11: { correct: "A", explanation: "Futures are complex derivatives requiring a CAR or CKA for unadvised sales.", chapter: "Needs Analysis & Recommendations" },
    12: { correct: "D", explanation: "An introducer must have a written agreement with the insurer they are introducing for.", chapter: "Licensing & Representatives" },
    13: { correct: "B", explanation: "The minimum age for an appointed representative is 21 years old.", chapter: "Licensing & Representatives" },
    14: { correct: "B", explanation: "Failure to meet CPD hours is an internal competency issue, not typically reportable as misconduct unless it leads to other breaches.", chapter: "Conduct & Ethics" },
    15: { correct: "B", explanation: "Misconduct must be reported to MAS within 14 days of discovery (FAA-N14).", chapter: "Conduct & Ethics" },
    16: { correct: "C", explanation: "The cancellation period notice for unlisted debentures does not apply to excluded FAs.", chapter: "Market Conduct" },
    17: { correct: "D", explanation: "A high-ranking political figure is classified as a Politically Exposed Person (PEP) for AML/CFT purposes.", chapter: "Conduct & Ethics" },
    18: { correct: "A", explanation: "For online direct channel sales, a fact sheet is provided instead of a full needs analysis.", chapter: "Needs Analysis & Recommendations" },
    19: { correct: "C", explanation: "A beneficial owner is the person who ultimately owns or controls the customer entity.", chapter: "Conduct & Ethics" },
    20: { correct: "B", explanation: "AML/CFT regulations require retaining CDD records for at least 5 years after termination.", chapter: "Conduct & Ethics" },
    21: { correct: "C", explanation: "Capital market products (like securities and funds) are regulated under the FAA.", chapter: "FAA & Regulations" },
    22: { correct: "A", explanation: "MAS requires financial advisers who advise on DPI-comparable products to make DPIs available, but not necessarily online.", chapter: "Market Conduct" },
    23: { correct: "D", explanation: "The revised CIS code introduced the concept of weighted portfolio maturities for money market funds.", chapter: "CIS & ILPs" },
    24: { correct: "A", explanation: "The stringent rules and warnings for dual currency investments apply to retail investors.", chapter: "Market Conduct" },
    25: { correct: "B", explanation: "The audit certificate for a terminated ILP sub-fund must be completed within 6 months.", chapter: "CIS & ILPs" },
    26: { correct: "B", explanation: "An undischarged bankrupt is not eligible to participate in the CPFIS.", chapter: "CPF & Schemes" },
    27: { correct: "C", explanation: "The minimum paid-up capital for an FA advising on futures contracts is S$300,000.", chapter: "Licensing & Representatives" },
    28: { correct: "B", explanation: "A prohibition order is a severe regulatory action that directly impacts an individual's fitness and propriety.", chapter: "Licensing & Representatives" },
    29: { correct: "C", explanation: "Marital status is personal information not typically required for probity checks.", chapter: "Licensing & Representatives" },
    30: { correct: "B", explanation: "MAS uses a principle-based approach to determine independence, focusing on whether remuneration structures create conflicts of interest.", chapter: "Conduct & Ethics" },
    31: { correct: "D", explanation: "The key risk of a structured deposit is the potential loss of principal if not held to maturity.", chapter: "Market Conduct" },
    32: { correct: "C", explanation: "A front-end procedure would involve the client declaring in writing that they have been advised on the switch.", chapter: "Market Conduct" },
    33: { correct: "C", explanation: "If a client refuses to provide information, the FA should proceed but document the client's decision and waiver of advice.", chapter: "Needs Analysis & Recommendations" },
    34: { correct: "D", explanation: "An FA is not required to disclose the specific remuneration package of its representatives.", chapter: "Needs Analysis & Recommendations" },
    35: { correct: "C", explanation: "The Board of Directors and Senior Management are ultimately responsible for establishing a culture of fair dealing.", chapter: "Conduct & Ethics" },
    36: { correct: "B", explanation: "MAS uses mystery shopping and customer surveys to assess the on-the-ground application of fair dealing principles.", chapter: "Supervision" },
    37: { correct: "A", explanation: "T+4 is the settlement period for liquid bond and money market ILP sub-funds.", chapter: "CIS & ILPs" },
    38: { correct: "A", explanation: "Participants must be notified of significant changes to a CIS at least one month in advance.", chapter: "CIS & ILPs" },
    39: { correct: "D", explanation: "T+7 is the settlement period for more complex fund-of-funds structures.", chapter: "CIS & ILPs" },
    40: { correct: "D", explanation: "Both employers and their employees are required to make mandatory CPF contributions.", chapter: "CPF & Schemes" },
    41: { correct: "D", explanation: "A provisional representative must have at least 12 months of comparable experience in an overseas jurisdiction.", chapter: "Licensing & Representatives" },
    42: { correct: "A", explanation: "For members below 55, the largest portion of their CPF contribution goes to the Ordinary Account.", chapter: "CPF & Schemes" },
    43: { correct: "B", explanation: "CPF Life is an annuity scheme designed to meet retirement income needs.", chapter: "CPF & Schemes" },
    44: { correct: "C", explanation: "The ISA unit must conduct three rounds of post-transaction checks per representative per quarter.", chapter: "Supervision" },
    45: { correct: "C", explanation: "Deposit-taking products are considered low-risk and are regulated under the Banking Act, not the FAA.", chapter: "FAA & Regulations" },
    46: { correct: "C", explanation: "If a prohibition order is in effect, MAS can refuse a licence application without a hearing.", chapter: "Licensing & Representatives" },
    47: { correct: "B", explanation: "CPF LIFE provides a monthly payout, not an annual one.", chapter: "CPF & Schemes" },
    48: { correct: "C", explanation: "Excluded FAs (like lawyers or accountants providing incidental advice) cannot call themselves life insurance brokers.", chapter: "Licensing & Representatives" },
    49: { correct: "B", explanation: "If there is no trading on the preceding day, the value is based on the last transacted/bid price within the preceding 30 days.", chapter: "Market Conduct" },
    50: { correct: "B", explanation: "The FAA prohibits negotiating with unlicensed insurers to protect consumers.", chapter: "FAA & Regulations" },
    51: { correct: "D", explanation: "CPF is a comprehensive social security system covering retirement, healthcare, and housing.", chapter: "CPF & Schemes" },
    52: { correct: "A", explanation: "The penalty for an officer failing to secure compliance is a fine up to S$100,000 or imprisonment up to 2 years, or both.", chapter: "FAA & Regulations" },
    53: { correct: "C", explanation: "Marital status is part of a client's personal circumstances but not a required data point for needs analysis itself, unlike risk tolerance or portfolio.", chapter: "Needs Analysis & Recommendations" },
    54: { correct: "D", explanation: "An AML/CFT compliance officer must be appointed at the management level to have sufficient authority.", chapter: "Conduct & Ethics" },
    55: { correct: "C", explanation: "An introducer must not be doing it as their full-time occupation.", chapter: "Licensing & Representatives" },
    56: { correct: "D", explanation: "An exclusive contract with one insurer prevents the FA from acting independently.", chapter: "Conduct & Ethics" },
    57: { correct: "D", explanation: "A risk warning statement is required for overseas-listed investment products.", chapter: "Market Conduct" },
    58: { correct: "C", explanation: "The STRO is part of the Commercial Affairs Department (CAD) of the Singapore Police Force.", chapter: "Conduct & Ethics" },
    59: { correct: "D", explanation: "Research policies must address all potential conflicts, including reporting lines, personal trading, and business relationships.", chapter: "Conduct & Ethics" },
    60: { correct: "D", explanation: "Switching is defined as reducing interest in one product to increase it in another.", chapter: "Market Conduct" },
    61: { correct: "C", explanation: "For a CIS, rights are enforced through the nominee company that holds the units.", chapter: "CIS & ILPs" },
    62: { correct: "B", explanation: "MAS Notice 117 on health insurance competency is issued under the Insurance Act.", chapter: "FAA & Regulations" },
    63: { correct: "B", explanation: "Exam passes like RES5 are valid for 3 years (FAA-N26).", chapter: "Licensing & Representatives" },
    64: { correct: "A", explanation: "Under the FAA, a 'person' licensed as a financial adviser must be a corporation.", chapter: "FAA & Regulations" },
    65: { correct: "D", explanation: "An approved trustee is an example of an excluded financial adviser.", chapter: "Licensing & Representatives" },
    66: { correct: "A", explanation: "FA licences are now perpetual and no longer require renewal, subject to ongoing compliance.", chapter: "Licensing & Representatives" },
    67: { correct: "D", explanation: "The base currency is the one in which the initial investment is made.", chapter: "Market Conduct" },
    68: { correct: "D", explanation: "Ceasing the relevant service, licence revocation, or death will cause a representative's appointment to cease.", chapter: "Licensing & Representatives" },
    69: { correct: "C", explanation: "An introducer must have their details entered into the FA's register.", chapter: "Licensing & Representatives" },
    70: { correct: "A", explanation: "Conflicts of interest must be disclosed before establishing a client relationship.", chapter: "Conduct & Ethics" },
    71: { correct: "B", explanation: "The fine for making a false statement in a notification to MAS is S$50,000.", chapter: "FAA & Regulations" },
    72: { correct: "A", explanation: "Section 36 of the FAA requires a 'reasonable basis' for all recommendations.", chapter: "Needs Analysis & Recommendations" },
    73: { correct: "C", explanation: "A CKA is valid for 1 year from the date of assessment.", chapter: "Needs Analysis & Recommendations" },
    74: { correct: "B", explanation: "The financial institution has the right to repay in either the base or alternate currency, not just the base.", chapter: "Market Conduct" },
    75: { correct: "B", explanation: "An exempt person can advise on life policies and unit trusts but not more complex products like forex.", chapter: "Licensing & Representatives" },
    76: { correct: "C", explanation: "Simple failure to meet CPD hours is not a reportable misconduct event itself.", chapter: "Conduct & Ethics" },
    77: { correct: "D", explanation: "The Code on CIS is issued under the Securities and Futures Act (SFA).", chapter: "CIS & ILPs" },
    78: { correct: "B", explanation: "Business transaction records must be kept for a minimum of 5 years.", chapter: "FAA & Regulations" },
    79: { correct: "B", explanation: "A police report is specifically required for acts involving suspected fraud.", chapter: "Conduct & Ethics" },
    80: { correct: "C", explanation: "The FAR are subsidiary legislation, which are regulations made under the authority of a primary Act (the FAA).", chapter: "FAA & Regulations" },
    81: { correct: "A", explanation: "Fraud, misrepresentation, or dishonesty is a failure of the 'Honesty, integrity and reputation' criterion.", chapter: "Licensing & Representatives" },
    82: { correct: "D", explanation: "All licensed FAs must have Professional Indemnity (PI) insurance.", chapter: "Licensing & Representatives" },
    83: { correct: "B", explanation: "Customers from countries with inadequate AML/CFT measures are considered higher risk.", chapter: "Conduct & Ethics" },
    84: { correct: "D", explanation: "Self-declarations on fitness and propriety must be obtained annually.", chapter: "Licensing & Representatives" },
    85: { correct: "B", explanation: "If there is no misconduct to report, a 'nil' return must be submitted within 14 days of the year-end.", chapter: "Conduct & Ethics" },
    86: { correct: "A", explanation: "The ISA unit must be independent; the head of finance fits this requirement, while supervisors do not.", chapter: "Supervision" },
    87: { correct: "B", explanation: "Listening to feedback is crucial for improving services and meeting fair dealing outcomes.", chapter: "Conduct & Ethics" },
    88: { correct: "B", explanation: "The BSC framework has two types of infractions: Category 1 (severe) and Category 2 (less severe).", chapter: "Supervision" },
    89: { correct: "D", explanation: "The stringent guidelines on structured deposits apply to advice given to retail investors.", chapter: "Market Conduct" },
    90: { correct: "B", explanation: "A manager must notify participants of significant changes at least 1 month in advance.", chapter: "CIS & ILPs" },
    91: { correct: "C", explanation: "The CPF Retirement Account has a floor interest rate of 4% per annum.", chapter: "CPF & Schemes" },
    92: { correct: "A", explanation: "An infraction that impinges on the fitness and propriety of a representative is a Category 1 infraction.", chapter: "Supervision" },
    93: { correct: "C", explanation: "Performance fees for CIS must be based on a high water mark arrangement.", chapter: "CIS & ILPs" },
    94: { correct: "D", explanation: "Management fees are hard-dollar costs, not soft-dollar benefits like research or travel.", chapter: "CIS & ILPs" },
    95: { correct: "B", explanation: "The PHS must use a font size of at least 10-points Times New Roman.", chapter: "Needs Analysis & Recommendations" },
    96: "C",
    97: "B",
    98: "D",
    99: "A",
    100: "D",
    101: "B",
    102: "D",
    103: "A",
    104: "C",
    105: "B",
    106: "D",
    107: "D",
    108: "D",
    109: "D",
110: { correct: "B", explanation: "The second method of audit (Type 2 Report) covers the operating effectiveness of controls over a specified period.", chapter: "CIS & ILPs" },
111: { correct: "C", explanation: "The unique position to ask for sensitive financial information from a stranger.", chapter: "Ethics & Professionalism" },
    112: { correct: "D", explanation: "clients, company, and relevant stakeholders.", chapter: "Ethics & Professionalism" },
    113: { correct: "D", explanation: "Allowing the professional's interest to prevail whenever there is a conflict of interest.", chapter: "Ethics & Professionalism" },
    114: { correct: "A", explanation: "act for only 1 principal.", chapter: "FAA & Regulations" },
    115: { correct: "D", explanation: "principle of objectivity", chapter: "Ethics & Professionalism" },
    116: { correct: "B", explanation: "Selling products that earn the highest commission.", chapter: "Ethics & Professionalism" },
    117: { correct: "A", explanation: "Biased advice.", chapter: "Ethics & Professionalism" },
    118: { correct: "A", explanation: "Involuntary cross selling.", chapter: "Ethics & Professionalism" },
    119: { correct: "C", explanation: "the switch to the term insurance has no real benefits.", chapter: "Market Conduct" },
    120: { correct: "C", explanation: "Review client's estate planning needs.", chapter: "Needs Analysis & Recommendations" },
    121: { correct: "D", explanation: "Having a sustainable profitable business to reward its shareholders, contribute to the community at large and care for the sustainability of the environment.", chapter: "Ethics & Professionalism" },
    122: { correct: "A", explanation: "The client.", chapter: "Insurance Concepts" },
    123: { correct: "B", explanation: "Failure to disclose remuneration and bonus.", chapter: "Ethics & Professionalism" },
    124: { correct: "D", explanation: "There was a representation of fact made by the representative to Owen before the purchase of the universal life insurance.", chapter: "Conduct & Ethics" },
    125: { correct: "A", explanation: "Providing gifts of significant value.", chapter: "Ethics & Professionalism" },
    126: { correct: "B", explanation: "Using an unpleasant tone of voice.", chapter: "Conduct & Ethics" },
    127: { correct: "D", explanation: "Summarise the actions that you and the client have agreed to adopt and send a written acknowledgement following that.", chapter: "Conduct & Ethics" },
    128: { correct: "B", explanation: "Proceed with the appointment but inform her company of the situation.", chapter: "Needs Analysis & Recommendations" },
    129: { correct: "B", explanation: "Customer Knowledge Assessment.", chapter: "Needs Analysis & Recommendations" },
    130: { correct: "A", explanation: "Source of wealth.", chapter: "Needs Analysis & Recommendations" },
    131: { correct: "D", explanation: "Total income less off expenditures.", chapter: "Financial Planning" },
    132: { correct: "D", explanation: "Investment Assets.", chapter: "Financial Planning" },
    133: { correct: "B", explanation: "Total Assets - Total Liabilities", chapter: "Financial Planning" },
    134: { correct: "A", explanation: "Income less than expenditure.", chapter: "Financial Planning" },
    135: { correct: "D", explanation: "Selling the property away and staying with children.", chapter: "Financial Planning" },
    136: { correct: "A", explanation: "10%", chapter: "Financial Planning" },
    137: { correct: "C", explanation: "Inflation erodes the purchasing power of money over time.", chapter: "Financial Planning" },
    138: { correct: "B", explanation: "It is activated when a person loses mental capacity.", chapter: "Financial Planning" },
    139: { correct: "D", explanation: "investment-linked insurance plans.", chapter: "Needs Analysis & Recommendations" },
    140: { correct: "B", explanation: "New product launches.", chapter: "Needs Analysis & Recommendations" },
    141: { correct: "D", explanation: "Singapore Savings Bond.", chapter: "Financial Planning" },
    142: { correct: "A", explanation: "4x annual income.", chapter: "Financial Planning" },
    143: { correct: "B", explanation: "Reputation.", chapter: "Ethics & Professionalism" },
    144: { correct: "B", explanation: "Comply with the spirit and letter of the law.", chapter: "Ethics & Professionalism" },
    145: { correct: "A", explanation: "Explain who bears the risk.", chapter: "Conduct & Ethics" },
    146: { correct: "A", explanation: "Fraud.", chapter: "Conduct & Ethics" },
    147: { correct: "A", explanation: "CPF Nomination.", chapter: "Financial Planning" },
    148: { correct: "A", explanation: "3 to 6 months' worth of expenses.", chapter: "Financial Planning" },
    149: { correct: "C", explanation: "Not being thorough and painstaking in your approach to work.", chapter: "Ethics & Professionalism" },
    150: { correct: "B", explanation: "It is based on a set of principles.", chapter: "Ethics & Professionalism" }
};

const rawQuestions_Set2: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    // Part 1
    {
        id: 1,
        part: 'Part I',
        questionText: '“The provision of financial advice must be conducted in a fair, professional and ethical manner. One practical application of this principle is that financial advisers are required to have a reasonable basis for their recommendations.” This statement is in accordance with the principle of __________ under the Financial Advisers Act.',
        options: [ 'A. consistency', 'B. independence', 'C. accountability', 'D. customers’ interest' ]
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'The Financial Advisers Act (FAA) consolidates the previous regulatory regimes governing the provision of financial advisory services in investment products which were contained in different Acts. Which of the following is NOT consolidated into the FAA?',
        options: [ 'A. Futures Trading Act.', 'B. Securites and Futures Act.', 'C. Securities Industry Act.', 'D. Insurance Intermediaries Act.' ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'One of the factors in assessing an application for a financial adviser’s licence is “fitness and propriety”. Which one of the following groups of people is NOT required to satisfy the fit and proper criteria?',
        options: [ 'A. Chief Executive Officer', 'B. Directors of the company', 'C. Financial Adviser Representatives', 'D. All employees of the company' ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'In the case of an exempt fund manager who is also an exempt financial adviser, the total number of qualified investors and accredited investors served should not exceed ______ in total.',
        options: [ 'A. 30', 'B. 60', 'C. 90', 'D. 120' ]
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'Under the Notice on the Distribution of Direct Purchase Insurance Products [“DPI”], before the client completes his application, the financial adviser requires the representative to alert the client in a clear, simple and concise manner that:',
        options: [ 'A. the DPI is a savings account.', 'B. there is a 7-day free-look period.', 'C. some benefits of the DPI are not guaranteed.', 'D. the client may get back the premiums paid if the client surrenders the policy early.' ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'Under the Financial Advisers Act, every licensed financial adviser which receives any insurance moneys shall establish and maintain a separate account with a _____________ for its life insurance broking premiums.',
        options: [ 'A. reinsurer', 'B. finance company', 'C. trust company', 'D. bank' ]
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'Notice No: FAA-N16 does NOT apply to any recommendation made with respect to simple _____ policies sold as an ancillary product to loans with a simple payment basis for the insurance cover.',
        options: [ 'A. life', 'B. motor', 'C. health', 'D. travel' ]
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'In making a recommendation on a life policy, a financial adviser need to provide his client with a copy of the:',
        options: [ 'A. Product Summary', 'B. Policy Illustration', 'C. Product Highlights Sheet', 'D. All of the above' ]
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'A financial adviser which makes a recommendation to a client to switch from one designated investment product to another designated investment product shall comply with the requirements as set out in MAS Notice No: FAA-N16. Which of the following statements best describes switching?',
        options: [ 'A. Selling an investment because the investment objective is met', 'B. Changing from one financial adviser representative to another', 'C. Disposing of interest in a particular investment product to increase interest in another investment product.', 'D. Achieving the projected investment return' ]
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'In making a recommendation for a life insurance policy, who is responsible for the accuracy and completeness of the information given to the life insurer issuing the life policy?',
        options: [ 'A. Insurer', 'B. Client', 'C. Representative', 'D. Financial Adviser' ]
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'Since 28 July 2011, MAS has introduced new requirements for every intermediary to formally assess a retail customer\'s investment knowledge and experience before selling certain investment products to the customer. Which one of the following investments is a Customer Account Review required?',
        options: [ 'A. Futures', 'B. Shares', 'C. Derivatives issued by a corporation in respect of its own shares', 'D. Units in a business trust' ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'Under Notice No: FAA-N02, an introducer who does introducing activities can:',
        options: [ 'A. only be an individual', 'B. only be a corporation', 'C. enter into a written agreement with the financial adviser representative', 'D. enter into a written agreement with the insurer' ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'For the appointment of an appointed representative of a financial adviser in Singapore, which one of the following entry requirements is CORRECT?',
        options: [ 'A. Be at least 18 years old.', 'B. Be at least 21 years old.', 'C. Be a tax resident for 1 year.', 'D. Be a tax resident for 3 years.' ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'Under MAS Notice FAA-N14 (on Reporting of Misconduct of Representatives by Financial Advisers), which type of misconduct committed by a Financial Adviser’s Representative need NOT be reported to the Monetary Authority of Singapore?',
        options: [ 'A. Failure to satisfy the “Guidelines on Fit and Proper criteria”', 'B. Failure to meet continuing education requirements', 'C. When the Financial Adviser’s Representative become an undischarged bankrupt', 'D. A serious breach of the financial adviser’s internal policy or code of conduct' ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'Under MAS Notice No: FAA-N14 (on Reporting of Misconduct of Representatives by Financial Advisers), the financial adviser shall submit to the MAS the relevant information not later than ____ days upon discovery of the misconduct.',
        options: [ 'A. 7', 'B. 14', 'C. 21', 'D. 30' ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'The MAS Notice No: FAA-N15 (the Notice) on the cancellation period for unlisted debentures applies to specified persons when they sell, whether directly or indirectly, an unlisted debenture to a client. The Notice shall NOT apply to:',
        options: [ 'A. exempt financial advisers', 'B. licensed financial advisers', 'C. excluded financial advisers', 'D. holders of a financial adviser’s licence' ]
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'Oliver is the current Secretary-General for one of the two main political parties and a Prime Minister in a country . Under Notice No: FAA-N06 in regard to prevention of money laundering and countering terrorism financing, Oliver is a Politically ________ Person.',
        options: [ 'A. Experienced', 'B. Exceptional', 'C. Extraordinary', 'D. Exposed' ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'Under MAS Notice No: FAA-N16 on Recommendations on Investment Products, for the purchase of a life policy via the online direct channel, the financial adviser is NOT required to provide the client with a copy of:',
        options: [ 'A. fact sheet.', 'B. policy illustration.', 'C. product summary.', 'D. product highlights sheet.' ]
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'For the purposes of Notice No.: FAA-N06, a beneficial owner is defined as ________.',
        options: [ 'A. a person who is the owner of the master policy', 'B. a person who benefits from the transaction', 'C. a person who ultimately owns or controls a customer', 'D. a person whose name an account is opened or intended to be open under' ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'Under MAS Notice No: FAA-N06 on the prevention of money laundering and countering the financing of terrorism, a financial adviser shall retain all relevant documentation for a period of at least ________ years following the termination of business relation for customer identification information.',
        options: [ 'A. 3', 'B. 5', 'C. 7', 'D. 9' ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'Which of the following is regulated under the Financial Advisers Act?',
        options: [ 'A. General insurance policies.', 'B. Bank deposits.', 'C. Capital market products.', 'D. Loans and mortgages.' ]
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'Which one of the following statements about the offer of equivalent Direct Purchase Insurance products (DPI) is FALSE?',
        options: [ 'A. MAS has required all financial advisers to offer DPIs online.', 'B. If an equivalent DPI from a life insurer is currently available, the financial adviser should also make available that DPI on its online direct channel.', 'C. Where a financial adviser has an online platform to distribute life policies, it should also offer the equivalent DPI online to its clients.', 'D. All of the above.' ]
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'Which one of the following is a key change under the revised Code on Collective Investment Schemes to strengthen core investment requirements for the schemes?',
        options: [ 'A. Standardising the methods used to calculate any performance fees imposed.', 'B. Introduce a list of permissible investments for funds', 'C. Introduce principles on the naming of funds (schemes)', 'D. Introduce the concept of weighted portfolio maturities for money market funds' ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'Notice on dual currency investments applies to advice given to _________.',
        options: [ 'A. retail investors', 'B. accredited investors', 'C. expert investors', 'D. institutional investors' ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'For ILP sub-funds that have been terminated, the insurer shall ensure that the audit certificate is completed within ____ months after the termination.',
        options: [ 'A. 3', 'B. 6', 'C. 9', 'D. 12' ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'Which of the following is NOT a criteria to participate in the CPFIS?',
        options: [ 'A. Must be at least 18 years old', 'B. Must be an undischarged bankrupt', 'C. Has more than S$20,000 in Ordinary Account', 'D. Has more than S$40,000 in Special Account' ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'The minimum paid-up capital for a financial adviser to carry out financial advisory services concerning futures contracts is:',
        options: [ 'A. S$100,000', 'B. S$150,000', 'C. S$300,000', 'D. S$500,000' ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'Which of the following is an example of NOT meeting the requirements of honesty, integrity and reputation in the fit and proper test?',
        options: [ 'A. Being a non-university graduate', 'B. Issued with a prohibition order', 'C. Fined for a traffic offense', 'D. Having less than 3 years of working experience' ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'A financial adviser carrying out due diligence checks on the fitness and propriety of its representatives is NOT required to conduct probity checks on their:',
        options: [ 'A. identity', 'B. financial status', 'C. marital status', 'D. past employment records' ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'The Monetary Authority of Singapore adopts a ___________ approach in determining whether a financial adviser can use the term “independent”.',
        options: [ 'A. rule-based', 'B. principle-based', 'C. descriptive-based', 'D. prescriptive-based' ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'When making recommendations on structured deposits, a financial adviser is required to convey a warning message to a customer. Which one of the following message is CORRECT? A structured deposit:',
        options: [ 'A. is an insured deposit', 'B. has a fixed rate of return', 'C. is like a traditional deposit', 'D. has a potential loss of the principal sum invested, if not held to maturity.' ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'Which one of the following is a front-end procedure to facilitate the monitoring of switching of designated investment products under the Financial Advisers Act?',
        options: [ 'A. Tracking the volume of switching transactions', 'B. Identifying any unusual trends in switching transactions', 'C. Declaring in writing that the client has been advised of the switching transactions', 'D. Implementing procedures to ensure that each switching transaction is reviewed for appropriateness' ]
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Where the client does not wish to provide any information requested by the financial adviser for needs analysis, the financial adviser should:',
        options: [ 'A. report to MAS', 'B. stop the transaction', 'C. proceed with the client\'s request and document the decision of the client', 'D. file an STR' ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'Section 34(1) of the FAA provides that a licensed financial adviser shall disclose, to every client and prospective client, all material information relating to any designated investment product that the licensed financial adviser recommends to that person, EXCEPT:',
        options: [ 'A. the benefits of the designated investment product', 'B. the risks that may arise from the designated investment product', 'C. the premiums, costs, expenses, fees or other charges that may be imposed in respect of the designated investment product', 'D. the remuneration package of its representatives' ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'Who is responsible for delivering fair dealing outcomes to customers?',
        options: [ 'A. Financial Adviser’s Representative', 'B. Chief Executive Officer', 'C. Board of Directors', 'D. Claims Officer' ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'The Monetary Authority of Singapore (MAS) assesses whether financial institutions promote fair dealing practices to be fit and proper to conduct regulated activities. Which one of the following is a method of assessment used by the MAS?',
        options: [ 'A. Conducting client call backs', 'B. Conducting mystery shopping', 'C. Conducting surveys with Financial Adviser’s Representatives', 'D. Preparing compliance reports' ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'For bond and money market ILP sub-funds, the insurer should pay out the redemption proceeds to the participants within ________ business days.',
        options: [ 'A. T + 4', 'B. T + 5', 'C. T + 6', 'D. T + 7' ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'Under the revised Code on Collective Investment Schemes, the manager is expected to notify the Monetary Authority of Singapore and existing participants of a scheme NOT later than ________ month(s) before any significant change is to take effect.',
        options: [ 'A. one', 'B. two', 'C. three', 'D. four' ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'For ILP sub-funds which invest all or significantly all of the assets in another collective investment scheme, the insurer should pay out the redemption proceeds to the participants within ________ business days.',
        options: [ 'A. T + 4', 'B. T + 5', 'C. T + 6', 'D. T + 7' ]
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Who are required to contribute to CPF?',
        options: [ 'A. Employers only', 'B. Employees only', 'C. Foreigners on Employment Pass', 'D. Both employers and employees' ]
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'In addition to education and work experience-related admission criteria, a provisional representative must be currently or previously licensed, authorised or otherwise regulated for at least ___________ in relation to a comparable type of financial advisory service in an overseas jurisdiction.',
        options: [ 'A. 1 month', 'B. 3 months', 'C. 6 months', 'D. 12 months' ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'Which one of the CPF account has the greatest monthly CPF contribution for a customer below 55 years old?',
        options: [ 'A. Ordinary Account', 'B. Special Account', 'C. Medisave Account', 'D. Retirement Account' ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'CPF Life helps a person in his:',
        options: [ 'A. accumulation needs', 'B. retirement needs', 'C. protection needs', 'D. investment needs' ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'Under Notice No FAA-N20, how many rounds of post-transaction checks should the Independent Sales Audit (ISA) Unit carry out for each representative for every calendar quarter?',
        options: [ 'A. One.', 'B. Two.', 'C. Three.', 'D. Five.' ]
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'Deposit taking products offered by banks are excluded under the FAA because they:',
        options: [ 'A. are consumption-based', 'B. do not have any investment element', 'C. are at the low end of the risk spectrum', 'D. relate more to liability management' ]
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'Which of the following are grounds for MAS to refuse to grant Financial Adviser’s Licence without opportunity to be heard?',
        options: [ 'A. Unable to meet the minimum financial requirements', 'B. Does not have in force a Professional Indemnity Insurance policy', 'C. A prohibition order under Section 68 of the FAA has been made by the MAS', 'D. All of the above' ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Which one of the following statements is WRONG about CPF Life?',
        options: [ 'A. The payouts can start anytime from the Payout Eligibility Age to age 70', 'B. It provides CPF members with an annual payout for as long as they live', 'C. The payouts are protected from creditors', 'D. None of the above' ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Which one of the following persons is NOT allowed to use the term “Life Insurance Broker” indicating that it carries on business as a life insurance broker in the name, description or title under which it carries on business in Singapore?',
        options: [ 'A. Exempt financial adviser', 'B. Licensed financial adviser', 'C. Excluded financial adviser', 'D. Persons approved by the Monetary Authority of Singapore' ]
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'In relation to assets which are specified products listed for quotation on an approved exchange, if there was no trading in the specified products on the immediately preceding business day, the market value will be the lower of the last transacted price and last bid price of the specified products in the immediately ____________________.',
        options: [ 'A. preceding 15 days', 'B. preceding 30 days', 'C. preceding 45 days', 'D. preceding 60 days' ]
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'The Financial Advisers Act prohibits the negotiation and placement of risk with _______, except where specifically permitted by the MAS.',
        options: [ 'A. unregistered insurers', 'B. unlicensed insurers', 'C. life insurers', 'D. overseas insurers' ]
    },
    {
        id: 51,
        part: 'Part I',
        questionText: 'The CPF is a social security savings system providing __________.',
        options: [ 'A. retirement needs', 'B. healthcare needs', 'C. housing needs', 'D. all of the above' ]
    },
    {
        id: 52,
        part: 'Part I',
        questionText: 'Section 112(1) of the FAA stipulates that any officer of a licensed financial adviser who fails to take all reasonable steps to secure compliance with any provision of the FAA shall be guilty of an offence and shall be liable on conviction to a fine not exceeding ______ or an imprisonment for a term not exceeding two years or both.',
        options: [ 'A. S$100,000', 'B. S$150,000', 'C. S$300,000', 'D. S$500,000' ]
    },
    {
        id: 53,
        part: 'Part I',
        questionText: 'In order for a financial adviser to have reasonable basis for any recommendation made, the financial adviser shall take reasonable steps to collect and document the following information from the client, EXCEPT the:',
        options: [ 'A. risk tolerance of the client', 'B. employment status of the client', 'C. marital status of the client', 'D. current investment portfolio of the client' ]
    },
    {
        id: 54,
        part: 'Part I',
        questionText: 'Under MAS Notice No: FAA-N06, a financial adviser shall develop appropriate compliance management arrangements, including at least, the appointment of an AML/CFT compliance officer at the ___________ level.',
        options: [ 'A. officer', 'B. director', 'C. executive', 'D. management' ]
    },
    {
        id: 55,
        part: 'Part I',
        questionText: 'Who is allowed to act as an introducer for a financial adviser?',
        options: [ 'A. A corporation doing introducing as its full time activity.', 'B. An individual doing introducing as his full time occupation.', 'C. An individual not doing introducing as his full time occupation.', 'D. All of the above' ]
    },
    {
        id: 56,
        part: 'Part I',
        questionText: 'Under which circumstances will MAS restrict a financial adviser from using the term “independent” in their business name?',
        options: [ 'A. Attending a new product launch', 'B. Accepting the invitation to a fund talk', 'C. Receiving commission from a product provider', 'D. Entering into a contract with a life insurance company to only distribute their products' ]
    },
    {
        id: 57,
        part: 'Part I',
        questionText: 'Under FAA-N16 on recommendations on investment products, a risk warning statement is required for which type of investment?',
        options: [ 'A. Excluded Investment Products.', 'B. Listed Specified Investment Products.', 'C. Unlisted Specified Investment Products.', 'D. Overseas-listed Investment Products.' ]
    },
    {
        id: 58,
        part: 'Part I',
        questionText: '“STRO” means the Suspicious Transaction Reporting Office. Which of the following is the STRO referring to?',
        options: [ 'A. MAS', 'B. Compliance department of the Financial Adviser', 'C. Commercial Affairs Department', 'D. Ministry of Finance' ]
    },
    {
        id: 59,
        part: 'Part I',
        questionText: 'Under FAA-G13 the internal policies on research activities should address conflicts arising from:',
        options: [ 'A. reporting lines and compensation of analysts.', 'B. trading activities and financial interests of the Financial Institution and its analysts.', 'C. influence from business relationships of the Financial Institution and other external parties.', 'D. all of the above.' ]
    },
    {
        id: 60,
        part: 'Part I',
        questionText: 'Which one of the following statements best describes switching as set out in set out in MAS Notice No: FAA-N16?',
        options: [ 'A. Achieving the targeted investment return.', 'B. Selling an investment when profit is made.', 'C. Changing from one financial adviser to another.', 'D. Reducing interest in an investment product to increase interest in another investment product.' ]
    },
    {
        id: 61,
        part: 'Part I',
        questionText: 'In making a recommendation for a collective investment scheme, the financial adviser shall disclose and explain to the client the fact that his rights may only be enforced through the ____________.',
        options: [ 'A. fund manager', 'B. financial adviser', 'C. nominee company', 'D. insurance company' ]
    },
    {
        id: 62,
        part: 'Part I',
        questionText: 'MAS Notice 117 (Training and Competency Requirement: Health Insurance Module) is issued under the _______________________.',
        options: [ 'A. MAS Act', 'B. Insurance Act', 'C. Financial Advisers Act', 'D. Securities and Futures Act' ]
    },
    {
        id: 63,
        part: 'Part I',
        questionText: 'How long is RES5 valid for a person who just passed it?',
        options: [ 'A. 1 year.', 'B. 3 years.', 'C. 5 years.', 'D. There is no period of validity for RES5.' ]
    },
    {
        id: 64,
        part: 'Part I',
        questionText: 'A financial adviser means a person who carries on the business of providing financial advisory services. The “person” mentioned above refers to?',
        options: [ 'A. A corporation', 'B. An individual', 'C. Either a corporation or an individual', 'D. None of the above' ]
    },
    {
        id: 65,
        part: 'Part I',
        questionText: 'Which of the following is an Excluded Financial Adviser?',
        options: [ 'A. A merchant bank', 'B. A finance company', 'C. A bank', 'D. An approved trustee' ]
    },
    {
        id: 66,
        part: 'Part I',
        questionText: 'Which of the following is CORRECT concerning the renewal of all existing financial advisers’ licences? All existing financial advisers’ licences:',
        options: [ 'A. will no longer have to be renewed', 'B. are required to be renewed annually', 'C. are required to be renewed after three years from date of registration', 'D. are required to be renewed after five years from date of registration' ]
    },
    {
        id: 67,
        part: 'Part I',
        questionText: 'In relation to a dual currency investment, “base currency” refers to:',
        options: [ 'A. US Dollar.', 'B. Singapore Dollar.', 'C. foreign currency.', 'D. the currency in which the initial investment is made.' ]
    },
    {
        id: 68,
        part: 'Part I',
        questionText: 'Section 23(4) of the FAA states that an individual shall cease to be an appointed representative on the date:',
        options: [ 'A. his principal cease the type of financial advisory service that he can provide', 'B. the licence of his principal is revoked', 'C. that he dies', 'D. all of the above' ]
    },
    {
        id: 69,
        part: 'Part I',
        questionText: 'Owen is an introducer for a licensed financial adviser. What is he allowed to do?',
        options: [ 'A. Forwarding clients\' particulars to an introducee without their consent.', 'B. Come up with his own script.', 'C. Provide his name and details to the financial adviser to be entered into their register.', 'D. Provide advice to customers on EIPs.' ]
    },
    {
        id: 70,
        part: 'Part I',
        questionText: 'FA has a duty to disclose potential and actual conflict of interest to its clients. It should disclose all material information to a client _______ a client relationship.',
        options: [ 'A. before establishing', 'B. after establishing', 'C. during the establishment of', 'D. at all stages of' ]
    },
    {
        id: 71,
        part: 'Part I',
        questionText: 'For notification of appointed or provisional representative, what is the fine imposed for an individual who makes a false statement by omitting material matter without which the document submitted to MAS is misleading?',
        options: [ 'A. S$25,000', 'B. S$50,000', 'C. S$75,000', 'D. S$100,000' ]
    },
    {
        id: 72,
        part: 'Part I',
        questionText: 'Section 36 of the FAA requires licensed FA to have a _________ basis for any recommendation made to a client.',
        options: [ 'A. reasonable', 'B. sound', 'C. correct', 'D. good' ]
    },
    {
        id: 73,
        part: 'Part I',
        questionText: 'Customer Knowledge Assessment is valid for a period of _________ from the date of assessment.',
        options: [ 'A. 1 month', 'B. 6 months', 'C. 1 year', 'D. 3 years' ]
    },
    {
        id: 74,
        part: 'Part I',
        questionText: 'Which of the following DOES NOT describe a dual currency investment?',
        options: [ 'A. An investor can receive less than the principal amount invested', 'B. The financial institution has the right to repay the principal sum in the base currency', 'C. The financial institution has the right to repay the principal sum in an alternate currency', 'D. A dual currency investment is a structured deposit' ]
    },
    {
        id: 75,
        part: 'Part I',
        questionText: 'An exempt person is NOT allowed to give advice on:',
        options: [ 'A. unit trusts', 'B. life policies', 'C. capital market products', 'D. foreign exchange trading' ]
    },
    {
        id: 76,
        part: 'Part I',
        questionText: 'Under the notice on reporting of misconduct of representatives by financial advisers, which of the following need NOT be reported?',
        options: [ 'A. Non-compliance with any regulatory requirement relating to the FAA.', 'B. Failure to satisfy the Guidelines On Fit And Proper Criteria.', 'C. Failure to meet CPD hours.', 'D. Acts involving inappropriate advice.' ]
    },
    {
        id: 77,
        part: 'Part I',
        questionText: 'The revised Code on Collective Investment Schemes is issued by the Monetary Authority of Singapore (MAS) pursuant to Section 321 of the __________________.',
        options: [ 'A. MAS Act', 'B. Insurance Act', 'C. Financial Advisers Act', 'D. Securities and Futures Act' ]
    },
    {
        id: 78,
        part: 'Part I',
        questionText: 'A financial adviser shall retain documentation on all its business transactions with its customers for a minimum period of ______ years following the completion of the transaction.',
        options: [ 'A. 3', 'B. 5', 'C. 7', 'D. 10' ]
    },
    {
        id: 79,
        part: 'Part I',
        questionText: 'Which of the following cases will a police report be required?',
        options: [ 'A. Acts involving inappropriate advice', 'B. Acts involving fraud', 'C. Acts involving misrepresentation', 'D. Failure to satisfy Guidelines on Fit and Proper Criteria' ]
    },
    {
        id: 80,
        part: 'Part I',
        questionText: 'The Financial Advisers Regulations (FAR) is',
        options: [ 'A. a direction.', 'B. a primary legislation.', 'C. a subsidiary legislation.', 'D. the best practice standards that govern the conduct of specified institutions or persons.' ]
    },
    {
        id: 81,
        part: 'Part I',
        questionText: 'Fraud, misrepresentation or dishonesty is considered a failure under which criteria of the fit and proper test?',
        options: [ 'A. Honesty, integrity and reputation', 'B. Competence and capability', 'C. Financial soundness', 'D. All of the above' ]
    },
    {
        id: 82,
        part: 'Part I',
        questionText: 'An applicant for Financial Adviser Licence must have in force a ____________ insurance.',
        options: [ 'A. keyman', 'B. term', 'C. group', 'D. professional indemnity' ]
    },
    {
        id: 83,
        part: 'Part I',
        questionText: 'The circumstances where a customer presents or may present a higher risk for money laundering or terrorism financing include:',
        options: [ 'A. where a customer is a licensed financial adviser.', 'B. where a customer is from a country known to have inadequate AML/CFT measures.', 'C. where a customer is from a country which the FATF has identified as low risk for money laundering and terrorism financing', 'D. all of the above' ]
    },
    {
        id: 84,
        part: 'Part I',
        questionText: 'What is the frequency that the financial institution should obtain written self-declarations in respect of the representatives’ fitness and propriety?',
        options: [ 'A. Monthly.', 'B. Quarterly.', 'C. Semi-annually.', 'D. Annually.' ]
    },
    {
        id: 85,
        part: 'Part I',
        questionText: 'If there is no Misconduct Report for any calendar year, a declaration need to be submitted to MAS no later than how many days after the last day of the year?',
        options: [ 'A. 7 days.', 'B. 14 days.', 'C. 21 days.', 'D. 30 days.' ]
    },
    {
        id: 86,
        part: 'Part I',
        questionText: 'Who can be part of the ISA unit?',
        options: [ 'A. Head of finance.', 'B. Supervisors of representatives.', 'C. Head of financial advisory services.', 'D. Financial services manager.' ]
    },
    {
        id: 87,
        part: 'Part I',
        questionText: 'Which of the following is essential to achieving fair dealing outcomes?',
        options: [ 'A. Ensure that the representatives are being remunerated promptly', 'B. Listening to customer feedbacks', 'C. Compensating customers when investments suffer losses', 'D. All of the above' ]
    },
    {
        id: 88,
        part: 'Part I',
        questionText: 'How many types of infractions are there which will affect a representative\'s grade?',
        options: [ 'A. 1', 'B. 2', 'C. 3', 'D. 4' ]
    },
    {
        id: 89,
        part: 'Part I',
        questionText: 'In which of the following cases is a financial adviser representative required to follow the MAS Guidelines on Structured Deposits?',
        options: [ 'A. Advice given to expert investors', 'B. Advice given to accredited investors', 'C. Advice given to institutional investors', 'D. Advice given to retail investors' ]
    },
    {
        id: 90,
        part: 'Part I',
        questionText: 'The manager of a scheme shall inform existing participants of any significant changes made to the scheme no later than _______ before the change is to take effect.',
        options: [ 'A. 2 weeks', 'B. 1 month', 'C. 3 months', 'D. 6 months' ]
    },
    {
        id: 91,
        part: 'Part I',
        questionText: 'What is the current floor interest rate for CPF Retirement Account?',
        options: [ 'A. 1%', 'B. 2.5%', 'C. 4%', 'D. 5%' ]
    },
    {
        id: 92,
        part: 'Part I',
        questionText: 'The ISA Unit determines that the quality of the financial advisory services provided by a representative to the client, the infraction impinges on the fitness and propriety of the representative. This is a _________________ infraction.',
        options: [ 'A. Category 1', 'B. Category 2', 'C. Category 3', 'D. Category 4' ]
    },
    {
        id: 93,
        part: 'Part I',
        questionText: 'Which of the following is FALSE? Performance fees calculated should be:',
        options: [ 'A. equitable to all policy owners', 'B. based on a fulcrum fee arrangement', 'C. based on a high water mark arrangement', 'D. based on risk-adjusted returns' ]
    },
    {
        id: 94,
        part: 'Part I',
        questionText: 'Which of the following is NOT considered to be soft dollars?',
        options: [ 'A. Travel fares', 'B. Accommodation expenses', 'C. Entertainment expenses', 'D. Management fees' ]
    },
    {
        id: 95,
        part: 'Part I',
        questionText: 'Information in the product highlight sheet shall be in a font size of at least _______.',
        options: [ 'A. 9-points Times New Roman', 'B. 10-points Times New Roman', 'C. 11-points Times New Roman', 'D. 12-points Times New Roman' ]
    },
    {
        id: 96,
        part: 'Part I',
        questionText: 'Charles is a Financial Services Manager supervising a team of representatives. In the first quarter of the year, the percentage of total specified variable income from all representatives under his supervision that he is entitled to is 50% to less than 75%, what grade will he get?',
        options: [ 'A. Good.', 'B. Fair.', 'C. Satisfactory.', 'D. Unsatisfactory.' ]
    },
    {
        id: 97,
        part: 'Part I',
        questionText: 'This product provides life cover for a fixed term and has a lump sum at the end of the term.',
        options: [ 'A. Term Insurance', 'B. Endowment Insurance', 'C. Whole Life Insurance', 'D. Annuity' ]
    },
    {
        id: 98,
        part: 'Part I',
        questionText: 'The Representative Notification Framework (RNF) regime does NOT apply to:',
        options: [ 'A. insurance companies.', 'B. holders of a capital markets services licence.', 'C. insurance brokers registered under the Insurance Act.', 'D. exempt persons who serve no more than 30 accredited investors.' ]
    },
    {
        id: 99,
        part: 'Part I',
        questionText: 'Under MAS 307, the Product Highlights Sheet should not be longer than ______ pages',
        options: [ 'A. 4', 'B. 5', 'C. 6', 'D. 7' ]
    },
    {
        id: 100,
        part: 'Part I',
        questionText: 'Under the Revised Code on Collective Investment Schemes, the manager should classify its back-testing outcomes into three zones depending on the number of exceptions arising from back-testing. If there are a total of 8 exceptions, which zone will it be under?',
        options: [ 'A. Red', 'B. Green.', 'C. Yellow.', 'D. Orange.' ]
    },
    {
        id: 101,
        part: 'Part I',
        questionText: 'Which of the following is NOT an example of false trading?',
        options: [ 'A. Wash sale.', 'B. Short-selling.', 'C. Wash trading.', 'D. Matching orders.' ]
    },
    {
        id: 102,
        part: 'Part I',
        questionText: 'When a Capital Markets Services (CMS) licence holder borrows from an owner of specified products (who is not an accredited investor, expert investor or institutional investor), the CMS licence holder must ensure that it provides collateral of up to ______ of the market value of the products borrowed.',
        options: [ 'A. 25%', 'B. 50%', 'C. 75%', 'D. 100%' ]
    },
    {
        id: 103,
        part: 'Part I',
        questionText: 'The intentional interference with the free forces of supply and demand to deceive or defraud investors is known as ____________________________.',
        options: [ 'A. securities market manipulation', 'B. insider trading', 'C. employment of manipulative and deceptive devices', 'D. false trading and market rigging transactions' ]
    },
    {
        id: 104,
        part: 'Part I',
        questionText: 'Who is NOT considered to be a family member of a PEP?',
        options: [ 'A. Parent.', 'B. Step-parent.', 'C. Grandparent.', 'D. Adopted child.' ]
    },
    {
        id: 105,
        part: 'Part I',
        questionText: 'How many types of short-selling are there?',
        options: [ 'A. 1', 'B. 2', 'C. 3', 'D. 4' ]
    },
    {
        id: 106,
        part: 'Part I',
        questionText: 'Under guideline FAA-G13 on addressing conflicts of interest arising from issuing or promulgating research analyses or research reports, an analyst should:',
        options: [ 'A. trade during the “black-out” period.', 'B. trade in the investment products in advance of the issuance of the research reports.', 'C. trade for himself in a manner that is contrary to his outstanding research recommendations.', 'D. be remunerated in a way to avoid any bias in his research analyses and recommendations.' ]
    },
    {
        id: 107,
        part: 'Part I',
        questionText: 'Which one of the following statements is TRUE concerning the disclosure of past performance of a Collective Investment Scheme (CIS) by a Financial Adviser (FA) to the client? The FA is allowed to share that:',
        options: [ 'A. past performance is a forecast of future performance.', 'B. past performance is an accurate indicator of future performance.', 'C. that past performance is an expected indicator of future performance.', 'D. past performance is not necessarily indicative of its future performance.' ]
    },
    {
        id: 108,
        part: 'Part I',
        questionText: 'Which one of the following statements best describes the “alternate currency” in the repayment of principal of a Dual Currency Investment?',
        options: [ 'A. Repayment of principal amount.', 'B. Currency in either Singapore Dollars or US Dollars.', 'C. The currency in which the initial investment is made.', 'D. Foreign currency in which the principal sum could be repaid.' ]
    },
    {
        id: 109,
        part: 'Part I',
        questionText: 'A financial adviser shall take appropriate steps to identify, assess and understand, its money laundering and terrorism financing risks and apply a _____________ approach.',
        options: [ 'A. principle-based', 'B. prescriptive-based', 'C. rule-based', 'D. risk-based' ]
    },
    {
        id: 110,
        part: 'Part I',
        questionText: 'The insurer shall appoint an external auditor to carry out an audit. How many methods of audit are there?',
        options: [ 'A. 1', 'B. 2', 'C. 3', 'D. 4' ]
    },
    // Part 2 from user
    {
        "id": 111,
        "part": "Part II",
        "questionText": "The role of a financial adviser representative is a privilege. What is this privilege referring to?",
        "options": [
            "A. The privilege of planning for clients' future.",
            "B. The privilege of representing Financial Advisers.",
            "C. The unique position to ask for sensitive financial information from a stranger.",
            "D. The unique position of making substantial income from marketing financial products."
        ]
    },
    {
        "id": 112,
        "part": "Part II",
        "questionText": "In the marketing and sales of financial products, financial adviser representatives should act in a professional and ethical manner in their dealings with:",
        "options": [
            "A. clients only.",
            "B. clients and company only.",
            "C. clients, company, and regulatory bodies.",
            "D. clients, company, and relevant stakeholders."
        ]
    },
    {
        "id": 113,
        "part": "Part II",
        "questionText": "A professional who is engaged in a specific activity should exhibit certain characteristics. Which of the following is NOT characteristic of a professional?",
        "options": [
            "A. Reliability.",
            "B. Evidence of mastery of subject matter.",
            "C. Spirit of loyalty to fellow financial adviser representatives.",
            "D. Allowing the professional's interest to prevail whenever there is a conflict of interest."
        ]
    },
    {
        "id": 114,
        "part": "Part II",
        "questionText": "To ensure accountability, Section 27(1) of the FAA states that a representative is to:",
        "options": [
            "A. act for only 1 principal.",
            "B. act for up to 2 principals.",
            "C. act for up to 3 principals.",
            "D. act for multiple principals."
        ]
    },
    {
        "id": 115,
        "part": "Part II",
        "questionText": "Oliver is a representative of a licensed financial adviser ('FA'). He recommended his client to invest in the shares of a company where his wife is a substantial shareholder. This is a violation of the __________________________________________.",
        "options": [
            "A. principle of integrity",
            "B. principle of fairness",
            "C. principle of diligence",
            "D. principle of objectivity"
        ]
    },
    {
        "id": 116,
        "part": "Part II",
        "questionText": "Which of the following is considered to be a ‘built-in’ conflict of interest?",
        "options": [
            "A. Favouring high net-worth clients over retail clients.",
            "B. Selling products that earn the highest commission.",
            "C. Selling client's information to a third party without the consent of the client.",
            "D. Acting in the interest of the husband at the expense of the wife"
        ]
    },
    {
        "id": 117,
        "part": "Part II",
        "questionText": "Charlie attended a new product launch training by his company. From the training, he knows that this new product offers him a higher commission than other products. After the training, he started recommending the product to all his clients regardless of suitability. What manifestation of misaligned interests is this?",
        "options": [
            "A. Biased advice.",
            "B. Excessive trading.",
            "C. Insufficient disclosure.",
            "D. Involuntary cross selling."
        ]
    },
    {
        "id": 118,
        "part": "Part II",
        "questionText": "Which of the following is a manifestation of misaligned interest in the financial industry?",
        "options": [
            "A. Involuntary cross selling.",
            "B. Denying valid claims of clients.",
            "C. Mishandling customers complaints.",
            "D. Using technical terms to confuse customers."
        ]
    },
    {
        "id": 119,
        "part": "Part II",
        "questionText": "Calvin, a financial adviser representative recommended his client to switch from a whole life insurance plan to a term insurance. This would be considered to be churning if:",
        "options": [
            "A. he earns commission from this switch.",
            "B. the disadvantages of the switch is not explained.",
            "C. the switch to the term insurance has no real benefits.",
            "D. the client is paying the same premium to get a higher coverage."
        ]
    },
    {
        "id": 120,
        "part": "Part II",
        "questionText": "Under the FAA-N16 provisions, when recommending investment products to clients, representatives are NOT required to comply with the following requirements:",
        "options": [
            "A. Know your client.",
            "B. Conduct needs analysis.",
            "C. Review client's estate planning needs.",
            "D. Complete documentation and record keeping."
        ]
    },
    {
        "id": 121,
        "part": "Part II",
        "questionText": "Which of the following is NOT a core principal for fair dealing?",
        "options": [
            "A. Clear allocation of responsibilities.",
            "B. Transparency in all dealings with clients.",
            "C. Management of any conflict of interest to avoid self-serving outcomes.",
            "D. Having a sustainable profitable business to reward its shareholders, contribute to the community at large and care for the sustainability of the environment."
        ]
    },
    {
        "id": 122,
        "part": "Part II",
        "questionText": "For a participating life insurance plan, who bears the risk of the non-guaranteed element of the policy?",
        "options": [
            "A. The client.",
            "B. The reinsurer.",
            "C. The life insurer.",
            "D. The representative."
        ]
    },
    {
        "id": 123,
        "part": "Part II",
        "questionText": "Which of the following is NOT an ethical pitfall in the marketing and sales process of financial products and services?",
        "options": [
            "A. Misrepresentation.",
            "B. Failure to disclose remuneration and bonus.",
            "C. Failure to recommend and sell only suitable products.",
            "D. Failure to recognise and disclose relevant conflicts of interest."
        ]
    },
    {
        "id": 124,
        "part": "Part II",
        "questionText": "Owen has an appointment with a selected client. Just before the meeting, the client informed Owen that his trusted individual is unable to attend. What should Owen do?",
        "options": [
            "A. Reschedule the appointment as the trusted individual must be present.",
            "B. Proceed with the appointment but inform her company of the situation.",
            "C. Go to the appointment with her manager and ask her manager to be the client's trusted individual.",
            "D. Proceed with the appointment and give the trusted individual a call about how the appointment went."
        ]
    },
    {
        "id": 125,
        "part": "Part II",
        "questionText": "Client service is the service that is provided to the client before, during and after purchasing, and in using the product and service. Which of the following is NOT required to provide client service?",
        "options": [
            "A. Providing gifts of significant value.",
            "B. Positive delightful client experience.",
            "C. Clear, accurate and fast information.",
            "D. Competent and professional staff members and intermediaries."
        ]
    },
    {
        "id": 126,
        "part": "Part II",
        "questionText": "When encountering conflicts or challenges with clients, which of the following is NOT a way to deal with conflicts?",
        "options": [
            "A. Find an appropriate solution.",
            "B. Using an unpleasant tone of voice.",
            "C. Determine the facts of the situation.",
            "D. Empathise and apologise for the inconvenience."
        ]
    },
    {
        "id": 127,
        "part": "Part II",
        "questionText": "Which of the following is a guideline for interacting with clients?",
        "options": [
            "A. Take what the client says personally.",
            "B. Cover client's losses with the commission earned by the representative.",
            "C. Prioritise facts first, then feelings and action later during a conversation with a difficult client.",
            "D. Summarise the actions that you and the client have agreed to adopt and send a written acknowledgement following that."
        ]
    },
    {
        "id": 128,
        "part": "Part II",
        "questionText": "Olivia has an appointment with a selected client. Just before the meeting, the client informed Olivia that his trusted individual is unable to attend. What should Olivia do?",
        "options": [
            "A. Reschedule the appointment as the trusted individual must be present.",
            "B. Proceed with the appointment but inform her company of the situation.",
            "C. Go to the appointment with her manager and ask her manager to be the client's trusted individual.",
            "D. Proceed with the appointment and give the trusted individual a call about how the appointment went."
        ]
    },
    {
        "id": 129,
        "part": "Part II",
        "questionText": "What should be done to access clients' financial knowledge and experience to determine if they understand the risks and features of unlisted Specified Investment Products (SIPs)?",
        "options": [
            "A. Customer Account Review.",
            "B. Customer Knowledge Assessment.",
            "C. Customer Self-Awareness Questionnaire.",
            "D. Customer Financial Knowledge Questionnaire."
        ]
    },
    {
        "id": 130,
        "part": "Part II",
        "questionText": "Which of the following is NOT a criteria use for client knowledge assessment?",
        "options": [
            "A. Source of wealth.",
            "B. Working experience.",
            "C. Investment experience.",
            "D. Education qualification."
        ]
    },
    {
        "id": 131,
        "part": "Part II",
        "questionText": "A percentage of income is used to determine the level of income protection insurance that a client needs. What is this income referring to?",
        "options": [
            "A. Pre-tax income.",
            "B. Post-tax income.",
            "C. Income after deducting CPF.",
            "D. Total income less off expenditures."
        ]
    },
    {
        "id": 132,
        "part": "Part II",
        "questionText": "Which category of assets is CPF classified under?",
        "options": [
            "A. Liquid Assets.",
            "B. Tangible Assets.",
            "C. Personal Assets.",
            "D. Investment Assets."
        ]
    },
    {
        "id": 133,
        "part": "Part II",
        "questionText": "In a balance sheet, how is the net worth calculated?",
        "options": [
            "A. Net Assets - Net Liabilities",
            "B. Total Assets - Total Liabilities",
            "C. Total Assets - Total Expenditure",
            "D. Total Income - Total Expenditure"
        ]
    },
    {
        "id": 134,
        "part": "Part II",
        "questionText": "When will an income statement show a deficit?",
        "options": [
            "A. Income less than expenditure.",
            "B. Investments more than savings.",
            "C. Income more than expenditure.",
            "D. Total liabilities more than total assets."
        ]
    },
    {
        "id": 135,
        "part": "Part II",
        "questionText": "Which of the following is NOT an option to monetise property for retirement?",
        "options": [
            "A. Silver Housing Bonus.",
            "B. Lease Buyback Scheme.",
            "C. Renting out the property.",
            "D. Selling the property away and staying with children."
        ]
    },
    {
        "id": 136,
        "part": "Part II",
        "questionText": "How much income should a person invest for retirement?",
        "options": [
            "A. 10%",
            "B. 15%",
            "C. 20%",
            "D. 25%"
        ]
    },
    {
        "id": 137,
        "part": "Part II",
        "questionText": "Which of the statements best describes inflation?",
        "options": [
            "A. Inflation is caused by government actions.",
            "B. Inflation results in higher investment returns.",
            "C. Inflation erodes the purchasing power of money over time.",
            "D. Inflation causes a dollar today to be worth more than a dollar promised at some time in the future."
        ]
    },
    {
        "id": 138,
        "part": "Part II",
        "questionText": "Which of the following statement is TRUE about the Lasting Power of Attorney?",
        "options": [
            "A. It is activated upon the death of a person.",
            "B. It is activated when a person loses mental capacity.",
            "C. It must be activated together with an Advance Care Plan.",
            "D. It is activated irrevocably before a person loses mental capacity."
        ]
    },
    {
        "id": 139,
        "part": "Part II",
        "questionText": "The Product Highlights Sheet is provided to clients when they purchased:",
        "options": [
            "A. term insurance plans.",
            "B. health insurance plans.",
            "C. personal insurance plans.",
            "D. investment-linked insurance plans."
        ]
    },
    {
        "id": 140,
        "part": "Part II",
        "questionText": "When is a review with the client NOT needed?",
        "options": [
            "A. Changes in CPF rules.",
            "B. New product launches.",
            "C. Significant changes to a client’s personal circumstances.",
            "D. When the products originally purchased by the client is removed off the shelf."
        ]
    },
    {
        "id": 141,
        "part": "Part II",
        "questionText": "What can be used for emergency funds?",
        "options": [
            "A. CPF.",
            "B. Singapore shares.",
            "C. Global balanced fund.",
            "D. Singapore Savings Bond."
        ]
    },
    {
        "id": 142,
        "part": "Part II",
        "questionText": "In the basic financial planning guide, what is the recommended coverage for critical illness?",
        "options": [
            "A. 4x annual income.",
            "B. 5x annual income.",
            "C. 6x annual income.",
            "D. 9x annual income."
        ]
    },
    {
        "id": 143,
        "part": "Part II",
        "questionText": "Which of the following is a motivation to act in the best interest of customers in the financial services industry?",
        "options": [
            "A. Affection.",
            "B. Reputation.",
            "C. Peer Pressure.",
            "D. Rationalisation."
        ]
    },
    {
        "id": 144,
        "part": "Part II",
        "questionText": "Which of the following is a duty and responsibility of financial adviser representatives in providing financial services to customers?",
        "options": [
            "A. Provide simple product options.",
            "B. Comply with the spirit and letter of the law.",
            "C. Put the company’s interests ahead of the customers interests.",
            "D. Sell products to their customers which earns them the highest commission."
        ]
    },
    {
        "id": 145,
        "part": "Part II",
        "questionText": "Which of the following is a step in the ethical sales process for financial products?",
        "options": [
            "A. Explain who bears the risk.",
            "B. Use past success stories to gain customer confidence.",
            "C. Explain and illustrate the potential return to convince the customer to invest.",
            "D. Selling customers products which provides the most benefits to the representative."
        ]
    },
    {
        "id": 146,
        "part": "Part II",
        "questionText": "Calvin is a representative of a licensed financial adviser. Due to liquidity issues, he decided to use the premiums that his clients have paid him to settle his debts. Which of the following is he guilty of?",
        "options": [
            "A. Fraud.",
            "B. Omission.",
            "C. Negligence.",
            "D. Deliberation."
        ]
    },
    {
        "id": 147,
        "part": "Part II",
        "questionText": "Based on the basic financial planning guide under legacy planning, which of the following tools is mentioned?",
        "options": [
            "A. CPF Nomination.",
            "B. Trust Nomination.",
            "C. Revocable Nomination.",
            "D. Irrevocable Nomination."
        ]
    },
    {
        "id": 148,
        "part": "Part II",
        "questionText": "Which of the following is the recommended emergency funds purported by the basic financial planning guide?",
        "options": [
            "A. 3 to 6 months' worth of expenses.",
            "B. 3 to 6 months' worth of post-tax income.",
            "C. 3 to 6 months' worth of income after deducting CPF.",
            "D. 3 to 6 months' worth of income before deducting CPF."
        ]
    },
    {
        "id": 149,
        "part": "Part II",
        "questionText": "Which of the following violates the principle of professionalism?",
        "options": [
            "A. Not giving each person that which is due to him.",
            "B. Setting unrealistic expectations about product performance.",
            "C. Not being thorough and painstaking in your approach to work.",
            "D. Not caring about clients' interests and making use of them to earn commission."
        ]
    },
    {
        "id": 150,
        "part": "Part II",
        "questionText": "Which of the following regarding the fiduciary standard in managing conflict of interests is TRUE?",
        "options": [
            "A. It is based on a set of rules.",
            "B. It is based on a set of principles.",
            "C. It is based on a set of guidelines.",
            "D. It is based on a set of industry practices."
        ]
    }
];


export const allQuestions_Set2: QuestionWithAnswer[] = rawQuestions_Set2.map(q => {
    let correctAnswerLetter: string | undefined;
    let explanationText: string = "Placeholder explanation.";
    let chapterText: string = "TBD";
    let questionNumberInPart: number;

    if (q.part === 'Part I') {
        questionNumberInPart = q.id;
        const answerInfo = answerKeyPart1_Set2[questionNumberInPart as keyof typeof answerKeyPart1_Set2];
        if (typeof answerInfo === 'object' && answerInfo !== null) {
            correctAnswerLetter = answerInfo.correct;
            explanationText = answerInfo.explanation;
            chapterText = answerInfo.chapter;
        }
    } else { // Part II
        questionNumberInPart = q.id; 
        const answerInfo = answerKeyPart1_Set2[questionNumberInPart as keyof typeof answerKeyPart1_Set2];
         if (typeof answerInfo === 'object' && answerInfo !== null) {
            correctAnswerLetter = answerInfo.correct;
            explanationText = answerInfo.explanation;
            chapterText = answerInfo.chapter;
        }
    }
    
    if (!correctAnswerLetter) {
        correctAnswerLetter = 'A'; // Default fallback
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${correctAnswerLetter}.`));

    return {
        ...q,
        correctAnswer: correctOption || q.options[0],
        explanation: explanationText,
        chapter: chapterText,
    };
});
