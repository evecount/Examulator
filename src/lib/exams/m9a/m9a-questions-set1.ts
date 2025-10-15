
import type { QuestionWithAnswer } from '../../types';

const answerKeyPart1_Set1: { [key: number]: { correct: string, explanation: string } } = {
    1: { correct: 'B', explanation: 'Structured products combine a bond (traditional) and an option (derivative) making them hybrid.' },
    2: { correct: 'C', explanation: 'Structured Deposits are investment products excluded from the Deposit Insurance Scheme.' },
    3: { correct: 'B', explanation: 'The EARS mnemonic confirms the main advantage is Access to exotic/otherwise closed markets.' },
    4: { correct: 'C', explanation: 'Participation products (Tracker Certificates) offer full upside but NO downside protection.' },
    5: { correct: 'B', explanation: 'Structured Notes are unsecured debt; risk is tied to the issuer\'s creditworthiness.' },
    6: { correct: 'C', explanation: 'The general hierarchy is Secured -> Senior Bonds -> Subordinated -> Shares.' },
    7: { correct: 'D', explanation: 'Specific Risk (company-unique risk) can be eliminated through diversification.' },
    8: { correct: 'C', explanation: 'Due to the fixed derivative structure, the client has Loss of Investment Control.' },
    9: { correct: 'B', explanation: 'Calling a bond when rates fall forces the investor to reinvest the principal at a lower rate, causing Reinvestment Risk.' },
    10: { correct: 'B', explanation: 'High risk/good knowledge investors are suited for Bold Investments (Aggressive).' },
    11: { correct: 'B', explanation: 'Generates higher-than-average income by requiring the investor to sell a Put option.' },
    12: { correct: 'A', explanation: 'Capital Protected structured products achieve their guarantee by allocating the majority of the premium to a Zero Coupon Bond (ZCB).' },
    13: { correct: 'B', explanation: 'The core feature that distinguishes a Structured ILP from a traditional participating life policy is that the Structured ILP transfers the full investment risk to the policy owner.' },
    14: { correct: 'B', explanation: 'Structured ILPs are suitable for clients whose primary objective is capital appreciation with medium-to-high risk of losing principal.' },
    15: { correct: 'C', explanation: 'In the event of an insurer\'s liquidation, policy owners are granted a specific priority over general creditors by the Insurance Act.' },
    16: { correct: 'B', explanation: 'Fluctuation in the US$/S$ exchange rate is most likely to affect the final S$ return of an ILP sub-fund invested primarily in US$ assets.' },
    17: { correct: 'C', explanation: 'A credit rating downgrade of the issuer is an example of Specific (Unsystematic) Risk for a bond issuer.' },
    18: { correct: 'D', explanation: 'The \'A\' in the EARS acronym, defining an advantage of structured products, stands for Alternative to direct investment.' },
    19: { correct: 'B', explanation: 'A Discount Certificate holder is exposed to principal loss if the underlying share price falls below the cap-strike because the investor receives the underlying share instead of cash.' },
    20: { correct: 'B', explanation: 'A characteristic feature of a Discount Certificate is that it is sold at a discount to the current market price.' },
    21: { correct: 'B', explanation: 'The liquidity risk associated with a structured product is primarily defined by the loss resulting from an early redemption based on mark-to-market valuation.' },
    22: { correct: 'B', explanation: 'HR = ($1M / (2,000 * $50)) * 1.1 = (1M / 100K) * 1.1 = 11. (Exact contracts).' },
    23: { correct: 'C', explanation: 'A statement about Yield Enhancement products (like Reverse Convertibles) that is FALSE is that the maximum possible gain is unlimited.' },
    24: { correct: 'A', explanation: 'The downside protection of a Capital Protected structured product is undermined by the fact that the protection depends on the creditworthiness of the bond issuer.' },
    25: { correct: 'B', explanation: 'The MAS Notice 307 rules primarily govern Liquidity Risk and Counterparty Risk within an ILP sub-fund.' },
    26: { correct: 'C', explanation: 'A complex Structured ILP is generally unsuitable for a client who possesses high risk appetite but NO investment knowledge.' },
    27: { correct: 'B', explanation: 'The purpose of Portfolio Rebalancing in a Portfolio Bond is to maintain the original level of risk exposure.' },
    28: { correct: 'A', explanation: 'The mandatory policy statement on performance and status must be sent to the policy owner within 30 days after each policy anniversary.' },
    29: { correct: 'C', explanation: 'Financial derivatives used within a retail Structured ILP fund must be liquid and able to be closed at fair value at any time.' },
    30: { correct: 'A', explanation: 'Portfolio Bonds are attractive to HNW individuals because they may provide the policy owner with tax benefit (e.g., tax-deferred growth) in certain jurisdictions.' },
    31: { correct: 'C', explanation: 'If F < S, the Basis is positive, and the Cost of Carry is a Discount (Backwardation).' },
    32: { correct: 'B', explanation: 'A Long Call is bullish with limited loss (premium) and maximum gearing (leverage).' },
    33: { correct: 'D', explanation: 'Intrinsic Value is the ITM amount; it is always >= 0.' },
    34: { correct: 'C', explanation: 'A Call is ITM when S > X (85 > 80).' },
    35: { correct: 'B', explanation: 'Max loss is substantial, capped when the stock price falls to zero.' },
    36: { correct: 'B', explanation: 'Used for high volatility when the direction is uncertain (Long Call + Long Put).' },
    37: { correct: 'C', explanation: 'Hedgers (producers/consumers) use futures to minimise risk by locking in a price.' },
    38: { correct: 'B', explanation: 'CDS is an insurance-like instrument used to transfer Credit Risk.' },
    39: { correct: 'D', explanation: 'Futures are Standardized and require daily mark-to-market.' },
    40: { correct: 'B', explanation: 'The Issuer has the right to call the bond early.' },
    41: { correct: 'B', explanation: 'Substantial gain (to zero) and limited loss (premium paid).' },
    42: { correct: 'B', explanation: 'Premium received reduces the effective cost basis (lowers the BEP).' },
    43: { correct: 'B', explanation: 'Unlimited gain (from stock) and limited loss (capped by Long Put).' },
    44: { correct: 'B', explanation: 'Increased volatility increases the chance of profit, causing both Call and Put premiums to Increase.' },
    45: { correct: 'C', explanation: 'At expiry, Time Value is zero; value consists only of Intrinsic Value.' },
    46: { correct: 'C', explanation: 'Notional Principal is NEVER exchanged in an Interest Rate Swap; it\'s a reference base for calculations.' },
    47: { correct: 'A', explanation: 'Only a Currency Swap involves the exchange of principal in two different currencies.' },
    48: { correct: 'C', explanation: 'Short Put creates the obligation to buy at X, with the premium acting as a discount.' },
    49: { correct: 'B', explanation: 'To hedge a Long physical asset against falling prices, one must SELL futures (Short position).' },
    50: { correct: 'A', explanation: 'Used for LOW volatility (Little or no movement) to profit from time decay.' },
    51: { correct: 'C', explanation: 'Barrier Option is activated/nullified by touching a specific price level.' },
    52: { correct: 'C', explanation: 'Collateral is used to mitigate the Credit Risk that the borrower defaults.' },
    53: { correct: 'B', explanation: 'Collateral Risk arises if the collateral\'s value deteriorates or is insufficient to cover the loss.' },
    54: { correct: 'C', explanation: 'OTC swaps are bilateral agreements exposed to high Counterparty Risk (default risk).' },
    55: { correct: 'B', explanation: 'S$ weakens (S$1.30 -> S$1.40). An investor holding US$ assets experiences an FX Gain upon conversion.' },
    56: { correct: 'B', explanation: 'IV = X - S -> $8 = $60 - S -> S = $52. (Put is ITM when S < X).' },
    57: { correct: 'C', explanation: 'Long Put is the only bearish strategy with strictly Limited Loss (premium).' },
    58: { correct: 'C', explanation: 'Trading through a clearing house is the feature of Futures, not Forwards.' },
    59: { correct: 'B', explanation: 'OTM options have zero Intrinsic Value; the remaining premium is almost entirely Time Value (which is decaying rapidly).' },
    60: { correct: 'B', explanation: 'CFDs are leveraged, synthetic products where the investor does not own the underlying asset.' },
    61: { correct: 'B', explanation: 'Total MM = 5 * $600 = $3,000. Max Loss = IM - Total MM = $3,500 - $3,000 = $500.' },
    62: { correct: 'B', explanation: 'HR = ($1M / (2,000 * $50)) * 1.1 = 11. (Exact contracts).' },
    63: { correct: 'C', explanation: 'Net P/L = ($115 - $100) - $4 = $11.' },
    64: { correct: 'D', explanation: 'BEP = $45 - $2 = $43.' },
    65: { correct: 'B', explanation: 'Payout = $50,000 + ($50,000 * 0.005) = $50,250.' },
    66: { correct: 'D', explanation: 'Fee = $40,000 * 0.005 = $200.' },
    67: { correct: 'C', explanation: 'Gross Proceeds: 17000. Fee: 510. Net: 16490.' },
    68: { correct: 'D', explanation: 'Guaranteed = $101,000. Bonus = 3 * ($100,000 * 0.02) = $6,000. Total = $107,000.' },
    69: { correct: 'C', explanation: 'Increase in IV = ($5.20 - $4.00) / $4.00 = 0.30 or 30%.' },
    70: { correct: 'B', explanation: 'Total Fees = $100 (Finance) + ($70,000*0.001) + ($75,000*0.001) = $245.' },
    71: { correct: 'A', explanation: 'Policy statement must be sent within 6 months of the financial year-end.' },
    72: { correct: 'B', explanation: 'Semi-annual report must be made available within 2 months of the financial half-year end.' },
    73: { correct: 'B', explanation: 'Retail Structured ILP funds are strictly prohibited from investing in Hedge Funds due to liquidity and valuation issues.' },
    74: { correct: 'C', explanation: 'Caused by the issuer calling the bond when interest rates are falling.' },
    75: { correct: 'C', explanation: 'Lack of investment knowledge makes complex products unsuitable, regardless of high-risk appetite (FAA Mandate).' },
    76: { correct: 'C', explanation: 'If fair value cannot be determined, valuation and trading of units must be suspended (MAS Rule).' },
    77: { correct: 'B', explanation: 'The sole purpose is to Maintain the original level of risk exposure.' },
    78: { correct: 'B', explanation: 'Mitigated by requiring Collateral greater than 100% of the value of the loaned securities.' },
    79: { correct: 'B', explanation: 'The US$/S$ exchange rate directly impacts the S$ conversion of the foreign asset\'s value.' },
    80: { correct: 'D', explanation: 'Derivatives must be liquid and able to be closed at fair value at any time.' },
    81: { correct: 'B', explanation: 'ZCBs are bought at a discount and mature at par, guaranteeing the principal return.' },
    82: { correct: 'B', explanation: 'They accept substantial risk of losing principal in exchange for higher-than-average income.' },
    83: { correct: 'D', explanation: 'ISC is paid by the investor, not the fund.' },
    84: { correct: 'B', explanation: 'Subordinated Bonds rank after Senior Bonds and Secured Creditors.' },
    85: { correct: 'B', explanation: 'Unsecured debentures expose the investor to the Credit Risk of the issuer.' },
    86: { correct: 'B', explanation: 'Near expiry, the value is mainly Time Value (which is near zero).' },
    87: { correct: 'C', explanation: 'CDS is used to transfer the credit risk of a debt instrument.' },
    88: { correct: 'A', explanation: 'The investor must restore equity to the Initial Margin (IM) level.' },
    89: { correct: 'C', explanation: 'Fluctuations in global interest rates are a key driver of systematic market risk.' },
    90: { correct: 'B', explanation: 'They should not invest because they cannot comprehend the complex payoff of the embedded derivatives.' },
    91: { correct: 'A', explanation: 'Policy statements must be sent within 6 months of the financial year-end.' },
    92: { correct: 'C', explanation: 'Annual audit reports must be available within 3 months of the financial year-end.' },
    93: { correct: 'C', explanation: 'The policy owner bearing the investment risk (no smoothing) makes it an investment product.' },
    94: { correct: 'C', explanation: 'Tracker Certificates have a risk profile identical to the underlying asset.' },
    95: { correct: 'C', explanation: 'Seller accepts limited gain for accepting an obligation and potentially unlimited loss.' },
    96: { correct: 'B', explanation: 'Purchased as single-premium due to the fixed, complex derivative structure.' },
    97: { correct: 'B', explanation: 'If S$ strengthens, the value of overseas assets decreases in S$ terms.' },
    98: { correct: 'B', explanation: 'Suited for HNW due to high minimum premium and extreme investment flexibility.' },
    99: { correct: 'B', explanation: 'Futures Price > Spot Price (Negative Basis).' },
    100: { correct: 'B', explanation: 'Policy owners have priority over General Unsecured Creditors under the Insurance Act.' },
};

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
        questionText: 'A Reverse Convertible Bond is classified as a Yield Enhancement Product because it:',
        options: [
            'A. Guarantees the principal return at maturity.',
            'B. Generates higher-than-average income by requiring the investor to sell a Put option.',
            'C. Provides full, uncapped exposure to the underlying stock.',
            'D. Is entirely collateralized by the fund manager.'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'Capital Protected structured products achieve their guarantee by allocating the majority of the premium to:',
        options: [
            'A. A Zero Coupon Bond (ZCB).',
            'B. A Short Call option to generate premium income.',
            'C. A Credit Default Swap (CDS).',
            'D. High-yield, subordinated corporate bonds.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'The core feature that distinguishes a Structured ILP from a traditional participating life policy is that the Structured ILP:',
        options: [
            'A. Provides a higher guaranteed minimum death benefit.',
            'B. Transfers the full investment risk to the policy owner.',
            'C. Uses reserves to smooth out investment returns.',
            'D. Is exclusively managed by the insurer\'s internal fund.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'Structured ILPs are suitable for clients whose primary objective is:',
        options: [
            'A. Income generation and high insurance coverage.',
            'B. Capital appreciation with medium-to-high risk of losing principal.',
            'C. Maximum downside protection against market crashes.',
            'D. Tax-free annuity income for retirement.'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'In the event of an insurer\'s liquidation, policy owners are granted a specific priority over general creditors by which regulatory framework?',
        options: [
            'A. The Financial Advisers Act (FAA).',
            'B. The Securities and Futures Act (SFA).',
            'C. The Insurance Act.',
            'D. The Code on Collective Investment Schemes (CIS).'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Fluctuation in which of the following is most likely to affect the final S$ return of an ILP sub-fund invested primarily in US$ assets?',
        options: ['A. The domestic inflation rate.', 'B. The US$/S$ exchange rate.', 'C. The local interest rate (e.g., SIBOR).', 'D. The price of a Non-Callable Bond.']
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'Which factor is an example of Specific (Unsystematic) Risk for a bond issuer?',
        options: [
            'A. A change in the global interest rate environment.',
            'B. The devaluation of a foreign currency.',
            'C. A credit rating downgrade of the issuer.',
            'D. A sudden spike in commodity prices.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'The \'A\' in the EARS acronym, defining an advantage of structured products, stands for:',
        options: ['A. Adjusted Liquidity.', 'B. Aligned Risk.', 'C. Arbitrage Opportunity.', 'D. Alternative to direct investment.']
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'A Discount Certificate holder is exposed to principal loss if the underlying share price falls below the cap-strike because the investor receives:',
        options: [
            'A. The cash settlement amount.',
            'B. The underlying share instead of cash.',
            'C. Only the coupon payments.',
            'D. A fixed amount equal to the premium paid.'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'Which feature is characteristic of a Discount Certificate?',
        options: [
            'A. Principal is 100% guaranteed by a ZCB.',
            'B. Sold at a discount to the current market price.',
            'C. Pays a high periodic coupon income.',
            'D. Offers unlimited upside participation.'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'The liquidity risk associated with a structured product is primarily defined by:',
        options: [
            'A. The collateral value provided by the counterparty.',
            'B. The loss resulting from an early redemption based on mark-to-market valuation.',
            'C. The inability to sell the product at the exchange.',
            'D. The risk that the interest rate environment changes.'
        ]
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
        questionText: 'Which statement about Yield Enhancement products (like Reverse Convertibles) is FALSE?',
        options: [
            'A. They offer higher yields than traditional bonds.',
            'B. The investor bears the risk of the underlying asset.',
            'C. The maximum possible gain is unlimited.',
            'D. They are used when the investor has a neutral to moderately bullish view.'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'The downside protection of a Capital Protected structured product is undermined by the fact that:',
        options: [
            'A. The protection depends on the creditworthiness of the bond issuer.',
            'B. The product is always subject to early redemption by the issuer.',
            'C. The option component is too complex to be valued daily.',
            'D. They do not utilize Zero Coupon Bonds (ZCB).'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'The MAS Notice 307 rules primarily govern which of the following risks within an ILP sub-fund?',
        options: [
            'A. Reinvestment Risk.',
            'B. Liquidity Risk and Counterparty Risk.',
            'C. Annuity Risk and Longevity Risk.',
            'D. Specific Risk and Interest Rate Risk.'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'A complex Structured ILP is generally unsuitable for a client who possesses:',
        options: [
            'A. High risk appetite and a long time horizon.',
            'B. Good investment knowledge and high net worth.',
            'C. High risk appetite but NO investment knowledge.',
            'D. The goal of capital appreciation.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'The purpose of Portfolio Rebalancing in a Portfolio Bond is to:',
        options: [
            'A. Increase exposure to high-performing assets.',
            'B. Maintain the original level of risk exposure.',
            'C. Reduce the overall dealing charges.',
            'D. Time the market for tactical gains.'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'The mandatory policy statement on performance and status must be sent to the policy owner within:',
        options: [
            'A. 30 days after each policy anniversary.',
            'B. 2 months of the financial half-year end.',
            'C. 3 months of the financial year-end.',
            'D. 6 months of the policy anniversary.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'Financial derivatives used within a retail Structured ILP fund must be:',
        options: [
            'A. Priced using a Black-Scholes model.',
            'B. Guaranteed by the insurer.',
            'C. Liquid and able to be closed at fair value at any time.',
            'D. Only used for outright speculation.'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'Portfolio Bonds are attractive to HNW individuals because they may provide the policy owner with:',
        options: [
            'A. Tax benefit (e.g., tax-deferred growth) in certain jurisdictions.',
            'B. Tax concession for the fund manager.',
            'C. Guaranteed annuity income.',
            'D. Full market risk exemption.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'The relationship between a Forward Price (F) and a Spot Price (S) is defined by the Cost of Carry (CoC). If F &lt; S, the CoC is classified as a:',
        options: ['A. Premium (Contango).', 'B. Premium (Backwardation).', 'C. Discount (Backwardation).', 'D. Discount (Contango).']
    },
    {
        id: 32,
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
        id: 33,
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
        id: 34,
        part: 'Part I',
        questionText: 'A Call Option with a Strike Price (X) of $80 is In-The-Money (ITM) when the Market Price (S) is:',
        options: ['A. $80.', 'B. $75.', 'C. $85.', 'D. $70.']
    },
    {
        id: 35,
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
        id: 36,
        part: 'Part I',
        questionText: 'The combination of a Long Call and a Long Put (Bull Straddle) is used when the investor expects:',
        options: [
            'A. The market to be stable (Little Price Movement).',
            'B. High volatility but is directionally uncertain.',
            'C. A sharp decrease in price (Bearish).',
            'D. The premium received to cover the downside risk.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'In the futures market, the primary objective of a Hedger is to:',
        options: ['A. Contribute to market liquidity.', 'B. Profit from market volatility.', 'C. Minimise risk by locking in a future price.', 'D. Increase the spread between spot and forward prices.']
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'A Credit Default Swap (CDS) is fundamentally similar to an insurance policy because it transfers:',
        options: ['A. Liquidity risk.', 'B. Credit Risk (Default Risk).', 'C. Interest rate risk.', 'D. Market risk.']
    },
    {
        id: 39,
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
        id: 40,
        part: 'Part I',
        questionText: 'In a fixed income security, the "call" feature grants the right to redeem the bond early to the:',
        options: ['A. Investor.', 'B. Issuer.', 'C. Underwriter.', 'D. Clearing House.']
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'The P/L diagram for a Long Put position is characterized by:',
        options: [
            'A. Unlimited gain and unlimited loss.',
            'B. Substantial gain (to zero) and limited loss (premium paid).',
            'C. Limited gain (premium received) and unlimited loss.',
            'D. Gain capped at the strike price.'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'The premium received from selling a Covered Call option is used to:',
        options: [
            'A. Increase the upside cap of the position.',
            'B. Reduce the effective cost basis of the stock (lower the BEP).',
            'C. Provide a guarantee against the stock falling to zero.',
            'D. Finance the Long Put component.'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'The combined payoff of a Protective Put position (Long Stock + Long Put) is characterized by:',
        options: [
            'A. Limited gain and unlimited loss.',
            'B. Unlimited gain and limited loss.',
            'C. Gain capped at the strike price.',
            'D. Loss capped at zero.'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'An increase in the volatility of the underlying asset will cause the premiums of both Call options and Put options to:',
        options: ['A. Decrease.', 'B. Increase.', 'C. Remain unchanged due to diversification.', 'D. Only affect In-The-Money options.']
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'At expiration, the value of an option is composed entirely of:',
        options: ['A. The time value.', 'B. The volatility factor.', 'C. Its intrinsic value.', 'D. The premium paid.']
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'In an Interest Rate Swap, the Notional Principal is used:',
        options: [
            'A. As the amount exchanged at maturity.',
            'B. To guarantee collateral against default.',
            'C. Only as a reference base to calculate periodic interest payments.',
            'D. To calculate the basis between the spot and forward rate.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'The key structural difference between an Interest Rate Swap and a Currency Swap is that only the Currency Swap involves:',
        options: [
            'A. Exchange of principal at origination and maturity.',
            'B. Exchange of fixed-rate payments.',
            'C. Daily mark-to-market settlements.',
            'D. A single currency.'
        ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Which options strategy is used when an investor wishes to acquire a stock at a discount relative to the current market price?',
        options: ['A. Long Call.', 'B. Short Call.', 'C. Short Put (Selling Naked Put).', 'D. Long Put.']
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'A grain seller wishes to hedge against the risk of falling grain prices. The appropriate action is to:',
        options: ['A. Buy a Call option on grain futures.', 'B. SELL grain futures contracts.', 'C. Buy physical grain stock.', 'D. Buy a Credit Default Swap.']
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'The combination of a Short Call and a Short Put (Bear Straddle) is used when the investor expects:',
        options: ['A. LOW volatility (little or no price movement).', 'B. Unlimited downside risk protection.', 'C. The market to rally strongly.', 'D. Unlimited profit potential.']
    },
    {
        id: 51,
        part: 'Part I',
        questionText: 'An option that is automatically activated or nullified if the underlying asset price touches a specific level during its life is called a:',
        options: ['A. Asian Option.', 'B. Compound Option.', 'C. Barrier Option.', 'D. Swaption.']
    },
    {
        id: 52,
        part: 'Part I',
        questionText: 'The primary purpose of demanding collateral in a Securities Lending transaction is to mitigate:',
        options: ['A. Market Risk.', 'B. Liquidity Risk.', 'C. Credit Risk (Borrower Default).', 'D. Interest Rate Risk.']
    },
    {
        id: 53,
        part: 'Part I',
        questionText: 'Collateral Risk arises because:',
        options: [
            'A. The counterparty fails to provide any collateral.',
            'B. The value of the collateral may deteriorate below the exposure amount.',
            'C. The collateral is always cash.',
            'D. The trade is standardized on an exchange.'
        ]
    },
    {
        id: 54,
        part: 'Part I',
        questionText: 'Due to their customized, bilateral nature, Swaps expose counterparties to a high degree of:',
        options: ['A. Market Risk.', 'B. Interest Rate Risk.', 'C. Counterparty Risk.', 'D. Systemic Risk.']
    },
    {
        id: 55,
        part: 'Part I',
        questionText: 'If the S$ weakens against the US$ (S1.30toS1.40 per US1),aninvestorholdingUS assets will experience:',
        options: [
            'A. An FX loss, reducing the S$ return.',
            'B. An FX gain, increasing the S$ return.',
            'C. No change in S$ return due to currency hedging.',
            'D. The asset is automatically called by the issuer.'
        ]
    },
    {
        id: 56,
        part: 'Part I',
        questionText: 'A Put option with X=60 and P=5 has an Intrinsic Value (IV) of $8. This implies the Market Price (S) is:',
        options: ['A. $68.', 'B. $52.', 'C. $65.', 'D. $57.']
    },
    {
        id: 57,
        part: 'Part I',
        questionText: 'Which strategy is BEST suited for a bearish investor who wants to limit their maximum potential loss?',
        options: ['A. Short Selling the stock.', 'B. Selling a Naked Call option.', 'C. Buying a Long Put option.', 'D. Selling a Short Put option.']
    },
    {
        id: 58,
        part: 'Part I',
        questionText: 'Which method is NOT typically used to mitigate counterparty risk in a Forward Contract?',
        options: [
            'A. Requesting collateral.',
            'B. Using a netting agreement.',
            'C. Trading through a central clearing house.',
            'D. Requiring the counterparty to have a high credit rating.'
        ]
    },
    {
        id: 59,
        part: 'Part I',
        questionText: 'If an option is Out-of-The-Money (OTM) close to expiration, its value consists primarily of:',
        options: [
            'A. The intrinsic value (which is positive).',
            'B. Time value (which is near zero, due to decay).',
            'C. The dividend yield.',
            'D. The final strike price.'
        ]
    },
    {
        id: 60,
        part: 'Part I',
        questionText: 'A key feature of Contracts for Difference (CFDs) is that the investor:',
        options: [
            'A. Owns the underlying asset.',
            'B. Does not own the underlying asset and trades on margin.',
            'C. Has limited loss potential.',
            'D. Only pays a fixed commission charge.'
        ]
    },
    {
        id: 61,
        part: 'Part I',
        questionText: 'An investor holds 5 Gold futures contracts. Total Initial Margin (IM) is S$3,500. Maintenance Margin (MM) per contract is S$600. What is the total allowable loss in equity before a margin call is triggered?',
        options: ['A. S$3,000.', 'B. S$500.', 'C. S$3,500.', 'D. S$1,200.']
    },
    {
        id: 62,
        part: 'Part I',
        questionText: 'A portfolio worth S$1,000,000 has a Beta of 1.1. Index futures are priced at 2,000 with a S$50 multiplier. Calculate the number of contracts needed to hedge (sell):',
        options: ['A. 10.', 'B. 11.', 'C. 13.', 'D. 22.']
    },
    {
        id: 63,
        part: 'Part I',
        questionText: 'A Long Call is bought (X=100,C=4). The asset price settles at $115. Calculate the Net Profit/Loss.',
        options: ['A. $19.', 'B. $15.', 'C. $11.', 'D. $4.']
    },
    {
        id: 64,
        part: 'Part I',
        questionText: 'Stock is bought at $45. A Covered Call (X=50) is sold, generating a premium (C) of $2. Calculate the Breakeven Point (BEP) for the position.',
        options: ['A. $50.', 'B. $45.', 'C. $40.', 'D. $43.']
    },
    {
        id: 65,
        part: 'Part I',
        questionText: 'An ILP invests $50,000. Maturity value is 100% principal + Guaranteed 0.5%. Upside pays a 2% bonus annually for 5 years if the market rises 10%. In the WORST case scenario, the client receives:',
        options: ['A. $50,000.', 'B. $50,250.', 'C. $55,000.', 'D. $56,000.']
    },
    {
        id: 66,
        part: 'Part I',
        questionText: 'A client switches S$40,000 between sub-funds. The published switching fee is 0.5%. Calculate the fee.',
        options: ['A. S$40.', 'B. S$100.', 'C. S$150.', 'D. S$200.']
    },
    {
        id: 67,
        part: 'Part I',
        questionText: 'A client redeems 200 units at a Bid NAV of S$85. The Redemption Charge (Exit Fee) is 3%. What is the Net Redemption Amount?',
        options: ['A. S$17,000.', 'B. S$510.', 'C. S$16,490.', 'D. S$16,970.']
    },
    {
        id: 68,
        part: 'Part I',
        questionText: 'An ILP invests $100,000. Maturity value is 100% principal + Guaranteed 1%. Bonus pays 2% annually for 3 years if the underlying outperforms 10% annually. In the BEST case, the client receives:',
        options: ['A. $100,000.', 'B. $101,000.', 'C. $102,000.', 'D. $107,000.']
    },
    {
        id: 69,
        part: 'Part I',
        questionText: 'A Call option has an initial IV of $4. The underlying stock price rises by 10% (12 to 13.20). The option\'s IV increases to $5.20. What is the percentage increase in the option\'s Intrinsic Value?',
        options: ['A. 10%.', 'B. 20%.', 'C. 30%.', 'D. 40%.']
    },
    {
        id: 70,
        part: 'Part I',
        questionText: 'A CFD is opened at $70,000 and closed at $75,000. Brokerage is 0.1% on each side. Finance charge is $100. Calculate the total cost (fees and charges).',
        options: ['A. $5,000.', 'B. $245.', 'C. $250.', 'D. $4,755.']
    },
    {
        id: 71,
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
        id: 72,
        part: 'Part I',
        questionText: 'The Semi-Annual Report and relevant accounts for an ILP sub-fund must be made available to holders within:',
        options: [
            'A. 1 month of the half-year end.',
            'B. 2 months of the financial half-year end.',
            'C. 3 months of the financial year-end.',
            'D. 30 days of the policy anniversary.'
        ]
    },
    {
        id: 73,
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
        id: 74,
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
        id: 75,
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
        id: 76,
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
        id: 77,
        part: 'Part I',
        questionText: 'The purpose of Portfolio Rebalancing in a Portfolio Bond is to:',
        options: [
            'A. Increase exposure to high-performing assets.',
            'B. Maintain the original level of risk exposure.',
            'C. Reduce the overall dealing charges.',
            'D. Switch out of unlisted securities into listed ones.'
        ]
    },
    {
        id: 78,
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
        id: 79,
        part: 'Part I',
        questionText: 'Fluctuation in which of the following is most likely to affect the final S$ return of an ILP sub-fund invested primarily in US$ assets?',
        options: ['A. The domestic inflation rate.', 'B. The US$/S$ exchange rate.', 'C. The local interest rate (e.g., SIBOR).', 'D. The price of a Non-Callable Bond.']
    },
    {
        id: 80,
        part: 'Part I',
        questionText: 'Financial derivatives used within a retail Structured ILP fund must meet which crucial MAS guideline?',
        options: [
            'A. Must be priced using a Black-Scholes model.',
            'B. Must offer a minimum of 10% principal protection.',
            'C. Must be a Plain Vanilla Option (not exotic).',
            'D. Must be liquid and able to be sold or closed at fair value at any time.'
        ]
    },
    {
        id: 81,
        part: 'Part I',
        questionText: 'A Zero Coupon Bond (ZCB) provides capital protection because it is purchased:',
        options: [
            'A. At par and pays a high coupon rate.',
            'B. At a deep discount, maturing at 100% face value.',
            'C. With a Credit Default Swap attached.',
            'D. With an embedded Long Put option.'
        ]
    },
    {
        id: 82,
        part: 'Part I',
        questionText: 'Yield Enhancement products provide higher-than-average returns in exchange for accepting:',
        options: [
            'A. Increased counterparty risk.',
            'B. Substantial risk of losing principal on the downside.',
            'C. Lower liquidity risk.',
            'D. Lower expense ratios.'
        ]
    },
    {
        id: 83,
        part: 'Part I',
        questionText: 'Which charge is NOT included in the calculation of a fund\'s Expense Ratio?',
        options: ['A. Trustee\'s fees.', 'B. Auditing fees.', 'C. Management fees.', 'D. Initial Sales Charges (ISC).']
    },
    {
        id: 84,
        part: 'Part I',
        questionText: 'Subordinated Bondholders rank in repayment priority after which party in a corporate liquidation?',
        options: ['A. Preference Shares.', 'B. Senior Bondholders.', 'C. Ordinary Shareholders.', 'D. Secured Creditors.']
    },
    {
        id: 85,
        part: 'Part I',
        questionText: 'Structured Notes are legally classified as unsecured debentures. This means the investor is exposed to:',
        options: ['A. Market Volatility only.', 'B. The credit risk of the issuer.', 'C. Liquidity risk only.', 'D. Only the risk of the underlying assets.']
    },
    {
        id: 86,
        part: 'Part I',
        questionText: 'If a Call Option is Out-of-The-Money (OTM) one week before expiry, its premium is primarily determined by its:',
        options: [
            'A. Volatility component.',
            'B. Remaining Time Value.',
            'C. Intrinsic Value (which is positive).',
            'D. The final strike price.'
        ]
    },
    {
        id: 87,
        part: 'Part I',
        questionText: 'The main function of a Credit Default Swap (CDS) is to:',
        options: [
            'A. Hedge market volatility.',
            'B. Guarantee a fixed interest rate.',
            'C. Transfer the credit risk of a debt instrument.',
            'D. Facilitate currency exchange.'
        ]
    },
    {
        id: 88,
        part: 'Part I',
        questionText: 'When a margin call is triggered on a futures account, the investor must deposit funds to bring the account equity back up to the:',
        options: ['A. Initial Margin (IM) level.', 'B. Maintenance Margin (MM) level.', 'C. Notional Principal amount.', 'D. Current market price.']
    },
    {
        id: 89,
        part: 'Part I',
        questionText: 'Which of the following is a key external driver of General Market Risk (Systematic Risk)?',
        options: [
            'A. Company management failure.',
            'B. Specific industry litigation.',
            'C. Fluctuations in global interest rates.',
            'D. Specific asset credit rating downgrade.'
        ]
    },
    {
        id: 90,
        part: 'Part I',
        questionText: 'A client with high risk tolerance but no investment knowledge should generally NOT invest in a Structured ILP because:',
        options: [
            'A. The death benefit is too low.',
            'B. They cannot comprehend the complex payoff of the embedded derivatives.',
            'C. The product requires a short time horizon.',
            'D. The principal is guaranteed.'
        ]
    },
    {
        id: 91,
        part: 'Part I',
        questionText: 'The annual policy statement must be provided to the policy owner within 30 days of which event?',
        options: [
            'A. The financial year-end.',
            'B. The end of the financial half-year.',
            'C. The policy anniversary.',
            'D. The day the first claim is filed.'
        ]
    },
    {
        id: 92,
        part: 'Part I',
        questionText: 'The annual audit report for an ILP sub-fund must be available to holders within:',
        options: [
            'A. 30 days of the year-end.',
            'B. 2 months of the year-end.',
            'C. 3 months of the financial year-end.',
            'D. 6 months of the year-end.'
        ]
    },
    {
        id: 93,
        part: 'Part I',
        questionText: 'The feature that makes a Structured ILP an investment product rather than a traditional life policy is:',
        options: [
            'A. It provides a minimal death benefit.',
            'B. It is regulated by the Insurance Act.',
            'C. The policy owner bears the investment risk (no smoothing of returns).',
            'D. It has a long tenure.'
        ]
    },
    {
        id: 94,
        part: 'Part I',
        questionText: 'The risk profile of a Tracker Certificate is identical to:',
        options: [
            'A. A Capital Protected Note.',
            'B. A Reverse Convertible Bond.',
            'C. The underlying asset (full market exposure).',
            'D. A Long Call option.'
        ]
    },
    {
        id: 95,
        part: 'Part I',
        questionText: 'The basic trade-off in options trading is that the seller accepts limited gain in exchange for accepting:',
        options: [
            'A. Limited loss.',
            'B. Lower commission fees.',
            'C. An obligation and potentially unlimited loss.',
            'D. Greater collateral requirements.'
        ]
    },
    {
        id: 96,
        part: 'Part I',
        questionText: 'Structured ILPs are typically purchased as single-premium policies because:',
        options: [
            'A. They have a guaranteed high annuity income.',
            'B. Their underlying derivative structure is complex and finite.',
            'C. They are mandated by the FAA.',
            'D. They have low liquidity risk.'
        ]
    },
    {
        id: 97,
        part: 'Part I',
        questionText: 'An investor holding S$ assets is negatively affected if:',
        options: [
            'A. The S$ weakens against foreign currencies.',
            'B. The S$ strengthens against foreign currencies.',
            'C. The domestic interest rate falls.',
            'D. The domestic inflation rate falls.'
        ]
    },
    {
        id: 98,
        part: 'Part I',
        questionText: 'Portfolio Bonds are primarily suited for HNW investors due to:',
        options: [
            'A. Low overall fees and charges.',
            'B. High minimum premium and extreme investment flexibility.',
            'C. Short investment time horizons.',
            'D. Guaranteed principal protection.'
        ]
    },
    {
        id: 99,
        part: 'Part I',
        questionText: 'A futures market is said to be in Contango when:',
        options: [
            'A. The Spot Price is greater than the Futures Price (Positive Basis).',
            'B. The Futures Price is greater than the Spot Price (Negative Basis).',
            'C. The Futures Price equals the Spot Price (Zero Basis).',
            'D. The Cost of Carry is negative.'
        ]
    },
    {
        id: 100,
        part: 'Part I',
        questionText: 'In the event of an insurer\'s liquidation, the policy owners\' claims rank higher than which party?',
        options: [
            'A. Secured Creditors.',
            'B. General Unsecured Creditors.',
            'C. Subordinated Creditors.',
            'D. Ordinary Shareholders.'
        ]
    }
];

const rawQuestions_Set1: Omit&lt;QuestionWithAnswer, 'correctAnswer' | 'explanation'&gt;[] = [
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
        questionText: 'A Reverse Convertible Bond is classified as a Yield Enhancement Product because it:',
        options: [
            'A. Guarantees the principal return at maturity.',
            'B. Generates higher-than-average income by requiring the investor to sell a Put option.',
            'C. Provides full, uncapped exposure to the underlying stock.',
            'D. Is entirely collateralized by the fund manager.'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'Capital Protected structured products achieve their guarantee by allocating the majority of the premium to:',
        options: [
            'A. A Zero Coupon Bond (ZCB).',
            'B. A Short Call option to generate premium income.',
            'C. A Credit Default Swap (CDS).',
            'D. High-yield, subordinated corporate bonds.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'The core feature that distinguishes a Structured ILP from a traditional participating life policy is that the Structured ILP:',
        options: [
            'A. Provides a higher guaranteed minimum death benefit.',
            'B. Transfers the full investment risk to the policy owner.',
            'C. Uses reserves to smooth out investment returns.',
            'D. Is exclusively managed by the insurer\'s internal fund.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'Structured ILPs are suitable for clients whose primary objective is:',
        options: [
            'A. Income generation and high insurance coverage.',
            'B. Capital appreciation with medium-to-high risk of losing principal.',
            'C. Maximum downside protection against market crashes.',
            'D. Tax-free annuity income for retirement.'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'In the event of an insurer\'s liquidation, policy owners are granted a specific priority over general creditors by which regulatory framework?',
        options: [
            'A. The Financial Advisers Act (FAA).',
            'B. The Securities and Futures Act (SFA).',
            'C. The Insurance Act.',
            'D. The Code on Collective Investment Schemes (CIS).'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Fluctuation in which of the following is most likely to affect the final S$ return of an ILP sub-fund invested primarily in US$ assets?',
        options: ['A. The domestic inflation rate.', 'B. The US$/S$ exchange rate.', 'C. The local interest rate (e.g., SIBOR).', 'D. The price of a Non-Callable Bond.']
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'Which factor is an example of Specific (Unsystematic) Risk for a bond issuer?',
        options: [
            'A. A change in the global interest rate environment.',
            'B. The devaluation of a foreign currency.',
            'C. A credit rating downgrade of the issuer.',
            'D. A sudden spike in commodity prices.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'The \'A\' in the EARS acronym, defining an advantage of structured products, stands for:',
        options: ['A. Adjusted Liquidity.', 'B. Aligned Risk.', 'C. Arbitrage Opportunity.', 'D. Alternative to direct investment.']
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'A Discount Certificate holder is exposed to principal loss if the underlying share price falls below the cap-strike because the investor receives:',
        options: [
            'A. The cash settlement amount.',
            'B. The underlying share instead of cash.',
            'C. Only the coupon payments.',
            'D. A fixed amount equal to the premium paid.'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'Which feature is characteristic of a Discount Certificate?',
        options: [
            'A. Principal is 100% guaranteed by a ZCB.',
            'B. Sold at a discount to the current market price.',
            'C. Pays a high periodic coupon income.',
            'D. Offers unlimited upside participation.'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'The liquidity risk associated with a structured product is primarily defined by:',
        options: [
            'A. The collateral value provided by the counterparty.',
            'B. The loss resulting from an early redemption based on mark-to-market valuation.',
            'C. The inability to sell the product at the exchange.',
            'D. The risk that the interest rate environment changes.'
        ]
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
        questionText: 'Which statement about Yield Enhancement products (like Reverse Convertibles) is FALSE?',
        options: [
            'A. They offer higher yields than traditional bonds.',
            'B. The investor bears the risk of the underlying asset.',
            'C. The maximum possible gain is unlimited.',
            'D. They are used when the investor has a neutral to moderately bullish view.'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'The downside protection of a Capital Protected structured product is undermined by the fact that:',
        options: [
            'A. The protection depends on the creditworthiness of the bond issuer.',
            'B. The product is always subject to early redemption by the issuer.',
            'C. The option component is too complex to be valued daily.',
            'D. They do not utilize Zero Coupon Bonds (ZCB).'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'The MAS Notice 307 rules primarily govern which of the following risks within an ILP sub-fund?',
        options: [
            'A. Reinvestment Risk.',
            'B. Liquidity Risk and Counterparty Risk.',
            'C. Annuity Risk and Longevity Risk.',
            'D. Specific Risk and Interest Rate Risk.'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'A complex Structured ILP is generally unsuitable for a client who possesses:',
        options: [
            'A. High risk appetite and a long time horizon.',
            'B. Good investment knowledge and high net worth.',
            'C. High risk appetite but NO investment knowledge.',
            'D. The goal of capital appreciation.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'The purpose of Portfolio Rebalancing in a Portfolio Bond is to:',
        options: [
            'A. Increase exposure to high-performing assets.',
            'B. Maintain the original level of risk exposure.',
            'C. Reduce the overall dealing charges.',
            'D. Time the market for tactical gains.'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'The mandatory policy statement on performance and status must be sent to the policy owner within:',
        options: [
            'A. 30 days after each policy anniversary.',
            'B. 2 months of the financial half-year end.',
            'C. 3 months of the financial year-end.',
            'D. 6 months of the policy anniversary.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'Financial derivatives used within a retail Structured ILP fund must be:',
        options: [
            'A. Priced using a Black-Scholes model.',
            'B. Guaranteed by the insurer.',
            'C. Liquid and able to be closed at fair value at any time.',
            'D. Only used for outright speculation.'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'Portfolio Bonds are attractive to HNW individuals because they may provide the policy owner with:',
        options: [
            'A. Tax benefit (e.g., tax-deferred growth) in certain jurisdictions.',
            'B. Tax concession for the fund manager.',
            'C. Guaranteed annuity income.',
            'D. Full market risk exemption.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'The relationship between a Forward Price (F) and a Spot Price (S) is defined by the Cost of Carry (CoC). If F &lt; S, the CoC is classified as a:',
        options: ['A. Premium (Contango).', 'B. Premium (Backwardation).', 'C. Discount (Backwardation).', 'D. Discount (Contango).']
    },
    {
        id: 32,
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
        id: 33,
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
        id: 34,
        part: 'Part I',
        questionText: 'A Call Option with a Strike Price (X) of $80 is In-The-Money (ITM) when the Market Price (S) is:',
        options: ['A. $80.', 'B. $75.', 'C. $85.', 'D. $70.']
    },
    {
        id: 35,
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
        id: 36,
        part: 'Part I',
        questionText: 'The combination of a Long Call and a Long Put (Bull Straddle) is used when the investor expects:',
        options: [
            'A. The market to be stable (Little Price Movement).',
            'B. High volatility but is directionally uncertain.',
            'C. A sharp decrease in price (Bearish).',
            'D. The premium received to cover the downside risk.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'In the futures market, the primary objective of a Hedger is to:',
        options: ['A. Contribute to market liquidity.', 'B. Profit from market volatility.', 'C. Minimise risk by locking in a future price.', 'D. Increase the spread between spot and forward prices.']
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'A Credit Default Swap (CDS) is fundamentally similar to an insurance policy because it transfers:',
        options: ['A. Liquidity risk.', 'B. Credit Risk (Default Risk).', 'C. Interest rate risk.', 'D. Market risk.']
    },
    {
        id: 39,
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
        id: 40,
        part: 'Part I',
        questionText: 'In a fixed income security, the "call" feature grants the right to redeem the bond early to the:',
        options: ['A. Investor.', 'B. Issuer.', 'C. Underwriter.', 'D. Clearing House.']
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'The P/L diagram for a Long Put position is characterized by:',
        options: [
            'A. Unlimited gain and unlimited loss.',
            'B. Substantial gain (to zero) and limited loss (premium paid).',
            'C. Limited gain (premium received) and unlimited loss.',
            'D. Gain capped at the strike price.'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'The premium received from selling a Covered Call option is used to:',
        options: [
            'A. Increase the upside cap of the position.',
            'B. Reduce the effective cost basis of the stock (lower the BEP).',
            'C. Provide a guarantee against the stock falling to zero.',
            'D. Finance the Long Put component.'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'The combined payoff of a Protective Put position (Long Stock + Long Put) is characterized by:',
        options: [
            'A. Limited gain and unlimited loss.',
            'B. Unlimited gain and limited loss.',
            'C. Gain capped at the strike price.',
            'D. Loss capped at zero.'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'An increase in the volatility of the underlying asset will cause the premiums of both Call options and Put options to:',
        options: ['A. Decrease.', 'B. Increase.', 'C. Remain unchanged due to diversification.', 'D. Only affect In-The-Money options.']
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'At expiration, the value of an option is composed entirely of:',
        options: ['A. The time value.', 'B. The volatility factor.', 'C. Its intrinsic value.', 'D. The premium paid.']
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'In an Interest Rate Swap, the Notional Principal is used:',
        options: [
            'A. As the amount exchanged at maturity.',
            'B. To guarantee collateral against default.',
            'C. Only as a reference base to calculate periodic interest payments.',
            'D. To calculate the basis between the spot and forward rate.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'The key structural difference between an Interest Rate Swap and a Currency Swap is that only the Currency Swap involves:',
        options: [
            'A. Exchange of principal at origination and maturity.',
            'B. Exchange of fixed-rate payments.',
            'C. Daily mark-to-market settlements.',
            'D. A single currency.'
        ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Which options strategy is used when an investor wishes to acquire a stock at a discount relative to the current market price?',
        options: ['A. Long Call.', 'B. Short Call.', 'C. Short Put (Selling Naked Put).', 'D. Long Put.']
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'A grain seller wishes to hedge against the risk of falling grain prices. The appropriate action is to:',
        options: ['A. Buy a Call option on grain futures.', 'B. SELL grain futures contracts.', 'C. Buy physical grain stock.', 'D. Buy a Credit Default Swap.']
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'The combination of a Short Call and a Short Put (Bear Straddle) is used when the investor expects:',
        options: ['A. LOW volatility (little or no price movement).', 'B. Unlimited downside risk protection.', 'C. The market to rally strongly.', 'D. Unlimited profit potential.']
    },
    {
        id: 51,
        part: 'Part I',
        questionText: 'An option that is automatically activated or nullified if the underlying asset price touches a specific level during its life is called a:',
        options: ['A. Asian Option.', 'B. Compound Option.', 'C. Barrier Option.', 'D. Swaption.']
    },
    {
        id: 52,
        part: 'Part I',
        questionText: 'The primary purpose of demanding collateral in a Securities Lending transaction is to mitigate:',
        options: ['A. Market Risk.', 'B. Liquidity Risk.', 'C. Credit Risk (Borrower Default).', 'D. Interest Rate Risk.']
    },
    {
        id: 53,
        part: 'Part I',
        questionText: 'Collateral Risk arises because:',
        options: [
            'A. The counterparty fails to provide any collateral.',
            'B. The value of the collateral may deteriorate below the exposure amount.',
            'C. The collateral is always cash.',
            'D. The trade is standardized on an exchange.'
        ]
    },
    {
        id: 54,
        part: 'Part I',
        questionText: 'Due to their customized, bilateral nature, Swaps expose counterparties to a high degree of:',
        options: ['A. Market Risk.', 'B. Interest Rate Risk.', 'C. Counterparty Risk.', 'D. Systemic Risk.']
    },
    {
        id: 55,
        part: 'Part I',
        questionText: 'If the S$ weakens against the US$ (S1.30toS1.40 per US1),aninvestorholdingUS assets will experience:',
        options: [
            'A. An FX loss, reducing the S$ return.',
            'B. An FX gain, increasing the S$ return.',
            'C. No change in S$ return due to currency hedging.',
            'D. The asset is automatically called by the issuer.'
        ]
    },
    {
        id: 56,
        part: 'Part I',
        questionText: 'A Put option with X=60 and P=5 has an Intrinsic Value (IV) of $8. This implies the Market Price (S) is:',
        options: ['A. $68.', 'B. $52.', 'C. $65.', 'D. $57.']
    },
    {
        id: 57,
        part: 'Part I',
        questionText: 'Which strategy is BEST suited for a bearish investor who wants to limit their maximum potential loss?',
        options: ['A. Short Selling the stock.', 'B. Selling a Naked Call option.', 'C. Buying a Long Put option.', 'D. Selling a Short Put option.']
    },
    {
        id: 58,
        part: 'Part I',
        questionText: 'Which method is NOT typically used to mitigate counterparty risk in a Forward Contract?',
        options: [
            'A. Requesting collateral.',
            'B. Using a netting agreement.',
            'C. Trading through a central clearing house.',
            'D. Requiring the counterparty to have a high credit rating.'
        ]
    },
    {
        id: 59,
        part: 'Part I',
        questionText: 'If an option is Out-of-The-Money (OTM) close to expiration, its value consists primarily of:',
        options: [
            'A. The intrinsic value (which is positive).',
            'B. Time value (which is near zero, due to decay).',
            'C. The dividend yield.',
            'D. The final strike price.'
        ]
    },
    {
        id: 60,
        part: 'Part I',
        questionText: 'A key feature of Contracts for Difference (CFDs) is that the investor:',
        options: [
            'A. Owns the underlying asset.',
            'B. Does not own the underlying asset and trades on margin.',
            'C. Has limited loss potential.',
            'D. Only pays a fixed commission charge.'
        ]
    },
    {
        id: 61,
        part: 'Part I',
        questionText: 'An investor holds 5 Gold futures contracts. Total Initial Margin (IM) is S$3,500. Maintenance Margin (MM) per contract is S$600. What is the total allowable loss in equity before a margin call is triggered?',
        options: ['A. S$3,000.', 'B. S$500.', 'C. S$3,500.', 'D. S$1,200.']
    },
    {
        id: 62,
        part: 'Part I',
        questionText: 'A portfolio worth S$1,000,000 has a Beta of 1.1. Index futures are priced at 2,000 with a S$50 multiplier. Calculate the number of contracts needed to hedge (sell):',
        options: ['A. 10.', 'B. 11.', 'C. 13.', 'D. 22.']
    },
    {
        id: 63,
        part: 'Part I',
        questionText: 'A Long Call is bought (X=100,C=4). The asset price settles at $115. Calculate the Net Profit/Loss.',
        options: ['A. $19.', 'B. $15.', 'C. $11.', 'D. $4.']
    },
    {
        id: 64,
        part: 'Part I',
        questionText: 'Stock is bought at $45. A Covered Call (X=50) is sold, generating a premium (C) of $2. Calculate the Breakeven Point (BEP) for the position.',
        options: ['A. $50.', 'B. $45.', 'C. $40.', 'D. $43.']
    },
    {
        id: 65,
        part: 'Part I',
        questionText: 'An ILP invests $50,000. Maturity value is 100% principal + Guaranteed 0.5%. Upside pays a 2% bonus annually for 5 years if the market rises 10%. In the WORST case scenario, the client receives:',
        options: ['A. $50,000.', 'B. $50,250.', 'C. $55,000.', 'D. $56,000.']
    },
    {
        id: 66,
        part: 'Part I',
        questionText: 'A client switches S$40,000 between sub-funds. The published switching fee is 0.5%. Calculate the fee.',
        options: ['A. S$40.', 'B. S$100.', 'C. S$150.', 'D. S$200.']
    },
    {
        id: 67,
        part: 'Part I',
        questionText: 'A client redeems 200 units at a Bid NAV of S$85. The Redemption Charge (Exit Fee) is 3%. What is the Net Redemption Amount?',
        options: ['A. S$17,000.', 'B. S$510.', 'C. S$16,490.', 'D. S$16,970.']
    },
    {
        id: 68,
        part: 'Part I',
        questionText: 'An ILP invests $100,000. Maturity value is 100% principal + Guaranteed 1%. Bonus pays 2% annually for 3 years if the underlying outperforms 10% annually. In the BEST case, the client receives:',
        options: ['A. $100,000.', 'B. $101,000.', 'C. $102,000.', 'D. $107,000.']
    },
    {
        id: 69,
        part: 'Part I',
        questionText: 'A Call option has an initial IV of $4. The underlying stock price rises by 10% (12 to 13.20). The option\'s IV increases to $5.20. What is the percentage increase in the option\'s Intrinsic Value?',
        options: ['A. 10%.', 'B. 20%.', 'C. 30%.', 'D. 40%.']
    },
    {
        id: 70,
        part: 'Part I',
        questionText: 'A CFD is opened at $70,000 and closed at $75,000. Brokerage is 0.1% on each side. Finance charge is $100. Calculate the total cost (fees and charges).',
        options: ['A. $5,000.', 'B. $245.', 'C. $250.', 'D. $4,755.']
    },
    {
        id: 71,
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
        id: 72,
        part: 'Part I',
        questionText: 'The Semi-Annual Report and relevant accounts for an ILP sub-fund must be made available to holders within:',
        options: [
            'A. 1 month of the half-year end.',
            'B. 2 months of the financial half-year end.',
            'C. 3 months of the financial year-end.',
            'D. 30 days of the policy anniversary.'
        ]
    },
    {
        id: 73,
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
        id: 74,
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
        id: 75,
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
        id: 76,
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
        id: 77,
        part: 'Part I',
        questionText: 'The purpose of Portfolio Rebalancing in a Portfolio Bond is to:',
        options: [
            'A. Increase exposure to high-performing assets.',
            'B. Maintain the original level of risk exposure.',
            'C. Reduce the overall dealing charges.',
            'D. Switch out of unlisted securities into listed ones.'
        ]
    },
    {
        id: 78,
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
        id: 79,
        part: 'Part I',
        questionText: 'Fluctuation in which of the following is most likely to affect the final S$ return of an ILP sub-fund invested primarily in US$ assets?',
        options: ['A. The domestic inflation rate.', 'B. The US$/S$ exchange rate.', 'C. The local interest rate (e.g., SIBOR).', 'D. The price of a Non-Callable Bond.']
    },
    {
        id: 80,
        part: 'Part I',
        questionText: 'Financial derivatives used within a retail Structured ILP fund must meet which crucial MAS guideline?',
        options: [
            'A. Must be priced using a Black-Scholes model.',
            'B. Must offer a minimum of 10% principal protection.',
            'C. Must be a Plain Vanilla Option (not exotic).',
            'D. Must be liquid and able to be sold or closed at fair value at any time.'
        ]
    },
    {
        id: 81,
        part: 'Part I',
        questionText: 'A Zero Coupon Bond (ZCB) provides capital protection because it is purchased:',
        options: [
            'A. At par and pays a high coupon rate.',
            'B. At a deep discount, maturing at 100% face value.',
            'C. With a Credit Default Swap attached.',
            'D. With an embedded Long Put option.'
        ]
    },
    {
        id: 82,
        part: 'Part I',
        questionText: 'Yield Enhancement products provide higher-than-average returns in exchange for accepting:',
        options: [
            'A. Increased counterparty risk.',
            'B. Substantial risk of losing principal on the downside.',
            'C. Lower liquidity risk.',
            'D. Lower expense ratios.'
        ]
    },
    {
        id: 83,
        part: 'Part I',
        questionText: 'Which charge is NOT included in the calculation of a fund\'s Expense Ratio?',
        options: ['A. Trustee\'s fees.', 'B. Auditing fees.', 'C. Management fees.', 'D. Initial Sales Charges (ISC).']
    },
    {
        id: 84,
        part: 'Part I',
        questionText: 'Subordinated Bondholders rank in repayment priority after which party in a corporate liquidation?',
        options: ['A. Preference Shares.', 'B. Senior Bondholders.', 'C. Ordinary Shareholders.', 'D. Secured Creditors.']
    },
    {
        id: 85,
        part: 'Part I',
        questionText: 'Structured Notes are legally classified as unsecured debentures. This means the investor is exposed to:',
        options: ['A. Market Volatility only.', 'B. The credit risk of the issuer.', 'C. Liquidity risk only.', 'D. Only the risk of the underlying assets.']
    },
    {
        id: 86,
        part: 'Part I',
        questionText: 'If a Call Option is Out-of-The-Money (OTM) one week before expiry, its premium is primarily determined by its:',
        options: [
            'A. Volatility component.',
            'B. Remaining Time Value.',
            'C. Intrinsic Value (which is positive).',
            'D. The final strike price.'
        ]
    },
    {
        id: 87,
        part: 'Part I',
        questionText: 'The main function of a Credit Default Swap (CDS) is to:',
        options: [
            'A. Hedge market volatility.',
            'B. Guarantee a fixed interest rate.',
            'C. Transfer the credit risk of a debt instrument.',
            'D. Facilitate currency exchange.'
        ]
    },
    {
        id: 88,
        part: 'Part I',
        questionText: 'When a margin call is triggered on a futures account, the investor must deposit funds to bring the account equity back up to the:',
        options: ['A. Initial Margin (IM) level.', 'B. Maintenance Margin (MM) level.', 'C. Notional Principal amount.', 'D. Current market price.']
    },
    {
        id: 89,
        part: 'Part I',
        questionText: 'Which of the following is a key external driver of General Market Risk (Systematic Risk)?',
        options: [
            'A. Company management failure.',
            'B. Specific industry litigation.',
            'C. Fluctuations in global interest rates.',
            'D. Specific asset credit rating downgrade.'
        ]
    },
    {
        id: 90,
        part: 'Part I',
        questionText: 'A client with high risk tolerance but no investment knowledge should generally NOT invest in a Structured ILP because:',
        options: [
            'A. The death benefit is too low.',
            'B. They cannot comprehend the complex payoff of the embedded derivatives.',
            'C. The product requires a short time horizon.',
            'D. The principal is guaranteed.'
        ]
    },
    {
        id: 91,
        part: 'Part I',
        questionText: 'The annual policy statement must be provided to the policy owner within 30 days of which event?',
        options: [
            'A. The financial year-end.',
            'B. The end of the financial half-year.',
            'C. The policy anniversary.',
            'D. The day the first claim is filed.'
        ]
    },
    {
        id: 92,
        part: 'Part I',
        questionText: 'The annual audit report for an ILP sub-fund must be available to holders within:',
        options: [
            'A. 30 days of the year-end.',
            'B. 2 months of the year-end.',
            'C. 3 months of the financial year-end.',
            'D. 6 months of the year-end.'
        ]
    },
    {
        id: 93,
        part: 'Part I',
        questionText: 'The feature that makes a Structured ILP an investment product rather than a traditional life policy is:',
        options: [
            'A. It provides a minimal death benefit.',
            'B. It is regulated by the Insurance Act.',
            'C. The policy owner bears the investment risk (no smoothing of returns).',
            'D. It has a long tenure.'
        ]
    },
    {
        id: 94,
        part: 'Part I',
        questionText: 'The risk profile of a Tracker Certificate is identical to:',
        options: [
            'A. A Capital Protected Note.',
            'B. A Reverse Convertible Bond.',
            'C. The underlying asset (full market exposure).',
            'D. A Long Call option.'
        ]
    },
    {
        id: 95,
        part: 'Part I',
        questionText: 'The basic trade-off in options trading is that the seller accepts limited gain in exchange for accepting:',
        options: [
            'A. Limited loss.',
            'B. Lower commission fees.',
            'C. An obligation and potentially unlimited loss.',
            'D. Greater collateral requirements.'
        ]
    },
    {
        id: 96,
        part: 'Part I',
        questionText: 'Structured ILPs are typically purchased as single-premium policies because:',
        options: [
            'A. They have a guaranteed high annuity income.',
            'B. Their underlying derivative structure is complex and finite.',
            'C. They are mandated by the FAA.',
            'D. They have low liquidity risk.'
        ]
    },
    {
        id: 97,
        part: 'Part I',
        questionText: 'An investor holding S$ assets is negatively affected if:',
        options: [
            'A. The S$ weakens against foreign currencies.',
            'B. The S$ strengthens against foreign currencies.',
            'C. The domestic interest rate falls.',
            'D. The domestic inflation rate falls.'
        ]
    },
    {
        id: 98,
        part: 'Part I',
        questionText: 'Portfolio Bonds are primarily suited for HNW investors due to:',
        options: [
            'A. Low overall fees and charges.',
            'B. High minimum premium and extreme investment flexibility.',
            'C. Short investment time horizons.',
            'D. Guaranteed principal protection.'
        ]
    },
    {
        id: 99,
        part: 'Part I',
        questionText: 'A futures market is said to be in Contango when:',
        options: [
            'A. The Spot Price is greater than the Futures Price (Positive Basis).',
            'B. The Futures Price is greater than the Spot Price (Negative Basis).',
            'C. The Futures Price equals the Spot Price (Zero Basis).',
            'D. The Cost of Carry is negative.'
        ]
    },
    {
        id: 100,
        part: 'Part I',
        questionText: 'In the event of an insurer\'s liquidation, the policy owners\' claims rank higher than which party?',
        options: [
            'A. Secured Creditors.',
            'B. General Unsecured Creditors.',
            'C. Subordinated Creditors.',
            'D. Ordinary Shareholders.'
        ]
    }
];

export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    let answerInfo = answerKeyPart1_Set1[q.id];

    if (!answerInfo) {
        answerInfo = { correct: 'A', explanation: 'No explanation available.' };
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${answerInfo.correct}.`));

    if (!correctOption) {
        return {
            ...q,
            correctAnswer: q.options[0],
            explanation: answerInfo.explanation
        };
    }

    return {
        ...q,
        correctAnswer: correctOption,
        explanation: answerInfo.explanation
    };
});

    