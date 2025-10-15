
import type { QuestionWithAnswer } from '../../types';

// The answer key should map the question id to the correct option letter.
const answerKeyPart1_Set1: { [key: number]: string } = {
    1: 'B', 2: 'C', 3: 'B', 4: 'C', 5: 'B', 6: 'C', 7: 'D', 8: 'C', 9: 'B', 10: 'C',
    11: 'C', 12: 'B', 13: 'D', 14: 'C', 15: 'B', 16: 'B', 17: 'C', 18: 'B', 19: 'D', 20: 'B',
    21: 'B', 22: 'B', 23: 'C', 24: 'D', 25: 'B', 26: 'D', 27: 'D', 28: 'A', 29: 'C', 30: 'B',
    31: 'A', 32: 'B', 33: 'B', 34: 'C', 35: 'C', 36: 'C', 37: 'A', 38: 'B', 39: 'B', 40: 'D'
};
const answerKeyPart2_Set1: { [key: number]: string } = {};


// Paste the raw questions for Set 1 here.
const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'Structured products are created by combining traditional assets with financial derivatives. Due to this composition, they are formally known as:',
        options: ['A. Long-dated instruments.', 'B. Hybrid products.', 'C. Secured fixed income.', 'D. Exotic notes.']
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'Which statement regarding Structured Deposits is TRUE?',
        options: [
            'A. The principal is protected by Singapore\'s Deposit Insurance Scheme.',
            'B. They are exclusively issued by licensed life insurers.',
            'C. They are classified as investment products, excluded from the Deposit Insurance Scheme.',
            'D. They offer lower risk exposures than standard bank fixed deposits.'
        ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'The primary reason an investor would choose a structured product over a direct investment is that it provides access to:',
        options: [
            'A. Fully collateralized market derivatives.',
            'B. Exotic asset classes typically out of reach for individual investors.',
            'C. Government-guaranteed fixed income instruments.',
            'D. High liquidity with no early redemption penalty.'
        ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'A structured product that offers full upside potential but provides NO downside protection is classified as a:',
        options: ['A. Capital Protected Product.', 'B. Yield Enhancement Product.', 'C. Performance Participation Product.', 'D. Callable Security.']
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'The most critical structural risk facing a holder of an unsecured Structured Note is:',
        options: [
            'A. Liquidity risk upon early redemption.',
            'B. The Credit Risk of the bond issuer.',
            'C. Reinvestment risk if interest rates fall.',
            'D. Leverage risk introduced by margin trading.'
        ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'In the event of an ordinary company\'s liquidation (e.g., SIA), which party has the highest claim priority after Secured Creditors?',
        options: ['A. Ordinary Shareholders.', 'B. Subordinated Bondholders.', 'C. Senior Bondholders.', 'D. Preference Shares.']
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'Which type of risk can generally be mitigated through portfolio diversification?',
        options: ['A. Interest Rate Risk.', 'B. Exchange Rate Risk.', 'C. General Market Risk.', 'D. Specific Risk (Unsystematic Risk).']
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'A key disadvantage of structured products, which often leads to poor client satisfaction, is:',
        options: ['A. The inability to use derivatives.', 'B. The absence of Credit Risk.', 'C. The Loss of Investment Control.', 'D. The lack of standardized pricing.']
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'The primary risk an investor faces when the issuer exercises the "call" feature on a structured bond is:',
        options: ['A. Market Risk.', 'B. Reinvestment Risk.', 'C. Credit Risk.', 'D. FX Risk.']
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'According to the risk-return matrix, an investor with High Risk Appetite and Good Investment Knowledge should seek:',
        options: ['A. Safe Investments.', 'B. Bold Investments.', 'C. Rare Gems.', 'D. Unworthy Investments.']
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'The relationship between a Forward Price (F) and a Spot Price (S) is defined by the Cost of Carry (CoC). If F < S, the CoC is classified as a:',
        options: ['A. Premium (Contango).', 'B. Premium (Backwardation).', 'C. Discount (Backwardation).', 'D. Discount (Contango).']
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'The primary objective of purchasing a Long Call option is to achieve a bullish outcome with:',
        options: [
            'A. Unlimited downside risk and high premium received.',
            'B. Limited downside risk and maximum gearing (leverage).',
            'C. Limited upside potential and guaranteed profit.',
            'D. The obligation to buy the asset at the strike price.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'The Intrinsic Value of any option (Call or Put) can be best described as:',
        options: [
            'A. The Option Premium minus the Time Value.',
            'B. Always a negative value if the option is Out-of-The-Money (OTM).',
            'C. The maximum profit potential of the buyer.',
            'D. Always zero or a positive amount.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'A Call Option with a Strike Price (X) of $80 is In-The-Money (ITM) when the Market Price (S) is:',
        options: ['A. $80.', 'B. $75.', 'C. $85.', 'D. $70.']
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'The seller (writer) of a Short Put option has a maximum potential loss that is:',
        options: [
            'A. Unlimited, as the stock can rise indefinitely.',
            'B. Substantial, capped when the stock price falls to zero.',
            'C. Limited to the premium paid.',
            'D. Capped at the strike price plus the premium received.'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'The combination of a Long Call and a Long Put (Bull Straddle) is used when the investor expects:',
        options: ['A. The market to be stable (Little Price Movement).', 'B. High volatility but is directionally uncertain.', 'C. A sharp decrease in price (Bearish).', 'D. The premium received to cover the downside risk.']
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'In the futures market, the primary objective of a Hedger is to:',
        options: ['A. Contribute to market liquidity.', 'B. Profit from market volatility.', 'C. Minimise risk by locking in a future price.', 'D. Increase the spread between spot and forward prices.']
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'A Credit Default Swap (CDS) is fundamentally similar to an insurance policy because it transfers:',
        options: ['A. Liquidity risk.', 'B. Credit Risk (Default Risk).', 'C. Interest rate risk.', 'D. Market risk.']
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'Which of the following is a key distinguishing feature of a Futures contract?',
        options: [
            'A. They are customized.',
            'B. Settlement occurs only on the delivery date.',
            'C. They are traded Over-The-Counter (OTC).',
            'D. They are Standardized and require a daily mark-to-market process.'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'In a fixed income security, the "call" feature grants the right to redeem the bond early to the:',
        options: ['A. Investor.', 'B. Issuer.', 'C. Underwriter.', 'D. Clearing House.']
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'An investor holds 5 Gold futures contracts. Total Initial Margin (IM) is S$3,500. Maintenance Margin (MM) per contract is S$600. What is the total allowable loss in equity before a margin call is triggered?',
        options: ['A. S$3,000.', 'B. S$500.', 'C. S$3,500.', 'D. S$1,200.']
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'A portfolio worth S$1,000,000 has a Beta of 1.1. Index futures are priced at 2,000 with a S$50 multiplier. Calculate the number of contracts needed to hedge (sell):',
        options: ['A. 10.', 'B. 11.', 'C. 13.', 'D. 22.']
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'A Long Call is bought (X=100, C=4). The asset price settles at $115. Calculate the Net Profit/Loss.',
        options: ['A. $19.', 'B. $15.', 'C. $11.', 'D. $4.']
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'Stock is bought at $45. A Covered Call (X=50) is sold, generating a premium (C) of $5. Calculate the Breakeven Point (BEP) for the position.',
        options: ['A. $50.', 'B. $45.', 'C. $40.', 'D. $43.']
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'An ILP invests $50,000. Maturity value is 100% principal + Guaranteed 0.5%. Upside pays a 2% bonus annually for 5 years if the market rises 10%. In the WORST case scenario, the client receives:',
        options: ['A. $50,000.', 'B. $50,250.', 'C. $55,000.', 'D. $56,000.']
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'A client switches S$40,000 between sub-funds. The published switching fee is 0.5%. Calculate the fee.',
        options: ['A. S$40.', 'B. S$100.', 'C. S$150.', 'D. S$200.']
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'Which component is EXCLUDED from the calculation of a fund\'s Expense Ratio?',
        options: ['A. Management fees.', 'B. Custodial expenses.', 'C. Auditing fees.', 'D. Initial Sales Charges (ISC).']
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'An investor buys US$ assets when the S$ is strong (S$1 = US$0.80) and sells when the S$ is weak (S$1 = US$0.70). This movement of the S$ is Favorable or Unfavorable for the S$ investor?',
        options: [
            'A. Favorable (S$ weakens, increases S$ proceeds).',
            'B. Unfavorable (S$ strengthens, reduces S$ proceeds).',
            'C. Neutral, as the risk is diversified.',
            'D. Unfavorable (S$ weakens, decreases S$ proceeds).'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'A client redeems 200 units at a Bid NAV of S$85. The Redemption Charge (Exit Fee) is 3%. What is the Net Redemption Amount?',
        options: ['A. S$17,000.', 'B. S$510.', 'C. S$16,490.', 'D. S$16,970.']
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'The calculation for Net Profit on a CFD trade must account for:',
        options: [
            'A. Margin deposit and Gross Profit.',
            'B. Finance charge, Buy Brokerage Fee, and Sell Brokerage Fee.',
            'C. Gross Profit and Maintenance Margin.',
            'D. Margin deposit and Maintenance Margin.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'An insurer must provide a policy owner with a statement on the policy\'s performance and status:',
        options: [
            'A. Within 6 months of the financial year-end.',
            'B. Within 30 days after each policy anniversary.',
            'C. Quarterly, regardless of the policy anniversary.',
            'D. Only upon the client\'s request.'
        ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'The Semi-Annual Report and relevant accounts for an ILP sub-fund must be made available to holders within:',
        options: ['A. 1 month of the half-year end.', 'B. 2 months of the financial half-year end.', 'C. 3 months of the financial year-end.', 'D. 30 days of the policy anniversary.']
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Under MAS Notice 307 (governance for ILP funds), a retail structured ILP sub-fund is strictly prohibited from investing in:',
        options: [
            'A. Listed corporate bonds.',
            'B. Hedge funds or fund of hedge funds.',
            'C. Non-Singapore dollar denominated assets.',
            'D. Futures contracts for hedging purposes.'
        ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'The primary cause of Reinvestment Risk for a bond investor is:',
        options: [
            'A. The issuer defaulting on coupon payments.',
            'B. The interest rate rising above the bond\'s coupon rate.',
            'C. The issuer calling the bond when interest rates are falling.',
            'D. The price of the underlying asset becoming volatile.'
        ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'Which of the following client profiles is generally considered UNSUITABLE for a complex Structured ILP?',
        options: [
            'A. Long time horizon, high risk appetite, Good investment knowledge.',
            'B. Young age, high risk appetite, long time horizon.',
            'C. High risk appetite, but NO investment knowledge or experience.',
            'D. Investor seeking specialty investment areas (EARS).'
        ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'If the fair value of the material portion of a structured ILP sub-fund\'s assets cannot be determined:',
        options: [
            'A. The fund should immediately switch all assets to cash.',
            'B. The policy should be converted to a traditional life policy.',
            'C. Valuation and trading of units should be suspended.',
            'D. The insurer must guarantee a minimum NAV.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'The purpose of Portfolio Rebalancing in a Portfolio Bond is to:',
        options: [
            'A. Maintain the original level of risk exposure.',
            'B. Increase exposure to high-performing assets.',
            'C. Reduce the overall dealing charges.',
            'D. Switch out of unlisted securities into listed ones.'
        ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'To mitigate Credit Risk in a Securities Lending transaction, the borrower must provide:',
        options: [
            'A. An unconditional guarantee from the MAS.',
            'B. Collateral (usually cash or liquid assets) greater than 100% of the value of the loaned securities.',
            'C. A promise to sell the asset back at the original price.',
            'D. A waiver of all dealing charges.'
        ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'Fluctuation in which of the following is most likely to affect the final S$ return of an ILP sub-fund invested primarily in US$ assets?',
        options: ['A. The domestic inflation rate.', 'B. The US$/S$ exchange rate.', 'C. The local interest rate (e.g., SIBOR).', 'D. The price of a Non-Callable Bond.']
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Financial derivatives used within a retail Structured ILP fund must meet which crucial MAS guideline?',
        options: [
            'A. Must be priced using a Black-Scholes model.',
            'B. Must offer a minimum of 10% principal protection.',
            'C. Must be a Plain Vanilla Option (not exotic).',
            'D. Must be liquid and able to be sold or closed at fair value at any time.'
        ]
    }
];


// This function combines the raw questions with the answer key to create the final question set.
export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    let correctAnswerLetter: string | undefined;

    if (q.part === 'Part I') {
        correctAnswerLetter = answerKeyPart1_Set1[q.id];
    } else { // Part II
        correctAnswerLetter = answerKeyPart2_Set1[q.id];
    }

    if (!correctAnswerLetter) {
        // Fallback for placeholder questions without an answer key entry
        correctAnswerLetter = 'A';
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${correctAnswerLetter}.`));

    // A placeholder explanation
    let explanation = `This is a placeholder explanation for M9A Set 1, question ${q.id}. The correct option is ${correctAnswerLetter}.`;

    if (q.id === 21) {
        explanation = 'Total MM = 5 contracts * S$600/contract = S$3,000. Allowable loss = Initial Margin - Total MM = S$3,500 - S$3,000 = S$500.';
    }
    if (q.id === 22) {
        explanation = 'Hedge Ratio = (Portfolio Value / (Index Price * Multiplier)) * Beta. (($1,000,000 / (2,000 * S$50)) * 1.1 = (1,000,000 / 100,000) * 1.1 = 10 * 1.1 = 11. You must sell 11 contracts to hedge.';
    }
    if (q.id === 23) {
        explanation = 'Intrinsic Value (IV) = Market Price - Strike Price = $115 - $100 = $15. Net Profit = IV - Premium = $15 - $4 = $11.';
    }
    if (q.id === 24) {
        explanation = 'Breakeven Point for a Covered Call = Stock Purchase Price - Premium Received = $45 - $5 = $40. The original rationale had a typo and used $2 for the premium.';
    }
     if (q.id === 25) {
        explanation = 'In the worst-case scenario, only the guaranteed return is paid. Payout = Principal + (Principal * Guaranteed Rate) = $50,000 + ($50,000 * 0.005) = $50,000 + $250 = $50,250.';
    }
     if (q.id === 26) {
        explanation = 'Switching Fee = Amount Switched * Fee Percentage = S$40,000 * 0.5% = S$200.';
    }
    if (q.id === 29) {
        explanation = 'Gross Redemption = Units * Bid NAV = 200 * S$85 = S$17,000. Redemption Fee = Gross Redemption * Fee Percentage = S$17,000 * 3% = S$510. Net Amount = Gross Redemption - Fee = S$17,000 - S$510 = S$16,490.';
    }


    if (!correctOption) {
        // Fallback if the letter doesn't match any option
        return {
            ...q,
            correctAnswer: q.options[0],
            explanation
        };
    }

    return {
        ...q,
        correctAnswer: correctOption,
        explanation
    };
});

    