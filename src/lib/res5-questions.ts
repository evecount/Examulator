
import type { QuestionWithAnswer } from './types';
import { allQuestions_Set2 } from './res5-questions-set2';
import { allQuestions_Set3 } from './res5-questions-set3';

// Data for Set 1
const answerKeyPart1_Set1: { [key: number]: string } = {
    1: 'C', 2: 'A', 3: 'A', 4: 'D', 5: 'C',
    6: 'A', 7: 'A', 8: 'D', 9: 'C', 10: 'D',
    11: 'D', 12: 'C', 13: 'B', 14: 'A', 15: 'C',
    16: 'D', 17: 'A', 18: 'C', 19: 'B', 20: 'A',
    21: 'B', 22: 'B', 23: 'C', 24: 'A', 25: 'D',
    26: 'A', 27: 'C', 28: 'A', 29: 'A', 30: 'C',
    31: 'C', 32: 'C', 33: 'C', 34: 'C', 35: 'C',
    36: 'D', 37: 'B', 38: 'B', 39: 'C', 40: 'A',
    41: 'C', 42: 'D', 43: 'D', 44: 'C', 45: 'D',
    46: 'B', 47: 'C', 48: 'D', 49: 'B', 50: 'A',
    51: 'A', 52: 'A', 53: 'D', 54: 'D', 55: 'B',
    56: 'D', 57: 'A', 58: 'D', 59: 'D', 60: 'C',
    61: 'A', 62: 'D', 63: 'D', 64: 'D', 65: 'A',
    66: 'C', 67: 'A', 68: 'A', 69: 'B', 70: 'C',
    71: 'C', 72: 'D', 73: 'B', 74: 'A', 75: 'A',
    76: 'D', 77: 'B', 78: 'C', 79: 'C', 80: 'B',
    81: 'C', 82: 'B', 83: 'D', 84: 'D', 85: 'A',
    86: 'D', 87: 'C', 88: 'D', 89: 'A', 90: 'D',
    91: 'C', 92: 'A', 93: 'A', 94: 'A', 95: 'A',
    96: 'A', 97: 'B', 98: 'D', 99: 'A', 100: 'A',
    101: 'B', 102: 'B', 103: 'A', 104: 'D', 105: 'C',
    106: 'A', 107: 'C', 108: 'D', 109: 'D', 110: 'A'
};

const answerKeyPart2_Set1: { [key: number]: string } = {
    1: 'A', 2: 'D', 3: 'C', 4: 'D', 5: 'D',
    6: 'D', 7: 'C', 8: 'D', 9: 'B', 10: 'D',
    11: 'B', 12: 'A', 13: 'C', 14: 'A', 15: 'B',
    16: 'A', 17: 'D', 18: 'D', 19: 'C', 20: 'D',
    21: 'C', 22: 'C', 23: 'A', 24: 'D', 25: 'B',
    26: 'A', 27: 'C', 28: 'C', 29: 'A', 30: 'C',
    31: 'B', 32: 'C', 33: 'B', 34: 'C', 35: 'B',
    36: 'D', 37: 'D', 38: 'A', 39: 'B', 40: 'D'
};

const rawQuestions_Set1 = [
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

const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    let correctAnswerLetter;
    let questionNumberInPart;

    if (q.part === 'Part I') {
        questionNumberInPart = q.id;
        correctAnswerLetter = answerKeyPart1_Set1[questionNumberInPart];
    } else { // Part II
        questionNumberInPart = q.id - 110;
        correctAnswerLetter = answerKeyPart2_Set1[questionNumberInPart];
    }
    
    if (!correctAnswerLetter) {
        throw new Error(`Could not find answer for question id ${q.id}`);
    }

    const correctAnswer = q.options.find(opt => opt.startsWith(`${correctAnswerLetter}.`));

    if (!correctAnswer) {
        throw new Error(`Could not map answer for question id ${q.id} with letter ${correctAnswerLetter}`);
    }

    const explanationMap: { [key: number]: string } = {
        1: "The Securities & Futures Act was enacted in 2001, at the same time as the FAA, to create a more robust regulatory framework. The FAA consolidated the Securities Industry Act, the Futures Trading Act, and the Insurance Intermediaries Act.",
        2: "MAS's mission is to promote sustained non-inflationary economic growth, and a sound and progressive financial centre.",
        3: "Under the FAA, investment products include securities, futures, and life insurance policies. Loans, mortgages, and deposits are banking products, and general insurance is regulated under the Insurance Act.",
        4: "A statement from which a material fact is omitted, causing the statement to be misleading in the form and context in which it appears, is defined as a 'misleading statement' under the FAA.",
        5: "Section 27 of the FAA requires a financial adviser to have a 'reasonable basis' for any recommendation made to a client. This is often referred to as the 'know your client' rule.",
        6: "Regulation 20 of the Financial Advisers Regulations (FAR) specifies that insurance broking premiums must be kept in a separate account with a bank licensed under the Banking Act.",
        7: "Where a conflict of interest cannot be avoided, the representative must subordinate their own interests to those of the customer and ensure the customer is treated fairly and equitably.",
        8: "Regulation 18(2) defines a 'director' to include their spouse, parent, stepparent, child, stepchild, adopted child, sibling, or stepsibling. A 'close associate' is not included in this specific definition for unsecured loans.",
        9: "Under the FAA, the appointment of a Chief Executive Officer of a licensed financial adviser requires prior approval from the Monetary Authority of Singapore (MAS).",
        10: "Futures, exchange-traded notes (ETNs), and exchange-traded funds (ETFs) are listed products. Investment-linked life policies (ILPs) are unlisted specified investment products.",
        11: "FAA-N16 applies to recommendations on all designated investment products. While it has some exemptions, it specifically applies to mortgage reducing assurance plans as they are considered designated investment products requiring advice.",
        12: "The key pillars of making a recommendation under FAA-N16 are: Know Your Customer, Assess Suitability, and Document Basis for Recommendation. A 'probity check' (a check of integrity/honesty) is not a specified step in this process.",
        13: "Before recommending an unlisted Specified Investment Product (SIP) to a retail customer, the representative must conduct a Customer Knowledge Assessment (CKA) to determine if the customer has the relevant knowledge and experience to understand the risks.",
        14: "FAA-N16 requires that for overseas-listed investment products, the adviser must provide the client with a written 'Risk Warning Statement' highlighting the additional risks involved.",
        15: "A switch is considered beneficial if the replacement product provides the same level of benefit at a lower cost, or a higher level of benefit for the same or lower cost.",
        16: "FAA-N03 requires disclosures to be clear, adequate, and made in a timely manner. It discourages the use of jargon and technical terms that may confuse the customer.",
        17: "A representative must disclose, in writing, their status as a representative of a specific financial adviser (the 'principal'). They are not required to disclose their designation, qualifications, or past performance in this specific disclosure.",
        18: "The requirements under FAA-N11 for dual currency investments are specifically targeted at protecting 'vulnerable investors', defined as individuals aged 62 or over and who are not accredited or institutional investors.",
        19: "An introducer's role is limited to referring clients and providing factual information. 'Providing financial advisory services' is a regulated activity that an introducer is explicitly prohibited from doing.",
        20: "An exempt financial adviser can provide advice to not more than 30 accredited investors without needing a full license.",
        21: "A provisional representative who deals with clients in a language other than English (e.g., Japanese) and who is servicing clients in Singapore is given a grace period of 3 months to pass the relevant CMFAS examinations.",
        22: "The minimum age requirement to be appointed as a representative or provisional representative under the FAA is 21 years old.",
        23: "Under Notice FAA-N17, a financial adviser must lodge a report with the Monetary Authority of Singapore (MAS) upon discovering any act of fraud, forgery, or misappropriation by its representatives.",
        24: "If no misconduct report has been made in a calendar year, the financial adviser must submit a declaration to that effect to MAS within 14 days after the end of that calendar year.",
        25: "Notice FAA-N26 sets out the minimum entry, examination, and continuing professional development (CPD) requirements for representatives, as well as the obligations of their principals. It does not, however, detail the specific obligations of the representatives themselves; these are covered in other notices and the FAA itself.",
        26: "A 'selected representative' is one who has been assigned a balanced scorecard grade of 'C' or worse for two consecutive quarters. A representative with a Grade A is performing well and would not be 'selected' for close supervision.",
        27: "The Independent Sales Audit Unit (ISA Unit) must be independent of the sales and advisory process. The Head of Sales, representatives, and their supervisors are all part of the sales process. The Head of Finance is typically separate and could be part of the ISA Unit.",
        28: "The ISA Unit must conduct post-transaction checks in at least 3 rounds for each representative every quarter to ensure a sample of transactions is reviewed for quality.",
        29: "Category 1 infractions are the most severe and include those that impinge on the fitness and propriety of the representative. This would include complaints involving dishonesty, fraud, or severe misconduct.",
        30: "Under the Representative Grading Table in the balanced scorecard framework, entitlement to 70% of specified income for a quarter corresponds to a 'Grade C'.",
        31: "For supervisors, being entitled to only 65% of the total specified variable income indicates significant issues with the quality of advice from their representatives, resulting in a 'Satisfactory' grade. (Note: The scale for supervisors is different from representatives).",
        32: "The balanced scorecard framework has four non-sales Key Performance Indicators (KPIs): KPI 1 (Understanding Client's Needs), KPI 2 (Suitability of Recommendation), KPI 3 (Adequacy of Information Disclosure), and KPI 4 (Professionalism and Ethical Conduct).",
        33: "KPI 4 specifically relates to the standards of professionalism and ethical conduct of the representative.",
        34: "The Corruption, Drug Trafficking and Other Serious Crimes (Confiscation of Benefits) Act, or CDSA, is the primary legislation in Singapore that criminalizes money laundering from such predicate offenses.",
        35: "The Financial Action Task Force (FATF) is an inter-governmental body that develops and promotes policies to protect the global financial system against money laundering and terrorist financing.",
        36: "Financial institutions are required to retain customer due diligence records for a period of at least 5 years following the termination of the business relationship.",
        37: "A politically exposed person (PEP) in Singapore includes Members of Parliament, Nominated MPs, and Non-Constituency MPs. A 'member working in Parliament' (e.g., a staffer) is not considered a PEP.",
        38: "John held a prominent position in an international organization, making him a Politically Exposed Person (PEP). Even though he has stepped down, enhanced due diligence is required for a reasonable period (usually at least one year) after leaving the position.",
        39: "The financial adviser, as the institution with the direct relationship with the customer, is responsible for conducting on-going monitoring of the customer's transactions and account behavior.",
        40: "For effective oversight and consistency, a financial adviser should establish a single reference point (typically the Compliance Officer or a designated AML officer) within the organization for the reporting of suspicious transactions.",
        41: "FAA-N17 requires a financial adviser to report incidents of fraud to MAS as soon as possible, but not later than 21 working days from the date of discovery.",
        42: "The key requirements for critical IT systems under FAA-N18 are Reliability, Availability, and Recoverability. 'Transferability' is not a specified requirement.",
        43: "The Recovery Time Objective (RTO) for each critical system of a financial adviser must not exceed 4 hours. This is the maximum time within which a system must be restored after a disaster to avoid unacceptable consequences.",
        44: "Direct Purchase Insurance (DPI) products come with a 14-day free-look period, during which a customer can cancel the policy for a full refund of the premium paid.",
        45: "Documents related to DPIs, such as the product summary and fact sheet, must be reviewed and, if necessary, updated at least annually to ensure they remain accurate.",
        46: "Network perimeter defence is about establishing a secure boundary between the institution's internal network and the external internet to inspect and restrict all unauthorised network traffic.",
        47: "An 'organised market' is defined as being open to the public, having regular trading, and being in good repute. Being a 'market for high worth investors' is not part of the definition; in fact, it implies exclusivity, which is the opposite of being open to the public.",
        48: "For an ILP sub-fund using the 'second method' audit (an audit of internal controls), the inaugural audit must be completed not later than 4 months after the fund's financial year-end.",
        49: "For bond and money market ILP sub-funds, redemption proceeds must be paid out within T+4 business days, where T is the day the valid redemption request is received.",
        50: "The valuation of quoted investments in an ILP sub-fund must be based on the official closing price on the organized market where the investment is quoted.",
        51: "Any material change to the collateral policy of an ILP sub-fund requires the insurer to notify MAS at least 1 month before the change is to take effect.",
        52: "MAS Notice 307 specifies two permissible methods for the annual audit of ILP sub-funds: the first method (direct audit of the fund) and the second method (audit of internal controls).",
        53: "If a valuation error in an ILP sub-fund's NAV is 0.5% or more of the NAV, the insurer must compensate the sub-fund or affected policyholders for any loss.",
        54: "Performance fees must be calculated after all other payments (custodian fees, management fees, etc.) have been deducted. Calculating it before would inflate the performance and the fee.",
        55: "The 'second method' of auditing an ILP sub-fund involves the external auditor reviewing and reporting on the effectiveness of the insurer's internal controls and processes related to the administration of the sub-fund.",
        56: "To be an Executive Director of a financial adviser dealing in life insurance and ILPs, a person must have at least 5 years of relevant working experience.",
        57: "If a proposed CEO does not meet the 3-year track record requirement, they may still be approved if they have a substantial shareholding in the applicant company. The threshold for this is at least 5%.",
        58: "The 'fit and proper' criteria assess a person's honesty, integrity, reputation, competency, capability, and financial soundness. The percentage of shareholding is not a direct criterion for being a fit and proper person, although it can be a factor in other assessments.",
        59: "Past disciplinary proceedings by a professional body or former employer directly call into question a person's 'Honesty, integrity and reputation', which is a key pillar of the Fit and Proper Test.",
        60: "The self-declaration form for representatives requires them to declare any issues related to the fit and proper criteria that have occurred within the past 10 years.",
        61: "Acting in good faith and preserving public trust is the essence of 'Integrity'. It means being honest and having strong moral principles.",
        62: "The guidelines on the use of the term 'independent' (FAA-G05) are 'detailed prescriptive based'. They set out very specific rules that a firm must meet to call itself independent, such as not receiving commissions that could create product bias.",
        63: "Advice is considered 'execution-related' and incidental if it is given in the course of dealing in securities and no separate or discrete fee is charged for that advice.",
        64: "The self-declaration of financial soundness, which includes questions about bankruptcy or defaults on judgments, requires the representative to declare any such events within the past 10 years.",
        65: "The guidelines on structured deposits (FAA-G09) are primarily aimed at protecting 'Retail investors' due to the complexity and potential risks of these products.",
        66: "Conducting financial advisory services at a temporary location like a roadshow at an MRT station is considered a new place of business and requires prior approval from the Monetary Authority of Singapore (MAS).",
        67: "When recommending a switch, the representative must analyse the customer's needs, document the basis for the switch, ensure the switch benefits the customer, and ensure the customer makes an informed decision. The analysis of the customer's needs should already have been done as part of the initial fact-find, not as part of the switch recommendation itself.",
        68: "Front-end monitoring involves checks done at the point of sale. Requiring a customer declaration that they have been advised of the costs and consequences of a switch is a form of front-end control.",
        69: "The Fair Dealing Guidelines (FAA-G11) are built around 5 key outcomes that financial institutions are expected to deliver to their customers.",
        70: "The Board of Directors and Senior Management of a financial institution are ultimately responsible for ensuring that the institution's culture and practices are aligned with the Fair Dealing outcomes.",
        71: "'Effective date' refers to when the policy begins. A policy that has 'terminated' is no longer in effect and thus this is not a valid definition of the effective date.",
        72: "A representative who receives a grade of 'D' or 'E' (Unsatisfactory) on the balanced scorecard must be placed under close supervision by the financial adviser.",
        73: "This is a failure of KPI 2: 'Suitability of product recommendations'. The representative failed to recommend a product that was suitable for the client's identified need for protection.",
        74: "To manage conflicts of interest, research analysts must be separated from sales and corporate finance staff. This is to ensure the 'Objectivity' of the research is not compromised by business interests.",
        75: "The guidelines (FAA-G10) outline two main types of monitoring for switching: front-end monitoring (at the point of sale) and back-end monitoring (post-sale trend analysis).",
        76: "It is false and misleading to suggest that a life insurance policy is equivalent to a savings account or a bank deposit. This is a key negative statement that must be prominently displayed during the online sale process without advice.",
        77: "Conducting product due diligence and ensuring products are offered to suitable target customer segments directly corresponds to Fair Dealing Outcome 2: 'FIs offer products and services that are suitable for their target customer segments.'",
        78: "For a foreign entity to provide financial advisory services in Singapore under an arrangement, it must have a corporate track record of at least 10 years in that specific area of advice.",
        79: "Robo-advisers, digital advisers, and automated investment advisers all use client-facing tools (websites, apps) to provide advice directly. 'Conventional advisers' are human advisers who may use tools but provide advice in person.",
        80: "The ASEAN Capital Markets Forum (ACMF) includes regulators from Malaysia, Singapore, and Thailand. Under this framework, a broker from Thailand can serve clients in Singapore under an approved arrangement.",
        81: "The guidelines on digital advisory services are issued under section 64 of the Financial Advisers Act (FAA) and section 321 of the Securities and Futures Act (SFA).",
        82: "FSG-G02 sets out 6 market conduct safeguards for the marketing and distribution of financial products. These cover areas like oversight, training, information provided to clients, and handling of complaints.",
        83: "The Code on Collective Investment Schemes is issued by MAS under the SFA. While it sets out 'best practices', compliance is expected, and MAS can take action against non-compliance. Therefore, it is considered 'non-statutory' but effectively obligatory.",
        84: "The revised code specifically prohibits the use of simulated past performance data in most contexts, as it can be misleading. The other options were all key changes introduced.",
        85: "A change in the investment approach of a scheme is a material change. The manager must give existing participants at least 1 month's prior written notice before the change takes effect.",
        86: "Modifications that could be prejudicial to the rights or interests of participants, such as releasing the manager from responsibility for a breach of duty, require an extraordinary resolution of the participants.",
        87: "If a significant portion of a scheme's assets is managed abroad, MAS requires the manager to demonstrate a substantial commitment to Singapore by managing at least S$500 million in discretionary funds locally.",
        88: "To prevent the rewarding of short-term volatility, performance fees for a collective investment scheme should not be crystallized more frequently than once every 12 months.",
        89: "A 'fulcrum fee' arrangement is one where the base management fee is adjusted up or down based on the fund's performance relative to a specified benchmark. This is a common way to structure performance fees.",
        90: "The code lists permissible investments for a CIS, which include transferable securities, financial derivatives, and units in other schemes. 'Reinsurance recoverables' are assets on an insurer's balance sheet, not a permissible underlying investment for a retail CIS.",
        91: "Collateral for securities lending must be of high quality and liquidity. While cash, government bonds, and treasury bills are acceptable, 'shares' are generally not, due to their higher volatility and potential for correlation with the lent securities.",
        92: "A collective investment scheme is permitted to borrow on a temporary basis (e.g., for redemptions) up to a maximum of 10% of its net asset value.",
        93: "The SFA has extraterritorial reach. If an act of market misconduct is committed overseas but has an effect on a Singapore market, the person can be prosecuted in Singapore. Committing the offence in China would not be a defence if it impacted the Singapore market.",
        94: "Insider trading, false trading, market manipulation, and other deceptive conducts are all prohibited market conduct under the SFA.",
        95: "Creating artificial price volatility through deceptive means falls under the category of 'Securities Market Manipulation'.",
        96: "A 'wash sale' is a form of market manipulation where a person simultaneously buys and sells the same security to create a misleading appearance of market activity, with no change in beneficial ownership.",
        97: "This is the definition of 'market manipulation' – intentionally interfering with the free and fair operation of supply and demand in the market.",
        98: "Making a statement known to be false or misleading to induce someone to subscribe to a capital markets product is a market misconduct offence known as 'employment of manipulative and deceptive devices'.",
        99: "The unsolicited approach to sell a CIS unit to a person in a public place falls under the definition of 'securities hawking', which is a prohibited conduct under the SFA.",
        100: "There are two main types of short selling: 'Covered' short selling (where the seller has borrowed the securities before the sale) and 'Naked' short selling (where the seller has not borrowed the securities).",
        101: "Funds in the CPF Ordinary Account (OA) can be used for housing purposes, including the down payment for a residential property.",
        102: "The CPF LIFE Income Plan was one of the original plans but was phased out and is no longer offered to new members joining the scheme since 2016.",
        103: "CareShield Life is a long-term care insurance scheme for severe disability. MediShield Life is a medical expense insurance scheme. They are separate schemes, so the statement 'CareShield Life is previously known as MediShield Life' is false.",
        104: "The Dependants’ Protection Scheme (DPS) is a term-life insurance scheme that pays out a lump sum to the insured member's family upon death or terminal illness. It is not a mortgage-reducing insurance.",
        105: "A CPF member can use their Medisave to pay for the premiums of an approved Integrated Shield Plan for themselves and their immediate family members, which includes their spouse, children, parents, and grandparents.",
        106: "When the Central Provident Fund (CPF) was established in 1955, its sole and original objective was to provide a retirement savings plan for workers.",
        107: "The Supplementary Retirement Scheme (SRS) is a voluntary scheme. Contributions are capped annually, and participants can choose how much to contribute up to that cap. Withdrawals before the statutory retirement age are subject to a 5% penalty.",
        108: "CareShield Life provides monthly cash payouts for as long as the individual remains severely disabled, for life.",
        109: "While CPF members can invest under CPFIS to enhance savings, and ETFs are allowed, the statement that new investors must take the CKA on the CPF website is false. The CKA is typically administered by the financial institution or broker through which the investment is made.",
        110: "To participate in the CPF Investment Scheme (CPFIS), a CPF member must be at least 18 years old.",
        111: "Socrates, through his method of questioning, highlighted the complexities and difficulties in defining absolute ethical principles and determining the best course of action in society.",
        112: "Moral motivation (doing what's right), self-interest (maintaining business), and affection (caring for clients) can all motivate acting in a client's best interest. Machiavellianism, which is characterized by cunning and a lack of morality, is the opposite of acting in a client's best interest.",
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
        explanation: explanationMap[q.id] || 'No explanation available.'
    };
});

// A single export for all question sets.
export const questionSets: { [key: string]: QuestionWithAnswer[] } = {
  'Set 1': allQuestions_Set1,
  'Set 2': allQuestions_Set2,
  'Set 3': allQuestions_Set3,
};

export const textbookContent: string = ``; // This can be populated if needed
    
