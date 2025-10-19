
import type { QuestionWithAnswer } from '../../types';

// Answer Key for M9A Advanced Mock Exam
const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'B', explanation: 'A capital-protected product is typically constructed by combining a zero-coupon bond (to guarantee the principal return at maturity) with a purchased call option (to provide upside participation). A written put option would create an obligation, not protect capital.', chapter: 'Structured Products' },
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
    51: { correct: 'B', explanation: 'Current Balance = Initial Margin - Loss = S$4,000 - S$1,500 = S$2,500.00', chapter: 'Calculations' },
    52: { correct: 'B', explanation: 'A margin call is triggered because the Current Balance (S$2,500) has fallen below the Maintenance Margin (S$3,200).', chapter: 'Calculations' },
    53: { correct: 'D', explanation: 'Total Loss = S$1,500 + S$1,000 = S$2,500. New Balance = S$4,000 - S$2,500 = S$1,500. Variation Margin (top-up) = Initial Margin - New Balance = S$4,000 - S$1,500 = S$2,500.00', chapter: 'Calculations' },
    54: { correct: 'C', explanation: 'Price Coverage per Contract = Futures Price × Multiplier = 3,200 points × S$10/point = S$32,000.00', chapter: 'Calculations' },
    55: { correct: 'B', explanation: 'Hedge Ratio = (Portfolio Value / Price Coverage) × Beta = (5,000,000 / 32,000) × 1.15 = 156.25 × 1.15 = 179.6875. Round up to 180 contracts.', chapter: 'Calculations' },
    56: { 'correct': 'C', 'explanation': 'Stock P/L is capped at the strike: ($22 - $20) * 1,000 = $2,000. Option P/L (premium received): $1.50 * 1,000 = $1,500. Total P/L = $2,000 + $1,500 = $3,500.', 'chapter': 'Calculations' },
    57: { 'correct': 'C', 'explanation': 'Stock P/L: ($18 - $20) * 1,000 = -$2,000. Option P/L (premium kept): $1,500. Total P/L = -$2,000 + $1,500 = -$500.', 'chapter': 'Calculations' },
    58: { 'correct': 'B', 'explanation': 'Max Loss on a protective put = (Stock Purchase Price - Put Strike Price + Premium Paid) * Shares = ($40 - $38 + $3) * 500 = $5 * 500 = $2,500 loss.', 'chapter': 'Calculations' },
    59: { 'correct': 'B', 'explanation': 'Stock P/L: ($45 - $40) * 500 = $2,500. Put P/L (expires worthless): -$3 * 500 = -$1,500. Total P/L = $2,500 - $1,500 = $1,000.', 'chapter': 'Calculations' },
    60: { correct: 'A', explanation: 'Initial USD Investment = S$200,000 / 1.35 = USD 148,148.15', chapter: 'Calculations' },
    61: { correct: 'A', explanation: 'Final USD Value = Initial USD × (1 + 8%) = 148,148.15 × 1.08 = USD 160,000.00', chapter: 'Calculations' },
    62: { correct: 'D', explanation: 'Final S$ Value = Final USD × Final FX Rate = 160,000.00 × 1.25 = S$200,000.00', chapter: 'Calculations' },
    63: { correct: 'C', explanation: 'Net P/L = Final S$ - Initial S$ = 200,000.00 - 200,000.00 = S$0.00', chapter: 'Calculations' },
    64: { correct: 'A', explanation: 'Theoretical Forward Price = Spot Price + Cost of Carry = $85.00 + $3.50 = $88.50', chapter: 'Calculations' },
    65: { correct: 'B', explanation: 'The market is in Contango because the Futures Price ($88.50) is higher than the Spot Price ($85.00).', chapter: 'Calculations' },
    66: { 'correct': 'B', 'explanation': 'Fixed Difference: 6.0% - 5.5% = 0.5% (50 bp). Floating Difference: (LIBOR + 1.0%) - (LIBOR + 0.5%) = 0.5% (50 bp). Total Gain = 50 bp + 50 bp = 100 bp.', 'chapter': 'Calculations' },
    67: { 'correct': 'B', 'explanation': 'Company A has the comparative advantage in the floating rate market because its borrowing cost (LIBOR + 0.5%) has a smaller spread over LIBOR than Company B\'s (LIBOR + 1.0%).', 'chapter': 'Calculations' },
    68: { correct: 'B', explanation: 'Amount Available for Investment = S$10,000 × (1 - 5%) = S$9,500.00', chapter: 'Calculations' },
    69: { correct: 'C', explanation: 'Annual Management Fee = Assumed NAV × 1.5% = S$9,500 × 0.015 = S$142.50', chapter: 'Calculations' },
    70: { correct: 'A', explanation: '3-Year Gap: 35.9% - 29.4% = 6.5% (largest gap).', chapter: 'Calculations' },
    71: { correct: 'D', explanation: 'The fund\'s return since inception (8.7%) is higher than the benchmark\'s (7.2%).', chapter: 'Calculations' },
    72: { correct: 'A', explanation: 'Guaranteed Annual Payout = S$10,000 × 4% = S$400.00', chapter: 'Calculations' },
    73: { correct: 'B', explanation: 'Non-Guaranteed Payout Rate = 20% × (85/250) = 6.8%. This is higher than the 4% guarantee. Payout = S$10,000 × 6.8% = S$680.00', chapter: 'Calculations' },
    74: { correct: 'C', explanation: 'Total Payout = (Guaranteed Annual Payout × 5 years) + Return of Principal = (S$400 × 5) + S$10,000 = S$12,000.00', chapter: 'Calculations' },
    75: { correct: 'B', explanation: 'Yes, the option is in-the-money as the stock price ($57) is above the strike price ($50).', chapter: 'Calculations' },
    76: { correct: 'C', explanation: 'Gross Profit = ($57 - $50) × 100 = $700. Net Profit = Gross Profit - Premium Paid = $700 - ($3 × 100) = $400.00', chapter: 'Calculations' },
    77: { correct: 'A', explanation: 'Yes, the option will be exercised against the seller as the stock price ($39) is below the strike price ($45).', chapter: 'Calculations' },
    78: { correct: 'C', explanation: 'Effective Purchase Price = Strike Price - Premium = $45 - $2 = $43. Loss = (Effective Purchase Price - Market Price) * Shares = ($43 - $39) * 100 = $400 Loss.', chapter: 'Calculations' },
    79: { correct: 'C', explanation: 'Maximum Daily Redemption = Fund Size × 10% = S$8,000,000 × 0.10 = S$800,000.00', chapter: 'Calculations' },
    80: { correct: 'B', explanation: 'Payout Rate = Max Payout / Total Requested = 800,000 / 1,500,000 = 53.33%', chapter: 'Calculations' }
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
    { id: 51, part: 'M9A Exam Mastery', questionText: 'John has an Interest Rate Futures contract with: Initial Margin (IM): S$4,000; Maintenance Margin (MM): S$3,200; Contract Loss: S$1,500. What is John\'s current margin balance after the loss?', options: ['A. S$3,500.00', 'B. S$2,500.00', 'C. S$1,700.00', 'D. S$4,000.00']},
    { id: 52, part: 'M9A Exam Mastery', questionText: 'Following the S$1,500 loss, will John receive a margin call?', options: ['A. No', 'B. Yes', 'C. Maybe', 'D. Not enough info']},
    { id: 53, part: 'M9A Exam Mastery', questionText: 'If the contract loses an additional S$1,000 (total loss S$2,500), what is the amount of the margin call John must meet (Variation Margin)?', options: ['A. S$1,700.00', 'B. S$800.00', 'C. S$1,500.00', 'D. S$2,500.00']},
    { id: 54, part: 'M9A Exam Mastery', questionText: 'A fund manager, Ms. Lim, manages a portfolio worth S$5,000,000. Portfolio Beta (β): 1.15, Index Futures Price: 3,200 index points, Multiplier per point: S$10. What is the value of the price coverage per contract?', options: ['A. S$3,200', 'B. S$11,500', 'C. S$32,000', 'D. S$50,000']},
    { id: 55, part: 'M9A Exam Mastery', questionText: 'How many STI futures contracts must Ms. Lim sell to fully hedge the systematic risk of her portfolio? (Round up to the nearest whole contract)', options: ['A. 156', 'B. 180', 'C. 160', 'D. 175']},
    { id: 56, part: 'M9A Exam Mastery', questionText: 'Mary owns 1,000 shares of ABC stock bought at S$20 per share. She sells (writes) 10 call options (100 shares per contract) at a S$22 strike price for a premium of S$1.50 per share. What is Mary\'s total profit/loss if the stock price rises to S$25 (and the option is exercised)?', options: ['A. S$2,000 profit', 'B. S$1,500 profit', 'C. S$3,500 profit', 'D. S$500 loss']},
    { id: 57, part: 'M9A Exam Mastery', questionText: 'What is Mary\'s total profit/loss if the stock price falls to S$18 (and the option expires worthless)?', options: ['A. S$2,000 loss', 'B. S$1,500 profit', 'C. S$500 loss', 'D. S$3,500 loss']},
    { id: 58, part: 'M9A Exam Mastery', questionText: 'Sam owns 500 shares of XYZ stock bought at S$40 per share. He buys 5 put options (100 shares per contract) at a S$38 strike price for a premium of S$3.00 per share. What is Sam\'s total profit/loss if the stock price falls to S$30?', options: ['A. S$1,000 profit', 'B. S$2,500 loss', 'C. S$1,500 loss', 'D. S$5,000 loss']},
    { id: 59, part: 'M9A Exam Mastery', questionText: 'What is Sam\'s total profit/loss if the stock price rises to S$45?', options: ['A. S$2,500 profit', 'B. S$1,000 profit', 'C. S$1,500 loss', 'D. S$4,000 profit']},
    { id: 60, part: 'M9A Exam Mastery', questionText: 'Mr. Chen invested S$200,000 in a US Dollar (USD) structured note when the exchange rate was 1.35 (S$ per USD). What was Mr. Chen\'s initial USD investment amount?', options: ['A. USD 148,148.15', 'B. USD 270,000.00', 'C. USD 150,000.00', 'D. USD 200,000.00']},
    { id: 61, part: 'M9A Exam Mastery', questionText: 'The USD note appreciated by 8% over the term. What is the final value of the investment in USD after appreciation?', options: ['A. USD 160,000.00', 'B. USD 159,999.99', 'C. USD 291,600.00', 'D. USD 162,000.00']},
    { id: 62, part: 'M9A Exam Mastery', questionText: 'The final exchange rate is 1.25 (S$ per USD). What is the final value of the investment in S$?', options: ['A. S$185,185.19', 'B. S$202,500.00', 'C. S$364,500.00', 'D. S$200,000.00']},
    { id: 63, part: 'M9A Exam Mastery', questionText: 'What is Mr. Chen\'s final net profit or loss in S$ terms?', options: ['A. S$2,500 profit', 'B. S$14,814.81 loss', 'C. S$0.00', 'D. S$164,500 profit']},
    { id: 64, part: 'M9A Exam Mastery', questionText: 'The spot price of Crude Oil is US$85.00 per barrel. The cost of carry (storage, financing, etc.) for a 6-month forward contract is US$3.50. What is the theoretical 6-month forward price?', options: ['A. US$88.50', 'B. US$81.50', 'C. US$85.00', 'D. US$297.50']},
    { id: 65, part: 'M9A Exam Mastery', questionText: 'Is the market in Contango or Backwardation?', options: ['A. Backwardation', 'B. Contango', 'C. Neither', 'D. Both']},
    { id: 66, part: 'M9A Exam Mastery', questionText: 'Company A can borrow fixed at 6.0% or floating at LIBOR +0.5%. Company B can borrow fixed at 5.5% or floating at LIBOR +1.0%. What is the maximum total potential gain (in basis points, bp) available from an interest rate swap?', options: ['A. 50 bp', 'B. 100 bp', 'C. 0 bp', 'D. 150 bp']},
    { id: 67, part: 'M9A Exam Mastery', questionText: 'Which company has the comparative advantage in the floating rate market?', options: ['A. Neither', 'B. Company A', 'C. Company B', 'D. Both']},
    { id: 68, part: 'M9A Exam Mastery', questionText: 'A client invests S$10,000 in a single premium ILP. Initial Sales Charge: 5%. How much of the initial premium is available for investment (after the initial sales charge)?', options: ['A. S$10,000.00', 'B. S$9,500.00', 'C. S$500.00', 'D. S$9,850.00']},
    { id: 69, part: 'M9A Exam Mastery', questionText: 'If the NAV of the invested amount is S$9,800 after one year, and the annual fund management fee is 1.5% (deducted from NAV), what is the total expense in S$ deducted for the Annual Fund Management Fee during the year? (Assume the NAV was constant at S$9,500 for the purpose of the fee calculation).', options: ['A. S$150.00', 'B. S$147.00', 'C. S$142.50', 'D. S$144.75']},
    { id: 70, part: 'M9A Exam Mastery', questionText: 'For which period did the BEST Fund underperform the Benchmark Index by the largest margin (in percentage points)? BEST Fund Returns: 3yr: 29.4%, 5yr: 8.5%, Inception: 8.7%. Benchmark Returns: 3yr: 35.9%, 5yr: 12.2%, Inception: 7.2%.', options: ['A. 3 years', 'B. 5 years', 'C. Since Inception', 'D. All periods equally']},
    { id: 71, part: 'M9A Exam Mastery', questionText: 'Which statement is TRUE based on the fund performance table?', options: ['A. The fund is guaranteed to return 8.7% annually.', 'B. The BEST Fund has successfully tracked its benchmark over 3 years.', 'C. The BEST Fund outperformed the benchmark over the 5-year period.', 'D. The BEST Fund outperformed the benchmark since inception.']},
    { id: 72, part: 'M9A Exam Mastery', questionText: 'A client invests S$10,000 in the 5-year Superior Income Plan (SIP). Guaranteed Payout: 4% of Single Premium. What is the total guaranteed annual payout in S$?', options: ['A. S$400.00', 'B. S$2,000.00', 'C. S$800.00', 'D. S$1,000.00']},
    { id: 73, part: 'M9A Exam Mastery', questionText: 'If early redemption is triggered at the end of 4 months (85 trading days), what is the total pro-rated non-guaranteed payout the client receives in S$? Non-Guaranteed Payout formula: 20% * (n/N), N=250.', options: ['A. S$400.00', 'B. S$680.00', 'C. S$1,360.00', 'D. S$340.00']},
    { id: 74, part: 'M9A Exam Mastery', questionText: 'If the market is characterized by Worst Possible Market Performance (stocks consistently below 92%), what is the total S$ amount the policy owner receives over the full 5-year term?', options: ['A. S$10,000', 'B. S$2,000', 'C. S$12,000', 'D. S$0']},
    { id: 75, part: 'M9A Exam Mastery', questionText: 'A client buys a Long Call option on Stock X with a strike price of S$50. Premium paid is S$3. The contract size is 100 shares. At expiry, the stock price is S$57. Will the client exercise the option?', options: ['A. No', 'B. Yes', 'C. Maybe', 'D. Not enough info']},
    { id: 76, part: 'M9A Exam Mastery', questionText: 'What is the total net profit from this trade?', options: ['A. S$700', 'B. S$300', 'C. S$400', 'D. S$1,000']},
    { id: 77, part: 'M9A Exam Mastery', questionText: 'A client sells a Short Put option on Stock Y with a strike price of S$45. Premium received is S$2. The contract size is 100 shares. At expiry, the stock price is S$39. Will the option be exercised against the client?', options: ['A. Yes', 'B. No', 'C. Maybe', 'D. Not enough info']},
    { id: 78, part: 'M9A Exam Mastery', questionText: 'What is the client\'s total net profit or loss from this trade?', options: ['A. S$600 profit', 'B. S$200 profit', 'C. S$400 loss', 'D. S$600 loss']},
    { id: 79, part: 'M9A Exam Mastery', questionText: 'A Structured ILP sub-fund has a size of S$8 million. The fund\'s policy is to cap the size of unit redemption on a single day at 10% of the total units outstanding. What is the maximum redemption amount the fund is obligated to pay out on a single day?', options: ['A. S$1,500,000', 'B. S$8,000,000', 'C. S$800,000', 'D. S$80,000']},
    { id: 80, part: 'M9A Exam Mastery', questionText: 'If the fund manager receives S$1.5 million in redemption requests on one day, what percentage of their requested amount will the investors receive?', options: ['A. 100%', 'B. 53.33%', 'C. 10%', 'D. 80%']}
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
    
    // For calculation questions, the correct answer might not have a letter prefix.
    // Let's find the option that matches the answer value.
    const correctOptionByValue = q.options.find(opt => {
         // Normalize option text by removing prefixes like "A. " and any currency symbols/commas
        const normalizedOpt = opt.replace(/^[A-D]\.\s*/, '').replace(/S?\$|,/g, '').trim();
        const normalizedAnswer = String(answerInfo.correct).replace(/S?\$|,/g, '').trim();

        // Handle Yes/No and text answers
        if (isNaN(parseFloat(normalizedOpt)) || isNaN(parseFloat(normalizedAnswer))) {
            return normalizedOpt.toLowerCase() === normalizedAnswer.toLowerCase();
        }
        
        // Handle numeric answers
        return parseFloat(normalizedOpt) === parseFloat(normalizedAnswer);
    });

    return {
        ...q,
        part: 'M9A Exam Mastery',
        chapter: answerInfo.chapter,
        correctAnswer: correctOption || correctOptionByValue || q.options[0],
        explanation: answerInfo.explanation
    };
});
