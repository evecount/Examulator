
import type { QuestionWithAnswer } from '../../types';

// Placeholder Answer Key - This needs to be updated with the correct answers.
const answerKeyPart1_Set1: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Structured Products' },
    2: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Structured Products' },
    3: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'ILP Governance' },
    4: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Structured Products' },
    5: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Structured Products' },
    6: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Structured Products' },
    7: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    8: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    9: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    10: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Suitability' },
    11: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Structured ILPs' },
    12: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    13: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    14: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    15: { correct: 'D', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    16: { correct: 'D', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    17: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    18: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    19: { correct: 'D', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    20: { correct: 'C', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    21: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    22: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    23: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Derivatives' },
    24: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    25: { correct: 'B', explanation: 'Placeholder explanation.', chapter: 'Risk Management' },
    26: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    27: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    28: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    29: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    30: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    31: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    32: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    33: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    34: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    35: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    36: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    37: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    38: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    39: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    40: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    41: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    42: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    43: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    44: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    45: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    46: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    47: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    48: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    49: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    50: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    51: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    52: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    53: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    54: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    55: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    56: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    57: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    58: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    59: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    60: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    61: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    62: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    63: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    64: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    65: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    66: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    67: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    68: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    69: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    70: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    71: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    72: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    73: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    74: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    75: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    76: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    77: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    78: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    79: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
    80: { correct: 'A', explanation: 'Placeholder explanation.', chapter: 'Placeholder' },
};

const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    {
        id: 1,
        part: 'M9A Exam Mastery',
        questionText: 'Which of the following describes the fundamental structure of an Equity-Linked Note (ELN) designed to protect capital?',
        options: ['A. A zero-coupon bond combined with a written put option.', 'B. A fixed-income bond combined with a purchased call option.', 'C. A collective investment scheme (CIS) with an insurance rider.', 'D. A short position in the underlying equity and a long forward contract.']
    },
    {
        id: 2,
        part: 'M9A Exam Mastery',
        questionText: 'A key disadvantage of Structured Deposits as a wrapper, relative to Structured Notes, is that:',
        options: ['A. They are excluded from the Deposit Insurance Scheme.', 'B. They offer full flexibility in product design.', 'C. Their returns are generally lower due to the cost of capital guarantee.', 'D. They subject investors to higher administrative costs.']
    },
    {
        id: 3,
        part: 'M9A Exam Mastery',
        questionText: 'Which characteristic gives an ILP sub-fund a "quasi trust status" in Singapore?',
        options: ['A. The policy owner is the legal owner of the fund\'s assets.', 'B. The ILP fund is explicitly structured as a legal trust under the Insurance Act 1966.', 'C. The Insurance Act 1966 grants policy owners priority claims over general creditors in the event of liquidation.', 'D. The fund is governed by the Securities and Futures Act (SFA) Code on CIS.']
    },
    {
        id: 4,
        part: 'M9A Exam Mastery',
        questionText: 'A product designed to provide high yields but no downside protection, where the investor receives underlying shares if a \'kick-in\' level is breached, is known as a:',
        options: ['A. Tracker Certificate.', 'B. Bonus Certificate.', 'C. Reverse Convertible Bond.', 'D. Airbag Certificate.']
    },
    {
        id: 5,
        part: 'M9A Exam Mastery',
        questionText: 'What is the defining feature of a Bonus Certificate?',
        options: ['A. It tracks the underlying asset with no cap or protection.', 'B. It extends downside protection up to an airbag level after a knock-out.', 'C. It offers conditional downside protection that is permanently knocked-out if a pre-determined barrier is touched.', 'D. It guarantees return of principal through a zero-coupon bond component.']
    },
    {
        id: 6,
        part: 'M9A Exam Mastery',
        questionText: 'An investor wishes to cash out of their illiquid structured product before maturity. What risk are they immediately exposed to?',
        options: ['A. Issuer-specific risk.', 'B. Regulatory risk.', 'C. Early Redemption Risk (Market Value Adjustment).', 'D. Correlation risk.']
    },
    {
        id: 7,
        part: 'M9A Exam Mastery',
        questionText: 'Which of the following is an example of an Issuer-specific Risk?',
        options: ['A. A general rise in global interest rates.', 'B. A downgrade in the credit rating of the underlying bond issuer.', 'C. A change in the foreign currency exchange rate.', 'D. Increased market volatility affecting the derivative component.']
    },
    {
        id: 8,
        part: 'M9A Exam Mastery',
        questionText: 'What is the primary risk to the Principal Component of a capital-protected structured product?',
        options: ['A. Market volatility of the underlying asset.', 'B. Credit risk of the fixed income instrument used.', 'C. Reinvestment risk if the product is called early.', 'D. Liquidity risk due to thin trading volume.']
    },
    {
        id: 9,
        part: 'M9A Exam Mastery',
        questionText: 'Which term is used to describe a situation where the Futures Price is LOWER than the Spot (Cash) Price?',
        options: ['A. Basis.', 'B. Contango.', 'C. Backwardation.', 'D. Gearing.']
    },
    {
        id: 10,
        part: 'M9A Exam Mastery',
        questionText: 'Which statement regarding investment suitability is FALSE?',
        options: ['A. Most structured products are not liquid and are suited for clients intending to hold to maturity.', 'B. Advisers must know the product\'s payoffs under the best and worst-case scenarios.', 'C. Clients with little financial knowledge must understand the product\'s technical details before investing.', 'D. Investment objectives include Safety, Income, Growth, and Liquidity.']
    },
    {
        id: 11,
        part: 'M9A Exam Mastery',
        questionText: 'What is the main disadvantage of a Structured ILP compared to a regular Unit Trust?',
        options: ['A. Structured ILPs are always subject to higher liquidity risk.', 'B. Structured ILPs carry the added cost of protection benefits.', 'C. Structured ILPs do not allow for portfolio diversification.', 'D. Structured ILPs cannot be managed by professional managers.']
    },
    {
        id: 12,
        part: 'M9A Exam Mastery',
        questionText: 'The payoff of a Rainbow Option depends on:',
        options: ['A. The average price of the underlying assets over time.', 'B. The underlying asset reaching a barrier level to be activated.', 'C. The price movement of two or more risky underlying assets.', 'D. The holder\'s choice of the most favourable price over the contract duration.']
    },
    {
        id: 13,
        part: 'M9A Exam Mastery',
        questionText: 'The risk that the value of collateral provided by a counterparty may not be sufficient to cover a loss is known as:',
        options: ['A. Counterparty risk.', 'B. Collateral risk.', 'C. Liquidity risk.', 'D. Modelling risk.']
    },
    {
        id: 14,
        part: 'M9A Exam Mastery',
        questionText: 'What is the fundamental difference between a Futures Contract and an Option Contract?',
        options: ['A. Futures are traded OTC, while options are traded on an exchange.', 'B. Futures grant a right, while options grant an obligation.', 'C. Futures create an obligation to buy or sell, while options grant a right to buy or sell.', 'D. Options are subject to margin requirements, while futures are not.']
    },
    {
        id: 15,
        part: 'M9A Exam Mastery',
        questionText: 'What type of swap is primarily used to transfer the credit risk of a bond or loan from one party to another?',
        options: ['A. Equity Swap.', 'B. Interest Rate Swap.', 'C. Cross-Currency Swap.', 'D. Credit Default Swap (CDS).']
    },
    {
        id: 16,
        part: 'M9A Exam Mastery',
        questionText: 'Which option strategy is classified as Bearish and carries Unlimited Loss potential?',
        options: ['A. Long Put.', 'B. Covered Call.', 'C. Selling Naked Put.', 'D. Naked Call.']
    },
    {
        id: 17,
        part: 'M9A Exam Mastery',
        questionText: 'If an investment\'s portfolio beta is 0.80 relative to the benchmark index, this implies:',
        options: ['A. The portfolio is 20% more volatile than the index.', 'B. The portfolio is perfectly correlated with the index.', 'C. The portfolio is 20% less sensitive to market movements than the index.', 'D. The portfolio moves in the opposite direction of the index.']
    },
    {
        id: 18,
        part: 'M9A Exam Mastery',
        questionText: 'What is the core trade-off when designing a structured product to provide both downside protection and upside participation?',
        options: ['A. Increased liquidity versus lower administrative costs.', 'B. Reduced principal risk versus the possible loss of some upside potential.', 'C. Lower counterparty risk versus higher general market risk.', 'D. Fixed maturity date versus continuous NAV valuation.']
    },
    {
        id: 19,
        part: 'M9A Exam Mastery',
        questionText: 'A Lookback Option provides the holder with the ability to:',
        options: ['A. Choose the option\'s exercise date at a predetermined date (Bermuda style).', 'B. Extend the option\'s maturity date at their discretion.', 'C. Lock in a certain amount of profit before expiry (Shout style).', 'D. Choose the most favourable price of the underlying asset over the contract duration.']
    },
    {
        id: 20,
        part: 'M9A Exam Mastery',
        questionText: 'When an insurer is unable to sell off illiquid investment holdings to meet high redemption demand, what specific risk does the fund\'s manager face?',
        options: ['A. Counterparty credit risk.', 'B. Reinvestment risk.', 'C. Fund liquidity risk.', 'D. Foreign exchange risk.']
    },
    {
        id: 21,
        part: 'M9A Exam Mastery',
        questionText: 'A Short Straddle is a neutral strategy adopted when the investor expects the stock price to:',
        options: ['A. Make a big move in either direction (High Volatility).', 'B. Stay flat or move very little (Low Volatility).', 'C. Rise significantly (Bullish).', 'D. Fall significantly (Bearish).']
    },
    {
        id: 22,
        part: 'M9A Exam Mastery',
        questionText: 'Why are Cross-Currency Swaps exchanged without netting?',
        options: ['A. They involve only interest payments, not principal.', 'B. The cash flows are denominated in different currencies.', 'C. They are traded on an exchange using a central clearing party.', 'D. They are only short-term contracts.']
    },
    {
        id: 23,
        part: 'M9A Exam Mastery',
        questionText: 'Which action would a Hedger typically take on the futures market to protect against a future rise in the price of a commodity they need to buy?',
        options: ['A. Long Futures.', 'B. Short Futures.', 'C. Naked Call.', 'D. Covered Put.']
    },
    {
        id: 24,
        part: 'M9A Exam Mastery',
        questionText: 'What are Subordinated Bonds often structured to pay, and why?',
        options: ['A. Lower interest rates, due to priority claims in liquidation.', 'B. Higher interest rates, to compensate for higher risk and lower priority claims.', 'C. Floating interest rates, to align with the issuer\'s profitability.', 'D. Zero interest, as they are used only for principal protection.']
    },
    {
        id: 25,
        part: 'M9A Exam Mastery',
        questionText: 'The risk that the loss suffered by a naked CFD position can be greater than the original margin amount invested is primarily due to:',
        options: ['A. Liquidity risk.', 'B. Gearing (Leverage).', 'C. Structural risk (Kick-in/Knock-out).', 'D. Investment concentration.']
    },
    {
        id: 26, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 26.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 27, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 27.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 28, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 28.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 29, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 29.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 30, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 30.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 31, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 31.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 32, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 32.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 33, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 33.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 34, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 34.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 35, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 35.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 36, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 36.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 37, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 37.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 38, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 38.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 39, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 39.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 40, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 40.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 41, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 41.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 42, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 42.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 43, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 43.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 44, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 44.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 45, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 45.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 46, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 46.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 47, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 47.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 48, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 48.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 49, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 49.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 50, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 50.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 51, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 51.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 52, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 52.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 53, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 53.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 54, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 54.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 55, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 55.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 56, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 56.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 57, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 57.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 58, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 58.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 59, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 59.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 60, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 60.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 61, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 61.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 62, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 62.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 63, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 63.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 64, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 64.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 65, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 65.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 66, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 66.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 67, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 67.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 68, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 68.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 69, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 69.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 70, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 70.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 71, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 71.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 72, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 72.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 73, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 73.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 74, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 74.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 75, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 75.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 76, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 76.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 77, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 77.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 78, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 78.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 79, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 79.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
    {
        id: 80, part: 'M9A Exam Mastery',
        questionText: 'Placeholder question 80.',
        options: ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
    },
];

export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    let answerInfo = answerKeyPart1_Set1[q.id];

    if (!answerInfo) {
        // Fallback for missing answer key entry
        answerInfo = { correct: 'A', explanation: 'No explanation available.', chapter: 'Unknown' };
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${answerInfo.correct}.`));

    // A special hack for M9A questions, where the part is always the same
    const questionPart = 'M9A Exam Mastery' as 'Part I' | 'Part II';

    if (!correctOption) {
        // Fallback if the letter doesn't match any option
        return {
            ...q,
            part: questionPart,
            chapter: answerInfo.chapter,
            correctAnswer: q.options[0],
            explanation: answerInfo.explanation
        };
    }

    return {
        ...q,
        part: questionPart,
        chapter: answerInfo.chapter,
        correctAnswer: correctOption,
        explanation: answerInfo.explanation
    };
});
