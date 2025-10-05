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
    explanation: '**The financial adviser must be a corporation** is incorrect. Under the SFA, a CMS licence may be granted to a corporation, but it does not preclude other business structures from being licensed. The key requirements focus on capital, experience, and personnel, not solely on the business structure being a corporation.'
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
    explanation: '**Dealing in securities** is an activity that generally requires a CMS licence. However, there are specific exemptions. For example, if a person deals in securities as a principal, for their own account, and not as part of a business, they would not require a CMS licence.'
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
    explanation: 'The FAA does not require a representative to be a Singaporean or a permanent resident. The requirements focus on age, character, and qualifications, but not on nationality.'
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
    explanation: 'Advising on corporate finance is generally regulated under the Securities and Futures Act (SFA), not the Financial Advisers Act (FAA). The FAA focuses on advising on investment products and life policies.'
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
    explanation: '**A person whose business is dealing in securities** and provides incidental financial advisory services is generally required to hold a financial adviser\'s licence, unless they fall under a specific exemption. The other options are generally exempt from holding a financial adviser\'s licence.'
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
    explanation: '**Acting according to the same principles in every situation** is the best definition of integrity, as it encompasses consistency in moral and ethical principles, regardless of the circumstances. Truth telling, lack of bias, and confidentiality are components of integrity, but consistency is its core.'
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
    explanation: 'The Personal Data Protection Act is primarily concerned with the protection of personal data, which directly relates to the principle of **confidentiality**. Breaching this act means John failed to keep customer information private.'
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
    explanation: 'Diligence involves being careful, thorough, and realistic. **Setting unrealistic expectations** is a direct violation of this principle as it misleads the client and is not a diligent representation of the product.'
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
    explanation: '**Churning and switching** specifically refers to the practice of encouraging clients to frequently buy and sell investments with no real benefit to them, primarily to generate commissions for the adviser. This perfectly describes John\'s actions.'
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
    explanation: '**Giving in to temptations and making rationalisations** are internal, psychological obstacles to ethical decision-making. The other options are examples of unethical actions, but not the underlying obstacles themselves.'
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
    explanation: 'Due to the diverse roles financial institutions play (e.g., advising, selling, underwriting), **conflicts of interest** are a natural and recurring challenge. For instance, an institution might be tempted to recommend a product it underwrites, even if it\'s not the best for the client.'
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
    explanation: '**Denying valid claims** is a direct example of misaligned interests. The customer\'s interest is to receive their rightful claim, while the institution\'s interest might be to minimize payouts. The other options are unethical behaviors but do not as clearly represent a direct misalignment of core financial interests.'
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
    explanation: '**Misleading disclosure of facts** directly exploits information asymmetry. Practitioners have more information than customers, and by misleading them, they take advantage of this imbalance. The other options are unethical practices, but this one is the most direct exploitation of the information gap.'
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
    explanation: 'The **Suitability Standard** is generally a rules-based approach, where a financial product must be "suitable" for a client based on their financial situation and objectives. This is often contrasted with the Fiduciary Standard, which is a higher, principles-based standard requiring the adviser to act in the client\'s best interest.'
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
    explanation: '**Equitable treatment** means being treated fairly and justly based on one\'s individual circumstances. This is different from equal treatment, which means everyone is treated the same, regardless of their needs. In finance, clients expect recommendations tailored to them, which is equitable, not equal.'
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
    explanation: '**Setting realistic expectations** is a cornerstone of fair dealing. It ensures that customers are not misled about the potential outcomes of their investments. This is a key aspect of building trust and acting in the customer\'s best interest.'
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
    explanation: 'While sharing past successes might seem harmless, using them to **gain customer confidence** can be misleading as past performance is not indicative of future results. An ethical sales process focuses on suitability, risk disclosure, and compliance, not on potentially misleading marketing tactics.'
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
    explanation: '**Misrepresentation** is a major ethical pitfall. It involves providing false or misleading information about a product or service, which directly deceives the customer. The other options are not direct ethical pitfalls in the same way.'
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
    explanation: '**Negligence** is the failure to exercise the care that a reasonably prudent person would exercise in like circumstances. John\'s failure to do what is reasonable falls squarely under this definition. It is different from fraud, which requires intent to deceive.'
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
    explanation: 'The **Maximal Information Rule** suggests that the seller should provide all information that might be relevant to the buyer\'s decision. John\'s belief aligns perfectly with this rule.'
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
    explanation: '**Ron Kaufman** is a well-known customer service consultant who champions the idea of "uplifting service," which focuses on turning service interactions into opportunities to build loyalty and create value.'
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
    explanation: 'Good customer service benefits the adviser and the firm through increased productivity, customer attraction, and fewer complaints. However, it does not directly **increase the customer\'s choice of financial advisers**; in fact, good service is likely to reduce a customer\'s desire to look for other advisers.'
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
    explanation: '**Coercion** involves compelling someone to act against their will through the use of force or threats. This is distinct from persuasion, which involves convincing someone through reasoning or argument.'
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
    explanation: 'In challenging situations, being **empathetic and apologetic** is a key de-escalation technique. It shows the customer that you understand their frustration and are on their side, which is far more effective than being confrontational or confusing them with jargon.'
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
    explanation: 'The prime objective of fact-finding is to understand the **needs of the customer**. All other information, such as risk tolerance, income, and contributions, are gathered to serve this primary goal of addressing the client\'s specific needs.'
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
    explanation: 'Even though Jack has a specific product in mind, the representative has an ethical and regulatory obligation to conduct a **full fact-find exercise**. This is to ensure the product is actually suitable for Jack\'s overall financial situation, needs, and risk tolerance, rather than just selling it to him based on hearsay.'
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
    explanation: 'The Life Insurance Advisory Form (LIAF) is designed for life insurance products. General insurance products, such as **Accident insurance**, are typically excluded from these specific guidelines.'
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
    explanation: 'When advising on unlisted specified investment products (which are generally more complex and risky), a **Customer Knowledge Assessment (CKA)** is required. This is to ensure the client has the necessary knowledge or experience to understand the risks of the product being recommended.'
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
    explanation: 'For vulnerable clients, especially those who cannot read the language of the contract, it is recommended they be accompanied by a **fit and proper individual**. This person should be able to act in the client\'s best interests and help them understand the transaction, without having any conflicts of interest.'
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
    explanation: 'A balance sheet lists assets and liabilities. The primary reason for analyzing it in personal finance is to **determine the client\'s net worth** (Assets - Liabilities). This gives a snapshot of their overall financial health.'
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
    explanation: 'Investment assets are held with the expectation of generating income or appreciation. **Stocks and bonds** fit this definition perfectly. While a house can be an asset, it is primarily a personal use asset. Cash and watches are also assets, but not typically classified as investment assets in this context.'
  },
  {
    id: 32,
    questionText: "Which of the following shows how much of a customer's asset really belongs to him?",
    options: [
      'Savings ratio.',
      'Liquidity ratio.',
      'Solvency ratio.',
      'Debt-to-asset ratio.'
    ],
    correctAnswer: 'Solvency ratio.',
    explanation: 'The **Solvency ratio** (Net Worth / Total Assets) measures the extent to which a person\'s assets exceed their liabilities. A higher ratio indicates a stronger financial position and shows how much of their assets are "theirs" after all debts are paid.'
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
    explanation: 'The core principle of product recommendation in financial advisory is to recommend a **suitable product**. This means the product must match the client\'s financial objectives, risk tolerance, and personal circumstances, as determined through the fact-finding process.'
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
    explanation: '**Insurance riders** are add-ons to a primary insurance policy that provide additional benefits or coverage (e.g., critical illness, disability waiver). They are typically cheaper than buying a separate standalone policy for the same coverage.'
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
    explanation: 'For a vulnerable, elderly client with a low-risk profile and savings needs, **Treasury bills** are the most suitable option. They are short-term, low-risk debt securities backed by the government, making them a very safe choice for capital preservation. The other options are much higher risk.'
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
    explanation: 'Product Highlights Sheets are mandatory for more complex financial products to help consumers understand them. An **Investment-linked life policy (ILP)** is a specified investment product that requires a Product Highlights Sheet. The other options are more traditional insurance products and may not require one.'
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
    explanation: '**Entrepreneurs and self-employed** individuals often have fluctuating and irregular income streams. Therefore, it is crucial to review their financial positions annually to adjust their financial plan according to their changing circumstances.'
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
    explanation: 'The basic financial planning guide is meant to be a general framework. It provides rules of thumb and simple options but would not **include all the insurers** that can meet needs. Its purpose is to guide the conversation, not to be an exhaustive list of providers.'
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
    explanation: 'The standard financial planning rule of thumb, as reflected in the guide, is to have **three to six months\' worth of expenses** set aside in a liquid, low-risk account for emergencies.'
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
    explanation: 'The standard financial planning rule of thumb, as reflected in the guide, is to have **three to six months\' worth of expenses** set aside in a liquid, low-risk account for emergencies.'
  }
];

export const PART_TWO_QUESTIONS: (typeof PART_ONE_QUESTIONS) = [];
