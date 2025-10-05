'use client';
// Questions provided by the user.

export const PART_ONE_QUESTIONS = [
  {
    id: 1,
    questionText: 'Under the Securities and Futures Act (SFA), which of the following statements is NOT a requirement for a financial adviser to be licensed as a Capital Markets Services (CMS) licence holder?',
    options: [
      'The financial adviser must be a corporation.',
      'The financial adviser must have a minimum base capital of S$150,000.',
      'The financial adviser must have at least one Chief Executive Officer with at least 10 years of relevant experience.',
      'The financial adviser must have at least two full-time individuals with at least 5 years of relevant experience in the financial industry.',
    ],
    correctAnswer: 'The financial adviser must be a corporation.',
    explanation: ''
  },
  {
    id: 2,
    questionText: 'Which of the following activities does NOT require a Capital Markets Services (CMS) licence under the Securities and Futures Act (SFA)?',
    options: [
      'Dealing in securities.',
      'Providing custodial services for securities.',
      'Advising others by issuing or promulgating research analyses or research reports concerning investment products.',
      'Managing the property of a collective investment scheme, other than a closed-end fund, for the purpose of and with the intention of producing profits or income for the investors.',
    ],
    correctAnswer: 'Dealing in securities.',
    explanation: ''
  },
  {
    id: 3,
    questionText: 'Under the Financial Advisers Act (FAA), which of the following statements is NOT a requirement for a financial adviser\'s representative to be appointed?',
    options: [
      'The representative must be at least 21 years old.',
      'The representative must have a good reputation, character and integrity.',
      'The representative must possess the relevant qualifications and experience as prescribed by the Monetary Authority of Singapore (MAS).',
      'The representative must be a Singaporean or a permanent resident of Singapore.',
    ],
    correctAnswer: 'The representative must be a Singaporean or a permanent resident of Singapore.',
    explanation: ''
  },
  {
    id: 4,
    questionText: 'Which of the following is NOT a type of financial advisory service regulated under the Financial Advisers Act (FAA)?',
    options: [
      'Advising others on any investment product.',
      'Advising others by issuing or promulgating research analyses or reports on any investment product.',
      'Arranging of any contract of insurance in respect of life policies, other than a contract of reinsurance.',
      'Advising on corporate finance, which includes matters such as mergers and acquisitions, takeovers, and corporate restructuring.',
    ],
    correctAnswer: 'Advising on corporate finance, which includes matters such as mergers and acquisitions, takeovers, and corporate restructuring.',
    explanation: ''
  },
  {
    id: 5,
    questionText: 'Which of the following entities is NOT exempt from holding a financial adviser\'s licence under the Financial Advisers Act (FAA)?',
    options: [
      'A bank licensed under the Banking Act.',
      'A company registered as a fund management company under the Securities and Futures Act (SFA).',
      'A person whose business is the provision of accounting services and who provides financial advisory services that are incidental to his accounting practice.',
      'A person whose business is dealing in securities and who provides financial advisory services that are solely incidental to his business of dealing in securities.',
    ],
    correctAnswer: 'A person whose business is dealing in securities and who provides financial advisory services that are solely incidental to his business of dealing in securities.',
    explanation: ''
  },
  {
    id: 6,
    questionText: 'Which of the following is the best definition of integrity?',
    options: [
      'Truth telling',
      'Thinking free of bias and prejudice',
      'Keeping customer information in strict privacy',
      'Acting according to the same principles in every situation',
    ],
    correctAnswer: 'Acting according to the same principles in every situation',
    explanation: ''
  },
  {
    id: 7,
    questionText: 'John Doe is a representative of a licensed financial adviser. He was found to be in breach of the Personal Data Protection Act. Which of the following principle has John violated?',
    options: [
      'Integrity.',
      'Prudence.',
      'Confidentiality.',
      'Professionalism.',
    ],
    correctAnswer: 'Confidentiality.',
    explanation: ''
  },
  {
    id: 8,
    questionText: 'Which of the following violates the principle of diligence?',
    options: [
      'Performing work in a thorough manner.',
      'Effectively supervising the people who report to you.',
      'Being thorough and painstaking in your approach to work.',
      'Setting unrealistic expectations about product performance.',
    ],
    correctAnswer: 'Setting unrealistic expectations about product performance.',
    explanation: ''
  },
  {
    id: 9,
    questionText: 'John Doe is a representative of a licensed financial adviser ("FA"). The FA is aggressively promoting a unit trust product (the "product") and persuades his customers to terminate their existing insurance policies after a short period of time and use the funds to buy the product with no real benefit to the customers. Which of the following best describes John\'s behaviour?',
    options: [
      'Cross-selling of financial services and products.',
      'Churning and switching of investment products.',
      'Excessive focus on sales target and commission.',
      'Being practical in supporting the FA in its business.',
    ],
    correctAnswer: 'Churning and switching of investment products.',
    explanation: ''
  },
  {
    id: 10,
    questionText: 'Which of the following are obstacles to ethical decision-making?',
    options: [
      'Rigging and price fixing.',
      'Delaying and prolonging insurance payouts.',
      'Churning and switching of investment products.',
      'Giving in to temptations and making rationalisations.',
    ],
    correctAnswer: 'Giving in to temptations and making rationalisations.',
    explanation: ''
  },
  {
    id: 11,
    questionText: 'Which of the following will occur from time to time due to the complexity of financial institutions and the multi-functional nature of their businesses?',
    options: [
      'Overconfidence.',
      'Conflict of interest.',
      'Increase in hierarchy.',
      'Delegation of control.',
    ],
    correctAnswer: 'Conflict of interest.',
    explanation: ''
  },
  {
    id: 12,
    questionText: 'Which of the following is a manifestation of misaligned interest in the financial industry?',
    options: [
      'Violate customer privacy.',
      'Confuse customer with jargon.',
      'Deny valid claims of customer.',
      'Mishandle customer complaints.',
    ],
    correctAnswer: 'Deny valid claims of customer.',
    explanation: ''
  },
  {
    id: 13,
    questionText: 'Which of the following exploits the information asymmetry between financial institutions and practitioners on the one end and customers on the other?',
    options: [
      'Churning and twisting.',
      'Voluntary cross selling.',
      'Involuntary cross selling.',
      'Misleading disclosure of facts.',
    ],
    correctAnswer: 'Misleading disclosure of facts.',
    explanation: ''
  },
  {
    id: 14,
    questionText: 'Which of the following regarding the Suitability Standard in managing conflict of interests is TRUE?',
    options: [
      'It is based on a set of rules.',
      'It is based on a set of principles.',
      'It is based on a set of guidelines.',
      'It is based on a set of industry practices.',
    ],
    correctAnswer: 'It is based on a set of rules.',
    explanation: ''
  },
  {
    id: 15,
    questionText: 'You are a representative of a licensed financial adviser. You have heard customers telling you that they expect a "fair deal" in a business relationship with you (the "expectation"). Which of the following best describes the expectation?',
    options: [
      'Equal treatment.',
      'Equitable treatment.',
      'Priority treatment.',
      'Preferential treatment.',
    ],
    correctAnswer: 'Equitable treatment.',
    explanation: ''
  },
  {
    id: 16,
    questionText: 'Which of the following is a fundamental principle of fair dealing?',
    options: [
      'Clear allocation of responsibilities.',
      'Treating all customers in the same way.',
      'Setting realistic expectations for customers.',
      'Framing information to influence customer decision-making.'
    ],
    correctAnswer: 'Setting realistic expectations for customers.',
    explanation: ''
  },
  {
    id: 17,
    questionText: 'Which of the following is NOT a step in the ethical sales process for financial products?',
    options: [
      'Gain customer attention.',
      'Explain who bears the risk.',
      'Comply with rules and regulations.',
      'Use past success stories to gain customer confidence.'
    ],
    correctAnswer: 'Use past success stories to gain customer confidence.',
    explanation: ''
  },
  {
    id: 18,
    questionText: 'Which of the following is an ethical pitfall in the marketing and sale of financial products and services?',
    options: [
      'Attribution.',
      'Exoneration.',
      'Justification.',
      'Misrepresentation.'
    ],
    correctAnswer: 'Misrepresentation.',
    explanation: ''
  },
  {
    id: 19,
    questionText: 'John Doe is a representative of a licensed financial adviser. He often fails to do what is reasonable in the circumstances in advising his customers. Which of the following is John guilty of?',
    options: [
      'Fraud.',
      'Omission.',
      'Negligence.',
      'Deliberation.'
    ],
    correctAnswer: 'Negligence.',
    explanation: ''
  },
  {
    id: 20,
    questionText: 'John Doe is a representative of a licensed financial adviser. He believes that prospective customers should be given any information relevant to their deciding whether to purchase financial products? Which of the following David Holley\'s rules of disclosure strategies is John adopting?',
    options: [
      'Fairness Rule.',
      'Mutual Benefit Rule.',
      'Prudent Information Rule.',
      'Maximal Information Rule.'
    ],
    correctAnswer: 'Maximal Information Rule.',
    explanation: ''
  },
  {
    id: 21,
    questionText: 'Which of the following expresses the view that customer\'s service creates an opportunity to create a new relationship with a person and convert that person into a loyal customer?',
    options: [
      'Ron Kaufman.',
      'Charles Lamont.',
      'Richard Shapiro.',
      'Solomon Huebner.'
    ],
    correctAnswer: 'Ron Kaufman.',
    explanation: ''
  },
  {
    id: 22,
    questionText: 'Which of the following is NOT a benefit of providing good customer service in the financial industry?',
    options: [
      'Increasing productivity',
      'Attracting more new customers',
      'Increasing customer choice of financial advisers',
      'Reducing the time used to handle customer complaints'
    ],
    correctAnswer: 'Increasing customer choice of financial advisers',
    explanation: ''
  },
  {
    id: 23,
    questionText: 'Which of the following is used to convince others to do something they really do not want to do?',
    options: [
      'Coercion.',
      'Persuasion.',
      'Rationalisation.',
      'Communication.'
    ],
    correctAnswer: 'Coercion.',
    explanation: ''
  },
  {
    id: 24,
    questionText: 'Which of the following is a method to deal with challenging situations in the financial industry?',
    options: [
      'Be charming and speaking.',
      'Challenging the customer perspective.',
      'Using technical terms to convince customers.',
      'Be empathetic and apologetic for any inconvenience.'
    ],
    correctAnswer: 'Be empathetic and apologetic for any inconvenience.',
    explanation: ''
  },
  {
    id: 25,
    questionText: 'John Doe is a senior representative of a licensed financial adviser ("FA"). An intern of the FA asks John a question regarding the prime objective of fact-finding in respect of financial planning for a customer. Which of the following would John\'s answer be regarding the prime objective of fact-finding?',
    options: [
      'Risk tolerance profile.',
      'Needs of the customer.',
      'Source(s) of income and wealth.',
      'Available contributions for investment.'
    ],
    correctAnswer: 'Needs of the customer.',
    explanation: ''
  },
  {
    id: 26,
    questionText: 'Jack Bean is the sole proprietor of an export-import business in textiles. He is told by one of his customers that a certain investment-linked life policy (the "ILP") has the potential to make 12% return per annum. Jack approaches you as his financial adviser representative to buy the ILP. Which of the following would you offer Jack?',
    options: [
      'A full fact-find exercise.',
      'A customer review assessment.',
      'A customer knowledge assessment.',
      'A range of investment products with more than 12% return per annum.'
    ],
    correctAnswer: 'A full fact-find exercise.',
    explanation: ''
  },
  {
    id: 27,
    questionText: 'You are the senior representative of an exempt financial adviser ("FA"). During a skills training session, a management trainee asks you about the type(s) of insurance product(s) where the guidelines under \'The Life Insurance Advisory Form" is inapplicable? Which one of the following would your answer be?',
    options: [
      'Life Insurance.',
      'Health insurance.',
      'Personal insurance.',
      'Accident insurance.'
    ],
    correctAnswer: 'Accident insurance.',
    explanation: ''
  },
  {
    id: 28,
    questionText: 'John Doe is a representative of an exempt financial adviser. He provides financial advisory services on life insurance. He is giving advice on unlisted specified investment products to a customer. Which of the following under section 4 [b] of the Life Insurance Advisory Form must be completed?',
    options: [
      'Cash flow and budget.',
      'Customer Assessment review.',
      'Customer Knowledge assessment.',
      'Customer raising insurance portfolio.'
    ],
    correctAnswer: 'Customer Knowledge assessment.',
    explanation: ''
  },
  {
    id: 29,
    questionText: 'Jill Doe is an appointed representative of a life insurance company. She has a customer Jack Bean. Jack is 65 years old, and he is illiterate in the English Language. Jill intends to sell a new investment-linked life policy to Jack, and she advises Jack to bring along someone to accompany him (the "accompaniment"). Which of the following is recommended with respect to the accompaniment?',
    options: [
      'Trusted individual.',
      'Proficient individual.',
      'A fit and proper individual.',
      'An individual with investment experience.'
    ],
    correctAnswer: 'A fit and proper individual.',
    explanation: ''
  },
  {
    id: 30,
    questionText: "You are a representative of an exempt financial adviser. You ask for the balance sheet of your customer Jack Beanstalk. Jack asks you for the reason for wanting his balance sheet. Which of the following is the reason that you want Jack's balance sheet?",
    options: [
      'Assessing risk profile.',
      'Ascertaining cash flow.',
      'Determining net worth.',
      'Calculating available contribution.'
    ],
    correctAnswer: 'Determining net worth.',
    explanation: ''
  },
  {
    id: 31,
    questionText: 'Which of the following is an example of your investment asset?',
    options: [
      'The expensive watch on your hand.',
      'The stocks and bonds that you hold.',
      'The luxurious penthouse you live in.',
      'The savings and fixed deposits in your bank.'
    ],
    correctAnswer: 'The stocks and bonds that you hold.',
    explanation: ''
  },
  {
    id: 32,
    questionText: "Which of the following shows how much a customer's asset really belongs to him?",
    options: [
      'Savings ratio.',
      'Liquidity ratio.',
      'Solvency ratio.',
      'Debt-to-asset ratio.'
    ],
    correctAnswer: 'Solvency ratio.',
    explanation: ''
  },
  {
    id: 33,
    questionText: 'John Doe is a representative of an exempt financial adviser. He provides advisory services in the distribution and sale of insurance products including investment-linked life policies. Which of the following should John recommend to customers under the principle of product recommendation of financial products?',
    options: [
      'A basic product.',
      'A suitable product.',
      'A specialty product.',
      'A premium product.'
    ],
    correctAnswer: 'A suitable product.',
    explanation: ''
  },
  {
    id: 34,
    questionText: 'Which of the following provides insured customers with additional coverage options and protection at reduced costs?',
    options: [
      'Term insurance.',
      'Endowment insurance.',
      'Insurance riders.',
      'Insurance options.'
    ],
    correctAnswer: 'Insurance riders.',
    explanation: ''
  },
  {
    id: 35,
    questionText: "Jack Beanstalk is a retiree who had worked as a clerical officer with the Housing & Development Board. He has a GCE 'O' level education, and he has just celebrated his 70th birthday. John Doe, his financial adviser representative, considers him a vulnerable customer. Which of the following investment products would meet Jack's savings needs?",
    options: [
      'Real estate.',
      'Treasury bills.',
      'Options and futures.',
      'Ordinary and preferred shares.'
    ],
    correctAnswer: 'Treasury bills.',
    explanation: ''
  },
  {
    id: 36,
    questionText: "A 'Product Highlights Sheet' highlights the key features and risks of an insurance product. Which of the following would have a Products Highlights Sheet?",
    options: [
      'Critical illness insurance.',
      'Long term care insurance.',
      'Whole life insurance policy.',
      'Investment-linked life policy.'
    ],
    correctAnswer: 'Investment-linked life policy.',
    explanation: ''
  },
  {
    id: 37,
    questionText: "John Doe is a representative of an exempt financial adviser. He provides financial advisory services to several types of customers. Which of the following customers would John find it necessary to review their financial positions at the end of every year?",
    options: [
      'Customers who are civil servants.',
      'Customers who are in the military service.',
      'Customers who have tenure with their employers.',
      'Customers who are entrepreneurs and self-employed.'
    ],
    correctAnswer: 'Customers who are entrepreneurs and self-employed.',
    explanation: ''
  },
  {
    id: 38,
    questionText: "MAS collaborated with the FA industry to produce a financial planning guide which can be used by the financial adviser to have a purposeful financial planning conversation with their clients. Which of the following does not support the purpose of the collaborated basic financial guide?",
    options: [
      'Includes all the insurers that are able to address financial protection needs.',
      'Provides simple product options.',
      'Provides consistent guide for the financial advisory industry.',
      'Includes a comprehensive set of rules of thumb for the key aspects of a financial plan.'
    ],
    correctAnswer: 'Includes all the insurers that are able to address financial protection needs.',
    explanation: ''
  },
  {
    id: 39,
    questionText: "Which of the following is the recommended emergency funds purported by the basic financial planning guide?",
    options: [
      "One to three months' worth of expenses.",
      "Three to six months' worth of expenses.",
      "One to three months' worth of income.",
      "Three months' worth of income."
    ],
    correctAnswer: "Three to six months' worth of expenses.",
    explanation: ''
  },
  {
    id: 40,
    questionText: "Which of the following is the recommended emergency funds purported by the basic financial planning guide?",
    options: [
      "One to three months' worth of expenses.",
      "Three to six months' worth of expenses.",
      "One to three months' worth of income.",
      "Three months' worth of income."
    ],
    correctAnswer: "Three to six months' worth of expenses.",
    explanation: ''
  }
];

export const PART_TWO_QUESTIONS: (typeof PART_ONE_QUESTIONS) = [];
