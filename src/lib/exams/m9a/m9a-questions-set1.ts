
import type { QuestionWithAnswer } from '../../types';

// Answer Key for M9A Advanced Mock Exam - Section A
const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'B', explanation: 'A capital-protected product is typically constructed by combining a zero-coupon bond (to guarantee the principal return at maturity) with a call option (to provide upside participation). A written put option would create an obligation, not protect capital.', chapter: 'Structured Products' },
    2: { correct: 'C', explanation: 'The main trade-off for the capital guarantee in a structured deposit is that the potential returns are generally lower compared to more flexible instruments like structured notes, which do not have the same level of principal protection.', chapter: 'Structured Products' },
    3: { correct: 'C', explanation: 'Under the Insurance Act 1966, assets in an ILP sub-fund are segregated, giving policy owners priority claims over general creditors if the insurer is liquidated. This provides a "quasi-trust" status and is a key regulatory protection.', chapter: 'ILP Governance' },
    4: { correct: 'C', explanation: 'A Reverse Convertible Bond is a yield enhancement product. It pays a high coupon, but if the underlying asset\'s price falls below a certain "kick-in" level, the investor receives the depreciated shares instead of their cash principal at maturity.', chapter: 'Structured Products' },
    5: { correct: 'C', explanation: 'A Bonus Certificate provides conditional downside protection. It pays a bonus if the underlying asset stays above a pre-set barrier. If the barrier is touched even once (knocked-out), the protection is lost, and the investor is exposed to downside risk.', chapter: 'Structured Products' },
    6: { correct: 'C', explanation: 'Illiquid structured products are meant to be held to maturity. Cashing out early exposes the investor to Early Redemption Risk, where the market value may be less than the face value, leading to a loss (Market Value Adjustment).', chapter: 'Risk Management' },
    7: { correct: 'B', explanation: 'Issuer-specific risk relates directly to the creditworthiness and financial health of the entity that issued the product. A credit rating downgrade is a direct reflection of this risk.', chapter: 'Risk Management' },
    8: { correct: 'B', explanation: 'The principal component in a capital-protected product is typically a bond. The greatest risk to this component is the Credit Risk of the bond issuer defaulting, which would make the principal guarantee worthless.', chapter: 'Risk Management' },
    9: { correct: 'C', explanation: 'Backwardation is the market condition where the futures price is lower than the spot price. This typically happens when there is a high current demand for the asset. Contango is the opposite (futures price > spot price).', chapter: 'Derivatives' },
    10: { correct: 'C', explanation: 'The statement is FALSE. Suitability rules (FAA) dictate that clients must understand the products they are buying. If a client has little financial knowledge, a complex product is generally unsuitable, regardless of whether they claim to understand the details.', chapter: 'Suitability' },
    11: { correct: 'B', explanation: 'A key disadvantage of ILPs (including Structured ILPs) is that a portion of the premium is used to pay for insurance charges (mortality costs for the death benefit), which is an added cost layer not present in a direct Unit Trust investment.', chapter: 'Structured ILPs' },
    12: { correct: 'C', explanation: 'A Rainbow Option is an exotic option whose payoff depends on the performance of two or more underlying assets, often paying out based on the best or worst performer in the "basket".', chapter: 'Derivatives' },
    13: { correct: 'B', explanation: 'Collateral Risk is the specific risk that the value of the collateral posted by a counterparty in a derivative transaction might fall, becoming insufficient to cover the exposure if the counterparty defaults.', chapter: 'Risk Management' },
    14: { correct: 'C', explanation: 'This is the core distinction. A Futures contract creates a binding OBLIGATION for both parties to transact at a future date. An Option contract grants the buyer the RIGHT, but not the obligation, to transact.', chapter: 'Derivatives' },
    15: { correct: 'D', explanation: 'A Credit Default Swap (CDS) is a derivative specifically designed to transfer the credit risk (risk of default) of a debt instrument from one party (the protection buyer) to another (the protection seller) in exchange for a fee.', chapter: 'Derivatives' },
    16: { correct: 'D', explanation: 'Selling a Naked Call is a bearish-to-neutral strategy. If the stock price rises unexpectedly and sharply, the seller\'s potential loss is theoretically unlimited, making it one of the riskiest option strategies.', chapter: 'Derivatives' },
    17: { correct: 'C', explanation: 'Beta measures a portfolio\'s volatility relative to the market. A beta of 0.80 means the portfolio is 20% less volatile (or less sensitive) to market movements than the benchmark index.', chapter: 'Risk Management' },
    18: { correct: 'B', explanation: 'This is the fundamental trade-off in product structuring. To fund the downside protection (e.g., buying a bond), the product must give up some of the potential upside participation (e.g., by using only part of the capital for options).', chapter: 'Risk Management' },
    19: { correct: 'D', explanation: 'A Lookback Option is an exotic option that gives the holder the valuable right to "look back" over the contract\'s life and choose the most favorable underlying asset price to use as the strike price, maximizing their profit.', chapter: 'Derivatives' },
    20: { correct: 'C', explanation: 'Fund Liquidity Risk is the specific risk that a fund manager faces when they cannot easily sell the fund\'s assets (illiquid holdings) at a fair price to meet redemption requests from investors.', chapter: 'Risk Management' },
    21: { correct: 'B', explanation: 'A Short Straddle (selling a call and a put at the same strike) is a bet on low volatility. The seller profits from the premium received if the underlying stock price stays within a narrow range and does not move significantly.', chapter: 'Derivatives' },
    22: { correct: 'B', explanation: 'In a Cross-Currency Swap, both principal and interest payments are exchanged because the cash flows are in different currencies, which makes netting them against each other impossible.', chapter: 'Derivatives' },
    23: { correct: 'A', explanation: 'A hedger who needs to buy a commodity in the future is exposed to the risk of a price increase. To protect against this, they would take a Long Futures position, which locks in a future purchase price and profits if the market price rises.', chapter: 'Derivatives' },
    24: { correct: 'B', explanation: 'Subordinated bonds have a lower priority claim on the issuer\'s assets in case of liquidation. To compensate investors for taking on this higher risk, these bonds must offer a higher interest rate (yield) than senior debt.', chapter: 'Derivatives' },
    25: { correct: 'B', explanation: 'CFDs are traded on margin, which is a form of leverage (gearing). This leverage magnifies both gains and losses, making it possible for losses to exceed the initial margin amount deposited by the investor.', chapter: 'Risk Management' },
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
    }
];

export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    const answerInfo = answerKey[q.id];

    if (!answerInfo) {
        // Fallback for missing answer key entry
        return {
            ...q,
            part: 'M9A Exam Mastery',
            chapter: 'Unknown',
            correctAnswer: q.options[0],
            explanation: 'No explanation available.'
        };
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${answerInfo.correct}.`));

    return {
        ...q,
        part: 'M9A Exam Mastery',
        chapter: answerInfo.chapter,
        correctAnswer: correctOption || q.options[0],
        explanation: answerInfo.explanation
    };
});
