import type { QuestionWithAnswer } from './types';
import { answerKeyPart1, answerKeyPart2 } from './answer-key';

const rawQuestions = [
  // PART I
  {
    "id": 1,
    "part": "Part I",
    "questionText": "The Financial Advisers Act had consolidated three previous regulatory regimes (the “regimes”) governing the provision of financial advisory services in Singapore. Which of the following is NOT one of the regimes?",
    "options": [
      "A. Futures Trading Act.",
      "B. Securities Industry Act.",
      "C. Securities & Futures Act.",
      "D. Insurance Intermediaries Act."
    ]
  },
  {
    "id": 2,
    "part": "Part I",
    "questionText": "Which of the following is the mission of the Monetary Authority of Singapore?",
    "options": [
      "A. Promote and sustain economic growth.",
      "B. Regulate and control the financial sector.",
      "C. Manage Singapore’s foreign reserves and assets.",
      "D. Conduct surveillance of Singapore’s financial stability."
    ]
  },
  {
    "id": 3,
    "part": "Part I",
    "questionText": "Which of the following is an investment product under the Financial Advisers Act?",
    "options": [
      "A. Stocks and bonds.",
      "B. Loans and mortgages.",
      "C. Deposit-taking products.",
      "D. General insurance policies."
    ]
  },
  {
    "id": 4,
    "part": "Part I",
    "questionText": "You, as a representative of a licensed financial adviser, have made statements to a customer during the sale process. However, you have omitted to disclose a matter which is material to the statements. Which of the following regarding omission to disclose a matter material to the statements is TRUE?",
    "options": [
      "A. It is careless statement.",
      "B. It is a reckless statement.",
      "C. It is a fraudulent statement.",
      "D. It is a misleading statement."
    ]
  },
  {
    "id": 5,
    "part": "Part I",
    "questionText": "A financial adviser is required under the law to have a basis when making a recommendation of a designated investment product to a customer (the “recommendation”). Which one of the following is the correct basis for making the recommendation?",
    "options": [
      "A. ethical.",
      "B. fiduciary.",
      "C. reasonable.",
      "D. discretionary."
    ]
  },
  {
    "id": 6,
    "part": "Part I",
    "questionText": "John Doe is a representative of a licensed financial adviser in life insurance. He tells his customers that life insurance broking premiums are kept in a separate account with a duly licensed financial institution. Which of the following is where insurance moneys are kept and maintained?",
    "options": [
      "A. A bank.",
      "B. A merchant bank.",
      "C. A finance company.",
      "D. A co-operative society."
    ]
  },
  {
    "id": 7,
    "part": "Part I",
    "questionText": "The provision in section 45 of the Financial Advisers Act is to avoid conflict of interest situations. Which of the following should a representative of a financial adviser do where such conflict of interests cannot be avoided?",
    "options": [
      "A. Treat the customer fairly and equitably.",
      "B. Treat the customer equally and professionally.",
      "C. Introduce the customer to another financial adviser.",
      "D. Refer the customer to seek independent professional advice."
    ]
  },
  {
    "id": 8,
    "part": "Part I",
    "questionText": "Which of the following is NOT a ‘director’ under Regulation 18(2) of the Financial Advisers Regulations in relation to the granting of unsecured loans and unsecured facilities to a director of a licensed financial adviser?",
    "options": [
      "A. Spouse.",
      "B. Adopted son.",
      "C. Step-daughter.",
      "D. Close associate."
    ]
  },
  {
    "id": 9,
    "part": "Part I",
    "questionText": "ABC is a licensed financial adviser, and it wishes to appoint John Doe as its Chief Executive Officer (the “appointment”). Which of the following should ABC seek approval from for the appointment?",
    "options": [
      "A. Ministry of Finance.",
      "B. Ministry of Trade and Industry.",
      "C. Monetary Authority of Singapore.",
      "D. Accounting And Corporate Regulatory Authority."
    ]
  },
  {
    "id": 10,
    "part": "Part I",
    "questionText": "A customer, Mary Jane, requests you as a representative of a licensed financial adviser to recommend her an unlisted specified investment product. Which of the following would you recommend to Mary Jane?",
    "options": [
      "A. Futures.",
      "B. Exchange traded notes.",
      "C. Exchange traded funds.",
      "D. Investment-linked life policies."
    ]
  },
  {
    "id": 11,
    "part": "Part I",
    "questionText": "John Doe is a representative of a financial adviser in the life insurance business. He provides advisory services on life insurance and related products. He knows about the FAA-N16, which is the notice on recommendations on investment products to customers (the “Notice”). Which of the following will the Notice be applicable in John’s advisory services to customers with respect to simple life policies sold as an ancillary product to loans with a simple payment basis for the insurance cover?",
    "options": [
      "A. Car loans.",
      "B. Personal loans.",
      "C. Credit card balances.",
      "D. Mortgage reducing assurance plans."
    ]
  },
  {
    "id": 12,
    "part": "Part I",
    "questionText": "Which of the following is NOT involved in making recommendations on designated investment products to any customer under FAA-N16, which is the notice on recommendations on investment products to customers?",
    "options": [
      "A. Know your customer.",
      "B. Analyse needs of your customer.",
      "C. Conduct a probity check on your customer.",
      "D. Document and keep proper records of your customer."
    ]
  },
  {
    "id": 13,
    "part": "Part I",
    "questionText": "You are a representative of a licensed financial adviser (the “FA”). Jack Bean is your retail customer. He has read the FA’s marketing materials about investing in unlisted specified investment products (“unlisted SIPs”). He is interested in investing in unlisted SIPs. Which of the following should you conduct for Jack before you recommend an unlisted SIP to him?",
    "options": [
      "A. Customer account review.",
      "B. Customer knowledge assessment.",
      "C. Customer financial knowledge quiz.",
      "D. Customer investment experience quiz."
    ]
  },
  {
    "id": 14,
    "part": "Part I",
    "questionText": "John Doe is a representative of a licensed financial adviser (the “FA”). He is making recommendations in relation to overseas-listed investment products (the “products”) to a customer. Which of the following must be given to the customer before making a recommendation on the products?",
    "options": [
      "A. Risk warning statement.",
      "B. Profit warning statement.",
      "C. Anti-money laundering statement.",
      "D. United Nations sanctions statement."
    ]
  },
  {
    "id": 15,
    "part": "Part I",
    "questionText": "In recommending a customer to switch from an original designated investment product to a replacement investment product, which of the following will the relevant Authority consider whether the switch is beneficial to the customer?",
    "options": [
      "A. Customer pays a small fee for terminating the original product.",
      "B. Customer incurs transaction cost for terminating the original product.",
      "C. Replacement product confers the same level of benefit at a lower cost.",
      "D. Replacement product confers the same level of benefit at the same cost."
    ]
  },
  {
    "id": 16,
    "part": "Part I",
    "questionText": "Which of the following is NOT a principle of general disclosure of information to customers under the FAA-Notice No 3?",
    "options": [
      "A. Clear.",
      "B. Adequate.",
      "C. Objective.",
      "D. Use of jargon."
    ]
  },
  {
    "id": 17,
    "part": "Part I",
    "questionText": "A representative of a licensed financial adviser is required to disclose in writing to customers his status as a representative. Which of the following must be disclosed?",
    "options": [
      "A. Principal.",
      "B. Designation.",
      "C. Qualifications.",
      "D. Past performance."
    ]
  },
  {
    "id": 18,
    "part": "Part I",
    "questionText": "FAA-N11 is the notice on dual currency investments (the “Notice”). Which one of the following is where the provisions of the Notice apply?",
    "options": [
      "A. expert investor.",
      "B. accredited investor.",
      "C. vulnerable investor.",
      "D. institutional investor."
    ]
  },
  {
    "id": 19,
    "part": "Part I",
    "questionText": "Which of the following is NOT an introducing activity as defined under Notice FAA-No.2 on the appointment and use of introducers by financial advisers?",
    "options": [
      "A. Recording personal particulars of customers.",
      "B. Providing financial advisory services to customers.",
      "C. Informing customers about the investment product.",
      "D. Advising customers on the minimum subscription amount, fees or charges."
    ]
  },
  {
    "id": 20,
    "part": "Part I",
    "questionText": "Exempted persons are exempted from holding a financial adviser license in acting as a financial adviser in Singapore in giving advice concerning any designated investment products other than life policies to a certain number of accredited investors (the “investors”) on any occasion. Which of the following relating to the maximum number of the investors is correct?",
    "options": [
      "A. 30",
      "B. 40",
      "C. 50",
      "D. 60"
    ]
  },
  {
    "id": 21,
    "part": "Part I",
    "questionText": "ABC financial adviser appointed Ishikawa, a Japanese national, to be its provisional representative in the provision of financial advisory services to its Japanese customers located in Singapore. Which of the following is the grace period for Ishikawa to pass the relevant examination requirements to be a provisional representative?",
    "options": [
      "A. 1 month.",
      "B. 3 months.",
      "C. 6 months.",
      "D. 9 months."
    ]
  },
  {
    "id": 22,
    "part": "Part I",
    "questionText": "Mohamed Ali, a Malaysian citizen, wishes to apply to be a provisional representative of an exempt financial adviser in Singapore. Which of the following is the minimum age entry requirement to be a provisional representative?",
    "options": [
      "A. 16",
      "B. 21",
      "C. 23",
      "D. 25"
    ]
  },
  {
    "id": 23,
    "part": "Part I",
    "questionText": "John Doe is a representative of a licensed financial adviser (the “FA”). The FA has reasons to suspect that John has committed acts of forgery and misappropriation of moneys (the “misconduct”). Which of the following should the FA do in reporting the misconduct?",
    "options": [
      "A. Make a report to the Singapore Police Force.",
      "B. Make a report to the Attorney General’s Chambers.",
      "C. Make a report to the Monetary Authority of Singapore.",
      "D. Make a report to the Accounting & Regulatory Authority of Singapore."
    ]
  },
  {
    "id": 24,
    "part": "Part I",
    "questionText": "You are a senior manager of a licensed financial adviser (the “FA”). You are given the duty to make a misconduct report, if any, to the relevant authority. If there is no misconduct in the FA for a calendar year you are required to make an annual declaration after 31 December of that calendar year (the “declaration”). Which of the following is the timeframe for you to make the declaration?",
    "options": [
      "A. 14 days.",
      "B. 21 days.",
      "C. 30 days.",
      "D. 45 days."
    ]
  },
  {
    "id": 25,
    "part": "Part I",
    "questionText": "Which one of the following is NOT set out under Notice FAA-N26 on Competency Requirements for Representatives of Financial Advisers?",
    "options": [
      "A. minimum entry requirements for appointed representatives",
      "B. minimum CMFAS examination requirements for appointed representatives",
      "C. obligations of licensed financial advisers and exempt financial advisers as principals of the appointed representatives",
      "D. obligations of appointed representatives and provisional representatives of licensed financial advisers and exempt financial advisers"
    ]
  },
  {
    "id": 26,
    "part": "Part I",
    "questionText": "FAA-N20 is the notice on requirements for the remuneration framework for representatives and supervisors (the “balanced scorecard framework”) and independent sales audit unit. A representative is assigned a certain grade under the balanced scorecard framework consecutively for two calendar quarters immediately preceding the measurement quarter. Which of the following would NOT define the representative as a “selected representative” of the financial adviser?",
    "options": [
      "A. Grade A",
      "B. Grade B",
      "C. Grade C",
      "D. Grade D"
    ]
  },
  {
    "id": 27,
    "part": "Part I",
    "questionText": "Which one of the following is a member of the independent sales audit unit (“ISA Unit”) of a financial adviser (the “FA”) under the balanced scorecard and ISA Unit regime?",
    "options": [
      "A. Head of sales of the FA.",
      "B. Representative of the FA.",
      "C. Head of finance of the FA.",
      "D. Supervisor of the representative of the FA."
    ]
  },
  {
    "id": 28,
    "part": "Part I",
    "questionText": "You are a member of the independent sales unit (ISA) of a licensed financial adviser. Which of the following regarding the number of rounds of post transaction checks should be conducted for each representative for every calendar quarter?",
    "options": [
      "A. Up to 3 rounds.",
      "B. Up to 5 rounds.",
      "C. Up to 7 rounds.",
      "D. Up to 9 rounds."
    ]
  },
  {
    "id": 29,
    "part": "Part I",
    "questionText": "John Doe is a representative of a licensed financial adviser (the “FA”). His customer has made a complaint against John in relation to the quality of financial advisory services provided to him (the “infraction”). The FA in assessing the infraction found that the infraction impinges on the fitness and propriety of John as the representative. Which of the following category of infraction has John committed?",
    "options": [
      "A. 1",
      "B. 2",
      "C. 3",
      "D. 4"
    ]
  },
  {
    "id": 30,
    "part": "Part I",
    "questionText": "John Doe is a representative of a licensed financial adviser (the “FA”). He is assessed to be entitled to 70% of the specified income for a calendar quarter under the Representative Grading Table in its balanced scorecard framework. Which of the following is balanced scorecard grade given to John?",
    "options": [
      "A. Grade A",
      "B. Grade B",
      "C. Grade C",
      "D. Grade D"
    ]
  },
  {
    "id": 31,
    "part": "Part I",
    "questionText": "Jack Sparrow is the supervisor of representatives under his supervision. In a calendar year, the financial adviser assessed Jack to be entitled to 65% of total specified variable income from the representatives under his supervision. Which of the following is balanced scorecard grade given to Jack?",
    "options": [
      "A. Fair.",
      "B. Good.",
      "C. Satisfactory.",
      "D. Unsatisfactory."
    ]
  },
  {
    "id": 32,
    "part": "Part I",
    "questionText": "How many non-sales key performance indicators are there under the balanced scorecard and independent sales audit unit framework?",
    "options": [
      "A. 2",
      "B. 3",
      "C. 4",
      "D. 5"
    ]
  },
  {
    "id": 33,
    "part": "Part I",
    "questionText": "John Doe is a representative of an exempt financial adviser. He is required to comply with a non sales key performance indicator (“KPI”) on the standards of professionalism and ethical conduct in relation to his provision of financial advisory services to customers under the balanced scorecard and independent sales audit unit framework? Which of the following is the KPI on the standards of professionalism and ethical conduct?",
    "options": [
      "A. KPI 2",
      "B. KPI 3",
      "C. KPI 4",
      "D. KPI 5"
    ]
  },
  {
    "id": 34,
    "part": "Part I",
    "questionText": "Which of the following criminalizes corruption, drug trafficking and other serious offences?",
    "options": [
      "A. MAS",
      "B. STRO",
      "C. CDSA",
      "D. TSOFA"
    ]
  },
  {
    "id": 35,
    "part": "Part I",
    "questionText": "Which of the following develops policies to combat money laundering?",
    "options": [
      "A. UN Security Council.",
      "B. UN Economic and Social Council.",
      "C. Financial Action Task Force.",
      "D. Commercial Affairs Department of the Singapore Police Force."
    ]
  },
  {
    "id": 36,
    "part": "Part I",
    "questionText": "Which of the following regarding the period for the keeping of customer due diligence information relating to the business relations, business correspondences, and results of any analysis taken following the termination of such business relations is correct?",
    "options": [
      "A. 2 years",
      "B. 3 years",
      "C. 4 years",
      "D. 5 years"
    ]
  },
  {
    "id": 37,
    "part": "Part I",
    "questionText": "In the context of Singapore, which of the following is NOT considered a politically exposed person?",
    "options": [
      "A. Member of Parliament.",
      "B. Member working in Parliament.",
      "C. Nominated Member of Parliament.",
      "D. Non-Constituency Member of Parliament."
    ]
  },
  {
    "id": 38,
    "part": "Part I",
    "questionText": "John Doe is appointed to act on behalf of your customer, ABC private limited (the “Company”). John has recently stepped down as the secretary-general of the Asia-Pacific Economic Development Secretariat, an international organization, where he held the post of secretary-general for the last 5 years. Which of the following due diligence would you perform on John and the Company?",
    "options": [
      "A. Normal due diligence.",
      "B. Enhanced due diligence.",
      "C. Simplified due diligence.",
      "D. No due diligence is required."
    ]
  },
  {
    "id": 39,
    "part": "Part I",
    "questionText": "Which of the following in the financial services industry must carry out on-going monitoring of a customer for the purpose of prevention of money laundering and countering the financing of terrorism?",
    "options": [
      "A. Related party.",
      "B. External auditor.",
      "C. Financial adviser.",
      "D. Independent third party."
    ]
  },
  {
    "id": 40,
    "part": "Part I",
    "questionText": "A financial adviser is required to set up reference point(s) for the purpose of reporting transactions suspected of being connected with money laundering or terrorism financing. Which of the following in relation to the reference point(s) is/are correct?",
    "options": [
      "A. A single reference point within the organization.",
      "B. A single reference point within each unit of the organization.",
      "C. A single reference point within each sales unit of the organization.",
      "D. DA single reference point within each compliance unit of the organization."
    ]
  },
  {
    "id": 41,
    "part": "Part I",
    "questionText": "FAA-N17 is the notice on reporting suspicious activities and incidents of fraud by financial advisers. John Doe is the administrative manager of a licensed financial adviser who discovered an incident involving fraud (the “incident”). He is required under the notice to report the incident from the date of discovery. Which of the following regarding the reporting of the incident is correct?",
    "options": [
      "A. Within 5 working days.",
      "B. Within 7 working days.",
      "C. Within 21 working days.",
      "D. Within 30 working days."
    ]
  },
  {
    "id": 42,
    "part": "Part I",
    "questionText": "FAA-N18 is the notice on technology risk management, and it applies to all licensed and exempt financial advisers. Which of the following is NOT a requirement in relation to critical IT systems of financial advisers?",
    "options": [
      "A. Reliability.",
      "B. Availability.",
      "C. Recoverability.",
      "D. Transferability."
    ]
  },
  {
    "id": 43,
    "part": "Part I",
    "questionText": "Which of the following regarding the recovery time objective (“RTO”) for each critical system in technology risk management of a licensed financial adviser is TRUE?",
    "options": [
      "A. Not more than 1 hour.",
      "B. Not more than 2 hours.",
      "C. Not more than 3 hours.",
      "D. Not more than 4 hours."
    ]
  },
  {
    "id": 44,
    "part": "Part I",
    "questionText": "FAA-N19 is the notice on the distribution of direct purchase insurance products (the “DPI”). Which of the following regarding the free-look period for the DPI is TRUE?",
    "options": [
      "A. 5-day.",
      "B. 7-day.",
      "C. 14-day.",
      "D. 21-day."
    ]
  },
  {
    "id": 45,
    "part": "Part I",
    "questionText": "You are a senior manager of an exempt financial adviser in charge of preparing documents for customers (the “documents”) in relation to the distribution of direct purchase insurance products (the “DPI”). How often do you need to review and update the documents?",
    "options": [
      "A. Monthly.",
      "B. Quarterly.",
      "C. Half-yearly.",
      "D. Annually."
    ]
  },
  {
    "id": 46,
    "part": "Part I",
    "questionText": "FAA-N21 is the notice on cyber hygiene. Which of the following is the purpose of the cyber hygiene practice for the ‘network perimeter defence’?",
    "options": [
      "A. To mitigate the risk of malware infection.",
      "B. To restrict all unauthorised network traffic.",
      "C. To conform to the set of security standards.",
      "D. To access customer information through the internet."
    ]
  },
  {
    "id": 47,
    "part": "Part I",
    "questionText": "Which one of the following is NOT an aspect of an “organised market” under Notice No MAS 307 on investment-linked policies?",
    "options": [
      "A. good repute",
      "B. open to the public",
      "C. market for high worth investors",
      "D. financial instruments are regularly traded."
    ]
  },
  {
    "id": 48,
    "part": "Part I",
    "questionText": "An insurer carries out an audit on the internal controls and processes of an investment-linked policy sub-fund which is ‘audit by way of the second method’. The insurer must ensure that the inaugural audit is completed not later than X- months after the ILP sub-fund’s year end (the “X-months’)? Which one of the following is the X-months",
    "options": [
      "A. not later than 1 month",
      "B. not later than 2 months",
      "C. not later than 3 months",
      "D. not later than 4 months"
    ]
  },
  {
    "id": 49,
    "part": "Part I",
    "questionText": "An insurer should treat a redemption request as received on day T if it is received with all requisite documents and information by the close of dealing as specified in the product summary. It should pay out the redemption proceeds in respect of bond and money market investment linked policy sub-funds within a certain time-period. Which one of the following is the time-period?",
    "options": [
      "A. T + 2 business days",
      "B. T + 4 business days",
      "C. T + 6 business days",
      "D. T + 7 business days"
    ]
  },
  {
    "id": 50,
    "part": "Part I",
    "questionText": "The valuation of the assets of an investment-linked policy sub-fund for quoted investments is based on a certain price on the organised market on which the investment is quoted. Which one of the following prices should the value of the assets be based on?",
    "options": [
      "A. official closing price",
      "B. official opening price",
      "C. median price transacted.",
      "D. average price transacted."
    ]
  },
  {
    "id": 51,
    "part": "Part I",
    "questionText": "There is a change in the collateral policy from that disclosed in the product summary of an investment linked policy sub-fund (the “change”). The insurer must inform the relevant Authority within a certain time-period before the change is to take effect (the “time-period”). Which one of following is the time-period?",
    "options": [
      "A. Within 1 month.",
      "B. Within 2 months.",
      "C. Within 3 months.",
      "D. Within 4 months."
    ]
  },
  {
    "id": 52,
    "part": "Part I",
    "questionText": "An insurer must appoint an external auditor to carry out an annual audit of its investment-linked policy sub-funds (the “ILP sub-funds”). How many methods are there for the audit of the ILP sub funds?",
    "options": [
      "A. 2 methods.",
      "B. 3 methods.",
      "C. 4 methods.",
      "D. 5 methods."
    ]
  },
  {
    "id": 53,
    "part": "Part I",
    "questionText": "An insurer becomes aware of an error (the “error”) in the calculation of an investment-linked policy sub-fund’s NAV per unit (the “sub-fund”). Which one of the following valuation errors of the sub-fund after adjustment for the error should the insurer compensate the sub-fund for any losses incurred arising from or in connection with the error?",
    "options": [
      "A. 0.2%",
      "B. 0.3%",
      "C. 0.4%",
      "D. 0.5%"
    ]
  },
  {
    "id": 54,
    "part": "Part I",
    "questionText": "Which one of the following is FALSE in relation to performance fees of investment linked policy sub funds (the “fees”)?",
    "options": [
      "A. The calculation of the fees payable should be equitable to all policy holders.",
      "B. The fees should be calculated based on a fulcrum fee arrangement method.",
      "C. The fees should be calculated based on a high-water mark arrangement method.",
      "D. The fees should be calculated and paid before consideration of all other payments."
    ]
  },
  {
    "id": 55,
    "part": "Part I",
    "questionText": "Which one of the following is the method where the external auditor carries out an annual audit on the internal control and processes of the investment linked policy sub-funds?",
    "options": [
      "A. Audit by way of the first method.",
      "B. Audit by way of the second method.",
      "C. Audit by way of the third method.",
      "D. Audit by way of the fourth method."
    ]
  },
  {
    "id": 56,
    "part": "Part I",
    "questionText": "John Doe was asked to be an Executive Director (the “ED”) of a licensed financial adviser (the “FA”) which provides financial advisory services in life insurance and investment-linked policies (the “insurance business”). Which of the following would qualify John to be appointed as the ED of the FA?",
    "options": [
      "A. 2 years working experience in the insurance business.",
      "B. 3 years working experience in the insurance business.",
      "C. 4 years working experience in the insurance business.",
      "D. 5 years working experience in the insurance business."
    ]
  },
  {
    "id": 57,
    "part": "Part I",
    "questionText": "John Doe applies for a financial adviser license (the “license”) on behalf of ABC corporation (the “applicant”). The applicant intends to appoint him as the Chief Executive Officer if it is granted the license by the relevant authority. However, John does not have the 3-year proven track record in the financial advisory business. Which of the following should John’s shareholding of the applicant be for the grant of the license?",
    "options": [
      "A. 5%",
      "B. 10%",
      "C. 15%",
      "D. 25%"
    ]
  },
  {
    "id": 58,
    "part": "Part I",
    "questionText": "John Doe is a minority shareholder and the executive director of a licensed financial adviser (the “FA”) in the provision of financial advisory services in Singapore. Which of the following is NOT a criterion for considering whether John is a fit and proper person to provide financial advisory services in Singapore?",
    "options": [
      "A. Financial soundness.",
      "B. Competency and capability.",
      "C. Honesty, integrity and reputation.",
      "D. Percentage of shareholding in the FA."
    ]
  },
  {
    "id": 59,
    "part": "Part I",
    "questionText": "John Doe is the appointed representative of an exempt financial adviser (the “FA”). Recently, it is found that he has been subject to disciplinary proceedings by his former employer in London, United Kingdom. Which of the following criterion would John fail to satisfy under the ‘Fit And Proper Test’?",
    "options": [
      "A. Transparency.",
      "B. Professionalism.",
      "C. Competency and capability.",
      "D. Honesty, integrity and reputation."
    ]
  },
  {
    "id": 60,
    "part": "Part I",
    "questionText": "Circular No: CMI 01/2011 is in respect of a financial institution obtaining and maintaining self declarations from its proposed representatives. Which of the following is the period within which the self-declarations are to be made?",
    "options": [
      "A. Within the past 5 years.",
      "B. Within the past 7 years.",
      "C. Within the past 10 years.",
      "D. Within the past 15 years."
    ]
  },
  {
    "id": 61,
    "part": "Part I",
    "questionText": "John Doe is conducting a training course on the standards of conduct expected of financial advisers and their representatives. One of training points is that they must maintain good faith and preserve the public trust in the financial services industry (the “point”). Which of the following standards of conduct was John referring to when he made the point during the training course?",
    "options": [
      "A. Integrity.",
      "B. Objectivity.",
      "C. Confidentiality.",
      "D. Due care and diligence."
    ]
  },
  {
    "id": 62,
    "part": "Part I",
    "questionText": "FAA-G05 provides the guidelines that set out the circumstances under which financial advisers may use the term “independent” to carry out business in respect of providing financial advisory services to customers (the “guidelines”). Which of the following approach is adopted by the guidelines?",
    "options": [
      "A. Principle-based.",
      "B. Facilitative based.",
      "C. Circumstances-based.",
      "D. Detailed prescriptive based."
    ]
  },
  {
    "id": 63,
    "part": "Part I",
    "questionText": "You are a dealer who has rendered advice to a customer solely incidental to your execution activities as a dealer. Which of the following in relation to execution-related advice is TRUE?",
    "options": [
      "A. Charge an upfront fee.",
      "B. Charge an execution fee.",
      "C. A discrete fee is charged.",
      "D. No discrete fee is charged."
    ]
  },
  {
    "id": 64,
    "part": "Part I",
    "questionText": "John Doe is representative of an exempt financial adviser providing financial advisory services under the Financial Advisers Act. He is required to self-declare his financial soundness over the past years. What is the number of past years for John to self-declare his financial soundness?",
    "options": [
      "A. Within the past 4 years",
      "B. Within the past 6 years",
      "C. Within the past 8 years",
      "D. Within the past 10 years"
    ]
  },
  {
    "id": 65,
    "part": "Part I",
    "questionText": "FAA-G09 is the guideline on structured deposits (the “guideline”). You are a representative of an exempt financial adviser who provides financial advisory services on structured deposits. Which of the following would the guideline be applicable?",
    "options": [
      "A. Retail investor.",
      "B. Expert investor.",
      "C. Accredited investor.",
      "D. Institutional investor."
    ]
  },
  {
    "id": 66,
    "part": "Part I",
    "questionText": "You are the sales director of a bank in Singapore. You intend to have a roadshow at an MRT station at Orchard Road for the provision of financial advisory services in respect of structured deposits (the “roadshow”). The location of the roadshow is considered a new place of business. Which of the following would you make the application for prior approval for the conduct of the roadshow?",
    "options": [
      "A. SMRT Corporation Limited.",
      "B. Singapore Exchange Limited.",
      "C. Monetary Authority of Singapore.",
      "D. Accounting and Corporate Regulatory Authority."
    ]
  },
  {
    "id": 67,
    "part": "Part I",
    "questionText": "John Doe is a provisional representative of an exempt financial adviser, and he sometimes advises his customers to switch from an original designated investment to a designated replacement investment product. Which of the following is NOT one of John’s obligations in recommending customers to switch designated investment products?",
    "options": [
      "A. Analyse customer’s needs.",
      "B. Document basis for the switch.",
      "C. Ensure switch benefits the customer.",
      "D. Ensure customer makes informed decision."
    ]
  },
  {
    "id": 68,
    "part": "Part I",
    "questionText": "Which of the following is the front-end monitoring of switching of designated investment products?",
    "options": [
      "A. Customer declaration that he has been advised by his representative of the switch.",
      "B. Procedures and controls to identify any unusual trends in switching transactions.",
      "C. Checking the past transactions of customer for each new purchase to detect undeclared switches.",
      "D. Checking the volume of switches to identify representatives with an usually high volume of switching transactions."
    ]
  },
  {
    "id": 69,
    "part": "Part I",
    "questionText": "FAA-G11 is the guideline to promote fair dealing when financial institutions conduct business with their customers (the “guideline). How many fair dealing outcomes are set out in the guideline?",
    "options": [
      "A. 3",
      "B. 5",
      "C. 7",
      "D. 9"
    ]
  },
  {
    "id": 70,
    "part": "Part I",
    "questionText": "FAA-G11 sets out the guidelines to promote fair dealing when a financial institution conducts business with its customers. Which of the following is responsible for charting the strategy to deliver the fair dealing outcomes to customers?",
    "options": [
      "A. Board of Sales.",
      "B. Board of Ethics.",
      "C. Board of Directors.",
      "D. Board of Strategic Management."
    ]
  },
  {
    "id": 71,
    "part": "Part I",
    "questionText": "FAA-G14 sets out the guidelines on the balanced scorecard framework, reference checks and pre transaction checks. Which of the following is NOT defined as the “effective date” in relation to a transaction which is a life insurance policy?",
    "options": [
      "A. The policy is issued.",
      "B. The policy takes effect.",
      "C. The policy has terminated.",
      "D. The policy has commenced."
    ]
  },
  {
    "id": 72,
    "part": "Part I",
    "questionText": "John Doe is a representative of a financial adviser (the “FA”). The FA should place John under close supervision when he is assigned a certain grade on the balanced scorecard. Which of the following grade would John be placed under close supervision by the FA?",
    "options": [
      "A. Grade B",
      "B. Grade C",
      "C. Grade D",
      "D. Grade E"
    ]
  },
  {
    "id": 73,
    "part": "Part I",
    "questionText": "John Doe is a representative of a financial adviser. He identified a customer’s need for high protection coverage. However, John recommended an investment product with no protection coverage to the customer, without addressing the customer’s need for high protection. Which of the following non-sales key performance indicators has John committed?",
    "options": [
      "A. 1",
      "B. 2",
      "C. 3",
      "D. 4"
    ]
  },
  {
    "id": 74,
    "part": "Part I",
    "questionText": "FAA-G13 is the guideline for any financial institution (the “FI”) in addressing conflicts of interest arising from issuing or promulgating research analyses or research reports. The FI should ensure that its analysts are separate and segregated from its sales staff to manage conflicts of interest. Which of the following principles apply in the separation and segregation of staff in the FI?",
    "options": [
      "A. Objectivity.",
      "B. Subjectivity.",
      "C. Competence.",
      "D. Confidentiality."
    ]
  },
  {
    "id": 75,
    "part": "Part I",
    "questionText": "FAA-G10 sets out the guidelines on switching of designated investment products. To facilitate the monitoring of switching that may be detrimental to any customer’s interest, financial advisers are to ensure that they have robust monitoring controls, processes, and procedures (the “monitoring procedures”) in place commensurate with the nature of their business and risks. How many types of monitoring procedures are set out in the guidelines?",
    "options": [
      "A. 2",
      "B. 3",
      "C. 4",
      "D. 5"
    ]
  },
  {
    "id": 76,
    "part": "Part I",
    "questionText": "Which of the following prominent statements relating to the online distribution of life insurance policy without advice under Guideline FAA-G15 is FALSE?",
    "options": [
      "A. Customer can have a 14-day free-look period.",
      "B. Customer can request for an explanation of product features.",
      "C. Customer may not get back the premiums upon surrender of policy.",
      "D. Customer may consider a life policy as a savings account or deposit."
    ]
  },
  {
    "id": 77,
    "part": "Part I",
    "questionText": "FAA-G11 is the guideline to promote fair dealing when financial institutions (the “FIs”) conduct business with their customers. The FIs should conduct product due diligence on any investment product and market to target customer segments. Which of the following fair dealing outcomes would the FIs achieve in conducting product due diligence marketing to target customer segments?",
    "options": [
      "A. Fair Dealing Outcome 1.",
      "B. Fair Dealing Outcome 2.",
      "C. Fair Dealing Outcome 3.",
      "D. Fair Dealing Outcome 4."
    ]
  },
  {
    "id": 78,
    "part": "Part I",
    "questionText": "Regulation 32CB of the Financial Advisers Regulations (RG2) is on the assessment criteria for approval of an arrangement for a relevant entity to provide financial advisory services in Singapore (the “arrangement”). Which of the following is the minimum corporate track record in the specific financial advisory services that it is proposing to effect under the arrangement?",
    "options": [
      "A. 5 years.",
      "B. 7 years.",
      "C. 10 years.",
      "D. 12 years."
    ]
  },
  {
    "id": 79,
    "part": "Part I",
    "questionText": "Which of the following do NOT provide advice to clients on investment products through direct access to client-facing tools?",
    "options": [
      "A. Robo-advisers.",
      "B. Digital advisers.",
      "C. Conventional advisers.",
      "D. Automated investment advisers."
    ]
  },
  {
    "id": 80,
    "part": "Part I",
    "questionText": "Which of the following is an ASEAN participating country under Regulation 32 CB of the Financial Advisers Regulations (RG2) under an arrangement for the provision of financial advisory services in Singapore?",
    "options": [
      "A. Laos",
      "B. Thailand",
      "C. Myanmar",
      "D. Indonesia"
    ]
  },
  {
    "id": 81,
    "part": "Part I",
    "questionText": "The guidelines on the provision of digital advisory services are issued pursuant to two (2) Acts of Parliament (the “Acts”). Which of the following is one of the Acts?",
    "options": [
      "A. Cybersecurity Act.",
      "B. Securities Industry Act.",
      "C. Securities and Futures Act.",
      "D. Monetary Authority of Singapore Act."
    ]
  },
  {
    "id": 82,
    "part": "Part I",
    "questionText": "FSG-G02 is the guideline (the “guideline”) on the standards of conduct for marketing and distribution activities by financial institutions (the “FIs”). The guideline provides market conduct safeguards for the oversight of these activities. How many safeguards are set out in the guideline regarding market conduct safeguards?",
    "options": [
      "A. 3",
      "B. 6",
      "C. 9",
      "D. 12"
    ]
  },
  {
    "id": 83,
    "part": "Part I",
    "questionText": "The revised code (the “code”) on collective investment schemes (the “schemes”) sets out the best practices on management, operation and the marketing of the schemes for managers and approved trustees. Which of the following best describes the nature of the code?",
    "options": [
      "A. Advisory.",
      "B. Obligatory.",
      "C. Discretionary.",
      "D. Non-statutory."
    ]
  },
  {
    "id": 84,
    "part": "Part I",
    "questionText": "There were key changes made in the revised code (the “code”) on collective investment schemes. Which of the following is NOT a key change of the code?",
    "options": [
      "A. Introduce principles on the naming of schemes.",
      "B. Introduce a list of permissible investment for funds.",
      "C. Introduce the concept of weighted portfolio maturities for money market funds.",
      "D. Introduce the use of simulated past performance data for disclosure of performance figures."
    ]
  },
  {
    "id": 85,
    "part": "Part I",
    "questionText": "There is going to be a change in the investment approach of a collective investment scheme (the “scheme”) in how the manager of the scheme selects investments for the portfolio of the scheme (the “change”). Which of the following relating to the giving of notification of the change to the existing participants of the scheme before the change is to take effect is correct?",
    "options": [
      "A. 1 month.",
      "B. 2 months.",
      "C. 3 months.",
      "D. 4 months."
    ]
  },
  {
    "id": 86,
    "part": "Part I",
    "questionText": "Which of the following modifications of the trust deed under a collective investment scheme requires an extraordinary resolution of the participants?",
    "options": [
      "A. To correct manifest errors.",
      "B. To remove obsolete provisions.",
      "C. To follow official requirements.",
      "D. To release manager from responsibility."
    ]
  },
  {
    "id": 87,
    "part": "Part I",
    "questionText": "In a collective investment scheme (the “scheme”), more than 10% of the scheme’s net asset value is sub-managed abroad. The manager should, together with its related corporations, already be managing at least a certain dollar value of discretionary funds in Singapore. Which of the following is the minimum dollar value of discretionary funds that should already be managed in Singapore?",
    "options": [
      "A. S$300 million.",
      "B. S$400 million.",
      "C. S$500 million.",
      "D. S$600 million."
    ]
  },
  {
    "id": 88,
    "part": "Part I",
    "questionText": "Which of the following relating to the period over which performance fee should accrue and the frequency of crystallization on a collective investment scheme is correct?",
    "options": [
      "A. Once in 3 months.",
      "B. Once in 6 months.",
      "C. Once in 9 months.",
      "D. Once in 12 months."
    ]
  },
  {
    "id": 89,
    "part": "Part I",
    "questionText": "Which of the following is the arrangement to calculate the performance fee of a collective investment scheme, where it is a percentage of the net asset value of its base fee?",
    "options": [
      "A. Fulcrum.",
      "B. Hurdle rate.",
      "C. High water mark.",
      "D. Discounted cash flow."
    ]
  },
  {
    "id": 90,
    "part": "Part I",
    "questionText": "The underlying assets of a collective investment scheme may only consist of permissible investments as set out under the revised code on investment schemes. Which of the following is NOT an underlying investment permitted under the code?",
    "options": [
      "A. Financial derivatives.",
      "B. Transferable securities.",
      "C. Units in other schemes.",
      "D. Reinsurance recoverables."
    ]
  },
  {
    "id": 91,
    "part": "Part I",
    "questionText": "Which of the following is NOT considered a collateral for the purpose of securities lending and repurchase transactions under the revised code on collective investment schemes?",
    "options": [
      "A. Cash.",
      "B. Bonds.",
      "C. Shares.",
      "D. Treasury bills."
    ]
  },
  {
    "id": 92,
    "part": "Part I",
    "questionText": "A collective investment scheme (the “scheme”) may borrow on a temporary basis for the purpose of meeting redemption requirements (the “borrowing”). Which of the following is the maximum amount that the scheme can borrow in relation to its net asset value at the time of borrowing?",
    "options": [
      "A. 10%",
      "B. 15%",
      "C. 20%",
      "D. 25%"
    ]
  },
  {
    "id": 93,
    "part": "Part I",
    "questionText": "John operates in Hong Kong as a dealer in securities. He carries out transactions intending to manipulate prices of penny stocks quotes on a Singapore-based exchange (“acts of price manipulation”). The acts of price manipulation are market misconduct offences. Which one of following relating to market misconduct offences is FALSE?",
    "options": [
      "A. offence is committed in China",
      "B. offence is committed in Singapore",
      "C. John will face the penalty of a fine",
      "D. John will face the penalty of imprisonment"
    ]
  },
  {
    "id": 94,
    "part": "Part I",
    "questionText": "Which one of the following is a prohibited market conduct under the Securities and Futures Act (SFA)?",
    "options": [
      "A. insider trading",
      "B. over the counter trading",
      "C. artificial intelligence trading",
      "D. robo-advisory algorithm trading"
    ]
  },
  {
    "id": 95,
    "part": "Part I",
    "questionText": "John uses artificial methods to cause price volatility of a stock in the securities market. Which one of the following prohibited market conducts has John committed?",
    "options": [
      "A. Securities Market Manipulation",
      "B. Employment of deceptive devices",
      "C. false trading and market rigging transactions",
      "D. false and misleading statements and information"
    ]
  },
  {
    "id": 96,
    "part": "Part I",
    "questionText": "Which one of the following refers to the buying and selling of equity shares without a change in the beneficial ownership?",
    "options": [
      "A. wash sale",
      "B. direct sale",
      "C. in-house sale",
      "D. related party sale"
    ]
  },
  {
    "id": 97,
    "part": "Part I",
    "questionText": "Which one of the following refers to the intentional interference with the forces of supply and demand to defraud investors in the capital market?",
    "options": [
      "A. insider trading",
      "B. market manipulation",
      "C. employment of manipulate and deceptive devices",
      "D. fraudulently inducing person to deal in capital market products."
    ]
  },
  {
    "id": 98,
    "part": "Part I",
    "questionText": "John makes a material statement he knows to be false in connection with the subscription of a capital markets product. Which one of the following market misconducts has John committed?",
    "options": [
      "A. insider trading",
      "B. securities market manipulation",
      "C. false trading and market rigging transactions",
      "D. employment of manipulative and deceptive devices"
    ]
  },
  {
    "id": 99,
    "part": "Part I",
    "questionText": "John walks into a bank and enquires about obtaining a credit card. When he is waiting for his credit card operation to be processed, a bank officer approaches him to sell a collective investment scheme unit (CIS) to him. John says he is not really interested but the bank officer continues with the sales pitch, coaxing John to consider investing in the CIS units. Which one of the following relates to the above fact situation?",
    "options": [
      "A. securities hawking",
      "B. customer prospecting",
      "C. enhancing customer service",
      "D. providing financial literacy to customer"
    ]
  },
  {
    "id": 100,
    "part": "Part I",
    "questionText": "Short selling is defined as the sale of specified capital markets products that the seller does not have at the time of the sale. How many types of short selling are there?",
    "options": [
      "A. 2",
      "B. 3",
      "C. 4",
      "D. 5"
    ]
  },
  {
    "id": 101,
    "part": "Part I",
    "questionText": "Which of the following CPF accounts can be used for the down payment of a residential property?",
    "options": [
      "A. Special Account.",
      "B. Ordinary Account.",
      "C. Medisave Account.",
      "D. CPF Investment Account."
    ]
  },
  {
    "id": 102,
    "part": "Part I",
    "questionText": "From 2016, which of the following plans are NOT offered under CPF LIFE scheme?",
    "options": [
      "A. CPF LIFE Basic Plan.",
      "B. CPF LIFE Income Plan.",
      "C. CPF LIFE Standard Plan.",
      "D. CPF LIFE Escalating Plan."
    ]
  },
  {
    "id": 103,
    "part": "Part I",
    "questionText": "Which of the following statements about CareShield Life is FALSE?",
    "options": [
      "A. CareShield Life is previously known as MediShield Life.",
      "B. CareShield Life premiums can be fully payable by Medisave.",
      "C. CareShield Life allows for payouts to increase over time until age 67.",
      "D. CareShield Life provides lifetime cash payouts for as long as one is severely disabled."
    ]
  },
  {
    "id": 104,
    "part": "Part I",
    "questionText": "Which of the following statements about Dependants’ Protection Scheme (DPS) is TRUE?",
    "options": [
      "A. DPS is a mortgage reducing term insurance.",
      "B. DPS is administered by all life insurers in Singapore.",
      "C. DPS is compulsory for all CPF members age 21 and above.",
      "D. DPS benefit will be paid out if the CPF member passes away."
    ]
  },
  {
    "id": 105,
    "part": "Part I",
    "questionText": "A CPF member may use his Medisave savings to buy Medisave approved Integrated Shield Plans for his:",
    "options": [
      "A. uncle.",
      "B. nephew.",
      "C. grandfather.",
      "D. domestic helper."
    ]
  },
  {
    "id": 106,
    "part": "Part I",
    "questionText": "Which of the following was the original objective of the Central Provident Fund when it first started on 1 July 1955?",
    "options": [
      "A. National savings plan.",
      "B. Family protection plan.",
      "C. Asset enhancement plan.",
      "D. Personal health protection plan."
    ]
  },
  {
    "id": 107,
    "part": "Part I",
    "questionText": "Which of the following statements relating to the Supplementary Retirement Scheme (SRS) is CORRECT?",
    "options": [
      "A. The SRS is a mandatory scheme that complements the CPF.",
      "B. SRS withdrawals are subject to withdrawal charges under all circumstances.",
      "C. An SRS participant can choose the amount to contribute to SRS, subject to a cap.",
      "D. An SRS participant is not allowed to buy into the same investment that he has previously purchased."
    ]
  },
  {
    "id": 108,
    "part": "Part I",
    "questionText": "Under CareShield Life, the eligible CPF member will receive a monthly benefit:",
    "options": [
      "A. till age 62.",
      "B. till age 67.",
      "C. till age 75.",
      "D. for life."
    ]
  },
  {
    "id": 109,
    "part": "Part I",
    "questionText": "Under the CPF Investment Scheme (CPFIS), which of the following statements is FALSE?",
    "options": [
      "A. The CPFIS aims to allow CPF members to potentially enhance their retirement savings.",
      "B. CPF Members are allowed to invest in Exchange Traded Funds (ETFs) under the CPFIS.",
      "C. CPF Members are required to have a certain amount in the CPF Ordinary Account before participating in CPFIS.",
      "D. New CPFIS Investors are required to take the Customer Knowledge Assessment (CKA) on the CPF website before investing in specialised funds."
    ]
  },
  {
    "id": 110,
    "part": "Part I",
    "questionText": "A CPF member who wants to participate in the CPF Investment Scheme (CPFIS) must be at least what age?",
    "options": [
      "A. 18 years old",
      "B. 21 years old",
      "C. 22 years old",
      "D. 23 years old"
    ]
  },

  // PART II
  {
    "id": 111,
    "part": "Part II",
    "questionText": "Which of the following has pointed out that deciding on what is the best ethical course of action for people living in society is difficult?",
    "options": [
      "A. Socrates.",
      "B. Aristotle.",
      "C. Immanuel Kant.",
      "D. John Stuart Mill."
    ]
  },
  {
    "id": 112,
    "part": "Part II",
    "questionText": "Which of the following is NOT one of three motivations to act in the best interest of customers in the financial services industry?",
    "options": [
      "A. Moral.",
      "B. Affection.",
      "C. Self-interest.",
      "D. Machiavellianism."
    ]
  },
  {
    "id": 113,
    "part": "Part II",
    "questionText": "Which one of the following is NOT a motivation for compliance with laws, rules and regulations?",
    "options": [
      "A. Avoid sanctions.",
      "B. Do the right thing.",
      "C. Seek a promotion.",
      "D. Continue to be in the business."
    ]
  },
  {
    "id": 114,
    "part": "Part II",
    "questionText": "Which one of the following violates the principle of professionalism in the financial services industry?",
    "options": [
      "A. Providing guidance to interns and entrants in the industry.",
      "B. Working collaboratively with other professionals in the industry.",
      "C. Fostering a spirit of loyalty to fellow professionals in the industry.",
      "D. Establishing a strict business and commercial position in the industry."
    ]
  },
  {
    "id": 115,
    "part": "Part II",
    "questionText": "Which of the following is NOT a duty and responsibility of financial adviser representatives in providing financial services to customers?",
    "options": [
      "A. Follow the company’s code of ethics.",
      "B. Sell suitable products to their customers.",
      "C. Comply with the spirit and letter of the law.",
      "D. Put the company’s interests ahead of the customer’s interests."
    ]
  },
  {
    "id": 116,
    "part": "Part II",
    "questionText": "Which of the following is the best definition of integrity?",
    "options": [
      "A. Truth telling",
      "B. Thinking free of bias and prejudice",
      "C. Keeping customer information in strict privacy",
      "D. Acting according to the same principles in every situation"
    ]
  },
  {
    "id": 117,
    "part": "Part II",
    "questionText": "John Doe is a representative of a licensed financial adviser. He was found to be in breach of the Personal Data Protection Act. Which of the following principle has John violated?",
    "options": [
      "A. Integrity.",
      "B. Prudence.",
      "C. Confidentiality.",
      "D. Professionalism."
    ]
  },
  {
    "id": 118,
    "part": "Part II",
    "questionText": "Which of the following violates the principle of diligence?",
    "options": [
      "A. Performing work in a thorough manner.",
      "B. Effectively supervising the people who report to you.",
      "C. Being thorough and painstaking in your approach to work.",
      "D. Setting unrealistic expectations about product performance."
    ]
  },
  {
    "id": 119,
    "part": "Part II",
    "questionText": "John Doe is a representative of a licensed financial adviser (“FA”). The FA is aggressively promoting a unit trust product (the “product”). John persuades his customers to terminate their existing insurance policies after a short period of time and use the funds to buy the product with no real benefit to the customers. Which of the following best describes John’s behaviour?",
    "options": [
      "A. Cross-selling of financial services and products.",
      "B. Churning and switching of investment products.",
      "C. Excessive focus on sales target and commission.",
      "D. Being practical in supporting the FA in its business."
    ]
  },
  {
    "id": 120,
    "part": "Part II",
    "questionText": "Which of the following are obstacles to ethical decision-making?",
    "options": [
      "A. Rigging and price fixing.",
      "B. Delaying and prolonging insurance payouts.",
      "C. Churning and switching of investment products.",
      "D. Giving in to temptations and making rationalisations."
    ]
  },
  {
    "id": 121,
    "part": "Part II",
    "questionText": "Which of the following will occur from time to time due to the complexity of financial institutions and the multi-functional nature of their businesses?",
    "options": [
      "A. Overconfidence.",
      "B. Conflict of interest.",
      "C. Increase in hierarchy.",
      "D. Delegation of control."
    ]
  },
  {
    "id": 122,
    "part": "Part II",
    "questionText": "Which of the following is a manifestation of misaligned interest in the financial industry?",
    "options": [
      "A. Violate customer privacy.",
      "B. Confuse customer with jargon.",
      "C. Deny valid claims of customer.",
      "D. Mishandle customer complaints."
    ]
  },
  {
    "id": 123,
    "part": "Part II",
    "questionText": "Which of the following exploits the information asymmetry between financial institutions and practitioners on the one end and customers on the other?",
    "options": [
      "A. Churning and twisting.",
      "B. Voluntary cross selling.",
      "C. Involuntary cross selling.",
      "D. Misleading disclosure of facts."
    ]
  },
  {
    "id": 124,
    "part": "Part II",
    "questionText": "Which of the following regarding the suitability standard in managing conflict of interests is TRUE?",
    "options": [
      "A. It is based on a set of rules.",
      "B. It is based on a set of principles.",
      "C. It is based on a set of guidelines.",
      "D. It is based on a set of industry practices."
    ]
  },
  {
    "id": 125,
    "part": "Part II",
    "questionText": "You are a representative of a licensed financial adviser. You have heard customers telling you that they expect a “fair deal” in a business relationship with you (the “expectation”). Which of the following best describes the expectation?",
    "options": [
      "A. Equal treatment.",
      "B. Equitable treatment.",
      "C. Priority treatment.",
      "D. Preferential treatment."
    ]
  },
  {
    "id": 126,
    "part": "Part II",
    "questionText": "Which of the following is a fundamental principle of fair dealing?",
    "options": [
      "A. Clear allocation of responsibilities.",
      "B. Treating all customers in the same way.",
      "C. Setting realistic expectations for customers.",
      "D. Framing information to influence customer decision-making."
    ]
  },
  {
    "id": 127,
    "part": "Part II",
    "questionText": "Which of the following is NOT a step in the ethical sales process for financial products?",
    "options": [
      "A. Gain customer attention.",
      "B. Explain who bears the risk.",
      "C. Comply with rules and regulations.",
      "D. Use past success stories to gain customer confidence."
    ]
  },
  {
    "id": 128,
    "part": "Part II",
    "questionText": "Which of the following is an ethical pitfall in the marketing and sales of financial products and services?",
    "options": [
      "A. Attribution.",
      "B. Exoneration.",
      "C. Justification.",
      "D. Misrepresentation."
    ]
  },
  {
    "id": 129,
    "part": "Part II",
    "questionText": "John Doe is a representative of a licensed financial adviser. He often fails to do what is reasonable in the circumstances in advising his customers. Which of the following is John guilty of?",
    "options": [
      "A. Fraud.",
      "B. Omission.",
      "C. Negligence.",
      "D. Deliberation."
    ]
  },
  {
    "id": 130,
    "part": "Part II",
    "questionText": "John Doe is a representative of a licensed financial adviser. He believes that prospective customers should be given any information relevant to their deciding whether to purchase financial products? Which of the following David Holley’s rules of disclosure strategies is John adopting?",
    "options": [
      "A. Fairness Rule.",
      "B. Mutual Benefit Rule.",
      "C. Prudent Information Rule.",
      "D. Maximal Information Rule."
    ]
  },
  {
    "id": 131,
    "part": "Part II",
    "questionText": "Which of the following expresses the view that customer’s service creates an opportunity to create a new relationship with a person and convert that person into a loyal customer?",
    "options": [
      "A. Ron Kaufman.",
      "B. Charles Lamont.",
      "C. Richard Shapiro.",
      "D. Solomon Huebner."
    ]
  },
  {
    "id": 132,
    "part": "Part II",
    "questionText": "Which of the following is NOT a benefit of providing good customer service in the financial industry?",
    "options": [
      "A. Increasing productivity",
      "B. Attracting more new customers",
      "C. Increasing customer choice of financial advisers",
      "D. Reducing the time used to handle customer complaints"
    ]
  },
  {
    "id": 133,
    "part": "Part II",
    "questionText": "Which of the following is used to convince others to do something that they really do not want to do?",
    "options": [
      "A. Coercion.",
      "B. Persuasion.",
      "C. Rationalisation.",
      "D. Communication."
    ]
  },
  {
    "id": 134,
    "part": "Part II",
    "questionText": "Which of the following is a method to deal with challenging situations in the financial industry?",
    "options": [
      "A. Be charming and suave speaking.",
      "B. Challenging the customer perspective.",
      "C. Using technical terms to convince customers.",
      "D. Be empathic and apologetic for any inconvenience."
    ]
  },
  {
    "id": 135,
    "part": "Part II",
    "questionText": "John Doe is a senior representative of a licensed financial adviser (“FA”). An intern of the FA asks John a question regarding the prime objective of fact-finding in respect of financial planning for a customer. Which of the following would John’s answer be regarding the prime objective of fact finding?",
    "options": [
      "A. Risk tolerance profile.",
      "B. Needs of the customer.",
      "C. Source(s) of income and wealth.",
      "D. Available contributions for investment."
    ]
  },
  {
    "id": 136,
    "part": "Part II",
    "questionText": "Jack Bean is the sole proprietor of an export-import business in textiles. He is told by one of his customers that a certain investment-linked life policy (the “ILP”) has the potential to make 12 % return per annum. Jack approaches you as his financial adviser representative to buy the ILP. Which of the following would you offer Jack?",
    "options": [
      "A. A full fact-find exercise.",
      "B. A customer review assessment.",
      "C. A customer knowledge assessment.",
      "D. A range of investment products with more than 12% return per annum."
    ]
  },
  {
    "id": 137,
    "part": "Part II",
    "questionText": "You are the senior representative of an exempt financial adviser (“FA”). During a skills training session, a management trainee asks you about the type(s) of insurance products where the guidelines under ‘The Life Insurance Advisory Form” is inapplicable? Which of the following would your answer be?",
    "options": [
      "A. Life insurance.",
      "B. Health insurance.",
      "C. Personal insurance.",
      "D. Accident insurance."
    ]
  },
  {
    "id": 138,
    "part": "Part II",
    "questionText": "John Doe is a representative of an exempt financial adviser. He provides financial advisory services on life insurance. He is giving advice on unlisted specified investment productsto a customer. Which of the following under section 4 (b) of the Life Insurance Advisory Form must be completed?",
    "options": [
      "A. Cash flow and budget.",
      "B. Customer Assessment Review.",
      "C. Customer Knowledge Assessment.",
      "D. Customer existing insurance portfolio."
    ]
  },
  {
    "id": 139,
    "part": "Part II",
    "questionText": "Jill Doe is an appointed representative of a life insurance company. She has a customer Jack Bean. Jack is 65 years of age, and he is illiterate in the English Language. Jill intends to sell a new investment-linked life policy to Jack, and she advises Jack to bring along someone to accompany him (the “accompaniment”). Which of the following is recommended with respect to the accompaniment?",
    "options": [
      "A. Trusted individual.",
      "B. Proficient individual.",
      "C. A fit and proper individual.",
      "D. An individual with investment experience."
    ]
  },
  {
    "id": 140,
    "part": "Part II",
    "questionText": "You are a representative of an exempt financial adviser. You ask for the balance sheet of your customer Jack Beanstalk. Jack asks you for the reason for wanting his balance sheet. Which of the following is the reason that you want Jack’s balance sheet?",
    "options": [
      "A. Assessing risk profile.",
      "B. Ascertaining cash flow.",
      "C. Determining net worth.",
      "D. Calculating available contribution."
    ]
  },
  {
    "id": 141,
    "part": "Part II",
    "questionText": "Which of the following is an example of your investment asset?",
    "options": [
      "A. The expensive watch on your hand.",
      "B. The stocks and bonds that you hold.",
      "C. The luxurious penthouse you live in.",
      "D. The savings and fixed deposits in your bank."
    ]
  },
  {
    "id": 142,
    "part": "Part II",
    "questionText": "Which of the following shows how much a customer’s asset really belongs to him?",
    "options": [
      "A. Savings ratio.",
      "B. Liquidity ratio.",
      "C. Solvency ratio.",
      "D. Debt-to-asset ratio."
    ]
  },
  {
    "id": 143,
    "part": "Part II",
    "questionText": "John Doe is a representative of an exempt financial adviser. He provides advisory services in the distribution and sale of insurance products, including investment-linked life policies. Which of the following should John recommend to customers under the principle of product recommendation of financial products?",
    "options": [
      "A. A basic product.",
      "B. A suitable product.",
      "C. A specialty product.",
      "D. A premium product"
    ]
  },
  {
    "id": 144,
    "part": "Part II",
    "questionText": "Which of the following provides insured customers with additional coverage options and protection at reduced costs?",
    "options": [
      "A. Term insurance.",
      "B. Endowment insurance.",
      "C. Insurance riders.",
      "D. Insurance options."
    ]
  },
  {
    "id": 145,
    "part": "Part II",
    "questionText": "Jack Beanstalk is a retiree who had worked as a clerical officer with the Housing & Development Board. He has a GCE ‘O’ level education, and he has just celebrated his 70th birthday. John Doe, his financial adviser representative, considers him a vulnerable customer. Which of the following investment products would meet Jack’s savings needs?",
    "options": [
      "A. Real estate.",
      "B. Treasury bills.",
      "C. Options and futures.",
      "D. Ordinary and preferred shares."
    ]
  },
  {
    "id": 146,
    "part": "Part II",
    "questionText": "A ‘Product Highlights Sheet’ highlights the key features and risks of an insurance product. Which of the following would have a Products Highlights Sheet?",
    "options": [
      "A. Critical illness insurance.",
      "B. Long term care insurance.",
      "C. Whole life insurance policy.",
      "D. Investment-linked life policy."
    ]
  },
  {
    "id": 147,
    "part": "Part II",
    "questionText": "John Doe is a representative of an exempt financial adviser. He provides financial advisory services to several types of customers. Which of the following customers would John find it necessary to review their financial positions at the end of each year?",
    "options": [
      "A. Customers who are civil servants.",
      "B. Customers who are in the military service.",
      "C. Customers who have tenure with their employers.",
      "D. Customers who are entrepreneurs and self-employed."
    ]
  },
  {
    "id": 148,
    "part": "Part II",
    "questionText": "MAS collaborated with the FA industry to produce a financial planning guide which can be used by the financial adviser to have a purposeful financial planning conversation with their clients. Which of the following does not support the purpose of the collaborated basic financial guide?",
    "options": [
      "A. Includes all the insurers that are able to address financial protection needs.",
      "B. Provides simple product options.",
      "C. Provides consistent guide for the financial advisory industry.",
      "D. Includes a comprehensive set of rules of thumb for the key aspects of a financial plan."
    ]
  },
  {
    "id": 149,
    "part": "Part II",
    "questionText": "Which of the following is the recommended emergency funds purported by the basic financial planning guide?",
    "options": [
      "A. One to three months’ worth of expenses.",
      "B. Three to six months’ worth of expenses",
      "C. One to three months’ worth of income.",
      "D. Three months’ worth of income."
    ]
  },
  {
    "id": 150,
    "part": "Part II",
    "questionText": "Based on the basic financial planning guide under legacy planning, which of the following tools is NOT mentioned?",
    "options": [
      "A. A Lasting Power of Attorney.",
      "B. A CPF nomination.",
      "C. An Advance Care Plan.",
      "D. A Trust Nomination."
    ]
  }
];

const letterToOptionIndex = (letter: 'A' | 'B' | 'C' | 'D') => {
    return letter.charCodeAt(0) - 65;
}

const getCorrectAnswerText = (questionId: number, part: 'Part I' | 'Part II', options: string[]): string => {
    let answerLetter: 'A' | 'B' | 'C' | 'D' | undefined;
    if (part === 'Part I') {
        const key = questionId as keyof typeof answerKeyPart1;
        answerLetter = answerKeyPart1[key];
    } else {
        // Adjust ID for part 2's key which starts from 1
        const key = (questionId - 110) as keyof typeof answerKeyPart2;
        answerLetter = answerKeyPart2[key];
    }
    
    if (answerLetter) {
        const optionIndex = letterToOptionIndex(answerLetter);
        if (options[optionIndex]) {
            return options[optionIndex];
        }
    }

    // Fallback if something goes wrong, though with accurate keys it shouldn't.
    return options[0]; 
};

export const allQuestions: QuestionWithAnswer[] = rawQuestions.map(q => {
    const { id, part, questionText, options } = q;
    
    // For Part II, the question IDs in the answer key start from 1, so we need to adjust.
    const keyId = part === 'Part I' ? id : id - 110;
    const answerKey = part === 'Part I' ? answerKeyPart1 : answerKeyPart2;
    const correctLetter = answerKey[keyId as keyof typeof answerKey];
    
    if (!correctLetter) {
        console.error(`No answer key for question ${id} in ${part}`);
        return {
            id,
            part,
            questionText,
            options,
            correctAnswer: 'Error: No answer key found',
            explanation: 'The answer key for this question is missing.'
        }
    }
    
    const correctOptionIndex = correctLetter.charCodeAt(0) - 'A'.charCodeAt(0);
    const correctAnswer = options[correctOptionIndex];

    if (!correctAnswer) {
         console.error(`Correct answer option not found for question ${id} in ${part}`);
         return {
            id,
            part,
            questionText,
            options,
            correctAnswer: `Error: Correct option '${correctLetter}' not found`,
            explanation: 'The correct answer option specified in the key could not be found.'
        }
    }

    const explanationMap: { [key: number]: string } = {
        1: "The FAA consolidated the regulatory regimes of the Insurance Intermediaries Act, the Securities Industry Act, and the Futures Trading Act. The Securities & Futures Act was a separate piece of legislation.",
        2: "The mission of the MAS is to promote sustained, non-inflationary economic growth, and a sound and progressive financial centre.",
        3: "Under the FAA, investment products include securities like stocks and bonds, but exclude loans, mortgages, and general insurance policies.",
        4: "Omitting a material fact that makes other statements misleading is considered a misleading statement under the FAA.",
        5: "The FAA requires that a financial adviser must have a reasonable basis for any recommendation made to a client, based on their investment objectives, financial situation, and particular needs.",
        6: "Insurance broking premiums must be kept in a separate bank account with a licensed bank in Singapore.",
        7: "Where a conflict of interest cannot be avoided, the adviser must subordinate its own interests to those of the customer and treat the customer fairly.",
        8: "The definition of a director for this regulation includes immediate family members like a spouse, son, and daughter (including adopted/step), but does not explicitly include 'close associate'.",
        9: "The appointment of a CEO of a licensed financial adviser requires the prior approval of the Monetary Authority of Singapore (MAS).",
        10: "Investment-linked life policies (ILPs) are considered unlisted specified investment products. Futures, ETNs, and ETFs are typically listed.",
        11: "FAA-N16 applies to recommendations on investment products. Among the options, a Mortgage Reducing Term Assurance (MRTA) plan is a life policy often complex enough to fall under this notice, unlike simpler credit-related insurances.",
        12: "The 'Know Your Customer' process under FAA-N16 involves understanding their financial situation, investment experience, and objectives, but does not mandate a 'probity check' in the sense of a formal investigation into their moral character.",
        13: "Before recommending a Specified Investment Product (SIP), a financial adviser must conduct a Customer Knowledge Assessment (CKA) to determine if the customer has the relevant knowledge or experience to understand the risks.",
        14: "When recommending overseas-listed investment products, the FA must provide the customer with a written risk warning statement highlighting the additional risks involved.",
        15: "A switch is generally considered beneficial if the replacement product offers better benefits for the same cost, or the same benefits at a lower cost. Incurring costs is a negative factor, not a benefit.",
        16: "Information disclosed to customers should be clear, adequate, and presented in an objective manner. The use of jargon should be avoided as it can be confusing.",
        17: "A representative must disclose the principal (the financial adviser firm) they are acting for in writing to the customer.",
        18: "The protections and requirements under FAA-N11 for dual currency investments are specifically targeted at retail investors, which would include those classified as vulnerable, not sophisticated investors like accredited or institutional ones.",
        19: "An introducer's role is limited to referring clients or providing factual information. Providing financial advisory services is explicitly excluded and must be done by a licensed representative.",
        20: "An exempt financial adviser can provide advice to no more than 30 accredited investors.",
        21: "A provisional representative must pass all the applicable CMFAS examination modules within 3 months from the date of appointment.",
        22: "The minimum age for an appointed or provisional representative of a financial adviser is 21 years.",
        23: "Under FAA-N24, a financial adviser must lodge a report with the MAS as soon as practicable, but no later than 14 days, after it has reason to believe that its representative has committed any misconduct.",
        24: "If no misconduct report is made during a calendar year, the FA must submit a written declaration to MAS to that effect within 14 days after the end of that calendar year.",
        25: "FAA-N26 sets out requirements for the principals (the FAs) regarding their representatives, including entry, examination, and CPD requirements. It does not primarily detail the direct obligations of the representatives themselves.",
        26: "A 'selected representative' is one who is not performing well, typically those receiving unsatisfactory grades (like C or worse). A representative with Grade A would not be considered a 'selected representative' for close supervision.",
        27: "The ISA Unit must be independent from the sales and advisory units. Therefore, personnel from compliance, risk management, or finance could be members, but not heads of sales, representatives, or their direct supervisors.",
        28: "The Independent Sales Audit Unit is required to conduct post-transaction checks. While the exact number can vary, the framework suggests a structure that typically involves up to 3 rounds of checks to manage infractions.",
        29: "Category 1 infractions are the most severe and include those that impinge on the fitness and propriety of the representative, such as dishonesty or fraud.",
        30: "Under the balanced scorecard remuneration framework, Grade C typically corresponds to an entitlement of 60-80% of the variable income, making 70% fall into this grade.",
        31: "For supervisors, a grade of 'Satisfactory' typically corresponds to receiving a significant portion of their variable income, but not the full amount. 65% falls within this range.",
        32: "The balanced scorecard framework has four non-sales Key Performance Indicators (KPIs): Understanding of client's needs, suitability of recommendation, adequacy of information disclosure, and professionalism & ethical conduct.",
        33: "The four non-sales KPIs are: 1. Needs Analysis, 2. Product Suitability, 3. Information Disclosure, and 4. Professionalism and Ethical Conduct.",
        34: "The Corruption, Drug Trafficking and Other Serious Crimes (Confiscation of Benefits) Act (CDSA) is the primary legislation in Singapore that criminalizes money laundering from such predicate offenses.",
        35: "The Financial Action Task Force (FATF) is an inter-governmental body that sets international standards and develops policies to combat money laundering and terrorism financing.",
        36: "Financial institutions are required to retain customer due diligence (CDD) records for a period of at least 5 years following the termination of the business relationship.",
        37: "A Politically Exposed Person (PEP) refers to individuals entrusted with prominent public functions. This includes Members of Parliament (MPs), NMPs, and NCMPs, but not general staff members working in Parliament.",
        38: "Individuals who hold or have held prominent positions in international organizations are considered Politically Exposed Persons (PEPs). Dealings with PEPs require Enhanced Due Diligence (EDD).",
        39: "The financial adviser, as the financial institution with the direct relationship, is responsible for conducting on-going monitoring of its customers' transactions and activities.",
        40: "MAS Notice FAA-N06 requires a financial adviser to appoint a single reference point (typically the Money Laundering Reporting Officer or MLRO) within the organization to whom all suspicious transaction reports are to be made.",
        41: "FAA-N17 requires financial advisers to report incidents of fraud to MAS not later than 21 calendar days from the date of discovery of the incident.",
        42: "The notice on Technology Risk Management focuses on ensuring the reliability, availability, and recoverability of critical systems. 'Transferability' is not a specified requirement.",
        43: "The MAS guidelines on Technology Risk Management stipulate that the Recovery Time Objective (RTO) for critical systems should not exceed 4 hours.",
        44: "All life insurance policies, including Direct Purchase Insurance (DPI) products, come with a 14-day free-look period, during which the policyholder can cancel the policy for a full refund of premiums paid.",
        45: "Product information and documents related to DPIs should be reviewed at least annually to ensure they remain accurate and up-to-date.",
        46: "Network perimeter defence is about establishing controls (like firewalls) at the boundary of the network to block unauthorized incoming and outgoing traffic.",
        47: "An organised market is generally defined as being open to the public, of good repute, and where instruments are traded regularly. It is not restricted to high net worth investors.",
        48: "For the 'second method' of audit for ILP sub-funds, the inaugural audit must be completed not later than 4 months after the ILP sub-fund’s financial year-end.",
        49: "For bond and money market ILP sub-funds, redemption proceeds should be paid out within T+4 business days.",
        50: "The valuation of quoted investments in an ILP sub-fund should be based on the official closing price on the organised market.",
        51: "The insurer must give MAS at least 1 month's prior written notice of changes to the collateral policy of an ILP sub-fund.",
        52: "MAS Notice 307 specifies two methods for the external audit of ILP sub-funds.",
        53: "If a valuation error in an ILP sub-fund's Net Asset Value (NAV) per unit is 0.5% or more of the correct NAV per unit, the insurer must compensate the sub-fund or policy owners for any losses.",
        54: "Performance fees should be calculated after all other payments, including management fees, have been deducted. Calculating it before would inflate the fee.",
        55: "The second method of audit focuses on the internal controls and processes of the ILP sub-funds, whereas the first method is a direct audit of the financial statements of the sub-funds.",
        56: "To be an Executive Director of a financial adviser, an individual generally needs to have at least 5 years of relevant working experience in the financial advisory industry.",
        57: "The experience requirements for a CEO can sometimes be assessed differently if they are a substantial shareholder. The question is tricky, but lower thresholds are often considered in specific contexts. However, the standard requirement is typically 10 years experience.",
        58: "The Fit and Proper criteria as set out by MAS include honesty, integrity, reputation, competency, capability, and financial soundness. The percentage of shareholding is not a direct criterion for being a fit and proper person.",
        59: "Being subject to disciplinary proceedings by a former employer directly impacts an individual's reputation and raises questions about their honesty and integrity.",
        60: "The circular requires representatives to declare information on matters such as convictions or judgments against them over the past 10 years.",
        61: "Integrity is the standard of conduct that encompasses honesty, fairness, and the maintenance of good faith and public trust.",
        62: "FAA-G05 is highly prescriptive. It sets out very specific, detailed conditions that must be met for an FA to use the term 'independent', such as not receiving commissions and operating free from conflicts of interest.",
        63: "Advice that is solely incidental to the execution of a transaction does not require a separate financial adviser's license, provided that no separate or discrete fee is charged for that advice.",
        64: "The Fit and Proper criteria require a declaration regarding financial soundness, including any bankruptcy proceedings or debt judgments, over the past 10 years.",
        65: "The guidelines on structured deposits are primarily aimed at protecting retail investors, who are considered less sophisticated than accredited, expert, or institutional investors.",
        66: "Financial institutions must seek prior approval from the MAS before conducting business, including roadshows for financial advisory services, at a location that is not their approved place of business.",
        67: "While analyzing a customer's needs is a fundamental part of financial advice, the specific obligations for switching focus on ensuring the switch is beneficial, documenting the basis, and making sure the customer understands the consequences. The initial needs analysis should have already been done.",
        68: "Front-end monitoring involves checks done at the point of sale. Requiring a customer to sign a declaration that they understand the switch is a form of front-end control. The other options are forms of back-end or post-transaction monitoring.",
        69: "The Fair Dealing Guidelines are based on five key outcomes, covering areas from corporate culture to handling customer complaints.",
        70: "The Board of Directors and senior management are ultimately responsible for ensuring that the institution's culture, policies, and practices are aligned with the Fair Dealing outcomes.",
        71: "The 'effective date' relates to the start of the policy. Termination is the end of the policy and is therefore not part of the definition of its effective date.",
        72: "The lowest grades on the balanced scorecard (such as D and E, or 'Unsatisfactory') trigger closer supervision and potential remedial actions by the financial adviser.",
        73: "This is a failure of KPI 2: Suitability of Product Recommendation. The representative ignored the client's identified need for protection and recommended an unsuitable product.",
        74: "The separation of research analysts from sales and corporate finance staff (often called 'Chinese Walls') is designed to ensure the objectivity and independence of research reports, free from commercial pressure.",
        75: "The guidelines describe two main types of monitoring for switching: front-end monitoring (at the point of sale) and back-end monitoring (post-transaction analysis).",
        76: "The statements must make it clear that a life policy is NOT a savings account or deposit and that returns are not guaranteed. This statement is false because it's the opposite of what must be disclosed.",
        77: "Fair Dealing Outcome 2 is that FIs offer products and services that are suitable for their target customer segments. Conducting product due diligence and marketing to the right segments directly addresses this outcome.",
        78: "The regulation requires the entity to have a corporate track record of at least 10 years in the relevant financial advisory service in its home jurisdiction.",
        79: "Robo-advisers, digital advisers, and automated investment advisers are all terms for services that use client-facing digital tools. Conventional advisers traditionally provide advice through human interaction.",
        80: "The ASEAN CIS Framework, which this regulation relates to, includes Singapore, Malaysia, and Thailand as its initial signatories.",
        81: "The guidelines for digital advisory services are issued under the authority of both the Financial Advisers Act (FAA) and the Securities and Futures Act (SFA).",
        82: "The guideline FSG-G02 sets out six key market conduct safeguards for the proper oversight of marketing activities.",
        83: "The Code on Collective Investment Schemes is issued by MAS under the SFA. While compliance is not a direct statutory requirement, MAS expects adherence and can use its regulatory powers to enforce it, making it effectively binding but technically non-statutory.",
        84: "The code generally prohibits the use of simulated past performance data, as it can be misleading. The other options were key changes introduced in revisions to the code.",
        85: "For significant changes such as a change in investment approach, the manager must give existing participants at least one month's prior written notice before the change takes effect.",
        86: "Modifications that are prejudicial to the rights of participants, such as releasing the manager or trustee from responsibility, require approval by an extraordinary resolution of the participants.",
        87: "The code requires that if a significant portion of a scheme's assets are sub-managed overseas, the Singapore-based manager must have a substantial presence, defined as managing at least S$500 million of discretionary funds in Singapore.",
        88: "The Code on CIS states that performance fees should accrue and be crystallized no more frequently than once every 12 months.",
        89: "A fulcrum fee is a type of performance fee where the base fee is adjusted up or down based on the fund's performance relative to a specified benchmark.",
        90: "Permissible investments for a CIS include transferable securities, financial derivatives, and units in other schemes. Reinsurance recoverables are assets on an insurer's balance sheet, not a permissible investment for a retail CIS.",
        91: "Acceptable collateral for securities lending must be of high quality and liquidity. While cash, bonds, and treasury bills are typically acceptable, equities (shares) are generally considered too volatile to be used as collateral.",
        92: "A CIS is permitted to borrow on a temporary basis an amount up to 10% of its Net Asset Value (NAV) to meet redemption requests.",
        93: "The Securities and Futures Act has extraterritorial reach. If the misconduct affects Singapore's markets, the offence is considered to be committed in Singapore, regardless of where the perpetrator is located. The penalties can include fines and/or imprisonment.",
        94: "Insider trading is one of the key forms of market misconduct explicitly prohibited under the SFA. The other options are methods or locations of trading, which are not inherently prohibited.",
        95: "The act of taking action to interfere with the fair and orderly operation of the market, including creating artificial price volatility, falls under the offence of securities market manipulation.",
        96: "A wash sale is a form of market rigging where a transaction or series of transactions give the misleading appearance of active trading, but there is no change in beneficial ownership. It's done to manipulate the market.",
        97: "Market manipulation is the broad term for intentionally interfering with the free and fair operation of financial markets by creating an artificial, false, or misleading appearance with respect to the price of, or market for, a product.",
        98: "Making a statement known to be false, misleading, or deceptive for the purpose of inducing another person to subscribe to a capital markets product is a form of employing a manipulative or deceptive device.",
        99: "Securities hawking is the act of offering securities to a person during an unsolicited meeting. Approaching John about an investment when he came in for a credit card constitutes an unsolicited meeting and subsequent sales pitch.",
        100: "There are two main types of short selling: covered short selling (where the seller has borrowed the securities before selling) and naked short selling (where the seller has not borrowed the securities).",
        101: "The CPF Ordinary Account (OA) can be used for housing, including down payments and mortgage servicing.",
        102: "The CPF LIFE scheme was updated. The current plans are the Standard Plan, the Basic Plan, and the Escalating Plan. The Income Plan is no longer offered.",
        103: "This is false. CareShield Life and MediShield Life are two different schemes. CareShield Life is for long-term care (severe disability), while MediShield Life is for hospitalisation bills.",
        104: "DPS is a term life insurance scheme that provides a lump sum payout to the insured member's family upon death, terminal illness, or total permanent disability.",
        105: "Medisave can be used to pay for Integrated Shield Plan premiums for the member and their immediate family members, which includes spouse, children, parents, and grandparents.",
        106: "The original objective of the CPF when it was established was to provide a compulsory savings scheme for workers to set aside funds for their retirement.",
        107: "The SRS is a voluntary scheme. Contributions are flexible up to a yearly cap, and participants can invest in a wide range of instruments. Withdrawals can be made penalty-free at the statutory retirement age.",
        108: "CareShield Life provides lifetime cash payouts for as long as the insured remains severely disabled.",
        109: "The CKA is a requirement for investing in unlisted SIPs, but the CPFIS has its own specific requirements, such as the Self-Awareness Questionnaire (SAQ), not the CKA.",
        110: "A CPF member must be at least 18 years old to be eligible to participate in the CPF Investment Scheme (CPFIS).",
        111: "Socrates is famously associated with the idea that ethics and moral choices are complex and require deep examination, often pointing out the difficulties in arriving at a clear 'best' course of action.",
        112: "Motivations to act in a client's best interest can be moral (doing the right thing), self-interested (good reputation leads to more business), or even based on affection. Machiavellianism, which is characterized by cunning and a lack of morality, is the opposite of acting in a client's best interest.",
        113: "Compliance is motivated by a desire to avoid penalties (A), a moral commitment (B), and the necessity of staying in business (D). Seeking a promotion is a personal career goal, not a direct motivation for regulatory compliance.",
        114: "Professionalism includes collaboration, mentorship, and loyalty to the profession's standards. Establishing a 'strict business and commercial position' can imply prioritizing profit over client interests, which violates the principle of professionalism.",
        115: "A core ethical and regulatory duty of a financial adviser is to place the customer's interests first, ahead of their own or their company's interests.",
        116: "Integrity means being whole and undivided. It is about adherence to moral and ethical principles, consistency of actions, and truthfulness. Acting on the same principles in every situation is the hallmark of integrity.",
        117: "The Personal Data Protection Act (PDPA) governs the collection, use, and disclosure of personal data. A breach of the PDPA is a direct violation of the principle of confidentiality.",
        118: "Diligence requires providing professional services in a reasonably prompt and thorough manner. Setting unrealistic expectations is a form of misrepresentation and a failure to act with due care and diligence.",
        119: "This behavior is a classic example of churning or twisting – encouraging a client to switch from one product to another primarily to generate commissions for the representative, with little or no benefit to the client.",
        120: "While A, B, and C are unethical actions, they are the result of underlying obstacles. The fundamental obstacles to making an ethical decision are internal factors like succumbing to temptation (greed) and rationalizing unethical behavior.",
        121: "When a financial institution performs multiple functions (e.g., advising, underwriting, lending), conflicts of interest are inherent and will inevitably arise. For example, the firm may be tempted to recommend products it underwrites.",
        122: "Misaligned interests occur when the adviser's interests are prioritized over the client's. While all are poor practices, violating privacy often has a direct (though unethical) benefit to the institution (e.g., selling data) at the direct expense of the customer.",
        123: "Information asymmetry is the gap in knowledge between the adviser and the client. Involuntary cross-selling (forcing a client to buy an unwanted product to get a wanted one) directly exploits the client's lack of power and full information in the relationship.",
        124: "The suitability standard, as enforced by regulators like MAS, is based on a clear set of rules (e.g., FAA-N16) that require advisers to have a reasonable basis for recommendations and to collect client information. It is less abstract than a purely principles-based approach.",
        125: "A 'fair deal' implies equitable treatment – being treated justly and fairly based on one's individual circumstances. It doesn't necessarily mean being treated identically (equally) to everyone else, nor does it mean receiving preferential treatment.",
        126: "One of the core outcomes of Fair Dealing is that financial institutions provide clear, relevant, and timely information to their customers. This includes a clear allocation of responsibilities between the institution and the client.",
        127: "Using past success stories can be misleading as 'past performance is not indicative of future results'. An ethical sales process focuses on understanding the client's needs, explaining risks, and ensuring suitability, not on potentially misleading marketing tactics.",
        128: "Misrepresentation – knowingly providing false or misleading information about a product or service – is a major ethical pitfall and a regulatory breach.",
        129: "Negligence is the failure to take proper care or to do what a reasonable person would do in the circumstances. It is a breach of the duty of care, but not as severe as fraud, which requires intent to deceive.",
        130: "David Holley's 'Maximal Information Rule' posits that a salesperson is obligated to disclose any and all information that might be relevant to the customer's decision-making process.",
        131: "Richard Shapiro is known for his work on customer loyalty, emphasizing that every service interaction is an opportunity to build a stronger relationship and foster loyalty.",
        132: "Good customer service benefits the firm by increasing productivity, attracting new clients through referrals, and reducing complaints. It does not, however, increase the customer's choice of *other* financial advisers; in fact, it aims to make the customer loyal to the current one.",
        133: "Coercion involves forcing someone to do something against their will, often through threats or pressure. Persuasion, in contrast, involves convincing them willingly.",
        134: "Empathy and a willingness to apologize are key de-escalation techniques in handling challenging customer situations. The other options are likely to worsen the situation.",
        135: "While risk profile, income, and available contributions are all important parts of fact-finding, the prime objective is to understand the customer's overall needs and goals, which then informs all other aspects of the financial plan.",
        136: "Regardless of what the client asks for initially, the representative's duty is to first conduct a full fact-find to understand the client's situation, objectives, and needs before making any recommendation. Selling the product without this step would be a violation of suitability requirements.",
        137: "The Life Insurance Advisory Form (LIAF), also known as 'Your Guide to Life Insurance', is specifically for life insurance products. It is not required for general insurance products like accident & health or other personal lines of insurance.",
        138: "When advising on an unlisted specified investment product (like an ILP), the adviser must perform a Customer Knowledge Assessment (CKA) to ensure the client understands the risks involved. This is a key requirement.",
        139: "For vulnerable clients (due to age, literacy, etc.), it is recommended they be accompanied by a 'trusted individual' who can help them understand the transaction and is not the representative.",
        140: "A balance sheet lists assets and liabilities. The primary reason for creating a personal balance sheet in financial planning is to determine the client's net worth (Assets - Liabilities).",
        141: "Investment assets are held with the expectation of generating income or capital appreciation. Stocks and bonds fit this definition. A personal residence or watch is a personal use asset, and bank deposits are cash assets.",
        142: "The solvency ratio (Net Worth / Total Assets) measures the extent to which a person's assets exceed their liabilities. A higher ratio indicates a stronger financial position and shows more of the assets are 'owned' outright.",
        143: "The core principle of product recommendation is suitability. The product must be suitable for the customer's needs, financial situation, and investment objectives.",
        144: "Riders are optional additions to a primary insurance policy that provide supplementary benefits or additional coverage (e.g., critical illness rider, disability waiver rider), often at a lower cost than a standalone policy.",
        145: "For a vulnerable, elderly customer with likely low risk tolerance, the most suitable product for savings would be one with high safety and capital preservation. Treasury bills, backed by the government, are extremely low-risk, unlike the other options.",
        146: "A Product Highlights Sheet (PHS) is mandatory for specified investment products, which includes investment-linked life policies (ILPs). It is designed to help investors understand the key features and risks of more complex products.",
        147: "Entrepreneurs and the self-employed often have variable or irregular income streams. This makes it crucial to review their financial position regularly (e.g., annually) to adjust their financial plan accordingly.",
        148: "The guide is meant to be a neutral tool to facilitate conversations about financial planning concepts and rules of thumb. It does not endorse or list specific insurers or products.",
        149: "A common rule of thumb in financial planning, supported by the guide, is to have an emergency fund of three to six months' worth of essential living expenses.",
        150: "Legacy planning tools commonly mentioned include making a Will, CPF nomination, and setting up a Lasting Power of Attorney (LPA). A Trust Nomination is a more specific tool related to insurance policies and may not be covered in a basic guide."
    };

    return {
        ...q,
        correctAnswer: correctAnswer,
        explanation: explanationMap[id] || 'No explanation available.'
    };
});

export const textbookContent: string = ``; // This can be populated if needed
