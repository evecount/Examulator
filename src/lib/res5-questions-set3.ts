
import type { QuestionWithAnswer } from './types';

const answerKeyPart1_Set3: { [key: number]: string } = {
    1: 'D', 2: 'C', 3: 'A', 4: 'D', 5: 'B', 6: 'C', 7: 'A', 8: 'C', 9: 'B', 10: 'D',
    11: 'B', 12: 'C', 13: 'B', 14: 'C', 15: 'A', 16: 'D', 17: 'B', 18: 'C', 19: 'C', 20: 'A',
    21: 'C', 22: 'D', 23: 'B', 24: 'A', 25: 'D', 26: 'D', 27: 'A', 28: 'B', 29: 'C', 30: 'C',
    31: 'A', 32: 'B', 33: 'C', 34: 'D', 35: 'C', 36: 'D', 37: 'A', 38: 'B', 39: 'C', 40: 'B',
    41: 'A', 42: 'A', 43: 'C', 44: 'D', 45: 'D', 46: 'B', 47: 'B', 48: 'C', 49: 'A', 50: 'B',
    51: 'C', 52: 'D', 53: 'C', 54: 'D', 55: 'A', 56: 'C', 57: 'B', 58: 'C', 59: 'A', 60: 'D',
    61: 'B', 62: 'B', 63: 'C', 64: 'A', 65: 'C', 66: 'D', 67: 'C', 68: 'B', 69: 'D', 70: 'A',
    71: 'C', 72: 'A', 73: 'B', 74: 'C', 75: 'D', 76: 'D', 77: 'A', 78: 'C', 79: 'D', 80: 'B',
    81: 'A', 82: 'C', 83: 'B', 84: 'B', 85: 'A', 86: 'C', 87: 'D', 88: 'B', 89: 'B', 90: 'C',
    91: 'A', 92: 'D', 93: 'C', 94: 'C', 95: 'B', 96: 'D', 97: 'A', 98: 'A', 99: 'B', 100: 'D'
};

const rawQuestions_Set3: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'The rule that an appointed or provisional representative can act only for one principal at any one time aims to',
        options: [
            'A. avoid any contract requirements misunderstanding for the representative.',
            'B. reduce the number of RNF identifications issued.',
            'C. avoid the ease of filing complaints for the investors.',
            'D. ensure that the financial advisers closely monitor and supervise their representatives at all times.'
        ]
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'In assessing an application for a financial adviser’s licence, the MAS takes into consideration',
        options: [
            'A. its business growth in the last 3 years.',
            'B. the number of board members.',
            'C. its fitness and propriety.',
            'D. the number of representatives with at least 5 years of relevant experience.'
        ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'The Representative Notification Framework (RNF) regime applies to',
        options: [
            'A. licensed financial advisers.',
            'B. accredited investors',
            'C. foreign entities.',
            'D. excluded financial advisers.'
        ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'How often does an existing financial adviser’s licence have to be renewed?',
        options: [
            'A. Annually.',
            'B. Biannually.',
            'C. Every 3 years.',
            'D. No renewal is needed.'
        ]
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'When a licensed FA receives any insurance moneys it shall establish and maintain a separate account for its life insurance broking premiums maintained by a bank licensed under the _________ Act.',
        options: [
            'A. Merchant Bank',
            'B. Banking',
            'C. MAS',
            'D. Financial Advisers'
        ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'Any person served with a prohibition order will not be allowed to engage in any financial advisory services regulated under the FA Act. Other engagements disallowed include',
        options: [
            'A. taking part in the management of his family-run business.',
            'B. buying shares of a licensed financial adviser.',
            'C. acting as a substantial shareholder of an exempt financial adviser.',
            'D. buying life insurance policies.'
        ]
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'When Raj closed the sale, his client gave him a sum of money to invest. But the client’s instruction to Raj was to invest the money 2 weeks’ later. What should Raj do?',
        options: [
            'A. Follow the client’s instruction and deposit the money in the separate bank account which his FA has opened and maintained.',
            'B. Deposit the money in his personal bank account and withdraw the money to invest for his client 2 weeks later as instructed.',
            'C. Advise his client to hand him the money in 2 weeks’ time instead.',
            'D. If it is to the advantage of the client, Raj can take the initiative to proceed to invest for his client.'
        ]
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'Section 84 (1) of the FAA stipulates that any officer of a licensed financial adviser who fails to take all reasonable steps to secure compliance with any provision of the FAA is guilty of an offence. He can be liable to imprisonment of up to',
        options: [
            'A. 6 months.',
            'B. 1 year.',
            'C. 2 years.',
            'D. 5 years.'
        ]
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'When recommending a designated investment product to a client, the FA must disclose and explain the commitment required of the client. What needs to be disclosed?',
        options: [
            'A. The amount in the benefits that will be paid to the client.',
            'B. The amount of, and frequency with which the payment for the product must be made.',
            'C. For a life policy, the guaranteed cash value payable from the product.',
            'D. The fees and charges payable by the product provider to the FA, in respect of the product recommended.'
        ]
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'The investment objective of an FA’s client who is an existing Relevant Participant of an EIP-CIS has changed where the units are now classified as a Listed Specified Investment Product (SIP). Which statement is TRUE?',
        options: [
            'A. The FA must conduct a CKA.',
            'B. The existing Relevant Participant must terminate the product.',
            'C. The FA can take the initiative to make some transactions to reduce the existing position of the Relevant Participant in the EIP-CIS.',
            'D. Instructions given by the Relevant Participant to the FA to execute a transaction on his behalf to reduce his existing position in the EIP-CIS will not count as ‘investment experience’.'
        ]
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'No licensed FA shall make a recommendation to a client to transact in a Listed SIP after ____ years have expired from the date of the conduct of the CAR for the client concerned unless conditions are met.',
        options: [
            'A. 2',
            'B. 3',
            'C. 4',
            'D. 5'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'The design and implementation of the balanced scorecard is the responsibility of the',
        options: [
            'A. Monetary Authority of Singapore.',
            'B. Association of Financial Advisers (Singapore).',
            'C. Board of Directors and Senior Management of the financial adviser.',
            'D. Life Insurance Association of Singapore.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'Which of the following may be disregarded as an infraction under the balanced scorecard framework?',
        options: [
            'A. Rex did not complete the segment on the risk tolerance and investment time horizon of his client. Client purchased an ILP, investing in an equity sub-fund.',
            'B. Ray had omitted to fill in the postal code during the fact-find. It did not affect the results of his financial needs analysis of the client.',
            'C. Rachel had recommended a product that met the client’s investment objective and financial needs. But 4 months later, the policy lapsed as the client could not keep up with the regular premium payment.',
            'D. Rick did not disclose material information on the product’s contract provisions when he recommended the product to his client.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'Which statement about a provisional representative is TRUE?',
        options: [
            'A. He is a Singaporean or a Singapore Permanent Resident.',
            'B. He is experienced in providing financial advisory serve under the FAA, and he is not required to satisfy any examination requirements.',
            'C. He may provide financial advisory service while given a grace period of 3 months to pass the relevant examinations.',
            'D. He provides financial advisory service under the FAA on behalf of different licensed FAs or exempt FAs.'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'Damian was given a ‘C’ grading at the last quarterly assessment by the Independent Sales Audit (ISA) unit. This means that',
        options: [
            'A. the percentage of specified variable income that he is entitled to is in the 50% to less than 75% range.',
            'B. Damian will not be allowed to give any financial advisory service for 3 months.',
            'C. the ISA unit will sample a minimum of 30% of Damian’s cases in the next quarterly post transaction check.',
            'D. Damian will be restricted to recommend only a certain type of investment products.'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Agnes was appointed for an aggregate period of 120 days out of 365 days. The minimum number of core Continuing Professional Development (CPD) hours that she is required to complete is',
        options: [
            'A. 10',
            'B. 6',
            'C. 4',
            'D. 2'
        ]
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'In identifying a customer who is a natural person, which document is acceptable?',
        options: [
            'A. Utilities bill.',
            'B. National identity card.',
            'C. Credit card statement.',
            'D. Bank statement.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'Customer Due Diligence measures will be required ______',
        options: [
            'A. only for customers above a certain age.',
            'B. only for customers who are self-employed.',
            'C. when the financial adviser establishes business relations with any customer.',
            'D. if the customer is investing a big sum of money.'
        ]
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'When an employee raises a suspicion to the FA, it has to decide if that warrants filing a suspicious transact report to',
        options: [
            'A. the Corrupt Practices Investigation Bureau (CPIB).',
            'B. the CEO of the FA.',
            'C. the Suspicious Transaction Reporting Office (STRO), Commercial Affairs Department of the Singapore Police Force.',
            'D. Financial Action Task Force (FATF).'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'Any user account that has full privileges and unrestricted access to a data base, or an operating system is referred to as a/an _______ account.',
        options: [
            'A. administrative',
            'B. personal',
            'C. customer',
            'D. private'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'The maximum unscheduled downtime for each critical system should not exceed _____ hours over a 12-month period.',
        options: [
            'A. 2',
            'B. 3',
            'C. 4',
            'D. 7'
        ]
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'From the discovery of any system malfunction or IT security incident, an FA must submit a report detailing the root cause and impact analysis to the Authority within',
        options: [
            'A. 24 hours.',
            'B. 5 working days.',
            'C. 7 working days.',
            'D. 14 days.'
        ]
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'An external auditor is appointed annually by the _______ to audit the ILP sub-funds.',
        options: [
            'A. Authority',
            'B. insurer',
            'C. manager',
            'D. trustee'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'An insurer must prepare the Product Highlights Sheet (PHS) for every ILP sub-fund, together with the',
        options: [
            'A. product summary.',
            'B. policy illustration.',
            'C. cover page.',
            'D. contract.'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'Which type of transaction made by the manager is acceptable?',
        options: [
            'A. Investing the funds under its management in either the insurer or the manager’s own securities or their related corporations.',
            'B. Lending monies of the sub-fund under its management to related corporations of the insurer or the manager.',
            'C. Purchase, for or on behalf of the sub-fund any real estate assets owned by the insurer or the manager.',
            'D. A deposit made with a bank licensed under the Banking Act (Cap.19) to carry on their business in finance.'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'Which of the following sub-funds need to have an audit certificate prepared?',
        options: [
            'A. An existing money market sub-fund.',
            'B. A new bond sub-fund launched.',
            'C. A global equity sub-fund exposed to the technology sector.',
            'D. A managed sub-fund that is terminated.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'When the sub-fund manager makes investment transactions through a broker in return for portfolio analyses and market analyses, the sub-fund manager is said to receive',
        options: [
            'A. soft dollars.',
            'B. hard dollars.',
            'C. goodwill.',
            'D. performance fees.'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'The appointment of the CEO is subjected to requirements being met. Which is one of the requirements?',
        options: [
            'A. He must have at 10 years of experience in the financial services industry.',
            'B. He must have at least 3 years in a managerial capacity.',
            'C. He need not reside in Singapore.',
            'D. His experience in financial advisory service can be different from that of the corporation that is being licensed.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'When the FA notices an adverse self-declaration by a proposed representative, it',
        options: [
            'A. should not appoint him.',
            'B. can appoint that individual without any mention in the documents sent to MAS for appointment.',
            'C. has to follow-up with the individual to assess if he can be considered fit and proper to be appointed.',
            'D. may appoint him after 1 year.'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'Financial advisers and their representatives are expected to have regard to the Guidelines on Standards of Conduct for Financial Advisers and Representatives which includes',
        options: [
            'A. conducting its business in accordance to its business goals and profit margins.',
            'B. acting with the required level of competence at entry level.',
            'C. taking reasonable steps to process client orders promptly, in accordance with the client’s instructions and on the best available terms.',
            'D. not spending unnecessary time and effort on complaints at the expense of securing new business.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'Wealth Financial Planners is licensed to provide financial advisory services concerning futures contracts, and life insurance contracts. What is the minimum paid-up capital required?',
        options: [
            'A. S$300 000.',
            'B. S$200 000.',
            'C. S$150 000.',
            'D. S$100 000.'
        ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'If a financial adviser (FA) remuneration in commissions or other benefits are significant relative to its total revenue, it is not considered independent. What constitutes ‘significant’?',
        options: [
            'A. More than 50%.',
            'B. More than 20%.',
            'C. More than 15%.',
            'D. More than 10%'
        ]
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Which statement about a structured deposit is TRUE?',
        options: [
            'A. It is a safe investment, suitable for low-risk investors.',
            'B. The risks and returns are similar to traditional fixed deposits.',
            'C. It is not an insured deposit, and therefore does not come under the Policy Owners’ Protection Schemes Act (Cap.77B).',
            'D. The client may get a partial refund of his principal sum if his investment is terminated before maturity.'
        ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'What supervisory action/s will MAS take to assess financial institutions on their observation of the Guidelines on Fair Dealing?',
        options: [
            'A. Regular checks on the supervisors of their representatives.',
            'B. Review financial reports submitted by the financial institutions.',
            'C. Assessing the number of complaints received over a 12-month period.',
            'D. Customer surveys and mystery shopping exercises.'
        ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'A representative influenced a client’s answers to the risk profiling questions such that the client’s risk profile is suitable for the investment product that the representative was trying to sell. Which infraction of the non-sales key performance indicators is this?',
        options: [
            'A. KPI 1.',
            'B. KPI 2.',
            'C. KPI 1 & 2.',
            'D. KPI 2 & 3.'
        ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'Tony has been a manager for 4 years. At the last 2 consecutive calendar quarters, he was given an ‘Unsatisfactory’ grading and is not allowed to perform any managerial role. Which of the following statements is TRUE?',
        options: [
            'A. Tony can stay with his current FA as a supervisor.',
            'B. His FA must terminate his contract.',
            'C. Tony can leave his current FA to join another FA as a supervisor.',
            'D. Tony will be barred from performing any managerial or supervisory role for at least a year from the date of the second grading.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'A customer wanted to purchase an investment product with high potential returns. She told the representative that her primary objective is to preserve capital. She purchased a single premium investment-linked policy which the representative recommended. A few months later, she realised that the representative did not explain to her that she may lose a portion of or the entire principal amount. Which Fair Dealing Outcome has the representative breached?',
        options: [
            'A. Fair Dealing Outcome 4.',
            'B. Fair Dealing Outcome 3.',
            'C. Fair Dealing Outcome 2.',
            'D. Fair Dealing Outcome 1.'
        ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'Investments offered by digital advisers include',
        options: [
            'A. OTC financial derivatives.',
            'B. portfolios that comprise of all collective investment schemes (CIS).',
            'C. spot forex trading contracts.',
            'D. futures contracts.'
        ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'ACMF Pass is an arrangement between a Singapore entity and a relevant entity approved under Regulation 32CB for the provision of financial advisory service. ACMF stands for',
        options: [
            'A. Asian Capital Market Professional Mobility Framework.',
            'B. Asian Countries Mobility Framework.',
            'C. ASEAN Capital Market Professional Mobility Framework.',
            'D. ASEAN Countries Mobility Framework.'
        ]
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Financial institutions should establish and implement written policies to manage conflicts of interest effectively. Internal policies should address conflicts of interest arising from',
        options: [
            'A. Recruitment and selection of suitable individuals to be representatives.',
            'B. Reporting lines and compensation of analysts.',
            'C. Trading activities of customers.',
            'D. Influence from connected parties within the financial institution.'
        ]
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'Under a Cross-Border Publication of Research Report Arrangement, the host entity making available research reports, containing advice by a ACMF participant concerning any Specified ASEAN capital markets products to investors in Singapore is the',
        options: [
            'A. Hosting Platform Operator.',
            'B. Singapore Entity.',
            'C. Recognised representative of the relevant entity.',
            'D. Recognised ACMF member.'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'Digital advisers that go beyond portfolio rebalancing are required to hold a _____ licence.',
        options: [
            'A. Capital Markets Services (CMS)',
            'B. Financial Advisers (FA)',
            'C. Fund Manager',
            'D. Investment Dealer'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'A collective investment scheme (CIS) is different from an investment-linked policy (ILP) in that',
        options: [
            'A. the investment risk in a CIS is higher.',
            'B. investments in a CIS are more diversified.',
            'C. a CIS has an appointed trustee.',
            'D. the investor of a CIS bears 100% of the investment risk.'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'If participants of a CIS have to be compensated due to valuation errors, who would notify MAS when the compensation is completed?',
        options: [
            'A. Participants.',
            'B. Manager.',
            'C. Counterparties.',
            'D. Trustee.'
        ]
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'The manager can calculate the global exposure of a scheme based on the',
        options: [
            'A. Expenses Approach.',
            'B. Liability Approach.',
            'C. Replacement Ratio Approach.',
            'D. Value at Risk Approach.'
        ]
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'A Variable Capital Company (VCC) Director',
        options: [
            'A. should be a substantial shareholder.',
            'B. should avoid any situation where actual or potential conflicts of interest may arise.',
            'C. may not conduct any transactions for a scheme.',
            'D. can also be a VCC Custodian.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Back-testing outcomes can be classified into ____ zones.',
        options: [
            'A. 2',
            'B. 3',
            'C. 4',
            'D. 5'
        ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Where more than 10% of the scheme’s NAV is sub-managed abroad, the manager should, together with its related corporations, be managing at least ________ of discretionary funds in Singapore.',
        options: [
            'A. S$100 million',
            'B. S$300 million',
            'C. S$500 million',
            'D. S$550 million'
        ]
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'The unconditional guarantee that is provided by the guarantor to the trustee of a CIS in a written agreement is',
        options: [
            'A. 100% of the capital invested by the participants, less initial sales charges or front-end loads.',
            'B. 100% of the capital invested by the participants.',
            'C. 100% of the capital invested by the participants, less all fund management fees.',
            'D. Not less than 90% of the capital invested by the participants.'
        ]
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'For a capital guaranteed fund, a financial institution is considered an eligible guarantor if it has a minimum long-term rating of _______by Standard and Poor’s.',
        options: [
            'A. Aa',
            'B. AA',
            'C. AAA',
            'D. AB'
        ]
    },
    {
        id: 51,
        part: 'Part I',
        questionText: 'The Securities and Futures Act (SFA) lists prohibited market conduct with respect to capital markets products. This includes',
        options: [
            'A. conducting the full financial advisory process.',
            'B. providing execution-only activities for clients.',
            'C. securities market manipulation.',
            'D. assisting clients to determine the amount of insurance coverage needed.'
        ]
    },
    {
        id: 52,
        part: 'Part I',
        questionText: 'Which is an example of a device used to rig trades and create a false market?',
        options: [
            'A. Ray sold a portion of his shares in the open market, making a good profit.',
            'B. Jake bought shares of a company at the opening market price, adding to his existing lot of shares of that company.',
            'C. Tony placed a sell limit order with his broker.',
            'D. Brian transferred his shares to Pete to be held in trust, unknown to the broker. When Pete sold those shares, the proceeds were handed back to Brian.'
        ]
    },
    {
        id: 53,
        part: 'Part I',
        questionText: '‘X’ has placed an order with a broker to sell 1000 shares of Company ABC at a price higher than the current price. His friend, ‘Y’ placed an order to buy the exact number of shares of Company ABC at the same price but with another broker. Both of them repeat their trades, reversing their roles and for a higher price. This is an example of',
        options: [
            'A. a wash trade.',
            'B. short selling.',
            'C. a matching order.',
            'D. insider trading.'
        ]
    },
    {
        id: 54,
        part: 'Part I',
        questionText: 'Section 199 of the SFA prohibits the dissemination of false or misleading information or statements in a material particular. These could be through',
        options: [
            'A. research papers.',
            'B. the media.',
            'C. word of mouth.',
            'D. any of the above.'
        ]
    },
    {
        id: 55,
        part: 'Part I',
        questionText: 'Sources of insider information can be from a ‘connected person’ of a corporation. An example is',
        options: [
            'A. a substantial shareholder of the corporation.',
            'B. an employee of another corporation.',
            'C. the CEO of another corporation not related to it.',
            'D. a public servant who does not invest.'
        ]
    },
    {
        id: 56,
        part: 'Part I',
        questionText: 'Eddie is a relationship manager of ODC Bank. His client, Mr Lee, of many years has discussed with him the possibility of placing a sell order of all his shares in Company A as he would be emigrating. Later that day, Eddie had a call from his friend who brought up the topic about selling her shares in Company A to invest in another company. Eddie mentioned the discussion he had with Mr Lee. His friend immediately instructed her broker to sell her shares before the price falls. Eddie has failed in his duty to',
        options: [
            'A. advice on a suitable investment recommendation to Mr Lee.',
            'B. present a fair and complete investment performance of Company A shares to Mr Lee.',
            'C. preserve the confidentiality of his client’s information.',
            'D. help his friend to execute her sale of the shares.'
        ]
    },
    {
        id: 57,
        part: 'Part I',
        questionText: 'Self-employed individuals must contribute to their MediSave accounts if their annual trade income exceeds',
        options: [
            'A. S$4 000.',
            'B. S$6 000.',
            'C. S$8 000.',
            'D. S$10 000'
        ]
    },
    {
        id: 58,
        part: 'Part I',
        questionText: 'CPF members who are age 55 and above receive an extra ___ in interest on the first _______ of their combined CPF balances.',
        options: [
            'A. 1%; S$60 000.',
            'B. 1%; S$30 000.',
            'C. 2%; S$30 000.',
            'D. 2%; S$60 000.'
        ]
    },
    {
        id: 59,
        part: 'Part I',
        questionText: 'Who meets the eligibility requirements to invest under the CPF Investment Scheme (CPFIS)?',
        options: [
            'A. Joe, age 40, and has S$ 42 000 in his CPF Special Account (SA).',
            'B. Pete, age 18, and has S$ 20 000 in his CPF Ordinary Account (OA).',
            'C. Roger, age 58, has S$ 46 000 in his CPF-SA, and is an undischarged bankrupt.',
            'D. Kate, age 17, has S$ 23 000 in her CPF-OA.'
        ]
    },
    {
        id: 60,
        part: 'Part I',
        questionText: 'Mr Lim’s Full Retirement Sum (FRS) was S$198 800 when he turned 55 years old in 2023. The money is now in his Retirement Account (RA). Mr Lim understands that',
        options: [
            'A. every year he has to top up to the prevailing FRS.',
            'B. he can invest the money in his RA to earn potentially higher returns.',
            'C. he can withdraw cash beyond the monthly payout, subject to a limit.',
            'D. he will start to receive his monthly payout from the Payout Eligibility Age.'
        ]
    },
    {
        id: 61,
        part: 'Part I',
        questionText: 'The purpose of the Matched Retirement Savings Scheme (MRSS) is to help eligible senior Singaporeans who have not reached the current Basic Retirement Sum (BRS). Conditions to be met to be eligible include',
        options: [
            'A. age 50-63, inclusive.',
            'B. average monthly income not more than S$4000.',
            'C. annual value of residence not more than S$ 21 000.',
            'D. currently not working.'
        ]
    },
    {
        id: 62,
        part: 'Part I',
        questionText: 'Mrs Woo was deliberating which CPF LIFE plan to opt for. She has always been frugal and expects to live a modest lifestyle, taking into account rising cost of living, in her retirement years. Which plan would be suitable for her?',
        options: [
            'A. CPF LIFE Basic Plan.',
            'B. CPF LIFE Standard Plan.',
            'C. CPF LIFE Escalating Plan.',
            'D. CPF Investment Plan.'
        ]
    },
    {
        id: 63,
        part: 'Part I',
        questionText: 'Greg was told that the MediShield Life is designed for stay in government restructured hospitals in the subsidised wards. However, he prefers to stay in the Class A ward. What should the representative tell Greg?',
        options: [
            'A. Greg can still claim from his MediShield Life, subject to the usual policy claim limits.',
            'B. Greg can choose to terminate his MediShield Life and buy an Integrated Shield Plan (IP) from him to cover for stay in the higher wards.',
            'C. Greg can buy an IP from him for stay in higher wards but the non-guaranteed premiums are higher and the insurer has the right to exclude any pre-existing conditions that Greg may have.',
            'D. Greg can claim from his MediShield Life, up to the usual claim limits. The balance can all be paid through his MediSave.'
        ]
    },
    {
        id: 64,
        part: 'Part I',
        questionText: 'To be eligible for the Silver Housing Bonus Scheme,',
        options: [
            'A. the existing property can be a private property with an Annual Value of ≤S$13000.',
            'B. the CPF member can buy any HDB flat in the resale market that is not in the matured estate.',
            'C. all the proceeds from the sale of the property must be topped-up to their CPF Retirement Account.',
            'D. at least one owner must be a Singaporean, aged 60 or older.'
        ]
    },
    {
        id: 65,
        part: 'Part I',
        questionText: 'Eddie is required to complete the compulsory Continuing Professional Development (CPD) hours by 31 December. During the course that he signed up for, he was busy working on his laptop to prepare for the meeting with his clients that evening and the following day. He was also sending text messages on his phone, and occasionally left the training room to speak to his clients. But he stayed till the end of the course. Which statement is appropriate in this situation?',
        options: [
            'A. Eddie did not comply with the CPD hours requirement.',
            'B. Eddie is dedicated to the service that he gives to his clients.',
            'C. Eddie was compliant but not ethical, as a course participant.',
            'D. Eddie was compliant and ethical.'
        ]
    },
    {
        id: 66,
        part: 'Part I',
        questionText: 'Ethics in the financial services industry is important because',
        options: [
            'A. it is expected.',
            'B. it is a very competitive industry.',
            'C. customers are better educated and informed.',
            'D. customers rely on the representatives for appropriate financial advice and their business relationship is built on trust.'
        ]
    },
    {
        id: 67,
        part: 'Part I',
        questionText: 'In exercising the duty of care to clients, the ‘good’ state of conduct of a representative is generally the result of 3 motivations in play, namely',
        options: [
            'A. self-interest, affection, and rationalization.',
            'B. self-interest, affection, and peer pressure.',
            'C. self-interest, affection, and moral.',
            'D. self-interest, moral, and monetary incentives.'
        ]
    },
    {
        id: 68,
        part: 'Part I',
        questionText: 'James wants to get some financial planning done for himself. He remembered that his colleague, Joyce, had mentioned before that she has a professional financial advice representative with many years of experience. What would James expect of a ‘professional’?',
        options: [
            'A. He shares what he knows and goes on to recommend a product he thinks that the client should purchase.',
            'B. He listens to his clients, knows his products well to provide the necessary information for them to make informed decisions. He maintains contact with them on a regular basis.',
            'C. He has good academic, and professional qualifications when he started in the business. But he may not have the time for further upgrading because of the time he spends servicing his clients.',
            'D. He is an all-rounder, advising clients on legal matters related to finance, and also on tax planning.'
        ]
    },
    {
        id: 69,
        part: 'Part I',
        questionText: 'Which core value of the Life Assurance Association of Singapore (LIA) calls for insurers to strive to provide favorable outcomes to both their policy owners and shareholders?',
        options: [
            'A. Be professional.',
            'B. Be proactive.',
            'C. Be ethical.',
            'D. Be fair.'
        ]
    },
    {
        id: 70,
        part: 'Part I',
        questionText: 'At the annual review with her financial advice representative, Joyce asked him a question about a policy provision in the product that she had purchased from him. The representative was not sure and said that he would check it out and let her know the following day. After 2 days, Joyce had still not heard from him. This reflects on the representative’s _________',
        options: [
            'A. integrity.',
            'B. biasness.',
            'C. prioritization.',
            'D. competence.'
        ]
    },
    {
        id: 71,
        part: 'Part I',
        questionText: 'In the principle of fairness, one of the concepts is ‘Equality’. This means',
        options: [
            'A. treating everyone in exactly the same way all the time.',
            'B. treating clients in a manner in which the representative would like to be treated.',
            'C. that when differences in treatment are given, there must be justifications with good reasons.',
            'D. the obligation to give each person what is due to him.'
        ]
    },
    {
        id: 72,
        part: 'Part I',
        questionText: 'Financial advice representatives should not misuse or abuse the personal information of clients for their personal benefit. The law that governs this is the',
        options: [
            'A. Personal Data Protection Act (PDPA) 2012.',
            'B. MAS Act 1970.',
            'C. Insurance Act 1966.',
            'D. Financial Advisers Act 2001.'
        ]
    },
    {
        id: 73,
        part: 'Part I',
        questionText: 'Which is an unethical behaviour?',
        options: [
            'A. Conducting a comprehensive fact-find and analysis of the client’s situation.',
            'B. Amendments made to replace policies without offering full disclosure to the client of the consequences.',
            'C. Assisting client with a hospitalisation claim.',
            'D. Explaining to a client the benefits and risks of a product.'
        ]
    },
    {
        id: 74,
        part: 'Part I',
        questionText: 'A representative has asked a client to switch from his current investment product purchased from another financial adviser to the new investment product from his company. He convinced the client that the features are better and offers higher potential returns. The representative has created an activity called _________.',
        options: [
            'A. cross-selling',
            'B. churning',
            'C. twisting',
            'D. misleading disclosure'
        ]
    },
    {
        id: 75,
        part: 'Part I',
        questionText: 'When a representative acts on behalf of his client, he has the duty to act in good faith and trust. There is a ___________ relationship between them.',
        options: [
            'A. business',
            'B. symbiotic',
            'C. legal',
            'D. fiduciary'
        ]
    },
    {
        id: 76,
        part: 'Part I',
        questionText: 'When a representative keeps the money that his client has handed to him for a single-premium policy, he has failed to execute which constitutes ______.',
        options: [
            'A. negligence',
            'B. selfishness',
            'C. lack of care',
            'D. fraud'
        ]
    },
    {
        id: 77,
        part: 'Part I',
        questionText: 'The standards for transparency in the 2nd core principle of fair dealing covers 6 key areas. Which is one of the key areas:',
        options: [
            'A. Fees and charges to be paid.',
            'B. Credit rating of the financial intermediary.',
            'C. Documentation.',
            'D. Responsibilities of the representative.'
        ]
    },
    {
        id: 78,
        part: 'Part I',
        questionText: 'One of the steps of an ethically sound sales process is to explain and illustrate downside risk. The representative should',
        options: [
            'A. focus on the explanation of the key components of the product.',
            'B. ensure that the client knows the scope of the coverage.',
            'C. clearly explain to the client about any disadvantage of the product.',
            'D. ensure that the client knows whether he or the financial institution bears the risk on the performance of the product.'
        ]
    },
    {
        id: 79,
        part: 'Part I',
        questionText: 'An act of omission occurs when',
        options: [
            'A. it is unintentional that the information is left out.',
            'B. misrepresentation is a result of negligence.',
            'C. there is an intention act of deception.',
            'D. an important fact is left out in order to foster a misconception.'
        ]
    },
    {
        id: 80,
        part: 'Part I',
        questionText: 'Which of the following disclosure strategies requires that the seller be obligated to inform the buyer of the risks and other information which the buyer could not reasonably be expected to know, but needs to know.',
        options: [
            'A. Minimal Information Rule.',
            'B. Fairness Rule.',
            'C. Mutual Benefit Rule.',
            'D. Maximal Information Rule.'
        ]
    },
    {
        id: 81,
        part: 'Part I',
        questionText: 'The 3 ethical pitfalls are conflict of interest, misrepresentation and ____________',
        options: [
            'A. unethical misstep of selling unsuitable products.',
            'B. unethical bias.',
            'C. product pushing.',
            'D. unfair dealing.'
        ]
    },
    {
        id: 82,
        part: 'Part I',
        questionText: 'Which of the following will diminish clients’ experience?',
        options: [
            'A. Being concise when explaining to clients.',
            'B. Being proficient and knowledgeable about the products and services.',
            'C. Using technical terms when explaining so as to sound more professional.',
            'D. Tailor explanation to the client according to his needs or situation.'
        ]
    },
    {
        id: 83,
        part: 'Part I',
        questionText: 'Jane’s policy holder was very upset when he received the letter from the insurance company informing him of a premium increase on his hospitalisation policy. How should Jane manage his client’s emotional state?',
        options: [
            'A. Comment that it is only a small increase for a very good product.',
            'B. Actively listen to his concerns and frustrations. Then, find an appropriate solution.',
            'C. Suggest that he switches to another policy with a lower premium.',
            'D. Apologise, and add that there is nothing that she can do about since it is the company’s decision.'
        ]
    },
    {
        id: 84,
        part: 'Part I',
        questionText: 'XYZ Financial Wealth received a letter of complaint from a client about a service experience recently. How can the company handle the complaint?',
        options: [
            'A. If it is a misunderstanding, ignore it.',
            'B. Identify the problem, and the cause of it, followed by possible solutions.',
            'C. If the problem lies with the client, let him know.',
            'D. In the process of negotiations, the needs of the client take precedence over those of the company.'
        ]
    },
    {
        id: 85,
        part: 'Part I',
        questionText: 'During the fact-finding interview, Mr Tang told his representative that he needs to provide for his wife, age 35 and his son, age 8 should he die prematurely. How many years of support does he have to provide for them?',
        options: [
            'A. Wife: 53; Son: 17',
            'B. Wife: 48; Son: 17',
            'C. Wife: 45; Son: 14',
            'D. Wife: 40; Son: 14'
        ]
    },
    {
        id: 86,
        part: 'Part I',
        questionText: 'Who is a ‘selected client’?',
        options: [
            'A. Mr Tay, age 50; Diploma holder; conversant in English.',
            'B. Mr Lim, age 45; GCE ‘’O” level; proficient in English.',
            'C. Mr Goh, age 63; “N” level; proficient only in Chinese.',
            'D. Mr Low, age 58; GCE “O” level; proficient in spoken English.'
        ]
    },
    {
        id: 87,
        part: 'Part I',
        questionText: 'Which is NOT a liquid asset?',
        options: [
            'A. Money in a bank savings account.',
            'B. 6-month Treasury bills.',
            'C. Ordinary shares.',
            'D. Property.'
        ]
    },
    {
        id: 88,
        part: 'Part I',
        questionText: 'Which product is the most appropriate for a 35-year-old individual with a low risk profile, and who would like to retire in 25 years’ time?',
        options: [
            'A. Term insurance policies.',
            'B. Whole life insurance policies.',
            'C. Universal life insurance.',
            'D. Equity investments.'
        ]
    },
    {
        id: 89,
        part: 'Part I',
        questionText: 'Which of the following expenditure is an essential expenditure?',
        options: [
            'A. Vacations.',
            'B. Utilities.',
            'C. Limited edition bag.',
            'D. Entertainment.'
        ]
    },
    {
        id: 90,
        part: 'Part I',
        questionText: 'The statement of net worth (balance sheet) of an individual at a specific point in time gives an indication of',
        options: [
            'A. how he got to his current financial state.',
            'B. his general physical health.',
            'C. his current state of financial health.',
            'D. his protection needs.'
        ]
    },
    {
        id: 91,
        part: 'Part I',
        questionText: 'George’s annual loan repayment is S$ 22 000. His annual take-home pay is S$ 50 000 and his total assets is S$ 220 000. What is his Debt Service ratio?',
        options: [
            'A. 44.0%',
            'B. 10.0%',
            'C. 22.72%',
            'D. 52.0%'
        ]
    },
    {
        id: 92,
        part: 'Part I',
        questionText: 'Available supporting documents are good to have when helping a client construct his personal cash flow statement. Which is NOT one of them?',
        options: [
            'A. Investment statements.',
            'B. Loan statements.',
            'C. Income documents.',
            'D. Professional qualification certificates.'
        ]
    },
    {
        id: 93,
        part: 'Part I',
        questionText: 'Clients should aim to set aside enough to cover for emergency liquidity needs. Investment tools that have liquidity and relatively low risk include',
        options: [
            'A. Equity funds.',
            'B. Property.',
            'C. Singapore Savings Bonds.',
            'D. Derivatives instruments.'
        ]
    },
    {
        id: 94,
        part: 'Part I',
        questionText: 'Mr Lim is looking at what insurance products would be suitable to provide for protection needs. He has a few life insurance policies that were bought over the years. He’s not sure how much insurance coverage is adequate. MAS’ Basic Financial Planning Guide recommends coverage of',
        options: [
            'A. 4 x annual income.',
            'B. 5 x annual income.',
            'C. 9 x annual income.',
            'D. 10 x annual income.'
        ]
    },
    {
        id: 95,
        part: 'Part I',
        questionText: 'At the close of the sale, the prospective buyer must be given some documents. This includes',
        options: [
            'A. policy document.',
            'B. product summary.',
            'C. Customer Knowledge Assessment (CKA).',
            'D. Customer Account Review (CAR).'
        ]
    },
    {
        id: 96,
        part: 'Part I',
        questionText: 'What is the purpose of the Lasting Power of Attorney (LPA)?',
        options: [
            'A. It sets out an individual’s instructions on how he wants his estate to be distributed after his death.',
            'B. It allows one to decide how his CPF savings will be distributed when he passes on.',
            'C. It sets out one’s wishes for future health and personal care.',
            'D. It lets one appoint one or more people that he trusts to act and make decisions on his behalf should he lose mental capacity.'
        ]
    },
    {
        id: 97,
        part: 'Part I',
        questionText: 'Personal circumstances which may require a representative to do a client review include',
        options: [
            'A. the birth a child in the family.',
            'B. changes in the investment market.',
            'C. changes in CPF rules.',
            'D. change of address.'
        ]
    },
    {
        id: 98,
        part: 'Part I',
        questionText: 'When Benny was talking to his friend about insurance, he found that the life insurance policy which his friend has just bought is better than his. There are new features in his friend’s insurance policy that he finds beneficial. He called up his representative to say that he wants to replace his policy. What is a disadvantage of doing so?',
        options: [
            'A. Some of the conditions like the Incontestability Clause under the new policy will be re set.',
            'B. Half of any reversionary bonus accumulated in the replaced policy will be transferred to his new insurance policy.',
            'C. Benny has to seek the approval of his revocable beneficiaries before the replacement can be carried out.',
            'D. The coverage amount of the new policy cannot be higher than his current one.'
        ]
    },
    {
        id: 99,
        part: 'Part I',
        questionText: 'A rule of thumb in planning for investments is that, at least _______ of income should be set aside for retirement and other goals.',
        options: [
            'A. 5%',
            'B. 10%',
            'C. 15%',
            'D. 20%'
        ]
    },
    {
        id: 100,
        part: 'Part I',
        questionText: 'The Basic Financial Planning Guide',
        options: [
            'A. provides a comprehensive set of rules of thumb for the key aspects of a holistic financial plan.',
            'B. highlights government schemes that can be useful.',
            'C. provides simple product options.',
            'D. does all the above.'
        ]
    }
];

export const allQuestions_Set3: QuestionWithAnswer[] = rawQuestions_Set3.map(q => {
    const correctAnswerLetter = answerKeyPart1_Set3[q.id];
    
    if (!correctAnswerLetter) {
        throw new Error(`Could not find answer for question id ${q.id}`);
    }

    // Since options are not prefixed with A., B., etc. in the raw data, we'll use index
    const correctIndex = correctAnswerLetter.charCodeAt(0) - 65; // A=0, B=1, etc.
    const correctAnswer = q.options[correctIndex];

    if (!correctAnswer) {
        throw new Error(`Could not map answer for question id ${q.id} with letter ${correctAnswerLetter}`);
    }
    
    let explanation = 'No explanation available.';
    
    if (q.id === 85) {
        explanation = "Wife's support years: 88 - 35 = 53 years. Son's support years: 25 - 8 = 17 years.";
    }
    if (q.id === 91) {
        explanation = "Debt Service Ratio = Total Annual Loan Repayments / Annual Take-Home Pay. S$ 22,000 / S$ 50,000 = 0.44 or 44.0%.";
    }

    return {
        ...q,
        correctAnswer: correctAnswer,
        explanation
    };
});
