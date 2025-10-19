
import type { QuestionWithAnswer } from '../../types';

const rawQuestions_Audit: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'The Financial Advisers Act had consolidated three previous regulatory regimes. Which is NOT one of the regimes?',
        options: ['A. Futures Trading Act.', 'B. Securities Industry Act.', 'C. Securities & Futures Act.', 'D. Insurance Intermediaries Act.']
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'Which of the following is the mission of the Monetary Authority of Singapore?',
        options: ['A. Promote and sustain economic growth.', 'B. Regulate and control the financial sector.', 'C. Manage Singapore\'s foreign reserves and assets.', 'D. Conduct surveillance of Singapore\'s financial stability.']
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'Which of the following is an investment product under the Financial Advisers Act?',
        options: ['A. Stocks and bonds.', 'B. Loans and mortgages.', 'C. Deposit-taking products.', 'D. General insurance policies.']
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'Which one of the following is the correct basis for making the recommendation?',
        options: ['A. ethical.', 'B. fiduciary.', 'C. reasonable.', 'D. discretionary.']
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'Which of the following is NOT an investment product under the Financial Advisers Act?',
        options: ['A. Life policies.', 'B. Units in a collective investment scheme.', 'C. Futures contract.', 'D. General insurance policies.']
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'When a licensed FA receives any insurance moneys it shall establish and maintain a separate account for its life insurance broking premiums maintained by a',
        options: ['A. FA.', 'B. Bank.', 'C. Insurer.', 'D. MAS.']
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'What is the minimum number of GCE \'O\' Level passes or equivalent that a person must obtain to be appointed as a financial adviser\'s representative?',
        options: ['A. 1.', 'B. 3.', 'C. 5.', 'D. 7.']
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'Under the Customer Knowledge Assessment (CKA) criteria (FAA-N16), a client is deemed to have relevant experience if the client has transacted in a listed SIP at least how many times in the preceding 3 years?',
        options: ['A. 3.', 'B. 5.', 'C. 6.', 'D. 8.']
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'FAs must recover unentitled variable income by no later than the end of ___ calendar quarters subsequent to the measurement quarter.',
        options: ['A. one', 'B. two', 'C. three', 'D. four']
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'What is the period after which a representative\'s exam pass (e.g., RES5) ceases to be valid if they have not commenced providing financial advisory services?',
        options: ['A. 1 year.', 'B. 2 years.', 'C. 3 years.', 'D. 5 years.']
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'For a representative who is paid variable income only, what amount of that variable income must be linked to non-sales KPIs under the Balanced Scorecard (FAA-N20)?',
        options: ['A. 50% of variable income.', 'B. 60% of variable income.', 'C. 75% of variable income.', 'D. 100% of variable income.']
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'An FA is required to lodge a police report for an act that involves fraud or dishonesty. The FA must submit a copy of the police report to the MAS under which Notice?',
        options: ['A. FAA-N14.', 'B. FAA-N15.', 'C. FAA-N16.', 'D. FAA-N20.']
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'How often does an existing financial adviser\'s licence have to be renewed?',
        options: ['A. Annually.', 'B. Biannually.', 'C. Every 3 years.', 'D. No renewal is needed.']
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'An overseas FA advising on non-life policies to eligible customers can operate for a total of not more than ____ days in any 12-month period.',
        options: ['A. 14.', 'B. 30.', 'C. 45.', 'D. 60.']
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'The maximum amount of PII deductible limit for a licensed FA is',
        options: ['A. 20% of the FA\'s net asset value.', 'B. 5% of the FA\'s net asset value.', 'C. S$250,000.', 'D. S$500,000.']
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'The PII policy obtained by a licensed FA must provide coverage of not less than',
        options: ['A. S$250,000.', 'B. S$300,000.', 'C. S$500,000.', 'D. S$1,000,000.']
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'An FA will NOT normally be regarded as independent if it represents less than how many product providers for each class of investment product?',
        options: ['A. Two.', 'B. Three.', 'C. Three and a half.', 'D. Four.']
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'Which one of the following terms should NOT be used to describe a Dual Currency Investment (DCI)?',
        options: ['A. Structured note.', 'B. Structured product.', 'C. Structured deposit.', 'D. Currency-linked investment.']
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'Which is the generally acceptable maximum ratio of a supervisor to sales representatives under the supervision guidelines (FAA-G08)?',
        options: ['A. 1:8', 'B. 1:10', 'C. 1:12', 'D. 1:15']
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'A Trustee must inform the MAS of a breach of SFA Section 289(3) in respect of a CIS within how many business days after becoming aware of the breach?',
        options: ['A. 1 business day.', 'B. 3 business days.', 'C. 7 business days.', 'D. 14 business days.']
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'What is the minimum initial subscription amount for a participant in a single hedge fund?',
        options: ['A. S$50,000.', 'B. S$80,000.', 'C. S$100,000.', 'D. S$150,000.']
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'What is the legislated minimum interest rate guaranteed on the CPF Ordinary Account (OA)?',
        options: ['A. 2.0% per annum.', 'B. 2.5% per annum.', 'C. 3.0% per annum.', 'D. 4.0% per annum.']
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'A member who owns property and meets the 95-year lease requirement is only required to set aside the minimum sum known as the:',
        options: ['A. Full Retirement Sum (FRS).', 'B. Enhanced Retirement Sum (ERS).', 'C. Basic Retirement Sum (BRS).', 'D. Minimum Retirement Sum (MRS).']
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'The maximum amount of savings that a member can set aside in their Retirement Account is known as the:',
        options: ['A. Basic Retirement Sum (BRS).', 'B. Full Retirement Sum (FRS).', 'C. Enhanced Retirement Sum (ERS).', 'D. Minimum Retirement Sum (MRS).']
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'The penalty for acting as a representative without being appointed/registered by an FA is:',
        options: ['A. Fine <= $25,000 or Jail <= 12 months, or both.', 'B. Fine <= $50,000 or Jail <= 2 years, or both.', 'C. Fine <= $10,000 or Jail <= 6 months, or both.', 'D. Fine <= $100,000 or Jail <= 5 years, or both.']
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'The Representative Notification Framework (RNF) regime applies to:',
        options: ['A. licensed financial advisers.', 'B. accredited investors.', 'C. foreign entities.', 'D. excluded financial advisers.']
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'The minimum paid-up capital requirement for an FA that deals in capital markets products (other than derivatives) is:',
        options: ['A. S$150,000.', 'B. S$100,000.', 'C. S$250,000.', 'D. S$300,000.']
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'What is the minimum Core Continuing Professional Development (CPD) hours required annually for a representative?',
        options: ['A. 6 hours.', 'B. 8 hours.', 'C. 10 hours.', 'D. 12 hours.']
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'A representative who deals in investment products (not MTRA/Group Term Life) must complete Supplementary CPD hours of:',
        options: ['A. 10 hours.', 'B. 18 hours.', 'C. 24 hours.', 'D. 20 hours.']
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'A licensed FA must submit its audited accounts and auditor\'s report to the MAS within how many months after the close of the financial year?',
        options: ['A. 3 months.', 'B. 5 months.', 'C. 6 months.', 'D. 7 months.']
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'Which one of the following terms should NOT be used to describe a Dual Currency Investment (DCI)?',
        options: ['A. Structured note.', 'B. Structured product.', 'C. Structured deposit.', 'D. Currency-linked investment.']
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'Which ratio is used to assess a company’s immediate ability to meet its short-term debt obligations by excluding inventory?',
        options: ['A. Current Ratio.', 'B. Debt-to-Equity Ratio.', 'C. Quick Ratio (Acid-Test).', 'D. Net Profit Margin.']
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Recommending an unsuitable product to a client solely because it pays the highest commission is a violation of which ethical pillar?',
        options: ['A. Competence.', 'B. Objectivity.', 'C. Diligence.', 'D. None of the above.']
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'According to the Practical Financial Planning Guide, which core need should typically be prioritized after managing high-interest debt?',
        options: ['A. Retirement Savings.', 'B. Children’s Education.', 'C. Emergency Funds.', 'D. Estate Planning.']
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'When presenting a Product Highlights Sheet (PHS) to a client, which FDO is the financial adviser fulfilling?',
        options: ['A. FDO 1: Suitable products.', 'B. FDO 2: Accurate information.', 'C. FDO 4: Prompt complaint handling.', 'D. FDO 5: Firm culture.']
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'An FA representative failed to meet the annual CPD requirement. This is a violation of which ethical pillar?',
        options: ['A. Integrity.', 'B. Objectivity.', 'C. Diligence.', 'D. Competence.']
    }
];

const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'C', explanation: 'The FAA consolidated the FTA, SIA, and IIA. The SFA is a separate legislative framework. [Ch 1, Consolidation]', chapter: 'FAA & Regulations' },
    2: { correct: 'A', explanation: 'Mission is the \'why\' (growth). B, C, and D are Functions (the \'how\'). [Ch 1, MAS Mission]', chapter: 'FAA & Regulations' },
    3: { correct: 'A', explanation: 'Stocks and bonds are Designated Investment Products (DIPs). General Insurance is excluded. [Ch 1, DIP Definition]', chapter: 'FAA & Regulations' },
    4: { correct: 'C', explanation: 'The legal requirement (FAA S. 36(1)) is a reasonable basis. [Ch 2, Reasonable Basis Rule]', chapter: 'Needs Analysis & Recommendations' },
    5: { correct: 'D', explanation: 'General insurance policies are protection, not investment. [Ch 2, DIP Definition]', chapter: 'Needs Analysis & Recommendations' },
    6: { correct: 'B', explanation: 'Client funds must be segregated in a separate account maintained by a Bank (FAA Reg. 20(1)). [Ch 2, Segregation]', chapter: 'FAA & Regulations' },
    7: { correct: 'B', explanation: 'Minimum academic requirement is 3 GCE \'O\' Level passes (FAA-N13). [Ch 3, Competency]', chapter: 'Licensing & Representatives' },
    8: { correct: 'C', explanation: 'Must have transacted at least 6 times in the preceding 3 years (FAA-N16). [Ch 3, CKA/CAR]', chapter: 'Licensing & Representatives' },
    9: { correct: 'B', explanation: 'Recovery must be completed by the end of two calendar quarters (FAA-N20). [Ch 4, BSC Recovery]', chapter: 'Conduct & Ethics' },
    10: { correct: 'C', explanation: 'Validity ceases after 3 years (FAA-N26). [Ch 4, Exam Validity]', chapter: 'Conduct & Ethics' },
    11: { correct: 'B', explanation: '60% of variable income must be linked to non-sales KPIs. [Ch 4, BSC Linkage]', chapter: 'Conduct & Ethics' },
    12: { correct: 'A', explanation: 'FAA-N14 (Reporting of Misconduct) mandates police report submission for fraud. [Ch 4, Misconduct]', chapter: 'Conduct & Ethics' },
    13: { correct: 'D', explanation: 'FA licenses are continuous and do not require renewal. [Ch 7, Licensing]', chapter: 'Licensing & Representatives' },
    14: { correct: 'D', explanation: 'The extended exemption is 60 days for advising eligible customers (Exemption Order). [Ch 7, Exemption]', chapter: 'Licensing & Representatives' },
    15: { correct: 'A', explanation: 'Deductible must be <= 20% of the FA\'s net asset value (FAA-G01). [Ch 8, PII Limits]', chapter: 'CIS & ILPs' },
    16: { correct: 'C', explanation: 'Minimum PII coverage is S$500,000 (FAA-G01). [Ch 8, PII Limits]', chapter: 'CIS & ILPs' },
    17: { correct: 'D', explanation: 'The non-independent presumption is for less than four product providers (FAA-G05). [Ch 8, Independence]', chapter: 'CIS & ILPs' },
    18: { correct: 'C', explanation: 'The use of "deposit" is prohibited due to the risk of misleading the client (FAA-N11). [Ch 9, DCI Rules]', chapter: 'Market Conduct' },
    19: { correct: 'B', explanation: 'The generally acceptable maximum ratio is 1:10 (FAA-G08). [Ch 10, Supervision]', chapter: 'Supervision' },
    20: { correct: 'B', explanation: 'Breach of SFA 289(3) must be reported within 3 business days (CIS Code). [Ch 11, CIS Governance]', chapter: 'CIS & ILPs' },
    21: { correct: 'C', explanation: 'Minimum subscription for a single hedge fund is S$100,000 (CIS Code App 3). [Ch 11, Hedge Fund]', chapter: 'CIS & ILPs' },
    22: { correct: 'B', explanation: 'The guaranteed minimum interest rate for the OA is 2.5% per annum. [Ch 13, CPF Rates]', chapter: 'CPF & Schemes' },
    23: { correct: 'C', explanation: 'This is the Basic Retirement Sum (BRS), applicable when property is pledged. [Ch 13, Retirement Sums]', chapter: 'CPF & Schemes' },
    24: { correct: 'C', explanation: 'The highest sum available is the Enhanced Retirement Sum (ERS). [Ch 13, Retirement Sums]', chapter: 'CPF & Schemes' },
    25: { correct: 'A', explanation: 'Penalty is Fine <= $25,000 or Jail <= 12 months, or both (FAA S. 27). [Ch 1, Penalties]', chapter: 'FAA & Regulations' },
    26: { correct: 'A', explanation: 'The RNF applies to licensed financial advisers to track their appointed representatives. [Ch 1, RNF]', chapter: 'FAA & Regulations' },
    27: { correct: 'A', explanation: 'Minimum capital for general services is S$150,000 (FAA-G01). [Ch 8, Capital]', chapter: 'CIS & ILPs' },
    28: { correct: 'A', explanation: 'Minimum Core CPD (Ethics/Rules) is 6 hours (FAA-N26). [Ch 4, CPD]', chapter: 'Conduct & Ethics' },
    29: { correct: 'C', explanation: 'Supplementary hours for investment products is 24 hours (Total 30 hours) (FAA-N26). [Ch 4, CPD]', chapter: 'Conduct & Ethics' },
    30: { correct: 'B', explanation: 'The submission deadline is 5 months (FAR). [Ch 7, Reporting]', chapter: 'Licensing & Representatives' },
    31: { correct: 'C', explanation: '"Deposit" is prohibited due to the risk of misleading (FAA-N11). [Ch 9, DCI Rules]', chapter: 'Market Conduct' },
    32: { correct: 'C', explanation: 'The Quick Ratio excludes inventory, providing a more immediate test of liquidity. [Ch 23, Ratios]', chapter: 'Financial Planning' },
    33: { correct: 'B', explanation: 'Primary violation is Objectivity (conflict of interest). [Ch 17, Ethical Pillars]', chapter: 'Conduct & Ethics' },
    34: { correct: 'C', explanation: 'The sequence is Debt -> Emergency Funds -> Protection -> Savings. [Ch 22, Planning Guide]', chapter: 'Financial Planning' },
    35: { correct: 'B', explanation: 'The PHS fulfills FDO 2 (providing clear, accurate, and timely information). [Ch 20, FDOs]', chapter: 'Conduct & Ethics' },
    36: { correct: 'D', explanation: 'Failure to maintain knowledge and training violates Competence (FAA-N26). [Ch 18, Ethical Pillars]', chapter: 'Conduct & Ethics' }
};

export const allQuestions_Audit: QuestionWithAnswer[] = rawQuestions_Audit.map(q => {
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
