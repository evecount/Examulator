'use client';
// --- ML Coherence Corpus (FULL VERBATIM MOCK EXAM DATA SET: Qset 1 & Qset 2) ---
// Note: Answers below reflect the official key for the provided mock PDFs.

export const PART_ONE_QUESTIONS = [
  // --- PART I: RULES (Qset 1: 1-110) ---
  {
    id: 1,
    questionText:
      'The Financial Advisers Act had consolidated three previous regulatory regimes (the "regimes") governing the provision of financial advisory services in Singapore. Which of the following is NOT one of the regimes?',
    options: [
      'Futures Trading Act.',
      'Securities Industry Act.',
      'Securities & Futures Act.',
      'Insurance Intermediaries Act.',
    ],
    correctAnswer: 'Securities & Futures Act.',
    explanation:
      'INCORRECT REGIME. The FAA consolidated the **Insurance Intermediaries Act**, the **Securities Industry Act**, and the **Futures Trading Act**. The **Securities & Futures Act (SFA)** is a separate, major legislative framework. (Chapter 1)',
  },
  {
    id: 2,
    questionText:
      'Which of the following is the mission of the Monetary Authority of Singapore?',
    options: [
      'Promote and sustain economic growth.',
      'Regulate and control the financial sector.',
      "Manage Singapore's foreign reserves and assets.",
      "Conduct surveillance of Singapore's financial stability.",
    ],
    correctAnswer: 'Promote and sustain economic growth.',
    explanation:
      "The mission of the MAS is to **'Promote and sustain economic growth'** and the soundness of Singapore as a financial center. (Chapter 1)",
  },
  {
    id: 3,
    questionText:
      'Which of the following is an investment product under the Financial Advisers Act?',
    options: [
      'Stocks and bonds.',
      'Loans and mortgages.',
      'Deposit-taking products.',
      'General insurance policies.',
    ],
    correctAnswer: 'Stocks and bonds.',
    explanation:
      'The correct answer is **Stocks and bonds**. These are Capital Markets Products and are classified as Designated Investment Products (DIPs) under the FAA. (Chapter 1, DIP Definition)',
  },
  {
    id: 4,
    questionText:
      'You, as a representative, have made a recommendation to your client to purchase an investment product, but the client decides not to follow your recommendation. What should you do?',
    options: [
      'Advise the client that your recommendation is suitable for him and he should therefore proceed with the purchase of the investment product.',
      'Tell the client that you will not be responsible for any losses suffered by him if he does not follow your recommendation.',
      'Document the fact that the client has chosen not to follow your recommendation and that you have highlighted to him the reason why your recommendation is suitable for him.',
      'Inform your supervisor of the matter and seek his advice on how to proceed with the matter.',
    ],
    correctAnswer:
      'Document the fact that the client has chosen not to follow your recommendation and that you have highlighted to him the reason why your recommendation is suitable for him.',
    explanation:
      "When a client rejects a suitable recommendation, the representative's professional duty is to document the client's decision and the fact that the rationale for the recommendation was explained. This protects both the client and the adviser by creating a clear record of the interaction. (Chapter 2, 5)",
  },
  {
    id: 5,
    questionText:
      'A financial adviser is required under the law to have a basis when making a recommendation of a designated investment product to a customer (the "recommendation"). Which one of the following is the correct basis for making the recommendation?',
    options: ['ethical.', 'fiduciary.', 'discretionary.', 'reasonable.'],
    correctAnswer: 'reasonable.',
    explanation:
      "FAA S. 36(1) requires a **reasonable basis** for all recommendations, meaning the adviser has considered the client's needs, objectives, and financial situation. (Chapter 2)",
  },
  {
    id: 6,
    questionText:
      'Which of the following is NOT an investment product under the Financial Advisers Act?',
    options: [
      'Life policies.',
      'Units in a collective investment scheme.',
      'Futures contract.',
      'General insurance policies.',
    ],
    correctAnswer: 'General insurance policies.',
    explanation:
      'General insurance policies are primarily protection and are **not** classified as DIPs under the FAA. (Chapter 2)',
  },
  {
    id: 7,
    questionText:
      'When a licensed FA receives any insurance moneys it shall establish and maintain a separate account for its life insurance broking premiums maintained by a',
    options: ['FA.', 'Bank.', 'Insurer.', 'MAS.'],
    correctAnswer: 'Bank.',
    explanation:
      'FAA Reg. 20(1) requires the separate account for life insurance broking premiums to be maintained by a **Bank** for segregation of client moneys. (Chapter 2)',
  },
  {
    id: 8,
    questionText:
      "What is the minimum number of GCE 'O' Level passes or equivalent that a person must obtain to be appointed as a financial adviser's representative?",
    options: ['1.', '3.', '5.', '7.'],
    correctAnswer: '3.',
    explanation:
      "The minimum academic requirement for a representative is **3 GCE 'O' Level passes** or equivalent (FAA-N13). (Chapter 3)",
  },
  {
    id: 9,
    questionText:
      'Under the Customer Knowledge Assessment (CKA) criteria (FAA-N16), a client is deemed to have relevant experience if the client has transacted in a listed Specified Investment Product (SIP) at least how many times in the preceding 3 years?',
    options: ['3.', '5.', '6.', '8.'],
    correctAnswer: '6.',
    explanation:
      'The client must have transacted at least **6 times** in the preceding 3 years to satisfy the CKA/CAR experience criteria (FAA-N16). (Chapter 3)',
  },
  {
    id: 10,
    questionText:
      'Under the Balanced Scorecard (FAA-N20), financial advisers must recover unentitled variable income from a representative by no later than the end of ___ calendar quarters subsequent to the measurement quarter.',
    options: ['one', 'two', 'three', 'four'],
    correctAnswer: 'two',
    explanation:
      'Recovery must be completed by the end of **two calendar quarters** subsequent to the measurement quarter. (FAA-N20, Chapter 4)',
  },
  {
    id: 11,
    questionText:
      "What is the period after which a representative's exam pass (e.g., RES5) ceases to be valid if they have not commenced providing financial advisory services?",
    options: ['1 year.', '2 years.', '3 years.', '5 years.'],
    correctAnswer: '3 years.',
    explanation:
      'The validity period is **3 years** (FAA-N26). The pass ceases to be valid if the individual does not commence or re-commence providing FA services within three years. (Chapter 4)',
  },
  {
    id: 12,
    questionText:
      'For a representative who is paid variable income only, what amount of that variable income must be linked to non-sales KPIs under the Balanced Scorecard (FAA-N20)?',
    options: [
      '50% of variable income.',
      '60% of variable income.',
      '75% of variable income.',
      '100% of variable income.',
    ],
    correctAnswer: '100% of variable income.',
    explanation:
      'For a representative paid **variable income only**, **100%** must be linked to non-sales KPIs. If paid fixed salary and variable, 100% of the variable is linked. (FAA-N20, Chapter 4)',
  },
  {
    id: 13,
    questionText:
      'An FA is required to lodge a police report for an act that involves fraud or dishonesty. The FA must submit a copy of the police report to the MAS under which Notice?',
    options: ['FAA-N14.', 'FAA-N15.', 'FAA-N16.', 'FAA-N20.'],
    correctAnswer: 'FAA-N14.',
    explanation:
      '**FAA-N14** (Notice on Reporting of Misconduct) requires the submission of a police report copy for acts involving fraud/dishonesty. (Chapter 4)',
  },
  {
    id: 14,
    questionText: "How often does an existing financial adviser's licence have to be renewed?",
    options: ['Annually.', 'Biannually.', 'Every 3 years.', 'No renewal is needed.'],
    correctAnswer: 'No renewal is needed.',
    explanation:
      'FA licenses are continuous and **No renewal is needed**. They remain in force unless revoked by the MAS, subject to annual fee payment. (Chapter 7)',
  },
  {
    id: 15,
    questionText:
      'An overseas FA advising on non-life policies to eligible customers (accredited/institutional) can operate for a total of not more than ____ days in any 12-month period.',
    options: ['14.', '30.', '45.', '60.'],
    correctAnswer: '30.',
    explanation:
      'Overseas FA (Extended exemption) can operate for **not more than 30 days** in any 12-month period if they restrict advice to accredited/institutional clients. (Chapter 7, Exemption Order)',
  },
  {
    id: 16,
    questionText: 'The maximum amount of PII deductible limit for a licensed FA is',
    options: [
      "5% of the FA's net asset value.",
      "20% of the FA's net asset value.",
      'S$250,000.',
      'S$500,000.',
    ],
    correctAnswer: "20% of the FA's net asset value.",
    explanation:
      "The deductible limit must be **not more than 20% of the FA's net asset value** (FAA-G01). (Chapter 8)",
  },
  {
    id: 17,
    questionText:
      'The PII policy obtained by a licensed FA must provide coverage of not less than',
    options: ['S$250,000.', 'S$300,000.', 'S$500,000.', 'S$1,000,000.'],
    correctAnswer: 'S$500,000.',
    explanation:
      'The minimum limit of indemnity required for PII is **S$500,000** (FAA-G01). (Chapter 8)',
  },
  {
    id: 18,
    questionText:
      'A financial adviser will NOT normally be regarded as independent if it represents less than how many product providers for each class of investment product?',
    options: ['Two.', 'Three.', 'Three and a half.', 'Four.'],
    correctAnswer: 'Four.',
    explanation:
      'The rule of thumb is representing **less than four product providers** for each class of investment product (FAA-G05). (Chapter 8)',
  },
  {
    id: 19,
    questionText:
      'Which one of the following terms should NOT be used to describe a Dual Currency Investment (DCI)?',
    options: [
      'Structured note.',
      'Structured product.',
      'Structured deposit.',
      'Currency-linked investment.',
    ],
    correctAnswer: 'Structured deposit.',
    explanation:
      "The use of **'Structured deposit'** or 'deposit' is explicitly prohibited to avoid misleading the client about the principal guarantee (FAA-N11). (Chapter 9)",
  },
  {
    id: 20,
    questionText:
      'Which of the following is the generally acceptable maximum ratio of a supervisor to sales representatives under the supervision guidelines (FAA-G08)?',
    options: ['1:8', '1:10', '1:12', '1:15'],
    correctAnswer: '1:10',
    explanation:
      'The general expectation is a ratio of **1 supervisor to every 10 representatives** for sales roles to ensure effective oversight. (FAA-G08, Chapter 10)',
  },
  {
    id: 21,
    questionText:
      'A Trustee must inform the MAS of a breach of SFA Section 289(3) in respect of a CIS within how many business days after becoming aware of the breach?',
    options: ['1 business day.', '3 business days.', '7 business days.', '14 business days.'],
    correctAnswer: '3 business days.',
    explanation:
      'Notification must be made **within three business days** (Chapter 11, CIS Governance).',
  },
  {
    id: 22,
    questionText:
      'What is the minimum initial subscription amount for a participant in a single hedge fund?',
    options: ['S$50,000.', 'S$80,000.', 'S$100,000.', 'S$150,000.'],
    correctAnswer: 'S$100,000.',
    explanation:
      'The minimum initial subscription for a single hedge fund is **S$100,000** (Chapter 11, Hedge Funds Appendix).',
  },
  {
    id: 23,
    questionText:
      'What is the legislated minimum interest rate guaranteed on the CPF Ordinary Account (OA)?',
    options: ['2.0% per annum.', '2.5% per annum.', '3.0% per annum.', '4.0% per annum.'],
    correctAnswer: '2.5% per annum.',
    explanation:
      'The minimum interest rate guaranteed on the CPF Ordinary Account (OA) is **2.5%** per annum. (Chapter 13, CPF Accounts)',
  },
  {
    id: 24,
    questionText:
      'A member who owns property and meets the 95-year lease requirement is only required to set aside the minimum sum known as the:',
    options: [
      'Full Retirement Sum (FRS).',
      'Enhanced Retirement Sum (ERS).',
      'Basic Retirement Sum (BRS).',
      'Minimum Retirement Sum (MRS).',
    ],
    correctAnswer: 'Basic Retirement Sum (BRS).',
    explanation:
      'This refers to the **Basic Retirement Sum (BRS)**, which allows property owners to withdraw savings above this level. (Chapter 13, Retirement Sums)',
  },
  {
    id: 25,
    questionText:
      'The maximum amount of savings that a member can set aside in their Retirement Account is known as the:',
    options: [
      'Basic Retirement Sum (BRS).',
      'Full Retirement Sum (FRS).',
      'Enhanced Retirement Sum (ERS).',
      'Minimum Retirement Sum (MRS).',
    ],
    correctAnswer: 'Enhanced Retirement Sum (ERS).',
    explanation:
      'This is the **Enhanced Retirement Sum (ERS)**, the maximum amount members can set aside to receive the highest CPF LIFE payouts. (Chapter 13, Retirement Sums)',
  },
  {
    id: 26,
    questionText:
      'FAA-N20 is the notice on requirements for the remuneration framework for representatives and supervisors (“balanced scorecard framework”), and independent sales audit unit. Which one of the following grades is NOT a grade to be assigned to a representative under the balanced scorecard framework?',
    options: ['A', 'B', 'C', 'F'],
    correctAnswer: 'F',
    explanation:
      'The grades assigned under the BSC framework are A, B, C, D, and E. There is no grade **F**. (FAA-N20, Chapter 4)',
  },
  {
    id: 27,
    questionText:
      'The penalty for acting as a representative without being appointed/registered by an FA is:',
    options: [
      'Fine $\\le S\\$50,000$ or Jail $\\le 12$ months, or both.',
      'Fine $\\le S\\$25,000$ or Jail $\\le 7$ years, or both.',
      'Fine $\\le S\\$25,000$ or Jail $\\le 12$ months, or both.',
      'Fine $\\le S\\$100,000$ or Jail $\\le 2$ years, or both.',
    ],
    correctAnswer: 'Fine $\\le S\\$25,000$ or Jail $\\le 12$ months, or both.',
    explanation:
      'The penalty for acting as a representative without appointment is Fine $\\le S\\$25,000$ or Jail $\\le 12$ months, or both (FAA S. 27). (Chapter 1)',
  },
  {
    id: 28,
    questionText:
      'The maximum period for which the dealing in units of a CIS may be suspended is:',
    options: ['14 days.', '20 days.', '21 days.', '30 days.'],
    correctAnswer: '21 days.',
    explanation:
      'Suspension must cease **within 21 days**, subject to weekly review by the Trustee (Chapter 11, CIS Code).',
  },
  {
    id: 29,
    questionText:
      'What is the additional interest that a CPF member aged 55 and above receives on the first S$30,000 of their combined CPF balances?',
    options: ['1% per annum.', '1.5% per annum.', '2.5% per annum.', '2% per annum.'],
    correctAnswer: '1% per annum.',
    explanation:
      'They receive an extra **1%** interest on the first S\\$30,000 in the Retirement Account, on top of the 1% on the first S$60,000 of combined balances. For simplicity, the direct answer is often cited as 1% on top of existing interest. (Chapter 13, CPF).',
  },
  {
    id: 30,
    questionText:
      'Which of the following is NOT one of the Four Pillars of Professionalism for Financial Advisers?',
    options: ['Integrity.', 'Objectivity.', 'Diligence.', 'Profitability.'],
    correctAnswer: 'Profitability.',
    explanation:
      'The four pillars are **Integrity, Objectivity, Diligence and Due Care, and Competence**. Profitability is not a pillar of professionalism. (Chapter 15)',
  },
  {
    id: 31,
    questionText:
      "A firm's culture and practices promote fair dealing. This is categorized under which Fair Dealing Outcome (FDO)?",
    options: ['FDO 1.', 'FDO 3.', 'FDO 5.', 'FDO 4.'],
    correctAnswer: 'FDO 1.',
    explanation:
      "**FDO 1** states that Fair dealing is central to the firm's corporate culture (GFA-G06). (Chapter 19)",
  },
  {
    id: 32,
    questionText:
      'Which step in the Financial Needs Analysis (FNA) process is the Fact Find section primarily part of?',
    options: [
      'Step 1: Establishing the relationship.',
      'Step 2: Gathering client information.',
      'Step 3: Analyzing and developing the plan.',
      'Step 4: Presenting and implementing the plan.',
    ],
    correctAnswer: 'Step 2: Gathering client information.',
    explanation:
      'The **Fact Find** is the core component of **Step 2: Gathering client information** (Chapter 21).',
  },
  {
    id: 33,
    questionText:
      'Which ratio is used to assess a company’s immediate ability to meet its short-term debt obligations by excluding inventory?',
    options: [
      'Current Ratio.',
      'Debt-to-Equity Ratio.',
      'Quick Ratio (Acid-Test).',
      'Net Profit Margin.',
    ],
    correctAnswer: 'Quick Ratio (Acid-Test).',
    explanation:
      'The **Quick Ratio (Acid-Test)** excludes inventory, providing a more conservative measure of immediate liquidity. (Chapter 23, Liquidity Ratios)',
  },
  {
    id: 34,
    questionText:
      'Recommending an unsuitable product to a client solely because it pays the highest commission is a violation of which ethical pillar?',
    options: ['Competence.', 'Objectivity.', 'Diligence.', 'None of the above.'],
    correctAnswer: 'Objectivity.',
    explanation:
      "This violates **Objectivity**, as the representative's recommendation is biased by a conflict of interest (the commission). (Chapter 15/17)",
  },
  {
    id: 35,
    questionText:
      'According to the Practical Financial Planning Guide (Chapter 22), which core need should typically be prioritized after managing high-interest debt?',
    options: [
      'Retirement Savings.',
      'Children’s Education.',
      'Emergency Funds.',
      'Estate Planning.',
    ],
    correctAnswer: 'Emergency Funds.',
    explanation:
      'The guide prioritizes establishing **Emergency Funds** immediately after managing high-interest debt, as liquidity is essential. (Chapter 22)',
  },
  {
    id: 36,
    questionText:
      'When presenting a Product Highlights Sheet (PHS) to a client, which FDO is the financial adviser fulfilling?',
    options: [
      'FDO 1: Suitable products.',
      'FDO 2: Accurate information.',
      'FDO 4: Prompt complaint handling.',
      'FDO 5: Firm culture.',
    ],
    correctAnswer: 'FDO 2: Accurate information.',
    explanation:
      'The PHS is a mandatory tool for providing clear, accurate, and timely product information, fulfilling **FDO 2**. (Chapter 20)',
  },
  {
    id: 37,
    questionText:
      'An FA representative failed to meet the annual CPD requirement. This is a violation of which ethical pillar?',
    options: ['Integrity.', 'Objectivity.', 'Diligence.', 'Competence.'],
    correctAnswer: 'Competence.',
    explanation:
      'Failing to maintain the required professional knowledge and training violates **Competence**. (Chapter 15/18)',
  },
  {
    id: 38,
    questionText: 'The MAS is responsible for all of the following EXCEPT:',
    options: [
      'Acting as the central bank of Singapore.',
      'Managing the official foreign reserves.',
      'Issuing currency.',
      'Setting income tax rates.',
    ],
    correctAnswer: 'Setting income tax rates.',
    explanation:
      'Setting income tax rates is the responsibility of the Ministry of Finance, not the MAS. (Chapter 1)',
  },
  {
    id: 39,
    questionText: 'An advertisement for an investment product must NOT be:',
    options: ['Informative.', 'Clear.', 'False or misleading.', 'Prominently displayed.'],
    correctAnswer: 'False or misleading.',
    explanation: 'Under FAA-N11, advertisements must not be false or misleading. (Chapter 9)',
  },
  {
    id: 40,
    questionText:
      'Which of the following is considered a "complex product" and requires a Customer Knowledge Assessment (CKA)?',
    options: [
      'Shares listed on the SGX Mainboard.',
      'Singapore Government Bonds.',
      'Structured Deposits.',
      'Units in a money market fund.',
    ],
    correctAnswer: 'Structured Deposits.',
    explanation:
      'Structured Deposits are considered Specified Investment Products (SIPs) and are subject to CKA requirements. (Chapter 3)',
  },
  {
    id: 41,
    questionText:
      "The Balanced Scorecard framework is designed to assess the quality of a representative's advisory and sales process. Which of the following is NOT a category in the BSC?",
    options: [
      "Understanding of client's needs.",
      'Suitability of recommendations.',
      'Adequacy of information disclosure.',
      'Number of new clients acquired.',
    ],
    correctAnswer: 'Number of new clients acquired.',
    explanation:
      'The Balanced Scorecard focuses on the quality of advice, not purely on sales volume like the number of new clients. (FAA-N20, Chapter 4)',
  },
  {
    id: 42,
    questionText: 'A financial adviser must keep records of documents for a minimum of:',
    options: ['3 years.', '5 years.', '7 years.', '10 years.'],
    correctAnswer: '5 years.',
    explanation: 'FAA-N03 requires that records be kept for a minimum of 5 years. (Chapter 5)',
  },
  {
    id: 43,
    questionText: 'A "related party" of a financial adviser includes all of the following EXCEPT:',
    options: [
      'Its director or partner.',
      'Its representative.',
      'A spouse of its director.',
      'A client of the financial adviser.',
    ],
    correctAnswer: 'A client of the financial adviser.',
    explanation:
      "A client is not considered a related party in the context of the FAA's conflict of interest rules. (Chapter 6)",
  },
  {
    id: 44,
    questionText:
      'An exempt financial adviser is one that provides services to no more than ____ accredited investors.',
    options: ['10', '20', '30', '50'],
    correctAnswer: '30',
    explanation:
      'An exempt FA can serve up to 30 accredited investors without needing a full license. (Chapter 7)',
  },
  {
    id: 45,
    questionText: 'An independent financial adviser (IFA) CANNOT receive any commission that is:',
    options: [
      'Volume-based.',
      'Fee-based.',
      'Calculated as a percentage of the investment.',
      'Paid directly by the client.',
    ],
    correctAnswer: 'Volume-based.',
    explanation:
      'To maintain independence, an IFA should not receive commissions that are dependent on the volume of business placed with a product provider. (FAA-G05, Chapter 8)',
  },
  {
    id: 46,
    questionText: 'A Product Highlights Sheet (PHS) must be given to a client:',
    options: [
      'After the sale is completed.',
      'At the point of sale or offer.',
      "Only upon the client's request.",
      'Within 7 days of the sale.',
    ],
    correctAnswer: 'At the point of sale or offer.',
    explanation:
      'The PHS must be provided to the client at the point of sale or offer to allow for an informed decision. (Chapter 9)',
  },
  {
    id: 47,
    questionText:
      'A supervisor is responsible for which of the following activities of their representatives?',
    options: [
      'Marketing and prospecting activities.',
      'Sales process and quality of advice.',
      'Client entertainment.',
      'All of the above.',
    ],
    correctAnswer: 'Sales process and quality of advice.',
    explanation:
      'The primary role of a supervisor is to oversee the sales process and ensure the quality and suitability of the advice given by representatives. (FAA-G08, Chapter 10)',
  },
  {
    id: 48,
    questionText:
      'A Collective Investment Scheme (CIS) must have a trustee that is independent of the:',
    options: ['Scheme participants.', 'Fund manager.', 'Auditor.', 'Regulator.'],
    correctAnswer: 'Fund manager.',
    explanation:
      'The trustee must be independent of the fund manager to ensure there are checks and balances in the governance of the CIS. (Chapter 11)',
  },
  {
    id: 49,
    questionText: 'Which of the following is NOT a type of life insurance policy?',
    options: [
      'Term life.',
      'Endowment policy.',
      'Investment-linked policy (ILP).',
      'Motor insurance policy.',
    ],
    correctAnswer: 'Motor insurance policy.',
    explanation: 'Motor insurance is a type of general insurance, not life insurance. (Chapter 12)',
  },
  {
    id: 50,
    questionText:
      'CPF LIFE is a national longevity insurance scheme that provides a monthly payout for how long?',
    options: [
      'For 20 years.',
      'Until age 85.',
      'Until age 90.',
      'For as long as the member lives.',
    ],
    correctAnswer: 'For as long as the member lives.',
    explanation:
      "CPF LIFE (Lifelong Income For the Elderly) is an annuity scheme that provides monthly payouts for the entire duration of the member's life. (Chapter 13)",
  },
  {
    id: 51,
    questionText:
      'There is a change in the collateral policy from that disclosed in the product summary of an investment linked policy sub-fund (the "change"). The insurer must inform the relevant Authority within a certain time-period before the change is to take effect (the "time-period"). Which one of following is the time-period?',
    options: ['Within 1 month.', 'Within 2 months.', 'Within 3 months.', 'Within 4 months.'],
    correctAnswer: 'Within 1 month.',
    explanation:
      'The insurer must inform the relevant Authority at least 1 month before the change in the collateral policy takes effect. (CIS Code)',
  },
  {
    id: 52,
    questionText:
      'Under the Insurance Act, a nomination of a beneficiary for an insurance policy can be made by:',
    options: [
      'The beneficiary.',
      'The insurance company.',
      'The policy owner.',
      'The financial adviser.',
    ],
    correctAnswer: 'The policy owner.',
    explanation:
      'Only the policy owner has the right to nominate beneficiaries for their insurance policy. (Chapter 14)',
  },
  {
    id: 53,
    questionText: 'The "Do Not Call" (DNC) Registry provisions under the PDPA apply to:',
    options: [
      'All forms of communication',
      'Emails and letters',
      'Voice calls, text messages, and faxes',
      'Social media messages',
    ],
    correctAnswer: 'Voice calls, text messages, and faxes',
    explanation:
      'The DNC Registry covers telemarketing messages sent to Singapore telephone numbers, including voice calls, SMS/MMS, and faxes. (PDPA, Chapter 16)',
  },
  {
    id: 54,
    questionText: 'A conflict of interest arises when:',
    options: [
      'A client disagrees with a recommendation.',
      "An adviser's personal interest influences their professional advice.",
      'An adviser is paid via commissions.',
      'An adviser recommends a product from их own company.',
    ],
    correctAnswer: "An adviser's personal interest influences their professional advice.",
    explanation:
      'A conflict of interest occurs when the personal interests of the adviser or their firm could potentially compromise their duty to act in the best interest of the client. (Chapter 17)',
  },
  {
    id: 55,
    questionText:
      'Continuing Professional Development (CPD) for financial adviser representatives aims to ensure:',
    options: [
      'Higher sales targets are met.',
      'Representatives remain competent and up-to-date.',
      'Compliance with marketing guidelines.',
      'Client complaints are minimized.',
    ],
    correctAnswer: 'Representatives remain competent and up-to-date.',
    explanation:
      'The primary purpose of CPD is to ensure that representatives maintain and enhance their knowledge and skills to provide competent advice. (FAA-N26, Chapter 4/18)',
  },
  {
    id: 56,
    questionText: 'The Fair Dealing Outcomes (FDO) apply to:',
    options: [
      'Banks only.',
      'Insurance companies only.',
      'All financial institutions regulated by MAS.',
      'Investment banks only.',
    ],
    correctAnswer: 'All financial institutions regulated by MAS.',
    explanation:
      'The Fair Dealing Outcomes are a set of principles that MAS expects all regulated financial institutions to observe. (Chapter 19)',
  },
  {
    id: 57,
    questionText: 'Which of the following would be considered a "vulnerable client"?',
    options: [
      'A high-net-worth individual.',
      'A client with a PhD in finance.',
      'A client who is not proficient in the language the advice is given in.',
      'A client who asks many questions.',
    ],
    correctAnswer: 'A client who is not proficient in the language the advice is given in.',
    explanation:
      'Vulnerable clients may include those who have difficulty understanding the advice due to language barriers, age, or mental capacity. (Chapter 20)',
  },
  {
    id: 58,
    questionText: 'The "Know Your Client" (KYC) process is primarily for:',
    options: [
      'Marketing new products to the client.',
      'Building a friendly relationship.',
      "Understanding the client's financial situation, needs, and objectives.",
      'Completing administrative paperwork.',
    ],
    correctAnswer: "Understanding the client's financial situation, needs, and objectives.",
    explanation:
      'KYC is the cornerstone of providing suitable advice. It involves gathering and analyzing client information to make appropriate recommendations. (Chapter 21)',
  },
  {
    id: 59,
    questionText: "A client's risk tolerance is a measure of their:",
    options: [
      'Ability to take financial risks.',
      'Willingness to take financial risks.',
      'Need to take financial risks.',
      'Understanding of financial risks.',
    ],
    correctAnswer: 'Willingness to take financial risks.',
    explanation:
      'Risk tolerance refers to the level of market volatility and potential loss a client is emotionally and psychologically comfortable with. (Chapter 22)',
  },
  {
    id: 60,
    questionText: 'If a company has a high debt-to-equity ratio, it indicates:',
    options: ['High liquidity.', 'High profitability.', 'High financial leverage.', 'Low operational efficiency.'],
    correctAnswer: 'High financial leverage.',
    explanation:
      'A high debt-to-equity ratio means the company is heavily financed by debt, which indicates high financial leverage and potentially higher risk. (Chapter 23)',
  },
  {
    id: 61,
    questionText:
      'John Doe, a representative of ABC Advisers, is asked to conduct a training course on financial planning for a group of company directors. Which of the following statements is TRUE?',
    options: [
      'John Doe can conduct the training without any restrictions.',
      'John Doe can only conduct the training if he is a salaried employee.',
      'John Doe is deemed to be acting for ABC Advisers when conducting the training.',
      'John Doe needs to obtain a separate licence to conduct the training.',
    ],
    correctAnswer: 'John Doe is deemed to be acting for ABC Advisers when conducting the training.',
    explanation:
      'A representative is always deemed to be acting on behalf of their principal (the FA firm) when carrying out any financial advisory service or related activity. (FAA)',
  },
  {
    id: 62,
    questionText: 'Systematic risk, also known as market risk, is the risk that:',
    options: [
      'Can be eliminated through diversification.',
      'Is specific to a particular company or industry.',
      'Affects the entire market and cannot be diversified away.',
      "Is related to a company's management.",
    ],
    correctAnswer: 'Affects the entire market and cannot be diversified away.',
    explanation:
      'Systematic risk is inherent to the overall market (e.g., interest rate changes, economic recessions) and affects all investments to some degree. (Chapter 24)',
  },
  {
    id: 63,
    questionText:
      'Treating Customers Fairly (TCF) is a key regulatory initiative that is demonstrated through:',
    options: [
      'The Fair Dealing Outcomes.',
      'The Balanced Scorecard.',
      'The Code of Ethics.',
      'The KYC process.',
    ],
    correctAnswer: 'The Fair Dealing Outcomes.',
    explanation:
      'MAS has embedded the principles of Treating Customers Fairly within the five Fair Dealing Outcomes. (Chapter 19)',
  },
  {
    id: 64,
    questionText: 'A person must not act as a financial adviser unless they are:',
    options: [
      'A licensed financial adviser.',
      'An exempt financial adviser.',
      'A registered insurance broker.',
      'Either A or B.',
    ],
    correctAnswer: 'Either A or B.',
    explanation:
      "A person must either hold a financial adviser's licence or be an exempt financial adviser to provide financial advisory services. (Chapter 3/7)",
  },
  {
    id: 65,
    questionText:
      'The minimum number of Core CPD hours that a representative must complete annually is:',
    options: ['5 hours.', '9 hours.', '10 hours.', '15 hours.'],
    correctAnswer: '9 hours.',
    explanation:
      'Representatives are required to complete a minimum of 9 Core CPD hours per year under FAA-N26. (Chapter 4)',
  },
  {
    id: 66,
    questionText: 'Which of the following information is NOT typically found in a Fact-Find form?',
    options: [
      "Client's financial objectives.",
      "Client's risk tolerance.",
      "Client's employment history.",
      "Client's favourite hobbies.",
    ],
    correctAnswer: "Client's favourite hobbies.",
    explanation:
      "While building rapport is important, a client's hobbies are not a required or essential component of a formal fact-find for financial analysis. (Chapter 21)",
  },
  {
    id: 67,
    questionText: 'An FA must disclose any conflict of interest to the client:',
    options: ['Verbally.', 'In writing.', 'Only if the client asks.', 'After the transaction is complete.'],
    correctAnswer: 'In writing.',
    explanation:
      'Disclosure of conflicts of interest must be made in writing to ensure there is a clear record and the client fully understands the situation. (Chapter 6/17)',
  },
  {
    id: 68,
    questionText:
      'The base capital requirement for a licensed financial adviser that advises on investment products but does not handle client money is:',
    options: ['S$100,000.', 'S$150,000.', 'S$300,000.', 'S$500,000.'],
    correctAnswer: 'S$150,000.',
    explanation:
      'The base capital requirement for an FA that does not handle client money or custody is S$150,000. (FAA-N13, Chapter 8)',
  },
  {
    id: 69,
    questionText:
      'A warning statement in an advertisement for a non-listed, non-rated debenture should state that the product is:',
    options: [
      'Suitable for all investors.',
      'Guaranteed by the government.',
      'An unlisted and unrated security.',
      'A low-risk investment.',
    ],
    correctAnswer: 'An unlisted and unrated security.',
    explanation:
      'The warning statement must clearly inform potential investors of the nature of the security, including that it is unlisted and unrated, to highlight the risks. (FAA-N11, Chapter 9)',
  },
  {
    id: 70,
    questionText: 'A restricted Collective Investment Scheme (CIS) is one that is offered only to:',
    options: [
      'Retail investors.',
      'Accredited and institutional investors.',
      'CPF members.',
      'The general public.',
    ],
    correctAnswer: 'Accredited and institutional investors.',
    explanation:
      'Restricted schemes are not available to the retail public and are offered exclusively to sophisticated investors like accredited and institutional investors. (Chapter 11)',
  },
  {
    id: 71,
    questionText:
      'A CPF member can use their Ordinary Account (OA) savings to invest under the CPF Investment Scheme (CPFIS) after setting aside:',
    options: ['S$10,000.', 'S$20,000.', 'S$30,000.', 'S$40,000.'],
    correctAnswer: 'S$20,000.',
    explanation:
      'A member must set aside S$20,000 in their OA before they can invest the excess savings under CPFIS-OA. (Chapter 13)',
  },
  {
    id: 72,
    questionText: 'The Financial Advisers Act (FAA) is administered by:',
    options: [
      'The Ministry of Finance (MOF).',
      'The Singapore Exchange (SGX).',
      'The Monetary Authority of Singapore (MAS).',
      'The Association of Banks in Singapore (ABS).',
    ],
    correctAnswer: 'The Monetary Authority of Singapore (MAS).',
    explanation:
      'The MAS is the integrated regulator for the financial industry in Singapore and is responsible for administering the FAA. (Chapter 1)',
  },
  {
    id: 73,
    questionText:
      "A \"reasonable basis\" for a recommendation does NOT require the adviser to consider the client's:",
    options: [
      'Investment objectives.',
      'Financial situation.',
      'Particular needs.',
      'Preferred stockbroker.',
    ],
    correctAnswer: 'Preferred stockbroker.',
    explanation:
      "While a client's preferences can be noted, the adviser's duty is to base the recommendation on the client's objectives, financial situation, and needs, not their broker preference. (FAA S. 36, Chapter 2)",
  },
  {
    id: 74,
    questionText:
      'To be classified as an "accredited investor", an individual must have net personal assets exceeding:',
    options: ['S$1 million.', 'S$2 million.', 'S$3 million.', 'S$5 million.'],
    correctAnswer: 'S$2 million.',
    explanation:
      'An individual is an accredited investor if their net personal assets exceed S$2 million (or their income in the preceding 12 months is not less than S$300,000). (Securities and Futures (Classes of Investors) Regulations)',
  },
  {
    id: 75,
    questionText:
      'A representative with a "Good" sales and advisory process grade under the Balanced Scorecard will have their remuneration:',
    options: ['Fully paid out.', 'Partially deferred.', 'Reduced by 10%.', 'Forfeited.'],
    correctAnswer: 'Fully paid out.',
    explanation:
      'A "Good" grade indicates that the representative has met the required standards, and their variable remuneration can be paid out in full. (FAA-N20, Chapter 4)',
  },
  {
    id: 76,
    questionText:
      'If a client refuses to provide complete information during the fact-finding process, the financial adviser should:',
    options: [
      'Proceed with a recommendation based on the partial information.',
      'Guess the missing information.',
      'Warn the client of the consequences and document the refusal.',
      'Refuse to provide any service.',
    ],
    correctAnswer: 'Warn the client of the consequences and document the refusal.',
    explanation:
      "The adviser must explain to the client that the lack of information may lead to an unsuitable recommendation and must document this warning and the client's decision. (FAA-N16, Chapter 3/5)",
  },
  {
    id: 77,
    questionText: 'The register of representatives is maintained by:',
    options: [
      'The individual financial advisers.',
      'The MAS.',
      'The Singapore Accountancy Commission.',
      'The Institute of Banking and Finance.',
    ],
    correctAnswer: 'The MAS.',
    explanation:
      'The MAS maintains a public Register of Representatives, which contains particulars of all individuals who provide financial advisory services. (Chapter 7)',
  },
  {
    id: 78,
    questionText: 'A licensed financial adviser must maintain a minimum Net Asset Value (NAV) of:',
    options: [
      'S$100,000 at all times.',
      'S$150,000 at all times.',
      'The higher of its base capital or financial resources requirement.',
      'The value of their PII cover.',
    ],
    correctAnswer: 'The higher of its base capital or financial resources requirement.',
    explanation:
      'An FA must maintain a minimum NAV that is the higher of its paid-up ordinary share capital or its financial resources, which should not fall below the base capital requirement. (FAA-N13, Chapter 8)',
  },
  {
    id: 79,
    questionText:
      'The manager of a Collective Investment Scheme (CIS) has a primary duty to:',
    options: ['The trustee.', 'The MAS.', 'The holders of the units in the scheme.', 'The auditors.'],
    correctAnswer: 'The holders of the units in the scheme.',
    explanation:
      "The manager's foremost fiduciary duty is to act in the best interests of the unitholders of the scheme. (SFA Part 13, Chapter 11)",
  },
  {
    id: 80,
    questionText:
      "What is the current CPF contribution rate for an employee aged 55 and below (for the employer's contribution)?",
    options: ['15%', '17%', '20%', '23%'],
    correctAnswer: '17%',
    explanation:
      "For employees aged 55 and below, the employer contributes 17% of their monthly wages to their CPF account. (Chapter 13)",
  },
  {
    id: 81,
    questionText: 'A "revocable nomination" under the Insurance Act means that the policy owner can:',
    options: [
      'Never change the beneficiary.',
      "Change the beneficiary only with the beneficiary's consent.",
      'Change the beneficiary without their consent.',
      'Only make a nomination once.',
    ],
    correctAnswer: 'Change the beneficiary without their consent.',
    explanation:
      'A revocable nomination gives the policy owner the flexibility to change or revoke the nomination at any time without needing the consent of the nominated beneficiaries. (Chapter 14)',
  },
  {
    id: 82,
    questionText: 'The ethical principle of "Confidentiality" requires an adviser to:',
    options: [
      'Share client information with colleagues for training purposes.',
      'Keep all client information private and not disclose it without permission.',
      'Disclose client information if it benefits the adviser.',
      'Only keep financial information confidential.',
    ],
    correctAnswer: 'Keep all client information private and not disclose it without permission.',
    explanation:
      'Confidentiality is a cornerstone of the client-adviser relationship, requiring that all client information be protected unless disclosure is required by law or permitted by the client. (Chapter 15/16)',
  },
  {
    id: 83,
    questionText:
      'Which Fair Dealing Outcome relates to providing clients with suitable recommendations and advice?',
    options: ['Outcome 1', 'Outcome 2', 'Outcome 3', 'Outcome 4'],
    correctAnswer: 'Outcome 3',
    explanation: 'Fair Dealing Outcome 3 states that "Customers receive suitable advice". (Chapter 19)',
  },
  {
    id: 84,
    questionText: 'What is the primary purpose of a "Letter of Authorisation" in the FNA process?',
    options: [
      "To confirm the client's identity.",
      'To allow the adviser to execute trades on behalf of the client.',
      "To permit the adviser to obtain information from the client's existing financial institutions.",
      'To formalize the client-adviser relationship.',
    ],
    correctAnswer:
      "To permit the adviser to obtain information from the client's existing financial institutions.",
    explanation:
      "This letter authorises the adviser to gather data on the client's existing policies and investments, which is crucial for a comprehensive analysis. (Chapter 21)",
  },
  {
    id: 85,
    questionText: "A client's \"investment horizon\" refers to:",
    options: [
      'The amount of money they plan to invest.',
      'The level of risk they are willing to take.',
      'The length of time they expect to hold an investment.',
      'The geographical region they want to invest in.',
    ],
    correctAnswer: 'The length of time they expect to hold an investment.',
    explanation:
      'The investment horizon is the time period over which an investor expects to hold their investments before they need to liquidate them for a specific goal. (Chapter 22)',
  },
  {
    id: 86,
    questionText: 'Inflation risk is the risk that:',
    options: [
      'An investment will default.',
      'The value of an investment will decline.',
      'The returns from an investment will not keep pace with the rising cost of living.',
      'The currency of the investment will weaken.',
    ],
    correctAnswer:
      'The returns from an investment will not keep pace with the rising cost of living.',
    explanation:
      'Inflation risk, or purchasing power risk, is the danger that the real return on an investment (after accounting for inflation) will be negative. (Chapter 24)',
  },
  {
    id: 87,
    questionText:
      'A person who carries on a business of providing any financial advisory service is a:',
    options: ['Financial adviser', 'Financial planner', 'Wealth manager', 'Investment consultant'],
    correctAnswer: 'Financial adviser',
    explanation:
      'The term "financial adviser" is the legal definition under the FAA for a person who conducts a business of providing financial advisory services. (FAA S. 2(1), Chapter 1)',
  },
  {
    id: 88,
    questionText: 'Which entity is NOT considered an "institutional investor"?',
    options: [
      'A bank licensed under the Banking Act.',
      'An insurance company licensed under the Insurance Act.',
      'A high-net-worth individual.',
      'The Singapore Government.',
    ],
    correctAnswer: 'A high-net-worth individual.',
    explanation:
      'A high-net-worth individual would be classified as an "accredited investor", not an "institutional investor". Institutional investors are entities like banks, insurers, and the government. (Securities and Futures (Classes of Investors) Regulations)',
  },
  {
    id: 89,
    questionText:
      'A representative who leaves their principal must have their BSC grade assigned within:',
    options: [
      '1 month from the date of cessation.',
      '2 months from the date of cessation.',
      '3 months from the date of cessation.',
      'The end of the measurement quarter.',
    ],
    correctAnswer: '1 month from the date of cessation.',
    explanation:
      'The former principal must assign a BSC grade to the representative within one month from the date of cessation of service. (FAA-N20, Chapter 4)',
  },
  {
    id: 90,
    questionText:
      'A financial adviser must immediately notify the MAS if its Net Asset Value falls below:',
    options: [
      '100% of the required amount.',
      '110% of the required amount.',
      '120% of the required amount.',
      '150% of the required amount.',
    ],
    correctAnswer: '120% of the required amount.',
    explanation:
      'An FA must notify MAS if its NAV falls below 120% of the required minimum. This is an early warning trigger. (FAA-N13, Chapter 8)',
  },
  {
    id: 91,
    questionText: 'Which CPF account is primarily used for housing-related payments?',
    options: [
      'Ordinary Account (OA).',
      'Special Account (SA).',
      'Medisave Account (MA).',
      'Retirement Account (RA).',
    ],
    correctAnswer: 'Ordinary Account (OA).',
    explanation:
      'The Ordinary Account (OA) can be used for housing, insurance, investment, and education. (Chapter 13)',
  },
  {
    id: 92,
    questionText: 'A trust nomination under the Insurance Act is:',
    options: [
      'Always revocable.',
      'Always irrevocable.',
      "Revocable with the beneficiary's consent.",
      'Irrevocable, but only for 10 years.',
    ],
    correctAnswer: 'Always irrevocable.',
    explanation:
      'A trust nomination (or Form 4 nomination) is irrevocable. The policy owner gives up their rights to the policy and cannot change beneficiaries or deal with the policy without their consent. (Chapter 14)',
  },
  {
    id: 93,
    questionText:
      'Under the PDPA, an organization must designate at least one individual to be responsible for ensuring compliance. This individual is known as the:',
    options: [
      'Chief Executive Officer (CEO).',
      'Compliance Officer.',
      'Data Protection Officer (DPO).',
      'Chief Information Officer (CIO).',
    ],
    correctAnswer: 'Data Protection Officer (DPO).',
    explanation:
      'The PDPA requires organisations to appoint a Data Protection Officer (DPO) to oversee data protection responsibilities. (Chapter 16)',
  },
  {
    id: 94,
    questionText: 'Which of the following is an acceptable way to manage a conflict of interest?',
    options: ['Ignoring the conflict.', 'Disclosing the conflict to the client.', 'Avoiding the conflict.', 'All of the above.'],
    correctAnswer: 'All of the above.',
    explanation:
      'Conflicts of interest can be managed by avoiding them, controlling them (e.g., through internal barriers), or disclosing them to the client. (Chapter 17)',
  },
  {
    id: 95,
    questionText:
      'Which Fair Dealing Outcome ensures that customer complaints are handled in a prompt, independent, and effective manner?',
    options: ['Outcome 1', 'Outcome 2', 'Outcome 4', 'Outcome 5'],
    correctAnswer: 'Outcome 4',
    explanation:
      'Fair Dealing Outcome 4 states: "Customers are handled in an independent, effective and prompt manner when they make a complaint or claim." (Chapter 19)',
  },
  {
    id: 96,
    questionText: "Return on Equity (ROE) is a measure of a company's:",
    options: ['Liquidity.', 'Profitability.', 'Solvency.', 'Efficiency.'],
    correctAnswer: 'Profitability.',
    explanation:
      'ROE measures how much profit a company generates with the money shareholders have invested. It is a key indicator of profitability. (Chapter 23)',
  },
  {
    id: 97,
    questionText: 'Unsystematic risk is also known as:',
    options: ['Market risk.', 'Diversifiable risk.', 'Interest rate risk.', 'Inflation risk.'],
    correctAnswer: 'Diversifiable risk.',
    explanation:
      'Unsystematic risk is specific to a company or industry and can be reduced or eliminated through diversification. (Chapter 24)',
  },
  {
    id: 98,
    questionText: 'Which of the following activities constitutes "advising on investment products"?',
    options: [
      'Marketing a life policy.',
      'Executing a trade for a client.',
      'Providing a research report with a recommendation.',
      'Arranging a life policy for a client.',
    ],
    correctAnswer: 'Providing a research report with a recommendation.',
    explanation:
      'Providing a report that contains an opinion or recommendation on an investment product falls under the definition of "advising on investment products". (FAA S. 2(1), Chapter 1)',
  },
  {
    id: 99,
    questionText:
      'A representative who receives a BSC grade of "C" for two consecutive quarters may be subject to:',
    options: [
      'Intensified supervision.',
      'A suspension of their licence.',
      'A fine from the MAS.',
      'Mandatory re-examination.',
    ],
    correctAnswer: 'Intensified supervision.',
    explanation:
      "Consistently average performance may trigger enhanced monitoring and supervision by the financial adviser to improve the representative's performance. (FAA-G14, Chapter 4)",
  },
  {
    id: 100,
    questionText: 'An Independent Financial Adviser (IFA) must conduct its business with:',
    options: ['Impartiality.', 'Objectivity.', 'No conflicts of interest.', 'All of the above.'],
    correctAnswer: 'All of the above.',
    explanation:
      'An IFA must be free from any restrictions or conflicts of interest that could affect its ability to recommend the best products for a client, demonstrating impartiality and objectivity. (FAA-G05, Chapter 8)',
  },
  {
    id: 101,
    questionText:
      'The CPF interest rate for the Special and Medisave Accounts (SMA) is based on the 12-month average yield of the:',
    options: [
      '3-month Singapore Treasury Bill.',
      '10-year Singapore Government Securities.',
      'Fixed deposit rates of major local banks.',
      'MAS Bills.',
    ],
    correctAnswer: '10-year Singapore Government Securities.',
    explanation:
      'The interest rate for the SMA is pegged to the 12-month average yield of 10-year Singapore Government Securities plus 1%. (Chapter 13)',
  },
  {
    id: 102,
    questionText:
      'Which Act governs the sale and marketing of Collective Investment Schemes (CIS) in Singapore?',
    options: ['Financial Advisers Act (FAA)', 'Securities and Futures Act (SFA)', 'Insurance Act', 'Companies Act'],
    correctAnswer: 'Securities and Futures Act (SFA)',
    explanation:
      'The offering of units in a CIS is regulated under Part 13 of the Securities and Futures Act (SFA). (Chapter 1, 11)',
  },
  {
    id: 103,
    questionText: 'When a financial adviser arranges a life policy, they are acting as an agent for the:',
    options: ['Client', 'Insurer', 'MAS', 'Product provider'],
    correctAnswer: 'Client',
    explanation:
      'When arranging life policies, a financial adviser (especially a broker) acts as an agent for the client, not the insurer. (Chapter 2)',
  },
  {
    id: 104,
    questionText:
      'A provisional representative can provide financial advisory services for a maximum of:',
    options: ['1 month', '3 months', '6 months', '1 year'],
    correctAnswer: '3 months',
    explanation:
      'A provisional representative can operate for a maximum period of 3 months while they complete their examinations. (FAA-N26, Chapter 3)',
  },
  {
    id: 105,
    questionText: 'Which of the following is NOT a Non-Sales KPI under the Balanced Scorecard framework?',
    options: [
      'Number of training hours completed',
      'Compliance with documentation standards',
      'Number of client referrals received',
      'Quality of fact-finding process',
    ],
    correctAnswer: 'Number of client referrals received',
    explanation:
      'Client referrals are still related to sales generation. Non-sales KPIs focus on the quality of the advisory process and professionalism. (FAA-N20, Chapter 4)',
  },
  {
    id: 106,
    questionText: 'A Needs Analysis is required when recommending which type of product?',
    options: [
      'Any investment product',
      'Any life insurance policy',
      'Any unlisted SIP',
      'Any life policy, except for bundled products where the client has been assessed to have knowledge',
    ],
    correctAnswer:
      'Any life policy, except for bundled products where the client has been assessed to have knowledge',
    explanation:
      'A needs analysis is mandatory for any recommendation on life policies, with certain exemptions for sophisticated clients. (Chapter 5)',
  },
  {
    id: 107,
    questionText: 'An FA should have in place a remuneration framework that is independent of:',
    options: [
      "The representative's experience",
      "The representative's sales performance",
      'Any specific financial institution',
      'The type of product sold',
    ],
    correctAnswer: 'Any specific financial institution',
    explanation:
      'Remuneration should not create a bias towards any specific product provider, which could lead to a conflict of interest. (Chapter 6)',
  },
  {
    id: 108,
    questionText: 'Which form must be lodged with MAS for the appointment of a representative?',
    options: ['Form 1A', 'Form 3A', 'Form 11', 'Form 26'],
    correctAnswer: 'Form 3A',
    explanation: 'Form 3A is the "Appointment of Representative" form to be submitted to MAS. (Chapter 7)',
  },
  {
    id: 109,
    questionText:
      'A financial adviser must submit its audited financial statements to MAS within:',
    options: [
      '3 months from the financial year-end',
      '4 months from the financial year-end',
      '5 months from the financial year-end',
      '6 months from the financial year-end',
    ],
    correctAnswer: '5 months from the financial year-end',
    explanation:
      "Audited annual accounts and statements must be submitted to MAS within 5 months of the FA's financial year-end. (FAA-N13, Chapter 8)",
  },
  {
    id: 110,
    questionText: 'If an advertisement contains a forecast, it must be:',
    options: [
      'Guaranteed',
      'Based on past performance',
      'Clearly stated as a forecast and not a projection',
      'Accompanied by a clear statement of the assumptions used',
    ],
    correctAnswer: 'Accompanied by a clear statement of the assumptions used',
    explanation:
      'Any forecast must be based on reasonable assumptions, which must be clearly disclosed in the advertisement. (FAA-N11, Chapter 9)',
  },
];

export const PART_TWO_QUESTIONS = [
    {
    id: 111,
    questionText: 'A supervisor’s responsibilities include all of the following EXCEPT:',
    options: [
      'Reviewing the documentation of their representatives',
      'Providing guidance and training',
      'Approving the personal trades of their representatives',
      'Conducting periodic client call-backs',
    ],
    correctAnswer: 'Approving the personal trades of their representatives',
    explanation:
      'While a firm has policies on personal trading, it is not the direct, day-to-day responsibility of a sales supervisor to approve every trade. Their focus is on the advisory process. (FAA-G08, Chapter 10)',
  },
  {
    id: 112,
    questionText:
      'A CIS that invests in property must have its properties valued by an independent valuer at least:',
    options: [
      'Every six months',
      'Once a year',
      'Every two years',
      'Only when a property is bought or sold',
    ],
    correctAnswer: 'Once a year',
    explanation:
      'Properties held by a CIS must be valued annually by an independent professional valuer. (Code on CIS, Chapter 11)',
  },
  {
    id: 113,
    questionText: 'An Investment-Linked Policy (ILP) offers:',
    options: [
      'Guaranteed returns',
      'A combination of investment and protection',
      'Purely protection',
      'A fixed premium throughout the policy term',
    ],
    correctAnswer: 'A combination of investment and protection',
    explanation:
      'ILPs are life insurance policies that have both a protection component and an investment component, where premiums are used to purchase units in investment funds. (Chapter 12)',
  },
  {
    id: 114,
    questionText:
      'CPF members can withdraw up to what percentage of their SA and OA savings as a lump sum at age 55?',
    options: [
      '100% of the savings above the Full Retirement Sum',
      'S$5,000 unconditionally',
      '20% of their Retirement Account savings',
      'The full amount in their SA',
    ],
    correctAnswer: 'S$5,000 unconditionally',
    explanation:
      'From age 55, CPF members can withdraw up to S$5,000 from their Special and Ordinary Accounts unconditionally. (Chapter 13)',
  },
  {
    id: 115,
    questionText: 'What is the "free-look" period for a life insurance policy?',
    options: ['7 days', '14 days', '21 days', '30 days'],
    correctAnswer: '14 days',
    explanation:
      'A policy owner has a 14-day free-look period from the date of receiving the policy document to cancel the policy and get a refund of premiums. (Chapter 14)',
  },
  {
    id: 116,
    questionText: 'The ethical principle of "Diligence" means an adviser must:',
    options: [
      'Act with skill, care, and thoroughness',
      'Be honest and candid',
      'Avoid conflicts of interest',
      'Maintain professional knowledge',
    ],
    correctAnswer: 'Act with skill, care, and thoroughness',
    explanation:
      'Diligence requires a financial adviser to provide services in a reasonably prompt and thorough manner, including proper planning and supervision. (Chapter 15)',
  },
  {
    id: 117,
    questionText: 'Under PDPA, consent is NOT required for collecting personal data if:',
    options: [
      'The data is publicly available',
      'The collection is for marketing purposes',
      'The data is collected from a third party',
      'The data is for internal use only',
    ],
    correctAnswer: 'The data is publicly available',
    explanation:
      'Consent is not needed to collect, use, or disclose data that is publicly available. (PDPA, Chapter 16)',
  },
  {
    id: 118,
    questionText:
      'The annual CPD requirement for a representative is:',
    options: ['15 hours', '20 hours', '30 hours', '40 hours'],
    correctAnswer: '30 hours',
    explanation:
      'A representative is required to complete 30 hours of CPD, of which at least 9 must be Core hours and 4 in Ethics. (FAA-N26, Chapter 4/18)',
  },
  {
    id: 119,
    questionText: 'Which of the following is an example of "churning"?',
    options: [
      "Recommending a client switch to a better-performing fund",
      "Advising a client to buy a product to meet a sales quota",
      "Encouraging excessive trading in a client's account to generate commissions",
      "Diversifying a client's portfolio",
    ],
    correctAnswer: "Encouraging excessive trading in a client's account to generate commissions",
    explanation:
      "Churning is the unethical and illegal practice of excessive trading in a client's account to generate commissions, with no benefit to the client. (Chapter 20)",
  },
  {
    id: 120,
    questionText: 'A "capital preservation" investment objective means the client wants to:',
    options: [
      'Achieve high capital growth',
      'Generate a regular income stream',
      'Protect their initial investment from loss',
      'Speculate on market movements',
    ],
    correctAnswer: 'Protect their initial investment from loss',
    explanation:
      'Capital preservation is the most conservative investment objective, prioritizing the safety of the principal amount over high returns. (Chapter 22)',
  },
  {
    id: 121,
    questionText:
      "The price-to-earnings (P/E) ratio is calculated by dividing the company's stock price by its:",
    options: [
      'Earnings per share (EPS)',
      'Total earnings',
      'Book value per share',
      'Revenue per share',
    ],
    correctAnswer: 'Earnings per share (EPS)',
    explanation:
      'P/E Ratio = Market Price per Share / Earnings per Share (EPS). It indicates how much investors are willing to pay per dollar of earnings. (Chapter 23)',
  },
  {
    id: 122,
    questionText: 'The FAA covers advice on all of the following EXCEPT:',
    options: ['Securities', 'Life policies', 'Real estate', 'Futures contracts'],
    correctAnswer: 'Real estate',
    explanation:
      'The FAA regulates financial products. Real estate is a physical asset and is not considered an investment product under the FAA. (Chapter 1)',
  },
  {
    id: 123,
    questionText: 'A representative with a BSC grade of "D" is considered to have performed:',
    options: ['Well', 'Satisfactorily', 'Poorly', 'Unacceptably'],
    correctAnswer: 'Poorly',
    explanation:
      'Grade "D" indicates poor performance in the sales and advisory process, requiring close supervision. (FAA-N20, Chapter 4)',
  },
  {
    id: 124,
    questionText:
      'A licensed financial adviser must have a Letter of Undertaking from its PII insurer for at least:',
    options: ['S$200,000', 'S$300,000', 'S$400,000', 'S$500,000'],
    correctAnswer: 'S$500,000',
    explanation:
      'The Letter of Undertaking from the PII insurer must be for at least S$500,000, which is the minimum PII coverage required. (FAA-G01, Chapter 8)',
  },
  {
    id: 125,
    questionText:
      "Which CPF scheme allows members to top-up their own or their loved ones' CPF accounts in cash?",
    options: [
      'CPF Investment Scheme (CPFIS)',
      'Retirement Sum Topping-Up Scheme (RSTU)',
      "Dependants' Protection Scheme (DPS)",
      'Private Medical Insurance Scheme (PMIS)',
    ],
    correctAnswer: 'Retirement Sum Topping-Up Scheme (RSTU)',
    explanation:
      'The RSTU allows voluntary cash top-ups to the Special Account (for those below 55) or Retirement Account (for those 55 and above). (Chapter 13)',
  },
  {
    id: 126,
    questionText: 'A section 73 nomination under the Conveyancing and Law of Property Act (CLPA) creates a:',
    options: ['Statutory trust', 'Revocable trust', 'Constructive trust', 'Resulting trust'],
    correctAnswer: 'Statutory trust',
    explanation:
      'This type of nomination, also known as a trust nomination, creates a statutory trust in favour of the nominated spouse and/or children. (Chapter 14)',
  },
  {
    id: 127,
    questionText: 'Which of these is NOT a "financial advisory service" under the FAA?',
    options: [
      'Advising on any investment product.',
      'Issuing a research report concerning any investment product.',
      'Marketing a collective investment scheme.',
      'Executing a securities transaction on behalf of a customer.',
    ],
    correctAnswer: 'Executing a securities transaction on behalf of a customer.',
    explanation:
      'Executing a transaction is a dealing activity regulated under the SFA, not an advisory service under the FAA. (Chapter 1)',
  },
  {
    id: 128,
    questionText: "The CKA/CAR framework aims to assess a client's:",
    options: [
      'Financial status',
      'Risk appetite',
      'Investment knowledge and experience',
      'Educational qualifications',
    ],
    correctAnswer: 'Investment knowledge and experience',
    explanation:
      'The Customer Knowledge Assessment (CKA) or Customer Account Review (CAR) is designed to ascertain if a client has the relevant knowledge or experience to transact in SIPs. (FAA-N16, Chapter 3)',
  },
  {
    id: 129,
    questionText:
      "What percentage of a representative's variable income must be deferred if they receive a BSC grade of \"C\"?",
    options: ['0%', '10%', '20%', '30%'],
    correctAnswer: '0%',
    explanation:
      'A grade of "C" (Satisfactory) does not trigger any mandatory deferment of variable income. (FAA-N20, Chapter 4)',
  },
  {
    id: 130,
    questionText: 'An exempt corporate finance adviser provides advice on:',
    options: [
      'Life policies',
      'Listed securities to retail investors',
      'Corporate finance matters to accredited investors',
      'Futures contracts',
    ],
    correctAnswer: 'Corporate finance matters to accredited investors',
    explanation:
      'An exempt corporate finance adviser is restricted to advising on corporate finance matters, typically to non-retail clients. (Chapter 7)',
  },
  {
    id: 131,
    questionText:
      'Financial advisers are required to conduct a risk assessment of their business operations at least:',
    options: ['Every 6 months', 'Once a year', 'Every 2 years', 'Every 3 years'],
    correctAnswer: 'Once a year',
    explanation:
      'Firms are expected to perform and document a comprehensive risk assessment of their operations at least annually to identify and mitigate risks. (FAA-G03, Chapter 8)',
  },
  {
    id: 132,
    questionText: 'The "risk-return trade-off" principle suggests that:',
    options: [
      'Higher risk is associated with lower potential returns',
      'Higher risk is associated with higher potential returns',
      'Risk and return are unrelated',
      'Risk can be eliminated completely',
    ],
    correctAnswer: 'Higher risk is associated with higher potential returns',
    explanation:
      'This is a fundamental concept in finance, stating that to achieve higher potential returns, an investor must typically accept a higher level of risk. (Chapter 9/24)',
  },
  {
    id: 133,
    questionText: 'The Net Asset Value (NAV) per unit of a CIS is calculated as:',
    options: [
      'Total Assets / Number of Units',
      '(Total Assets - Total Liabilities) / Number of Units',
      'Total Income / Number of Units',
      'Market Capitalisation / Number of Units',
    ],
    correctAnswer: '(Total Assets - Total Liabilities) / Number of Units',
    explanation:
      "The NAV per unit represents the market value of the fund's net assets (assets minus liabilities) on a per-unit basis. (Chapter 11)",
  },
  {
    id: 134,
    questionText: "The Dependants' Protection Scheme (DPS) is a:",
    options: [
      'Disability income insurance',
      'Medical expense insurance',
      'Term-life insurance',
      'Critical illness insurance',
    ],
    correctAnswer: 'Term-life insurance',
    explanation:
      'DPS is an opt-out term insurance scheme that provides a basic lump sum payout to family members upon the death or terminal illness of the insured member. (Chapter 13)',
  },
  {
    id: 135,
    questionText:
      'Which pillar of professionalism requires an adviser to have a sound understanding of the products they recommend?',
    options: ['Integrity', 'Objectivity', 'Competence', 'Diligence'],
    correctAnswer: 'Competence',
    explanation:
      'Competence involves having the necessary knowledge, skills, and expertise to provide professional services, which includes thorough product knowledge. (Chapter 15)',
  },
  {
    id: 136,
    questionText: 'The "Do Not Call" (DNC) Registry provisions under the PDPA apply to:',
    options: [
      'All forms of communication',
      'Emails and letters',
      'Voice calls, text messages, and faxes',
      'Social media messages',
    ],
    correctAnswer: 'Voice calls, text messages, and faxes',
    explanation:
      'The DNC Registry covers telemarketing messages sent to Singapore telephone numbers, including voice calls, SMS/MMS, and faxes. (PDPA, Chapter 16)',
  },
  {
    id: 137,
    questionText: 'Receiving a gift of significant value from a client could be perceived as a:',
    options: [
      'Standard business practice',
      'Conflict of interest',
      'Sign of good service',
      'Breach of confidentiality',
    ],
    correctAnswer: 'Conflict of interest',
    explanation:
      "Accepting a significant gift could compromise or be seen to compromise the adviser's objectivity and create an inappropriate sense of obligation. (Chapter 17)",
  },
  {
    id: 138,
    questionText: 'The first Fair Dealing Outcome is that:',
    options: [
      'Customers receive suitable advice',
      'Financial institutions have a culture that promotes fair dealing',
      'Customers are provided with clear, relevant and timely information',
      'Financial institutions select suitable product suppliers',
    ],
    correctAnswer: 'Financial institutions have a culture that promotes fair dealing',
    explanation:
      "The five outcomes are built on the foundation that the firm's board and senior management have a culture where fair dealing is central. (Note: Some models list this as #1, others as #5. The core principle is its centrality.) The most common presentation places Culture as FDO 1.",
  },
  {
    id: 139,
    questionText: 'A "soft fact" gathered during a fact-find refers to:',
    options: [
      "The client's date of birth",
      "The client's annual income",
      "The client's feelings about risk",
      "The client's CPF account balance",
    ],
    correctAnswer: "The client's feelings about risk",
    explanation:
      '"Soft facts" are qualitative and subjective pieces of information, such as a client\'s goals, values, and attitudes towards risk, as opposed to "hard facts" which are quantitative data. (Chapter 21)',
  },
  {
    id: 140,
    questionText: 'Asset allocation is the process of:',
    options: [
      'Choosing the best individual stocks',
      'Dividing an investment portfolio among different asset categories',
      'Timing the market to buy low and sell high',
      'Using leverage to enhance returns',
    ],
    correctAnswer: 'Dividing an investment portfolio among different asset categories',
    explanation:
      'Asset allocation is a key investment strategy that involves deciding how to spread investments across various asset classes like stocks, bonds, and cash. (Chapter 22)',
  },
  {
    id: 141,
    questionText: 'Liquidity risk is the risk that:',
    options: [
      'An investment cannot be sold quickly without a significant price concession',
      'An investment will lose value due to market movements',
      'The issuer of a bond will default',
      "Inflation will erode the investment's returns",
    ],
    correctAnswer: 'An investment cannot be sold quickly without a significant price concession',
    explanation:
      'Liquidity risk is the risk of not being able to sell an investment at or near its market value when desired, often due to a lack of buyers. (Chapter 24)',
  },
  {
    id: 142,
    questionText:
      'A financial adviser must not make a recommendation on a life policy to a client if the client does not:',
    options: [
      'Have a bank account',
      'Pass the Customer Knowledge Assessment',
      'Agree to the recommendation',
      'Purchase the policy',
    ],
    correctAnswer: 'Pass the Customer Knowledge Assessment',
    explanation:
      'If a client is assessed to not have the knowledge or experience for an unlisted SIP (which can include ILPs), the adviser must not make a recommendation unless they advise the client again and the client wishes to proceed. (FAA-N16)',
  },
  {
    id: 143,
    questionText:
      'The total amount of CPD hours in Ethics that a representative must complete over a 3-year period is:',
    options: ['4 hours', '6 hours', '9 hours', '12 hours'],
    correctAnswer: '12 hours',
    explanation:
      'A representative must complete at least 4 hours in Ethics and Rules & Regulations per calendar year, totaling 12 hours over 3 years. (FAA-N26, Chapter 4)',
  },
  {
    id: 144,
    questionText:
      'An FA must report to MAS any non-compliance with the minimum financial requirements within:',
    options: ['1 business day', '3 business days', '7 business days', '14 days'],
    correctAnswer: '14 days',
    explanation:
      'The FA must lodge a report with MAS as soon as it becomes aware of its inability to meet the financial requirements, and no later than 14 days after. (FAA-N13, Chapter 8)',
  },
  {
    id: 145,
    questionText: 'MediShield Life is a:',
    options: [
      'Basic health insurance plan',
      'Disability income insurance plan',
      'Critical illness plan',
      'Personal accident plan',
    ],
    correctAnswer: 'Basic health insurance plan',
    explanation:
      'MediShield Life is a basic health insurance plan, administered by the CPF Board, which helps to pay for large hospital bills and selected costly outpatient treatments. (Chapter 13)',
  },
  {
    id: 146,
    questionText: 'If a policy owner makes a trust nomination, who owns the policy?',
    options: ['The policy owner', 'The insurance company', 'The trustee', 'The beneficiaries'],
    correctAnswer: 'The trustee',
    explanation:
      'Upon a trust nomination, the policy is held on trust by the trustee(s) for the benefit of the nominees. The policy owner loses their rights to the policy. (Chapter 14)',
  },
  {
    id: 147,
    questionText:
      'An individual can withdraw their consent for the collection, use, or disclosure of their personal data by:',
    options: [
      'Making a verbal request',
      'Sending an email',
      'Giving reasonable notice to the organization',
      'Filing a complaint with the PDPC',
    ],
    correctAnswer: 'Giving reasonable notice to the organization',
    explanation:
      'An individual can withdraw consent by giving reasonable notice. The organization must inform the individual of the likely consequences of withdrawing consent. (PDPA, Chapter 16)',
  },
  {
    id: 148,
    questionText: 'A representative who fails to meet the annual CPD requirements may face:',
    options: [
      'A warning from their supervisor',
      'A fine from the IBF',
      'Suspension or revocation of their representative status',
      'A mandatory ethics course',
    ],
    correctAnswer: 'Suspension or revocation of their representative status',
    explanation:
      'Failure to comply with CPD requirements is a breach of MAS requirements and can lead to regulatory action, including suspension or removal from the public register. (FAA-N26, Chapter 4/18)',
  },
  {
    id: 149,
    questionText: 'The "suitability" of a recommendation depends on:',
    options: [
      "The product's past performance",
      "The client's financial objectives, situation, and needs",
      "The adviser's preference",
      'The current market trend',
    ],
    correctAnswer: "The client's financial objectives, situation, and needs",
    explanation:
      "Suitability is determined by matching the features and risks of a product to the specific circumstances and goals of the client, as identified in the KYC process. (Chapter 2/20)",
  },
  {
    id: 150,
    questionText: "A company's \"book value\" is its:",
    options: [
      'Market capitalization',
      'Total assets minus total liabilities',
      'Current share price',
      'Total revenue for the year',
    ],
    correctAnswer: 'Total assets minus total liabilities',
    explanation:
      "Book value, or net asset value, represents the net worth of a company, calculated as its total assets minus intangible assets and liabilities. (Chapter 23)",
  },
  {
    id: 151,
    questionText: 'Reinvestment risk is the risk that:',
    options: [
      "A bond issuer will default on its payments",
      'An investor will not be able to reinvest cash flows at a rate comparable to their current rate of return',
      'An investment will lose value',
      'A stock will stop paying dividends',
    ],
    correctAnswer:
      'An investor will not be able to reinvest cash flows at a rate comparable to their current rate of return',
    explanation:
      'Reinvestment risk primarily affects fixed-income investors, who may have to reinvest coupon payments or principal at a lower interest rate if rates have fallen. (Chapter 24)',
  },
  {
    id: 152,
    questionText: 'An FA which is a bank is regulated by MAS under which Act(s)?',
    options: ['Banking Act and FAA', 'Banking Act only', 'FAA and SFA', 'Banking Act, FAA and SFA'],
    correctAnswer: 'Banking Act, FAA and SFA',
    explanation:
      'A bank is regulated under the Banking Act for its deposit-taking business, and also under the FAA and SFA for its advisory and capital markets activities. (Chapter 1)',
  },
  {
    id: 153,
    questionText:
      'An individual who passes the CMFAS Module 5 exam must be appointed as a representative within how many years?',
    options: ['1 year', '2 years', '3 years', '5 years'],
    correctAnswer: '3 years',
    explanation:
      'The validity period for CMFAS examination passes is 3 years. (FAA-N26, Chapter 3/4)',
  },
  {
    id: 154,
    questionText:
      'The Balanced Scorecard Framework applies to representatives advising which type of clients?',
    options: [
      'Accredited Investors only',
      'Institutional Investors only',
      'Retail Investors only',
      'All of the above',
    ],
    correctAnswer: 'Retail Investors only',
    explanation:
      'The BSC framework is designed to protect retail clients and applies to the advisory and sales process for this segment. (FAA-N20, Chapter 4)',
  },
  {
    id: 155,
    questionText:
      'The financial resources requirement for a licensed FA that handles or holds client money or assets is:',
    options: [
      'S$150,000',
      'S$300,000',
      'S$500,000',
      'The higher of S$1 million or a percentage of its assets',
    ],
    correctAnswer: 'The higher of S$1 million or a percentage of its assets',
    explanation:
      'An FA that holds client assets is subject to a much higher financial resources requirement to safeguard those assets. The actual rule is complex, but this reflects the higher tier. (FAA-N13, Chapter 8)',
  },
  {
    id: 156,
    questionText: 'An authorised CIS is one that:',
    options: [
      'Can be offered to retail investors',
      'Is managed by a licensed fund manager',
      'Has a prospectus registered with MAS',
      'All of the above',
    ],
    correctAnswer: 'All of the above',
    explanation:
      'An authorised scheme is one that has met all the regulatory requirements under the SFA to be offered to the retail public in Singapore. (Chapter 11)',
  },
  {
    id: 157,
    questionText: 'Which of the following can CPF savings NOT be used for?',
    options: [
      'Buying a private property',
      'Paying for university tuition fees',
      'Investing in stocks',
      'Purchasing a car',
    ],
    correctAnswer: 'Purchasing a car',
    explanation:
      'CPF savings are meant for key retirement, housing, and healthcare needs. They cannot be used for purchasing vehicles. (Chapter 13)',
  },
  {
    id: 158,
    questionText:
      "Upon the death of a policy owner who made a revocable nomination, the policy proceeds are paid to:",
    options: [
      "The policy owner's estate",
      'The nominated beneficiaries',
      'The insurance company',
      'The government',
    ],
    correctAnswer: 'The nominated beneficiaries',
    explanation:
      'With a revocable nomination, the death benefit is paid directly to the nominated beneficiaries, bypassing the estate and probate process. (Chapter 14)',
  },
  {
    id: 159,
    questionText:
      "An adviser recommending their spouse's unit trust to a client is an example of what kind of conflict of interest?",
    options: ['Direct conflict', 'Indirect conflict', 'Potential conflict', 'No conflict'],
    correctAnswer: 'Indirect conflict',
    explanation:
      'This is an indirect conflict, as the adviser does not directly own the product but has a close personal relationship with someone who stands to benefit. (Chapter 17)',
  },
  {
    id: 160,
    questionText: 'The final step in the 6-step financial planning process is:',
    options: [
      'Developing the financial plan',
      'Implementing the financial plan',
      'Gathering client data',
      'Reviewing and monitoring the financial plan',
    ],
    correctAnswer: 'Reviewing and monitoring the financial plan',
    explanation:
      "Step 6 is the ongoing process of reviewing the plan to ensure it remains suitable for the client's changing circumstances and goals. (Chapter 21)",
  },
  {
    id: 161,
    questionText: 'Country risk is a form of:',
    options: ['Systematic risk', 'Unsystematic risk', 'Liquidity risk', 'Credit risk'],
    correctAnswer: 'Systematic risk',
    explanation:
      'Country risk, which includes political and economic instability of a country, is a form of systematic risk that can affect all investments within that country. (Chapter 24)',
  },
  {
    id: 162,
    questionText: 'The primary purpose of the Financial Advisers Act (FAA) is to:',
    options: [
      'Ensure the profitability of financial institutions.',
      'Protect the interests of consumers of financial advisory services.',
      'Promote Singapore as a financial hub.',
      'Regulate the stock market.',
    ],
    correctAnswer: 'Protect the interests of consumers of financial advisory services.',
    explanation:
      'The FAA framework is designed to safeguard the public by regulating the provision of financial advice and the conduct of advisers and their representatives. (Chapter 1)',
  },
  {
    id: 163,
    questionText:
      "If an adviser provides advice to a client overseas via the internet, which jurisdiction's laws apply?",
    options: [
      "The adviser's country",
      "The client's country",
      'Both, or it depends on the specifics',
      'Neither, as the internet is unregulated',
    ],
    correctAnswer: 'Both, or it depends on the specifics',
    explanation:
      "Cross-border advisory is complex. The FAA asserts extraterritorial scope, and the client's home country laws may also apply, creating dual jurisdiction. (Chapter 2)",
  },
  {
    id: 164,
    questionText: "A representative's BSC grade is determined by their:",
    options: [
      'Sales volume',
      "Supervisor's discretion",
      'Performance against a set of 8 KPIs',
      'Performance against a set of 4 non-sales KPIs',
    ],
    correctAnswer: 'Performance against a set of 4 non-sales KPIs',
    explanation:
      "The BSC grade is based on 4 non-sales KPIs: Understanding client's needs, suitability of recommendation, adequacy of disclosure, and professionalism. (FAA-N20, Chapter 4)",
  },
  {
    id: 165,
    questionText: "If an FA's PII policy is cancelled, they must notify MAS:",
    options: ['Immediately', 'Within 7 days', 'Within 14 days', 'At the next annual filing'],
    correctAnswer: 'Immediately',
    explanation:
      'The FA must notify MAS immediately if its PII policy is cancelled or not renewed, as this is a critical regulatory requirement. (FAA-N13, Chapter 8)',
  },
  {
    id: 166,
    questionText: 'What is the maximum single-issuer exposure limit for a money market fund?',
    options: [
      "5% of the fund's NAV",
      "10% of the fund's NAV",
      "15% of the fund's NAV",
      'No limit',
    ],
    correctAnswer: "10% of the fund's NAV",
    explanation:
      "To ensure diversification, a money market fund generally cannot invest more than 10% of its NAV in the securities of a single issuer. (Code on CIS, Chapter 11)",
  },
  {
    id: 167,
    questionText: 'The payout eligibility age for CPF LIFE is currently:',
    options: ['55', '60', '62', '65'],
    correctAnswer: '65',
    explanation:
      'Members can choose to start their CPF LIFE payouts anytime from the payout eligibility age of 65, up to age 70. (Chapter 13)',
  },
  {
    id: 168,
    questionText:
      'If a policy owner with a trust nomination dies, the policy proceeds are protected from:',
    options: [
      'Market fluctuations',
      "The policy owner's creditors",
      'Inflation',
      "The beneficiaries' creditors",
    ],
    correctAnswer: "The policy owner's creditors",
    explanation:
      "Because a trust is created, the policy proceeds do not form part of the deceased's estate and are therefore protected from their creditors. (Chapter 14)",
  },
  {
    id: 169,
    questionText: 'An organization can be fined up to what amount for a breach of the PDPA?',
    options: ['S$10,000', 'S$50,000', 'S$200,000', 'S$1 million'],
    correctAnswer: 'S$1 million',
    explanation:
      'The Personal Data Protection Commission (PDPC) can impose a financial penalty of up to S$1 million for breaches of the data protection rules. (PDPA, Chapter 16)',
  },
  {
    id: 170,
    questionText:
      'An emergency fund should typically cover how many months of living expenses?',
    options: ['1-2 months', '3-6 months', '7-9 months', '10-12 months'],
    correctAnswer: '3-6 months',
    explanation:
      "The general financial planning guideline is to have an emergency fund of 3 to 6 months' worth of essential living expenses kept in a liquid and safe account. (Chapter 22)",
  },
  {
    id: 171,
    questionText: "Which of the following is an example of diversifying a portfolio?",
    options: [
      'Investing only in technology stocks',
      'Investing only in Singapore stocks',
      'Investing in a mix of stocks, bonds, and property from different countries',
      'Investing in a single blue-chip stock',
    ],
    correctAnswer:
      'Investing in a mix of stocks, bonds, and property from different countries',
    explanation:
      'Diversification involves spreading investments across various asset classes, industries, and geographical regions to reduce unsystematic risk. (Chapter 24)',
  },
  {
    id: 172,
    questionText: 'The primary purpose of the Financial Advisers Act (FAA) is to:',
    options: [
      'Ensure the profitability of financial institutions.',
      'Protect the interests of consumers of financial advisory services.',
      'Promote Singapore as a financial hub.',
      'Regulate the stock market.',
    ],
    correctAnswer: 'Protect the interests of consumers of financial advisory services.',
    explanation:
      'The FAA framework is designed to safeguard the public by regulating the provision of financial advice and the conduct of advisers and their representatives. (Chapter 1)',
  },
  {
    id: 173,
    questionText:
      'A representative who resigns from FA "A" and joins FA "B" must disclose their last BSC grade to:',
    options: ['The MAS', 'FA "B"', 'Their clients', 'The IBF'],
    correctAnswer: 'FA "B"',
    explanation:
      'The new principal (FA "B") must request, and the representative must disclose, their last assigned BSC grade as part of the due diligence process for hiring. (FAA-N20, Chapter 4)',
  },
  {
    id: 174,
    questionText:
      'A financial adviser must establish and maintain an internal audit function that is independent of:',
    options: [
      'The MAS',
      'The external auditors',
      'The activities being audited',
      'The Board of Directors',
    ],
    correctAnswer: 'The activities being audited',
    explanation:
      'For the internal audit function to be effective and objective, it must be independent of the day-to-day operations and activities that it is responsible for auditing. (FAA-G03, Chapter 8)',
  },
  {
    id: 175,
    questionText: 'The "single-pricing" method for a CIS means that:',
    options: [
      'The fund can only be sold at one price all day.',
      'The price is the same for buying and selling units.',
      'There is only one fund manager.',
      'There is no sales charge.',
    ],
    correctAnswer: 'The price is the same for buying and selling units.',
    explanation:
      'Under single pricing, units are created (bought) and cancelled (sold) at the same price, which is the Net Asset Value (NAV) per unit. Any sales charges are separate. (Chapter 11)',
  },
  {
    id: 176,
    questionText:
      'The Private Medical Insurance Scheme (PMIS) allows CPF members to use their Medisave savings to pay for:',
    options: [
      'All medical expenses.',
      'Premiums of Integrated Shield Plans (IPs).',
      'Premiums of disability income insurance.',
      'Premiums of critical illness plans.',
    ],
    correctAnswer: 'Premiums of Integrated Shield Plans (IPs).',
    explanation:
      'PMIS allows Medisave to be used to pay for the premiums of IPs, which are private health insurance plans that supplement the coverage of MediShield Life. (Chapter 13)',
  },
  {
    id: 177,
    questionText: "A representative who forges a client's signature is in breach of which pillar of professionalism?",
    options: ['Competence', 'Diligence', 'Objectivity', 'Integrity'],
    correctAnswer: 'Integrity',
    explanation:
      'Forgery is a serious act of dishonesty and a fundamental breach of the principle of Integrity. (Chapter 15)',
  },
  {
    id: 178,
    questionText: 'Fair Dealing Outcome 2 is "Customers are provided with...":',
    options: [
      'Suitable products.',
      'Good returns.',
      'Clear, relevant and timely information.',
      'Excellent service.',
    ],
    correctAnswer: 'Clear, relevant and timely information.',
    explanation:
      'FDO 2 focuses on ensuring that customers are given adequate information to make informed financial decisions. (Chapter 19)',
  },
  {
    id: 179,
    questionText: 'In the context of financial planning, what does "goal setting" involve?',
    options: [
      'Deciding on a risk tolerance level.',
      'Choosing specific investment products.',
      "Quantifying the client's objectives with a time frame and amount.",
      'Opening an investment account.',
    ],
    correctAnswer: "Quantifying the client's objectives with a time frame and amount.",
    explanation:
      'Effective goal setting involves defining specific, measurable, achievable, relevant, and time-bound (SMART) financial objectives. (Chapter 21)',
  },
  {
    id: 180,
    questionText: "Which of the following is a measure of a company's solvency?",
    options: ['Current Ratio', 'Net Profit Margin', 'Debt-to-Equity Ratio', 'Return on Assets'],
    correctAnswer: 'Debt-to-Equity Ratio',
    explanation:
      "Solvency ratios, like the debt-to-equity ratio, measure a company's ability to meet its long-term financial obligations. (Chapter 23)",
  },
  {
    id: 181,
    questionText: 'The concept of "time value of money" means that:',
    options: [
      'Money loses value over time.',
      'A dollar today is worth more than a dollar tomorrow.',
      'A dollar tomorrow is worth more than a dollar today.',
      'The value of money is constant.',
    ],
    correctAnswer: 'A dollar today is worth more than a dollar tomorrow.',
    explanation:
      'The time value of money is the concept that money available at the present time is worth more than the identical sum in the future due to its potential earning capacity. (Chapter 24)',
  },
  {
    id: 182,
    questionText:
      'Which regulation governs the requirements for the segregation of customers\' money and assets?',
    options: [
      'Financial Advisers Regulations (FAR)',
      'Securities and Futures (Licensing and Conduct of Business) Regulations',
      'Insurance (Intermediaries) Regulations',
      'Financial Advisers (Remuneration) Regulations',
    ],
    correctAnswer: 'Securities and Futures (Licensing and Conduct of Business) Regulations',
    explanation:
      'The segregation and custody of client assets for capital markets products are primarily governed by the SFA and its subsidiary regulations. (Chapter 2)',
  },
  {
    id: 183,
    questionText: 'A "material non-compliance" with a BSC requirement could lead to:',
    options: [
      'A written warning from the FA',
      'A requirement for the FA to enhance its controls',
      'MAS issuing a direction to the FA',
      'All of the above',
    ],
    correctAnswer: 'All of the above',
    explanation:
      'Depending on the severity, a material breach can result in a range of actions from internal warnings to formal directions from MAS. (FAA-N20, Chapter 4)',
  },
  {
    id: 184,
    questionText:
      'Which of the following does NOT need to be lodged with the MAS Register of Representatives?',
    options: [
      "The representative's name and NRIC",
      "The representative's business address",
      'The types of financial advisory services the representative provides',
      "The representative's academic transcripts",
    ],
    correctAnswer: "The representative's academic transcripts",
    explanation:
      'While the FA must verify academic qualifications, the actual transcripts are not lodged in the public register. The register contains key identification and professional details. (Chapter 7)',
  },
  {
    id: 185,
    questionText: 'A financial adviser’s compliance function should be headed by a person who is:',
    options: [
      'The CEO of the firm',
      'A senior sales manager',
      'Suitably qualified and independent from the sales process',
      'An external consultant',
    ],
    correctAnswer: 'Suitably qualified and independent from the sales process',
    explanation:
      'The head of compliance must have the appropriate authority, independence, and resources to discharge their duties effectively. (FAA-G03, Chapter 8)',
  },
  {
    id: 186,
    questionText: 'A "Feeder Fund" is a CIS that invests all or substantially all of its assets in:',
    options: [
      'A single underlying fund',
      'A variety of different funds',
      'Direct securities',
      'Money market instruments',
    ],
    correctAnswer: 'A single underlying fund',
    explanation:
      'A feeder fund is a structure where a local fund "feeds" its assets into a single master fund, which handles the actual investment management. (Chapter 11)',
  },
  {
    id: 187,
    questionText: "What happens to a member's CPF savings upon their death?",
    options: [
      'They are forfeited to the government',
      "They are paid out according to the member's will",
      'They are distributed to beneficiaries nominated under the CPF Nomination Scheme',
      "They are automatically transferred to their spouse's CPF account",
    ],
    correctAnswer:
      'They are distributed to beneficiaries nominated under the CPF Nomination Scheme',
    explanation:
      "CPF savings do not form part of a member's estate and are distributed according to their CPF nomination. If no nomination is made, they are distributed by the Public Trustee. (Chapter 13)",
  },
  {
    id: 188,
    questionText: 'An "insurable interest" exists in all of the following relationships EXCEPT:',
    options: [
      'A person on their own life',
      'A person on the life of their spouse',
      'A creditor on the life of a debtor',
      'A person on the life of a stranger',
    ],
    correctAnswer: 'A person on the life of a stranger',
    explanation:
      'Insurable interest requires the policy owner to suffer a financial or emotional loss upon the death of the insured. This relationship does not exist with a stranger. (Chapter 14)',
  },
  {
    id: 189,
    questionText:
      'The "Purpose Limitation" obligation under the PDPA means that an organization can only:',
    options: [
      'Collect data for any business purpose',
      'Collect, use, or disclose personal data for purposes that a reasonable person would consider appropriate',
      'Keep data for as long as they want',
      'Share data with any third party',
    ],
    correctAnswer:
      'Collect, use, or disclose personal data for purposes that a reasonable person would consider appropriate',
    explanation:
      'The Purpose Limitation Obligation states that an organization may collect, use or disclose personal data about an individual only for purposes that a reasonable person would consider appropriate in the circumstances. (PDPA, Chapter 16)',
  },
  {
    id: 190,
    questionText: 'Which of the following is the most aggressive investment objective?',
    options: ['Capital Preservation', 'Balanced', 'Capital Growth', 'Speculation'],
    correctAnswer: 'Speculation',
    explanation:
      'Speculation involves taking on very high risk in the hope of achieving very high, short-term returns, and is the most aggressive objective. (Chapter 22)',
  },
  {
    id: 191,
    questionText: 'Interest rate risk is the risk that:',
    options: [
      "A bond's value will fall when interest rates rise",
      "A bond's value will rise when interest rates rise",
      'A bond will default',
      'A bond will be called',
    ],
    correctAnswer: "A bond's value will fall when interest rates rise",
    explanation:
      'There is an inverse relationship between bond prices and interest rates. When market interest rates go up, newly issued bonds are more attractive, causing the price of existing, lower-coupon bonds to fall. (Chapter 24)',
  },
  {
    id: 192,
    questionText: 'Which of the following is NOT a type of Specified Investment Product (SIP)?',
    options: [
      'Structured notes',
      'Futures contracts',
      'Units in a REIT listed on SGX',
      'Singapore Government Securities',
    ],
    correctAnswer: 'Singapore Government Securities',
    explanation:
      'SGS are considered non-complex products and are excluded from the list of SIPs that require a CKA/CAR. (Chapter 2/3)',
  },
  {
    id: 193,
    questionText:
      "If a representative's misconduct is discovered, who has the primary responsibility to report it to MAS?",
    options: [
      'The representative',
      'The client who was affected',
      "The representative's supervisor",
      'The financial adviser (the firm)',
    ],
    correctAnswer: 'The financial adviser (the firm)',
    explanation:
      'FAA-N14 places the obligation on the financial adviser (the principal) to report any misconduct by its representatives to MAS. (Chapter 4)',
  },
  {
    id: 194,
    questionText: 'A "Recognised CIS" is a scheme that is:',
    options: [
      'Managed in Singapore but offered overseas',
      'Established and managed in a foreign jurisdiction but allowed to be offered to retail investors in Singapore',
      'Offered only to accredited investors',
      'A newly established fund',
    ],
    correctAnswer:
      'Established and managed in a foreign jurisdiction but allowed to be offered to retail investors in Singapore',
    explanation:
      'Recognised schemes are foreign funds that MAS has permitted to be offered to the retail public in Singapore, based on the foreign jurisdiction having a comparable regulatory framework. (Chapter 11)',
  },
  {
    id: 195,
    questionText:
      'The "suicide clause" in a life insurance policy typically states that the death benefit will not be paid if the insured commits suicide within:',
    options: [
      'The first 6 months of the policy',
      'The first year of the policy',
      'The first 2 years of the policy',
      'The first 5 years of the policy',
    ],
    correctAnswer: 'The first year of the policy',
    explanation:
      'Most life policies contain a suicide clause that voids the policy if the life insured commits suicide within one year of the policy inception date. The insurer will typically refund the premiums paid. (Chapter 14)',
  },
];
