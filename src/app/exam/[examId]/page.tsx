

'use client';

import React, { useState, useMemo } from 'react';
import ExamView from '@/components/exam-view';
import MatchingGame from '@/components/matching-game';
import type { QuestionWithAnswer, MatchingQuestion, AIGeneratedQuestion } from '@/lib/types';
import { BrainCircuit, Loader2, Home, Calculator, Star, Clock, Scale, BookText, ClipboardCheck, AlertTriangle, Shield, Handshake, Repeat, Repeat1, FileText, Award, UserCheck, Globe, ShoppingCart, Library, Ban, Eye, ShieldBan, FileCheck, Package, ListTree, Zap, ShieldCheck as ShieldCheckIcon, DollarSign, BarChart, Heart, ScrollText, LinkIcon, TrendingUp, Key, MinusCircle, Waypoints, ShieldAlert, GitCompare, Landmark, BookLock, Link2 } from 'lucide-react';
import ExamSelection from '@/components/exam-selection';
import AIQuizView from '@/components/ai-quiz-view';
import { getExamData } from '@/lib/exams';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type ExamState = {
  questions: QuestionWithAnswer[];
  part: 'Part I' | 'Part II' | 'M9A Exam Mastery';
  questionSet: string;
  type: 'quiz';
} | {
  questions: MatchingQuestion[];
  part: 'Part II';
  questionSet: string;

  type: 'matching';
} | {
    type: 'ai-quiz';
    part: 'AI Speed Quiz';
    questionSet: 'Randomized AI';
};

// Helper function to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[randomIndex]];
  }
  return array;
}

const m9Reminders = [
    { goal: 'Net Units Purchased', steps: '1. Calculate Allocated Premium (if RP). 2. Calculate Units Purchased (AP/OP). 3. Calculate Bid Price (OP×(1−BOS)). 4. Calculate Units Cancelled (Charges/BP). 5. Net Units = Step 2 - Step 4.' },
    { goal: 'DB4 Payout', steps: '1. Calculate Bid Price (BP). 2. Calculate Unit Value (Units×BP). 3. Calculate DB4 = Max(Unit Value, Sum Assured).' },
    { goal: 'Mortality Charge', steps: '1. Calculate NAR. (If DB3: NAR=Sum Assured. If DB4: NAR=Sum Assured−Unit Value). 2. Apply the rate: (q/1,000) × NAR.' },
]

const m9aReminders = [
    { concept: '1. Max Loss (Buyer)', rule: 'The maximum potential loss for any option buyer (Long Call/Put) is strictly Limited to the Premium Paid.', rationale: 'This is the fundamental benefit of buying an option (The Right).' },
    { concept: '2. Deposit Insurance', rule: 'Structured Deposits are NOT covered by the Deposit Insurance Scheme in Singapore.', rationale: 'They are legally classified as investment products, despite the name.' },
    { concept: '3. Principal Guarantee Risk', rule: 'Capital protection relies entirely on the Creditworthiness of the Bond Issuer. If the issuer defaults, the principal protection fails.', rationale: 'Structured Notes are unsecured debentures (debt).' },
    { concept: '4. Max Gain Strategy', rule: 'A Long Call is the only strategy that provides a bullish view with Limited Downside Risk and Maximum Gearing (Leverage).', rationale: 'The ideal instrument for speculation (Mock Q28).' },
    { concept: '5. Liquidation Priority (ILP)', rule: "In an insurer's liquidation, Policy Owners are granted priority claims over the General Unsecured Creditors under the Insurance Act.", rationale: 'This is the core regulatory safety advantage of an ILP.' },
    { concept: '6. Unsuitable Investor', rule: 'A client with High Risk Appetite but NO Investment Knowledge is generally UNSUITABLE for complex Structured ILPs.', rationale: 'High risk appetite does NOT override the FAA requirement for product comprehension.' },
    { concept: '7. Policy Statement Timeline', rule: 'The annual policy performance statement must be sent within 30 days after each policy anniversary.', rationale: 'This is the mandatory disclosure timeline (Rote Memory).' },
    { concept: '8. Hedge Fund Restriction', rule: 'Structured ILP retail sub-funds are strictly prohibited from investing in Hedge Funds or Funds of Hedge Funds.', rationale: 'This is due to the MAS requirement for daily valuation and liquidity.' },
    { concept: '9. Reinvestment Risk Cause', rule: 'This risk occurs when the issuer calls the bond (redeems it early) because interest rates have fallen.', rationale: 'The investor must then reinvest the principal at a lower, less favorable rate.' },
    { concept: '10. Contango', rule: 'The market condition where the Futures Price is GREATER than the Spot Price (resulting in a Negative Basis).', rationale: 'This reflects the Cost of Carry (storage, financing) included in the futures price (Mock Q21).' }
];

const m9aWrappers = [
    { wrapper: '1. Structured Deposits', issuer: 'Banks', legal: 'Classified as an Investment Product. Regulated by MAS.', feature: '**CRITICAL:** Explicitly **Excluded from the Deposit Insurance Scheme** (Mock Q5). The guarantee is bank-dependent.' },
    { wrapper: '2. Structured Notes', issuer: 'Banks / Financial Institutions', legal: 'Unsecured Debentures (Debt) of the issuer. Regulated by MAS and SGX (if listed).', feature: 'Provides the **Fullest Flexibility** in product design, but exposes the investor to high **Credit Risk** (Mock Q14).' },
    { wrapper: '3. Structured Funds', issuer: 'Fund Management Companies', legal: 'Collective Investment Schemes (CIS). Regulated by MAS Code on CIS.', feature: 'Must comply with **Liquidity/Diversification Rules** (MAS Notice 307), and assets are held in trust (high transparency).' },
    { wrapper: '4. Structured ILPs', issuer: 'Life Insurers Only', legal: 'Life Insurance Policy. Regulated by the Insurance Act and MAS Notice 307.', feature: 'Provides a **minimal death benefit** and policy owners receive **priority claims** over general creditors in liquidation.' },
];

const participationCertificates = [
  { type: 'Tracker Certificate', downside: '**NO Protection.** Payoff is $1:1$ with the underlying asset.', profile: '**Purely Aggressive.** Tolerates **full, linear market loss** without conditional barriers.', risk: '**Highest** (Identical to stock)' },
  { type: 'Bonus Certificate', downside: '**Conditional Protection.** Pays a bonus unless a specific **Barrier** is touched (knock-out).', profile: '**Highly Aggressive/Experienced.** Accepts the risk that the protection can be **lost completely** if the market touches the barrier even once.', risk: '**Very High**' },
  { type: 'Airbag Certificate', downside: '**Smoothed Protection.** Reduces the rate of loss below the Airbag Level, avoiding a sudden drop in payoff.', profile: '**Moderately Aggressive/Slightly Risk-Averse.** Seeks full participation but demands a **"soft landing"** when the market crashes.', risk: '**High** (Smoothed Loss)' }
];

const m9aFeeComparison = [
    { category: 'I. Core Investment Management Charges (Internal)', charges: [
        { name: 'Management Fee', applies: 'ALL Funds (UT, Structured Funds, ILPs)', rationale: 'Paid to the investment manager for making trading decisions and managing the portfolio.' },
        { name: 'Trustee/Custodian Fee', applies: 'ALL Funds (UT, Structured Funds, ILPs)', rationale: 'Paid to the third party that legally holds the assets (the trust company) for safekeeping.' },
        { name: 'Investment Transaction Costs', applies: 'ALL Funds', rationale: 'Brokerage commissions and transaction taxes incurred when buying/selling assets within the fund.' }
    ]},
    { category: 'II. Acquisition and Exit Charges (External to Fund)', charges: [
        { name: 'Initial Sales Charge (ISC)', applies: 'Unit Trusts, Standard ILPs', rationale: 'Fee paid upfront by the investor to the distributor/adviser for buying the product.' },
        { name: 'Redemption / Exit Charge', applies: 'Unit Trusts, Standard ILPs', rationale: 'Fee paid by the investor for withdrawing capital, especially if redeemed before a specified period.' },
        { name: 'Switching Fee', applies: 'ALL Multi-Fund Products (ILPs, Portfolio Bonds)', rationale: 'Fee paid by the investor for moving money between one sub-fund and another.' }
    ]},
    { category: 'III. Wrapper-Specific Charges (ILP & Portfolio Bonds)', charges: [
        { name: 'Product Charge', applies: 'Portfolio Bonds / Structured ILPs', rationale: 'Administrative fee for setting up the legal insurance wrapper and maintaining the policy\'s structure.' },
        { name: 'Mortality Charge', applies: 'ALL ILPs (Structured & Traditional)', rationale: 'The cost of the insurance element (the minimal death benefit).' },
        { name: 'Early Withdrawal/Surrender Charge', applies: 'ILPs / Portfolio Bonds', rationale: 'Penalty fee for terminating the insurance contract before the full tenure is completed.' },
        { name: 'Valuation/Dealing Account Charges', applies: 'Portfolio Bonds (HNW Wrapper)', rationale: 'Fees levied for processing the high volume of custom transactions and rebalancing decisions.' }
    ]}
];

const trickyDistinction = {
    title: 'The "Tricky" Distinction: Sell Put vs. Covered Call',
    description: 'Many beginners mix these strategies. The difference lies in the timing of the purchase and the client\'s intent to own the stock at the start.',
    strategies: [
        {
            name: 'Covered Call',
            intent: 'Already Owns the stock.',
            acquisition: 'It\'s owned **before** the trade.',
            discount: 'The premium received only **lowers the break-even price** of the stock already held.'
        },
        {
            name: 'Sell a Naked Put',
            intent: 'Wants to Own (later/deferred purchase).',
            acquisition: 'It is acquired **in the future** if the put is exercised against them.',
            discount: 'The premium received acts as a **direct reduction of the purchase price**.'
        }
    ]
};

const interconnectedRiskFramework = {
    chainOfReasoning: {
        title: 'I. The Chain of Reasoning',
        description: 'The professional method links Market Drivers → Option Price → Risk Profile.',
        table: [
            { stage: 'Input (Pricing Factors)', component: 'Interest Rate, Share Price, Dividend, Exercise Price, Time, Volatility', application: 'The **Time Value** of an option is most sensitive to **Volatility** and **Time Remaining**. Increased volatility **increases** the premium for both Call and Put options.' },
            { stage: 'Product Structure', component: 'Intrinsic Value (IV) and Time Value (TV)', application: '**Option Premium = IV + TV**. IV is the immediate profit (always ≥ 0). TV is the cost of flexibility, which decays to zero at expiration.' },
            { stage: 'Output (Risk Profile)', component: 'P/L Payoff Diagram', application: 'The final price, relative to the strike, determines which party has gained or lost. This is where **Max Loss/Gain** is defined.' }
        ]
    },
    riskProfileSummary: {
        title: 'II. Top Four Option Positions: Risk Profile Summary',
        description: 'The ultimate goal is to instantly identify the risk/reward profile of the four fundamental strategies.',
        table: [
            { strategy: 'Long Call (Buy Right to Buy)', view: 'Bullish (Price ↑)', gain: 'Unlimited', loss: 'Limited (Premium Paid)', principle: 'Leverage/Gearing. You pay for the Right to exit if the price falls.' },
            { strategy: 'Long Put (Buy Right to Sell)', view: 'Bearish (Price ↓)', gain: 'Substantial (to zero)', loss: 'Limited (Premium Paid)', principle: 'Portfolio Insurance. Used to protect the value of a physical asset.' },
            { strategy: 'Short Call (Sell Obligation to Sell)', view: 'Bearish/Neutral', gain: 'Limited (Premium Received)', loss: 'UNLIMITED', principle: 'Maximum Risk. You sell the Obligation, exposing you to infinite loss if the price skyrockets.' },
            { strategy: 'Short Put (Sell Obligation to Buy)', view: 'Bullish/Neutral', gain: 'Limited (Premium Received)', loss: 'Substantial (to zero)', principle: 'Acquisition at Discount. You take the risk of acquiring the asset at the fixed strike price if the market crashes.' }
        ]
    }
};

const historicalTerminology = {
    longShort: [
        { term: 'Long', origin: 'Believed to have originated from an ancient accounting system where a \'stock\' (the long end of a tally stick) represented ownership or an asset. It represents a **natural** position where you buy first.', meaning: 'A position where you **own** the security, expecting its price to **rise**. You profit when the price moves up.' },
        { term: 'Short', origin: 'Relates to the position\'s duration or the idea of being "short" of an asset (i.e., owing it). Historically pioneered by those who wanted to profit from a down market.', meaning: 'A position where you have **sold an asset you do not own** (borrowed it), expecting its price to **fall**. You profit when the price moves down, allowing you to buy it back cheaper to return to the lender.' },
    ],
    callPut: [
        { term: 'Call', origin: 'The buyer has the right to **"call the stock away"** from the seller/writer.', meaning: 'The **Right to Buy** the underlying asset at the strike price. The buyer is *bullish* and expects the stock price to rise.' },
        { term: 'Put', origin: 'The buyer has the right to **"put"** (or sell) the stock to the seller/writer.', meaning: 'The **Right to Sell** the underlying asset at the strike price. The buyer is *bearish* and expects the stock price to decline.' }
    ]
};

const optionsStrategyNotecard = [
    { strategy: 'Long Call', action: 'Buy Call', outlook: 'Bullish (Expect stock to rise)', maxProfit: 'Unlimited', maxLoss: 'Premium Paid' },
    { strategy: 'Long Put', action: 'Buy Put', outlook: 'Bearish (Expect stock to fall)', maxProfit: 'Strike Price minus Premium', maxLoss: 'Premium Paid' },
    { strategy: 'Short Call (Naked)', action: 'Sell Call', outlook: 'Bearish/Neutral (Expect fall/flat)', maxProfit: 'Premium Received', maxLoss: '**Unlimited**' },
    { strategy: 'Short Put (Naked)', action: 'Sell Put', outlook: 'Bullish/Neutral (Expect rise/flat)', maxProfit: 'Premium Received', maxLoss: 'Strike Price minus Premium Received' },
    { strategy: 'Long Straddle (Bull Straddle)', action: 'Buy Call & Put @ Same Strike', outlook: 'High Volatility (Expect big move)', maxProfit: 'Unlimited', maxLoss: 'Total Premium Paid' },
    { strategy: 'Short Straddle (Bear Straddle)', action: 'Sell Call & Put @ Same Strike', outlook: 'Low Volatility (Expect little/no move)', maxProfit: 'Total Premium Received', maxLoss: '**Unlimited**' },
];

const exoticOptionsNotecard = [
    { option: 'Asian option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Payoff is determined by the **average price** of the underlying assets over a preset period of time.' },
    { option: 'Forward-start option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'The option **only comes into effect at a future date**.' },
    { option: 'Compound option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'An **option on an option**; the holder receives another option as settlement at expiry.' },
    { option: 'Chooser option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'The investor **chooses whether the option will become a call or a put** by a specified choice date.' },
    { option: 'Barrier option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Activation or termination **depends on the underlying assets crossing or reaching a given barrier level** (e.g., Up-and-out, Down-and-in).' },
    { option: 'Binary option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Pays off either **nothing** or a **predetermined amount**.' },
    { option: 'Rainbow option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Payoff depends on the **best or the worst of two or more risky underlying assets**.' },
    { option: 'Swaption', payoff: 'Max Loss: Limited to Premium Paid', feature: 'An option giving the right to enter into an underlying **swap agreement**.' },
    { option: 'Bermuda option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Can be exercised on **pre-set dates**, including the expiration date.' },
    { option: 'Lookback option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'The holder can choose the **most favourable price** of the underlying assets over the duration of the contract.' },
    { option: 'Extendible option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Enables either the buyer or seller to **extend the maturity date**.' },
    { option: 'Shout option', payoff: 'Max Loss: Limited to Premium Paid', feature: 'Holder can **lock in a profit** while still participating in future upside potential.' },
];

const basicOptionStrategies = [
    {
        category: 'Bullish Strategies',
        strategies: [
            { name: '1. Long Calls', action: 'Buy a call option', outlook: 'Bullish (Expect stock to move higher)', reason: 'Attractive due to the combination of **leverage**, **limited downside**, and **unlimited upside** potential.' },
            { name: '2. Covered Calls', action: 'Write (sell) call options on stock **already owned**.', outlook: 'Bullish/Conservative', reason: 'Used by investors who are bullish for the long term but feel the upside is not promising in the near term, generating **additional income**.' },
            { name: '3. Protective Puts', action: 'Buy a put on stock that is **already owned**.', outlook: 'Bullish (But risk-averse)', reason: 'Benefits investors who are mainly bullish about the stock but nevertheless want **downside protection**.' },
            { name: '4. Selling Naked Puts', action: 'Sell a put option **without holding** an offsetting position.', outlook: 'Bullish (Willing to buy stock lower)', reason: 'Used by investors who **wish to own a stock at a discount** relative to its current price.' }
        ]
    },
    {
        category: 'Bearish Strategies',
        strategies: [
            { name: '1. Long Puts', action: 'Buy a put option.', outlook: 'Bearish (Expect stock to move lower)', reason: 'A safer strategy compared to short selling a stock naked, offering **limited downside** and potential for profit from a falling market.' },
            { name: '2. Naked Calls', action: 'Sell a call option **without owning** the underlying stock.', outlook: 'Bearish/Highly Risky (Expect stock to fall/flat)', reason: 'One of the riskiest strategies of all; downside is unlimited, the upside is limited to the premium received.' }
        ]
    }
];

const derivativesSummary = [
    { type: 'Futures and Forwards', explanation: 'Contracts giving the **obligation** to buy (a "call" contract) or sell (a "put" contract) an underlying asset at a specified price on a specified future date.', feature: '**Obligation** for both the buyer and the seller.' },
    { type: 'Options and Warrants', explanation: 'Contracts giving the **right**, but not the obligation, to buy (a "call" contract) or sell (a "put" contract) an underlying security at a specified price (strike price) on or before a specified date.', feature: '**Right, but not the obligation**, for the holder/buyer.' },
    { type: 'Swaps', explanation: 'An agreement where two parties agree to **exchange cash flows** at future dates based on a notional principal amount. Nothing is bought or sold.', feature: '**Mutual Obligation** to exchange cash flows.' },
    { type: 'Contract for Differences (CFD)', explanation: 'A contract between an investor and a provider (broker) allowing the investor to **speculate on the price movements** of an underlying security, typically on margin.', feature: '**No expiry dates**; renewed daily as long as margin is sufficient.' }
];

const assetRiskAssociation = [
    { source: 'Equity (Shares) Price Movement', risk: 'Market Risk (General)', impact: 'The inherent volatility from fluctuations in the stock market prices (e.g., a stock index falls).' },
    { source: 'Individual Company Stock/Bond', risk: 'Issuer-Specific Risk', impact: 'Risk factors that affect only that particular company, such as a credit rating downgrade or a major management scandal.' },
    { source: 'Bonds / Fixed Income', risk: 'Credit Risk (Default)', impact: 'The risk that the issuer of the bond (the guarantor of the principal) fails to meet its payment obligations (i.e., defaults).' },
    { source: 'Foreign Currency', risk: 'Foreign Exchange (FX) Risk', impact: 'The loss on principal when converting a payment denominated in a foreign currency back into the local currency.' },
    { source: 'Interest Rates', risk: 'General Market Risk', impact: 'The fluctuation caused by broad economic conditions, such as rising interest rates or inflation.' },
    { source: 'Fixed Payout Obligation', risk: 'Counterparty Risk', impact: 'The risk that the specific party you contracted with (the swap counterparty, the bond issuer) becomes unable to make the payment due.' },
    { source: 'Leveraged Instruments (e.g., Futures, CFDs)', risk: 'Structural Risk', impact: 'Risks inherent in the product\'s design, such as Gearing (Leverage), which magnifies both gains and losses.' },
];

const derivativeLossProfiles = [
    { instrument: 'Option/Warrant', party: 'Buyer / Holder', position: 'Long Call or Long Put', maxLoss: 'Limited to Cost of Premium', detail: 'The investor loses the entire premium paid to the option, but no more.' },
    { instrument: 'Option/Warrant', party: 'Seller / Writer', position: 'Short Call (Naked)', maxLoss: 'Unlimited', detail: 'Exposed to downside risk when the stock price goes up; downside is unlimited.' },
    { instrument: 'Option/Warrant', party: 'Seller / Writer', position: 'Short Put', maxLoss: 'Limited (Strike Price minus Premium)', detail: "Loss is limited to the underlying asset's price falling to zero." },
    { instrument: 'Futures Contract', party: 'Buyer (Long) or Seller (Short)', position: 'Long or Short', maxLoss: 'Unlimited', detail: 'The downside is unlimited, neither is your upside. The contracts are leveraged, and losses can be huge.' },
    { instrument: 'Contract for Differences (CFD)', party: 'Investor', position: 'Long or Short', maxLoss: 'Greater than Initial Margin', detail: 'CFD is leveraged, and the loss can be greater than the original margin amount.' }
];

const riskProtectionStrategies = [
    { strategy: 'Protective Put', instruments: '**Long Stock + Long Put**', goal: 'Protect the value of a stock already owned from falling prices.', mechanism: '**Caps the maximum loss** on the combined position to the net cost of the premium paid. Provides unlimited upside participation.' },
    { strategy: 'Covered Call', instruments: '**Long Stock + Short Call**', goal: 'Generate income and provide **partial downside protection** from the premium received.', mechanism: 'The **premium received** lowers the break-even price and offsets small market losses. Forgoes unlimited upside potential.' },
    { strategy: 'Short Hedging with Futures', instruments: '**Owns Portfolio + Sells Futures**', goal: 'Protect an existing portfolio of stocks from a market decline.', mechanism: 'Gains on the short futures position **offset losses** on the portfolio holdings. Eliminates the possibility of a gain from a price increase.' },
    { strategy: 'Products Designed to Protect Capital', instruments: '**Fixed Income Instrument + Call Option**', goal: 'Preserve all or a majority of the principal component at maturity.', mechanism: 'The **fixed income instrument** is structured to provide the return of principal. Downside protection is counterbalanced by possible loss of some upside potential.' },
    { strategy: 'Credit Default Swap (CDS)', instruments: '**Swap Agreement**', goal: 'Transfers the **credit risk** of a loan, bond, or note to another party.', mechanism: 'The protection seller pays the buyer the par value of the loan if a defined "credit event" (like default) occurs.' }
];

const swapComparisons = [
    { type: 'Interest Rate Swap', exchange: 'Interest payments on a loan (typically fixed-rate for floating-rate).', goal: "To exploit a party's **comparative advantage** in borrowing/lending markets.", netting: 'Cash flows on the same date **can be and are netted** (same currency).' },
    { type: 'Cross-Currency Swap', exchange: '**Both the principal and interest payments** (in different currencies).', goal: 'To manage **Foreign Exchange (FX) risk** for companies with loans in one currency and revenue in another.', netting: '**No netting**; both principal and interest payments are exchanged (different currencies).' },
    { type: 'Credit Default Swap (CDS)', exchange: '**Fees** (premium) in exchange for a **contingent payment** upon a credit event.', goal: 'To **transfer the credit risk** (default risk) of a credit instrument (bond, note, or loan) to another party.', netting: 'Does not involve netting of periodic interest cash flows, only fee payments and a contingent lump-sum payment upon default.' },
];

const betaConcept = {
    title: 'Beta (β) and Hedge Ratio Calculation',
    description: 'Beta (β) measures the sensitivity of a portfolio\'s price movement to the market\'s price movement. It tells you how volatile an investment is compared to the overall market.',
    betaTable: [
        { beta: 'β > 1', interpretation: 'The asset is **more volatile** than the market.', impact: 'If the market goes up 1%, the asset is expected to go up >1%.' },
        { beta: 'β = 1', interpretation: 'The asset\'s volatility is **the same** as the market.', impact: 'If the market moves 1%, the asset is expected to move 1%.' },
        { beta: '0 < β < 1', interpretation: 'The asset is **less volatile** than the market.', impact: 'If the market goes up 1%, the asset is expected to go up <1%.' },
        { beta: 'β < 0', interpretation: 'The asset moves **opposite** to the market.', impact: 'If the market goes up 1%, the asset is expected to fall.' }
    ],
    hedgeRatio: {
        title: 'Hedge Ratio Calculation (Short Hedging)',
        formula: 'Hedge Ratio = (Value of Portfolio / Price Coverage per Contract) × Portfolio Beta',
        example: {
            question: 'Jimmy, a fund manager, manages a $10,000,000 portfolio with a beta of 1.07. He wants to hedge against a market decline using STI Futures priced at 3000 points, with a $10 multiplier. What should he do?',
            steps: [
                '**Determine Position:** To hedge against a decline, **Sell** futures.',
                '**Calculate Price Coverage per Contract:** 3,000 points × $10/point = $30,000',
                '**Calculate Hedge Ratio:** ($10,000,000 / $30,000) × 1.07 = 333.333 × 1.07 = 356.666',
                '**Round and Conclude:** Round up to the nearest whole number. Jimmy must **Sell 357 STI Futures Contracts**.'
            ]
        }
    }
};


const structuredIlpComparison = [
    { feature: 'Fund Selection', standard: '**YES, Policy Owner Chooses.** The owner selects from a list of multiple available Unit Trusts.', structured: '**NO, Limited or NO Choice.** The owner chooses the ILP itself, which contains a single, fixed investment sub-fund.', rationale: 'The **Structure** (ZCB + Option) is highly complex and designed to achieve one specific payoff, so it cannot be diluted across external funds.' },
    { feature: 'Investment Risk', standard: 'Market risk of the chosen Unit Trusts.', structured: '**Counterparty Risk** and **Liquidity Risk** of the embedded derivatives.', rationale: 'The focus shifts from general **Market Risk** to specific **Structural Risk**.' },
    { feature: 'Complexity', standard: 'Low to Medium.', structured: '**High.** Requires specialized knowledge (M9A).', rationale: 'The high complexity dictates the strict suitability rules for these products.' },
];

const counterpartyRiskConcept = {
  title: 'Counterparty Risk: The Zero-Risk Scenario',
  description: 'Understanding how and when counterparty risk can be completely eliminated for derivatives.',
  definition: 'Counterparty Risk (CR) is the risk that the party on the other side of a transaction will default before the contract is settled. This risk is a primary structural concern in all structured products that use derivatives (options, swaps, forwards).',
  zeroRiskMechanism: 'CR is reduced to zero ONLY when a central entity guarantees the trade. For exchange-traded products like Futures, this role is performed by a Central Clearing House (CCH), which becomes the buyer to every seller and the seller to every buyer. Since the CCH is backed by strict collateral rules (margins), the risk of its default is considered negligible or zero.',
  comparison: [
    { type: 'Futures (Exchange-Traded)', cr: 'Zero (Guaranteed by Clearing House)' },
    { type: 'Forwards, Swaps, OTC Options', cr: 'High (Bilateral agreement, requires collateral to mitigate)' },
  ],
  examTrap: 'For Over-The-Counter (OTC) products, collateral only **reduces** CR but **does not eliminate** it, and introduces its own Collateral Risk. Only trading through a central exchange reduces CR to zero.'
};

const regulatoryInstruments = [
    { instrument: 'Insurance Act 1966', purpose: 'Governs Insurers and ILPs', impact: 'Provides the legal framework for all life insurance products, including ILPs. Crucially, it grants **policy owners priority claims** over general creditors (quasi trust status) in case of insurer liquidation.' },
    { instrument: 'Financial Advisers Act 2001 (FAA)', purpose: 'Governs the Sale and Advisory Process', impact: 'Ensures that financial advisers meet **suitability requirements** (Know Your Client/Product) and follow MAS Guidelines on Fair Dealing when recommending ILPs and structured products.' },
    { instrument: 'Code on Collective Investment Schemes (CIS Code)', purpose: 'Governs Investment Fund Management', impact: 'Fosters retail investor confidence by setting strict investment guidelines on issues like **liquidity, concentration, and counterparty risk limits** for Unit Trusts. It also applies to ILP funds via Notice No: MAS 307.' },
    { instrument: 'Notice No: MAS 307 (ILP Notice)', purpose: 'Applies CIS Rules to ILPs', impact: 'A specialized notice that ensures ILP sub-funds (which are not trusts) comply with the same **investment guidelines** as regular CIS funds to maintain regulatory consistency.' },
    { instrument: 'Collateral', purpose: 'Mitigates Counterparty Risk (OTC)', impact: 'Physical assets (cash, securities) deposited by a counterparty to cover potential losses if they default on their obligation in a private (OTC) transaction.' }
];

const ilpGovernanceRisks = [
  { category: '1. Liquidity Risk', definition: 'The risk that assets cannot be sold quickly enough at their fair value to meet policyholder redemptions.', mandate: '**Assets must be liquid** and subject to **reliable, verifiable valuation on a daily basis**. Funds are **prohibited from investing in hedge funds** (due to their illiquid nature).' },
  { category: '2. Concentration Risk', definition: 'The risk of excessive loss due to a large exposure to a single security, issuer, or market segment.', mandate: '**Capped at a certain percentage** of the fund’s Net Asset Value (NAV). This enforces diversification.' },
  { category: '3. Credit Risk on Securities Lending', definition: 'The risk that the borrower in a securities lending agreement defaults, leading to loss of the loaned security.', mandate: '**Borrower must meet a minimum credit rating.** Collateral (usually cash/liquid bonds) **must be greater than 100%** of the loaned securities\' value.' },
  { category: '4. Counterparty Risk on OTC Transactions', definition: 'The risk that the derivative counterparty (e.g., the bank providing the options/swaps) defaults.', mandate: '**Capped at a certain percentage** of the fund’s NAV. Derivatives used must be able to be **sold, liquidated, or closed by an offsetting transaction at any time at their fair value**.' },
  { category: '5. Financial Derivatives Risk', definition: 'The risk that the complex derivatives used cannot be fairly priced or easily exited.', mandate: 'Derivatives must be **liquid** and subject to **reliable and verifiable valuation on a daily basis**.' },
];

const disclosureMandates = {
    title: "ILP Disclosure Mandates (MAS Requirements)",
    description: "The two phases of disclosure: Point-of-Sale (before signing) and After-Sales (ongoing reporting).",
    pos: [
        { type: "Product Summary / PHS", purpose: "A concise, standardized summary of the product's objective, key features, and primary risks (Credit, Liquidity, Counterparty).", focus: "Provides a simplified, comparative tool for the client." },
        { type: "Benefit Illustration", purpose: "Projection of the potential policy cash values based on two different assumed investment rates (e.g., 4% and 8% returns).", focus: "Sets realistic expectations for long-term costs and non-guaranteed growth." },
        { type: "Policy Document", purpose: "The complete legal contract detailing all terms, conditions, and exclusions, including the legal obligations of the policy owner.", focus: "Defines the legal relationship and cancellation terms." },
        { type: "Fees and Charges", purpose: "Full itemization of all payable charges: Mortality, Surrender, Fund Management, Product Charges, and Dealing Fees.", focus: "Ensures full transparency regarding the high cost structure of the ILP." },
        { type: "Subscription, Redemption, Switching", purpose: "Details the pricing rules (Bid/Offer), procedures, and fees associated with moving money in, out, and between sub-funds.", focus: "Clarifies the costs associated with Liquidity and Investment Control." },
        { type: "Conditions for Suspension of Dealings", purpose: "Explains the specific scenarios (e.g., asset illiquidity, extreme market volatility) under which the insurer may temporarily stop valuing or trading units.", focus: "Discloses the risk of being unable to redeem during a crisis." }
    ],
    afterSales: [
        { type: "Policy Statements", purpose: "Statement on the policy's performance and current value.", focus: "Must be sent at least once a year, within 30 days after each policy anniversary." },
        { type: "Semi-Annual Fund Report", purpose: "Report on the fund's investment performance for the first half of the financial year.", focus: "Sent within 2 months of the financial half-year end." },
        { type: "Annual Audit Report / Fund Reports", purpose: "Reports audited financials, fund performance, and compliance status for the full year.", focus: "Sent within 3 months of the financial year-end." }
    ]
};


const res5Reminders = [
    { topic: 'FAR', requirement: 'Registering personal interest in a listed specified product', timeframe: 'Within 7 days', context: 'MAS regulation to manage conflicts of interest.' },
    { topic: 'FAA-N17 (Suspicious Incidents)', requirement: 'Reporting a suspicious incident', timeframe: 'Within 5 working days', context: 'Requirement for FAs to report incidents to MAS.' },
    { topic: 'CPD Hours (New FAR)', requirement: 'Minimum Supplementary CPD hours', timeframe: '24 hours', context: 'First-year training requirement for a new life insurance representative.' },
    { topic: 'CPD Hours (Experienced FAR)', requirement: 'Standard Minimum Annual CPD hours', timeframe: '15 hours', context: 'Total minimum annual training after the first year.' },
    { topic: 'AML/CFT Record Retention', requirement: 'Minimum period to retain CDD records after termination', timeframe: '5 years', context: 'Statutory minimum under MAS AML/CFT Notice (e.g., FAA-N06).' },
    { topic: 'Free-Look Period', requirement: 'Client\'s right to cancel an insurance policy', timeframe: '14 days', context: 'Statutory cooling-off period after policy delivery.' },
    { topic: 'Incontestability Clause', requirement: 'Time period policy remains open to contest', timeframe: 'Typically 2 years', context: 'Common contractual term from issue or reinstatement date.' },
    { topic: 'Suicide Clause', requirement: 'Time period during which death by suicide voids the policy', timeframe: '1 year', context: 'Common contractual term.' },
    { topic: 'Policy Lapsation', requirement: 'Grace period for paying overdue premium', timeframe: '30 or 31 days', context: 'Standard contractual period to keep policy in force.' },
    { topic: 'Reinstatement', requirement: 'Max period to reinstate a lapsed policy', timeframe: 'Usually 2 or 3 years', context: 'Varies by insurer, but typically 2-3 years from lapse date.' },
];

const res5Hierarchy = [
    { level: '1. Primary Legislation (The Acts)', type: 'Example: Financial Advisers Act (FAA), Insurance Act.', status: 'Statutory Law', compliance: 'Mandatory. The foundational laws passed by Parliament that grant power to MAS.' },
    { level: '2. Secondary Legislation (Regulations)', type: 'Example: Financial Advisers Regulations (FAR).', status: 'Statutory Instruments', compliance: 'Mandatory. Rules created by the Minister or MAS with the full force of law.' },
    { level: '3A. Tertiary (Notices)', type: 'Example: FAA-N20 (Balanced Scorecard), FAA-N17 (Suspicious Incidents).', status: 'Mandatory Requirements', compliance: 'Mandatory. Direct instructions from MAS. Failure to comply is a breach of the Act.' },
    { level: '3B. Tertiary (Guidelines & Circulars)', type: 'Example: Circulars on disclosure standards, risk management guides.', status: 'Best Practice/Advisory', compliance: 'Expected. Not legally binding, but MAS may cite non-adherence as evidence of a breach of a higher-level statutory duty.' }
];

const res5RoteLearning = [
  { topic: 'Conflict of Interest', requirement: 'Timeframe for a rep to register personal shareholding interest in a listed specified product.', figure: 'Within 7 days', context: 'Core FA Code of Conduct rule for managing conflicts of interest.' },
  { topic: 'AML/CFT Reporting', requirement: 'Timeframe to report a suspicious incident or fraud to the relevant authority (MAS) under MAS Notice FAA-N17.', figure: 'Within 5 working days', context: 'Regulatory timeline for reporting serious incidents.' },
  { topic: 'AML/CFT Forms', requirement: 'Form required to be lodged for reporting suspicious activities and fraud.', figure: 'Form F1', context: "MAS Notice FAA-N17's prescribed form for incident reporting." },
  { topic: 'Record Retention', requirement: 'Minimum period to retain CDD records after termination of a business relationship.', figure: '5 years', context: 'Statutory minimum under MAS AML/CFT Notice (FAA-N06).' },
  { topic: 'CPD Hours (New)', requirement: 'Minimum Supplementary CPD hours for a new life insurance representative.', figure: '24 hours', context: 'Specific requirement for new entrants under MAS Notice FAA-N13/related guidelines.' },
  { topic: 'CPD Hours (Experienced)', requirement: 'Standard Minimum Annual CPD hours for an experienced FAR.', figure: '15 hours', context: 'Standard requirement (after the initial period).' },
  { topic: 'BSCF Infractions', requirement: 'Total number of categories of infractions (non-sales KPIs) under the Balanced Scorecard Framework (FAA-N20).', figure: '8', context: 'The comprehensive set of audit categories used for assessing compliance.' },
  { topic: 'Market Conduct', requirement: 'Number of market conduct safeguards in FSG-G02.', figure: '12', context: 'MAS Guideline FSG-G02 sets out 12 specific safeguards for marketing activities at retailers and public places.' },
  { topic: 'Supervisor BSCF Grade', requirement: 'SVI Entitlement range for a supervisor to receive an "Average" grade (or "Needs Improvement").', figure: '50% to &lt; 75%', context: 'Specific grading threshold for supervisors under MAS Notice FAA-N20.' },
  { topic: 'BSCF Infractions (Severity)', requirement: 'Infraction that "impinges on the fitness and propriety" of the representative.', figure: 'Category 1', context: 'Definition of the most severe breach of conduct under MAS Notice FAA-N20.' },
  { topic: 'MAS Disclosure', requirement: 'Mandatory review frequency for Direct Purchase Insurance (DPI) documents.', figure: 'Annually', context: 'Requirement for regular review of product documents (Guideline No: ID01/17).' },
  { topic: 'Discretionary Fund AUM', requirement: 'Minimum AUM a manager must already be managing in Singapore when &gt; 10% of a scheme is sub-managed abroad.', figure: 'S$500 million', context: 'CIS Code requirement for retaining local oversight on outsourced management (Q86).' },
  { topic: 'CIS Borrowing Limit', requirement: 'Maximum aggregate borrowing limit for a collective investment scheme (for temporary liquidity purposes).', figure: 'At maximum 10% of NAV', context: 'Strict limit to prevent leveraging for investment purposes (CIS Code, Q79).' },
  { topic: 'Trustee Reporting', requirement: "Deadline for Trustee to notify MAS of a CIS's maturity.", figure: 'Within 2 weeks (14 days)', context: 'CIS Code requirement for timely notification of scheme maturity (Q87).' },
  { topic: 'MAS Claim Advance', requirement: 'Max amount insurer may advance to a proper claimant without probate (under Section 150(2) of Insurance Act 1966).', figure: 'S$150,000', context: 'Prescribed amount under Insurance (General Provisions) Regulations 2004.' },
  { topic: 'FIDReC Jurisdiction', requirement: 'Maximum claim amount for disputes between insureds and insurance companies.', figure: 'S$100,000', context: 'Financial Industry Disputes Resolution Centre claim limit (pre-July 2024 exam version).' },
  { topic: 'Incontestability Clause', requirement: 'Period after which the insurer cannot contest the policy\'s validity (except for fraud/non-payment of premiums).', figure: '2 years', context: 'Standard contract provision.' },
  { topic: 'Suicide Clause', requirement: 'Period during which death by suicide voids the policy (limited premium refund).', figure: '1 year', context: 'Standard contract provision. Applies from issue or reinstatement date.' },
  { topic: 'Free-Look Period', requirement: 'Client\'s time to review and cancel a policy after delivery.', figure: '14 days', context: 'Statutory cooling-off period.' },
  { topic: 'Non-Forfeiture', requirement: 'Minimum period a life policy must be in force to acquire surrender values/non-forfeiture options.', figure: '3 years', context: 'Standard industry practice for policies to build cash value.' },
  { topic: 'Whole Life Maturity', requirement: 'The age at which a traditional Whole Life policy is designed to mature (cash value equals death benefit).', figure: 'Age 100', context: 'Actuarial basis for most traditional whole life contracts.' },
  { topic: 'ILP Management Fee', requirement: 'Typical annual percentage range for the Sub-Fund Management Fee (calculated on AUM).', figure: '0.5% to 2%', context: 'Standard fee charged by the fund manager for portfolio supervision.' },
  { topic: 'Policy Owner Age', requirement: 'Minimum age a person must be to be the policy owner and make a Revocable Nomination.', figure: '18 years old', context: 'Aligns with the age of contractual capacity under the Civil Law Act.' },
  { topic: 'Trustee Age', requirement: 'Minimum age for a person to be named as a Trustee in a Trust Nomination.', figure: '18 years old', context: 'They must be capable of managing the benefit on behalf of minor nominees.' },
  { topic: 'Witness Age', requirement: 'Minimum age for the two witnesses required for making an insurance nomination.', figure: '21 years old', context: 'Ensures the witnesses have full legal capacity.' },
  { topic: 'SFA Market Misconduct', requirement: 'Total number of prohibited Market Misconduct types under the Securities and Futures Act.', figure: '7', context: 'Enumerated list of civil market misconduct offenses (insider trading, false trading, etc.).' },
];

const bscfAuditCategories = [
    { id: 1, category: 'Fact-Finding & Needs Analysis', kpi: 'KPI 1 (Understanding Needs)', focus: 'Completeness and accuracy of client data, risk profile, and financial objectives.' },
    { id: 2, category: 'Product Suitability', kpi: 'KPI 2 (Suitability)', focus: 'The product recommended is appropriate for the client\'s needs, risk profile, and investment time horizon.' },
    { id: 3, category: 'Disclosure & Transparency', kpi: 'KPI 3 (Adequacy of Disclosure)', focus: 'All material facts, risks, costs, and policy features were fully explained and documented (e.g., non-guaranteed benefits).' },
    { id: 4, category: 'Documentation Standards', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'All forms are signed, dated, and complete; the basis of recommendation is clearly recorded.' },
    { id: 5, category: 'Anti-Money Laundering (AML) / KYC', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'Verification of identity, source of funds/wealth, and screening against watchlists.' },
    { id: 6, category: 'Complaint Handling', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'Complaints were properly recorded, investigated, and handled according to firm and regulatory timelines.' },
    { id: 7, category: 'Ethical Breaches / Misconduct', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'General ethical failures, misrepresentation, or unauthorized transactions (these often lead to Category 1 infractions).' },
    { id: 8, category: 'General Regulatory Compliance', kpi: 'KPI 4 (Professionalism/Conduct)', focus: 'Compliance with other technical statutory requirements (e.g., proper representative licensing status).' },
];

const bscfInfractionCategories = [
    { category: 'Category 1 (Cat 1)', severity: 'Most Severe Breaches. Conduct that has a material adverse impact on the client\'s interests OR impinges on the fitness and propriety (integrity) of the representative.', consequence: 'Automatic Grade \'E\' (Lowest Score). Results in maximum financial penalty (near 0% SVI entitlement) and mandatory severe remediation.', examples: 'Churning (unsuitable switching), falsification of client signatures, misrepresentation (e.g., calling an ILP a guaranteed savings plan).' },
    { category: 'Category 2 (Cat 2)', severity: 'Less Severe Breaches. Failures that do not fall under Category 1 (i.e., technical or less material breaches that do not question the representative\'s basic honesty).', consequence: 'Graded based on volume. The final BSC Grade (e.g., B, C, or D) depends on the number or percentage of cases found with Category 2 infractions.', examples: 'Minor omission of product feature disclosure, incomplete documentation (e.g., missing a date), failure to fully record basis of recommendation (but recommendation was suitable).' },
];

const redemptionDeadlines = [
    { type: 'Complex/Funds-of-Funds', deadline: 'T + 7 business days', rationale: "Applies when an ILP sub-fund invests in another scheme, requiring extra time for the underlying transaction to settle. This is the maximum standard period for most complex funds." },
    { type: 'Bond and Money Market', deadline: 'T + 4 business days', rationale: 'Standard period for highly liquid, low-risk funds, as they settle quickly.' },
    { type: 'All Other ILP Sub-Funds', deadline: 'Within 6 business days', rationale: "A default or general period for sub-funds that don't fit the T+4 or T+7 categories." },
    { type: 'Property Funds', deadline: 'Up to 12 months', rationale: 'Property is illiquid. Managers can defer redemptions for much longer because physical assets cannot be liquidated quickly.' },
];

const standardOfConduct = [
    { duty: 'Duty of Care & Skill', term: 'Reasonable Care and Judgment', requirement: 'FAs must exercise the care, skill, and diligence that a prudent person would exercise when providing advice.', guideline: 'FAA-G04' },
    { duty: 'Duty of Impartiality', term: 'Objectivity', requirement: "FAs must act without bias or conflict of interest, ensuring recommendations are fair and based solely on the client's needs.", guideline: 'FAA-G04' },
    { duty: 'Highest Duty', term: 'Utmost Good Faith (Uberrima Fides)', requirement: 'All parties (insurer and client) must disclose all material facts honestly.', guideline: 'Insurance Act' },
    { duty: 'Core Client Focus', term: "Act in the Client's Best Interest", requirement: "The adviser's actions and recommendations must prioritize the client's financial well-being.", guideline: 'Financial Advisers Act (FAA)' },
    { duty: 'Risk Mitigation', term: 'Know Your Client (KYC)', requirement: "A comprehensive understanding of the client's financial situation, risk appetite, knowledge, and investment objectives.", guideline: 'FAA-N06 (AML/CFT)' },
    { duty: 'Process Integrity', term: 'Suitability', requirement: 'The recommendation must be appropriate for the client, based on the information gathered during KYC/Fact-Finding.', guideline: 'FAA-N16' },
];

const fairDealingOutcomes = [
  { outcome: 'Outcome 1', focus: 'Culture', definition: 'Clients are dealing with financial institutions where fair dealing is their core culture.' },
  { outcome: 'Outcome 2', focus: 'Products & Services', definition: 'Financial institutions offer products and services that are suitable for their target segments.' },
  { outcome: 'Outcome 3', focus: 'Competency', definition: 'Financial institutions have competent representatives to provide appropriate recommendations.' },
  { outcome: 'Outcome 4', focus: 'Disclosure', definition: 'Customers receive clear, relevant, and timely information to make informed financial decisions.' },
  { outcome: 'Outcome 5', focus: 'Complaints', definition: 'Financial institutions handle customer complaints in an independent, effective, and prompt manner.' },
];

const churningSwitching = [
    { term: 'Switching', definition: 'The act of replacing an existing product with a new one.', status: 'Legal, but Highly Regulated', focus: 'Only acceptable if it demonstrably puts the client in a better position (e.g., lower cost, better benefits).' },
    { term: 'Churning', definition: 'Unethical switching where the primary motivation is to generate new commission at the client\'s expense.', status: 'Illegal/Unethical (Category 1 Infraction)', focus: 'A severe breach of the FAA and Code of Conduct, often causing financial detriment to the client.' }
];

const indemnityVsBenefit = [
    { feature: 'Legal Principle', indemnity: 'Indemnity (You cannot profit from a loss).', benefit: 'Contingency (Payment is contingent on a defined event).' },
    { feature: 'Purpose of Payout', indemnity: 'To restore the policyholder to the financial position they were in immediately before the loss occurred.', benefit: 'To pay a fixed, agreed-upon sum (the sum assured) upon the happening of a specific event.' },
    { feature: 'Claim Payout Rule', indemnity: 'Proportionality applies. If the loss is covered by multiple policies, the total claim is split proportionally among all insurers, so the total payout does not exceed the loss.', benefit: 'No Proportionality. Each policy pays its full sum assured, regardless of other policies or the exact financial loss incurred.' },
    { feature: 'Proof Required', indemnity: 'Proof of the actual financial loss (e.g., repair bills, medical invoices).', benefit: 'Proof of the occurrence of the event (e.g., death certificate, doctor\'s diagnosis of a covered illness).' },
    { feature: 'MAS Policy Status', indemnity: 'Often classified as General Insurance or Indemnity Health Insurance (like Integrated Shield Plans).', benefit: 'Classified as Life Insurance or Benefit Health Insurance.' },
];

const bscfGrading = [
    { range: '75% and above', grade: 'Satisfactory', mockTerm: 'Good, Excellent', meaning: 'Standard Compliance. The supervisor has met the required standards of oversight. They receive their full (or near-full) specified variable income.' },
    { range: '50% to &lt; 75%', grade: 'Needs Improvement', mockTerm: 'Average', meaning: 'Warning/Remediation Required. The supervisor\'s oversight is deficient. They receive a reduced specified variable income and must undergo mandatory review and take remedial action on their team.' },
    { range: 'Less than 50%', grade: 'Unsatisfactory', mockTerm: 'Acceptable, Poor', meaning: 'Severe Breach. The supervisor has consistently failed to oversee their team\'s compliance. They receive the lowest possible variable income and face stringent remediation, potentially including demotion or removal from a supervisory role.' }
];

const fitAndProperTimeframes = [
    { criterion: 'Financial Soundness', requirement: 'Declaration regarding bankruptcy, ability to meet financial obligations, and financial mismanagement.', timeframe: 'Within the past 10 years', rationale: 'Measures sustained financial stability and integrity.' },
    { criterion: 'Criminal/Civil Proceedings', requirement: 'Declaration regarding involvement in civil proceedings (e.g., fraud, dishonesty) and criminal convictions.', timeframe: 'Within the past 5 years', rationale: 'Assesses recent history of dishonesty or non-compliance.' },
    { criterion: 'Regulatory Action', requirement: 'Declaration of disciplinary actions, withdrawal of licenses, or adverse findings by other financial regulators.', timeframe: 'Within the past 5 years', rationale: 'Assesses recent history of regulatory non-compliance.' },
    { criterion: 'Previous Employment History', requirement: 'Declaration of employment history, focusing on periods of unemployment or termination due to misconduct.', timeframe: 'Within the past 5 years', rationale: 'Tracks the continuous professional career path.' },
    { criterion: 'ACMF Corporate Track Record', requirement: 'Minimum proven track record for a foreign entity (ABC) seeking approval under the ASEAN Professional Mobility Framework.', timeframe: '5 years', rationale: 'Ensures the entity has a stable operational history before being granted cross-border privileges.' },
    { criterion: 'Competence (Managerial)', requirement: 'Minimum relevant managerial experience for a CEO, Director, or high-level Fund Manager.', timeframe: '3 years', rationale: 'Ensures adequate, current expertise to manage the business or investment strategy.' },
];

const acmfCriteria = [
    { focus: 'Foreign Firm (ACMF Participant)', criteria: 'Financial Soundness', rationale: 'The foreign firm must demonstrate it is financially sound and has conducted business in an efficient, honest, and fair manner.', timeframe: '5 years (Corporate Track Record)' },
    { focus: 'Foreign Firm (Regulatory Status)', criteria: 'Licensed Status', rationale: 'The firm must be licensed or otherwise authorised to conduct relevant financial advisory services in a participating ASEAN country and be subject to supervision.', timeframe: 'N/A' },
    { focus: 'Recognised Representative (Age)', criteria: 'Minimum Age', rationale: 'The individual who is a Recognised Representative (RR) must meet the fundamental age requirement.', timeframe: 'At least 21 years old' },
    { focus: 'Recognised Representative (Fit & Proper)', criteria: 'Fit & Proper Criteria', rationale: 'The individual RR must satisfy the Fit and Proper criteria set out under MAS guidelines (FSG-G01), covering integrity, competence, and financial soundness.', timeframe: '5 &amp; 10 years (Declaration Look-back)' },
    { focus: 'Permitted Activity Scope', criteria: 'Limited Advice Scope', rationale: 'The RR is restricted. They are permitted to: 1. Issue research analysis/reports 2. Give general advice to investors. PROHIBITED from giving personalized advice.', timeframe: 'No personalized advice' },
    { focus: 'Singapore Entity (Oversight)', criteria: 'Local Supervision', rationale: 'The Singapore Entity (licensed or exempt FA) that partners with the foreign firm must ensure the RR is attached to them and a full supervision.', timeframe: 'N/A' },
    { focus: 'Retail Client Requirement', criteria: 'Accompanying Employee', rationale: 'If the RR is meeting any retail client (i.e., not an Accredited or Expert Investor), the Singapore Entity must ensure the RR is accompanied at all times by an authorized employee or representative of the Singapore Entity.', timeframe: '"At all times" with retail clients' },
];

const marketConductSafeguards = [
    { id: 1, focus: 'Post-Sale Assurance', requirement: 'Conduct call-backs or surveys to all customers prospected at public places/retailers, before or during the free-look/cooling-off period, to ensure comprehension.', relevance: 'Mitigation for high-pressure sales/impulse purchases.' },
    { id: 2, focus: 'Oversight', requirement: 'Conduct regular mystery shopping and site visits to monitor representatives\' marketing, sales, and advisory practices.', relevance: 'Auditing the field marketing teams.' },
    { id: 3, focus: 'Marketing Material', requirement: 'Ensure marketing materials are clear, fair, and not misleading, and that they comply with all advertising regulations.', relevance: 'Ensuring honesty and clarity in collateral.' },
    { id: 4, focus: 'Location Management', requirement: 'Ensure the physical environment (e.g., booth size, lighting, noise) is adequate and conducive for conducting a proper sales and advisory session.', relevance: 'Controlling the physical sales environment.' },
    { id: 5, focus: 'Separation of Roles', requirement: 'Clearly differentiate the roles of the FI and any collaborating retailer (e.g., co-branded events) to avoid customer confusion.', relevance: 'Clarity on whose product is being sold.' },
    { id: 6, focus: 'Disclosure of Identity', requirement: 'Ensure representatives clearly disclose upfront their identities and the FI they represent (and the relationship with any third-party products).', relevance: 'Honesty and transparency from first contact.' },
    { id: 7, focus: 'Prospecting Boundaries', requirement: 'Representatives should only prospect in the immediate vicinity of the sales booth and must not be unreasonably persistent (anti-harassment).', relevance: 'Preventing aggressive or harassing sales tactics.' },
    { id: 8, focus: 'Handling of Cash/Cheques', requirement: 'Have adequate controls in place to secure any payments (cash or cheques) collected from customers at the sales location.', relevance: 'Preventing fraud and mishandling of customer assets.' },
    { id: 9, focus: 'Complaint Management', requirement: 'Ensure proper channels are available for customers to submit market conduct complaints, and handle them effectively and promptly.', relevance: 'Post-sale feedback loop.' },
    { id: 10, focus: 'Training and Competency', requirement: 'Ensure that all representatives engaging in marketing and distribution are adequately trained on the FSG-G02 guidelines and internal standards.', relevance: 'Ensuring the sales force is knowledgeable and compliant.' },
    { id: 11, focus: 'Gifts and Enticements', requirement: 'Ensure that any gift offered to customers does not influence the decision to purchase a product (gifts should not be prominently displayed or actively promoted).', relevance: 'Preventing sales from being driven by enticement/bribery rather than need.' },
    { id: 12, focus: 'Payment Security', requirement: 'Ensure that marketing and distribution arrangements, including payment and data handling, do not compromise the security or confidentiality of customer information.', relevance: 'Protecting customer data integrity during the sales process.' },
];

const marketMisconductTypes = [
    { id: 1, type: 'Insider Trading', description: 'Trading based on non-public, price-sensitive information.' },
    { id: 2, type: 'False Trading', description: 'Creating a misleading appearance of active trading (e.g., wash sales).' },
    { id: 3, type: 'Market Rigging', description: 'Artificially controlling or manipulating the price of securities.' },
    { id: 4, type: 'Market Manipulation', description: 'Artificially raising or lowering the price of securities through deceptive means.' },
    { id: 5, type: 'Deceptive Conduct', description: 'Engaging in conduct, in relation to any financial product, that is likely to deceive or mislead.' },
    { id: 6, type: 'Dissemination of False or Misleading Information', description: 'Circulating false information about a security that may affect its price.' },
    { id: 7, type: 'Fraudulently Inducing Trading', description: 'Making dishonest statements, promises, or forecasts to encourage trading.' },
];

const cisConcepts = {
    title: 'Collective Investment Schemes (CIS) &amp; ILP Sub-Funds',
    description: 'Rules governing Unit Trusts, ILP sub-funds, and their management under the MAS Code on CIS.',
    definition: 'A CIS pools money from multiple investors to invest in a portfolio of assets. Unit Trusts and ILP sub-funds are common examples. They are regulated to ensure investor protection.',
    sections: [
        {
            title: 'ILP Sub-Fund Investment Restrictions (Retail)',
            points: [
                '**Prohibited Investments:** Retail ILP sub-funds are strictly prohibited from investing in Hedge Funds or Funds of Hedge Funds. This is due to liquidity concerns and the difficulty of daily valuation required by MAS.',
                '**Derivatives:** Use of derivatives is generally limited to hedging purposes. Any derivatives used must be liquid and able to be closed out at fair value at any time.',
            ],
        },
        {
            title: 'Performance Fee Calculation: HWM vs. Other Methods',
            points: [
                '**High Water Mark (HWM):** The HWM is the highest Net Asset Value (NAV) per unit the fund has ever achieved. This is the **standard regulatory requirement** for calculating performance fees. A fee can **only** be charged if the current NAV exceeds the HWM, preventing managers from earning fees for recovering prior losses.',
                '**Fulcrum Fee:** A fee that adjusts symmetrically (up or down) based on the fund\'s performance relative to a pre-defined benchmark or index. Not the standard for CIS.',
                '**Hurdle Rate:** A minimum rate of return (e.g., 5%) that a fund must achieve before any performance fee can be charged. Often used in conjunction with HWM.',
                '**Exam Note:** If a question asks for the basis of a performance fee calculation for a CIS, the answer is the **"High water mark arrangement"**.',
            ],
        },
        {
            title: 'Risk Management: Global Exposure Calculation (NAV &amp; VaR)',
            points: [
                '**Commitment Approach (Default):** This simpler method converts all derivative positions into an equivalent position in the underlying asset. It imposes a hard leverage limit of **100% of the scheme\'s Net Asset Value (NAV)**, meaning the fund\'s total exposure cannot exceed its NAV.',
                '**Value-at-Risk (VaR) Approach (Advanced):** This sophisticated method uses advanced statistical models to estimate the potential loss to the fund at a given probability over a specific time. Funds using complex derivative strategies **must** use the VaR approach.',
                '**Back-Testing &amp; Color Zones:** To ensure VaR models are accurate, managers must perform back-testing. When actual losses exceed the VaR estimate, it\'s an "exception". The number of exceptions over 250 days determines the zone: &lt;ul&gt;&lt;li class="ml-4"&gt;&lt;span role="img" aria-label="Green circle"&gt;🟢&lt;/span&gt; **Green Zone (0-4 exceptions):** Acceptable.&lt;/li&gt;&lt;li class="ml-4"&gt;&lt;span role="img" aria-label="Yellow circle"&gt;🟡&lt;/span&gt; **Yellow Zone (5-9 exceptions):** Warning. Requires explanation.&lt;/li&gt;&lt;li class="ml-4"&gt;&lt;span role="img" aria-label="Red circle"&gt;🔴&lt;/span&gt; **Red Zone (10+ exceptions):** Model failure, leading to penalties.&lt;/li&gt;&lt;/ul&gt;'
            ]
        },
        {
            title: 'Dealing Frequency (Liquidity)',
            points: [
                '**The Rule:** To ensure investor protection and liquidity, the MAS Code on CIS mandates a minimum dealing frequency. For a typical CIS offered to retail investors, the fund must have a policy for dealing **at least once a month**.',
                '**Context:** While most highly liquid funds deal daily, this monthly minimum covers funds with less liquid assets, like certain structured products or unlisted securities.',
                '**Exception (Property):** Funds that invest in highly illiquid assets, such as property, have special provisions allowing for **deferred redemption** for up to **12 months**.'
            ]
        }
    ],
};

const misalignedInterestConcept = {
  title: 'Core Concept: Misaligned Interest',
  description: 'This concept describes the root cause of misconduct, where an adviser\'s commercial gain is prioritized over the client\'s best interests.',
  definition: [
    { term: 'Aligned Interest (The Goal)', definition: "The financial adviser's interests (commissions, sales targets, firm profits) are aligned with the client's interests (getting suitable advice, achieving financial goals)." },
    { term: 'Misaligned Interest (The Failure)', definition: "Occurs when the adviser prioritizes their own, or their firm's, commercial gain over the client's interests. This misalignment is the root cause of misconduct like churning and misrepresentation." },
  ],
  alternatives: [
    { term: 'Confuse customer with jargon', classification: 'Failure of Disclosure &amp; Fair Dealing Outcome 4 (Clear, relevant, and timely information).', rationale: 'This is a failure of communication/competency, not necessarily a personal gain/privacy violation.' },
    { term: 'Deny valid claims of customer', classification: 'Failure of Claims Process &amp; Fair Dealing Outcome 5 (Prompt and effective complaint/claim handling).', rationale: 'This is a failure of administration/claims processing, usually after the sale.' },
    { term: 'Mishandle customer complaints', classification: 'Failure of Complaints Procedure (Covered under BSCF Infraction Category 6).', rationale: 'This is an operational/procedural failure, not the misuse of private information for personal gain.' },
  ],
  rationale: '&lt;b&gt;Violating customer privacy&lt;/b&gt; is a direct manifestation of an adviser prioritizing their own interest (e.g., selling client data or using it for personal gain) over the client’s fundamental right to confidentiality. This is a clear example of misaligned interest.'
};

const lifeInsuranceFormConcept = {
    title: 'Concept: Applicability of the Life Insurance Form',
    description: 'Understanding which insurance products require the full, regulated "Life Insurance Form" and which are exempt.',
    definition: 'The official "Life Insurance Form" (related to the Proposal Form and Product Summary) is mandatory for policies where the core benefit is based on mortality or long-term morbidity risk, requiring comprehensive medical and financial underwriting.',
    sections: [
        {
            title: 'Products COVERED by the Life Insurance Form',
            points: [
                '**Life Insurance (Term, Whole Life, Endowment):** These are the primary products, directly tied to mortality risk and financial planning.',
                '**Health Insurance (Medical, Critical Illness):** These products involve significant medical underwriting and are issued by life insurers.',
                '**Accident Insurance (Riders/Standalone):** When issued by life insurers, these often fall under the same regulatory forms due to their connection with mortality/morbidity risk assessment.'
            ],
        },
        {
            title: 'Products Generally EXCLUDED (Inapplicable)',
            points: [
                '**Personal Insurance / Personal Accident (PA) Policies:** These are often the key exception. PA policies focus solely on accidental injury/death and typically have much simpler underwriting. They are often issued by General Insurers or under non-life forms, making the full "Life Insurance Form" inapplicable.'
            ]
        }
    ],
    rationale: 'The core takeaway is that the "Life Insurance Form" is generally required for products involving &lt;b&gt;medical underwriting&lt;/b&gt; and &lt;b&gt;financial planning&lt;/b&gt; based on mortality and long-term health risk, but often excludes simpler, purely &lt;b&gt;accidental&lt;/b&gt; covers.'
};

const storCkaCarConcept = {
  title: 'STOR, CKA &amp; CAR Explained',
  stor: {
    title: '1. Suspicious Transaction Reporting (STOR)',
    description: 'STOR is a core component of the Anti-Money Laundering and Countering the Financing of Terrorism (AML/CFT) framework.',
    table: [
      { acronym: 'STOR', name: 'Suspicious Transaction Report', purpose: 'This is the statutory obligation under the Corruption, Drug Trafficking and other Serious Crimes (Confiscation of Benefits) Act (CDSA) for financial institutions to report any transaction that they know, suspect, or have reasonable grounds to suspect is related to money laundering or terrorism financing.', figure: 'The report must be lodged using Form F1 and filed within 5 working days of the suspicion being raised.' }
    ]
  },
  ckaCar: {
    title: '2. Investment Knowledge Requirements (CKA vs. CAR)',
    description: 'The acronyms CKA and CAR refer to the two different ways a client can prove they have sufficient investment knowledge to purchase specific, complex investment products without receiving advice.',
    cka: 'CKA stands for Client Knowledge Assessment. This is a mandated test that must be administered by the financial adviser (FA) or firm. If a client wishes to purchase a specific complex investment product (like certain derivatives or structured funds) without receiving advice, they must pass the CKA to demonstrate they understand the product\'s features, risks, and structure. If they fail, they cannot purchase it without receiving advice.',
    car: 'CAR stands for Customer Account Review. This is an alternative method of demonstrating investment knowledge that avoids the CKA test. The client can skip the CKA if they have executed at least 6 transactions involving the same category of investment product in the three years leading up to the transaction.',
    summaryTable: [
        { acronym: 'CKA', type: 'Direct Test of knowledge.', action: 'FA must administer the test and the client must pass.' },
        { acronym: 'CAR', type: 'Indirect Proof via experience.', action: 'FA must review the client\'s account history (6 trades in 3 years) to validate the client\'s expertise.' }
    ]
  }
};

const auditMethodsConcept = {
    title: 'ILP Sub-Fund Audit Methods (SOC Reports)',
    description: 'Understanding the two methods external auditors use to assess the internal controls of ILP sub-funds, as required for governance and compliance.',
    methods: [
        {
            method: 'First Method (Type 1 Report)',
            focus: 'Reviews the &lt;b&gt;design&lt;/b&gt; of internal controls and their suitability &lt;b&gt;at a specific point in time&lt;/b&gt; (a snapshot).',
            purpose: 'Confirms that the described controls, if operated as specified, are suitably designed to achieve their objectives. It is a "point-in-time" assessment and does &lt;b&gt;not&lt;/b&gt; test effectiveness over a period.'
        },
        {
            method: 'Second Method (Type 2 Report)',
            focus: 'Reviews the controls\' design &lt;b&gt;AND&lt;/b&gt; their &lt;b&gt;operating effectiveness&lt;/b&gt; over a &lt;b&gt;specified period&lt;/b&gt; (e.g., one year).',
            purpose: 'This is the comprehensive annual audit standard. It provides assurance that the controls were not only designed well but also operated effectively throughout the entire year.'
        }
    ]
};


export default function ExamPage() {
  const [examState, setExamState] = useState&lt;ExamState | null&gt;(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const params = useParams();
  const examId = params.examId as string;

  const { questionSets, matchingQuestionSets, textbookContent, examName } = getExamData(examId);

  const handleStartExam = (part: 'Part I' | 'Part II' | 'M9A Exam Mastery', questionSet: string) =&gt; {
    if (matchingQuestionSets &amp;&amp; matchingQuestionSets[questionSet] &amp;&amp; part === 'Part II') {
      const shuffledQuestions = shuffleArray(matchingQuestionSets[questionSet]);
      setExamState({
        questions: shuffledQuestions,
        part: part,
        questionSet: questionSet,
        type: 'matching',
      });
    } else {
      const questionsForSet = questionSets[questionSet] || [];
      const questionsForPart = part === 'M9A Exam Mastery' ? questionsForSet : questionsForSet.filter(q =&gt; q.part === part);
      const shuffledQuestions = shuffleArray(questionsForPart);
      setExamState({
        questions: shuffledQuestions,
        part,
        questionSet,
        type: 'quiz'
      });
    }
  };
  
  const handleStartAiQuiz = () =&gt; {
    setExamState({
        type: 'ai-quiz',
        part: 'AI Speed Quiz',
        questionSet: 'Randomized AI',
    });
  };

  const handleGoBack = () =&gt; {
    setExamState(null);
  };

  const renderContent = () =&gt; {
    if (isGenerating) {
        return (
            &lt;div className="flex flex-col items-center justify-center text-center p-8"&gt;
                &lt;Loader2 className="h-12 w-12 animate-spin text-primary mb-4" /&gt;
                &lt;p className="text-lg font-semibold"&gt;Generating your quiz...&lt;/p&gt;
                &lt;p className="text-muted-foreground"&gt;This may take a moment.&lt;/p&gt;
            &lt;/div&gt;
        )
    }

    if (!examState) {
      return (
        &lt;div className="flex flex-col gap-8 items-center"&gt;
             {examId === 'res5' &amp;&amp; (
               &lt;&gt;
                &lt;Card&gt;
                    &lt;CardHeader&gt;
                        &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                            &lt;Library className="mr-3 h-7 w-7 text-primary"/&gt;
                            {cisConcepts.title}
                        &lt;/CardTitle&gt;
                        &lt;CardDescription&gt;{cisConcepts.description}&lt;/CardDescription&gt;
                    &lt;/CardHeader&gt;
                    &lt;CardContent className="space-y-6"&gt;
                        &lt;div&gt;
                            &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;What is a CIS?&lt;/h3&gt;
                            &lt;p className="text-sm text-muted-foreground"&gt;{cisConcepts.definition}&lt;/p&gt;
                        &lt;/div&gt;
                        {cisConcepts.sections.map((section, index) =&gt; (
                            &lt;div key={index}&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;{section.title}&lt;/h3&gt;
                                &lt;ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground"&gt;
                                    {section.points.map((point, pIndex) =&gt; (
                                        &lt;li key={pIndex} dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                    ))}
                                &lt;/ul&gt;
                            &lt;/div&gt;
                        ))}
                    &lt;/CardContent&gt;
                &lt;/Card&gt;
                &lt;Card&gt;
                    &lt;CardHeader&gt;
                         &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                            &lt;FileText className="mr-3 h-7 w-7 text-primary"/&gt;
                            {auditMethodsConcept.title}
                        &lt;/CardTitle&gt;
                        &lt;CardDescription&gt;{auditMethodsConcept.description}&lt;/CardDescription&gt;
                    &lt;/CardHeader&gt;
                    &lt;CardContent&gt;
                        &lt;Table&gt;
                            &lt;TableHeader&gt;
                                &lt;TableRow&gt;
                                    &lt;TableHead className="w-[30%]"&gt;Audit Method&lt;/TableHead&gt;
                                    &lt;TableHead className="w-[35%]"&gt;Focus of Audit&lt;/TableHead&gt;
                                    &lt;TableHead className="w-[35%]"&gt;Purpose &amp; Why It Matters&lt;/TableHead&gt;
                                &lt;/TableRow&gt;
                            &lt;/TableHeader&gt;
                            &lt;TableBody&gt;
                                {auditMethodsConcept.methods.map(item =&gt; (
                                    &lt;TableRow key={item.method}&gt;
                                        &lt;TableCell className="font-bold"&gt;{item.method}&lt;/TableCell&gt;
                                        &lt;TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: item.focus.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                        &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.purpose}&lt;/TableCell&gt;
                                    &lt;/TableRow&gt;
                                ))}
                            &lt;/TableBody&gt;
                        &lt;/Table&gt;
                         &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg"&gt;
                            &lt;h4 className="font-bold text-base flex items-center"&gt;&lt;Star className="mr-2 h-5 w-5 text-yellow-500" /&gt;Key Exam Takeaway&lt;/h4&gt;
                            &lt;p className="text-sm text-muted-foreground mt-2"&gt;
                                If an exam question asks about an &lt;b&gt;annual audit&lt;/b&gt; of &lt;b&gt;internal controls and processes&lt;/b&gt;, the correct answer is always the &lt;b&gt;Second Method&lt;/b&gt; because it is the only one that tests for &lt;b&gt;operating effectiveness over a period&lt;/b&gt;.
                            &lt;/p&gt;
                         &lt;/div&gt;
                    &lt;/CardContent&gt;
                &lt;/Card&gt;
                &lt;Card&gt;
                    &lt;CardHeader&gt;
                        &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                            &lt;AlertTriangle className="mr-3 h-7 w-7 text-primary"/&gt;
                            {storCkaCarConcept.title}
                        &lt;/CardTitle&gt;
                    &lt;/CardHeader&gt;
                    &lt;CardContent className="space-y-8"&gt;
                        {/* STOR Section */}
                        &lt;div&gt;
                            &lt;h3 className="font-headline text-xl font-semibold mb-2"&gt;{storCkaCarConcept.stor.title}&lt;/h3&gt;
                            &lt;p className="text-sm text-muted-foreground mb-4"&gt;{storCkaCarConcept.stor.description}&lt;/p&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[10%]"&gt;Acronym&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Full Name&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[50%]"&gt;Purpose &amp; Context&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Key Rote-Learning Figure&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {storCkaCarConcept.stor.table.map(item =&gt; (
                                        &lt;TableRow key={item.acronym}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.acronym}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.name}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.purpose}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm font-semibold"&gt;{item.figure}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/div&gt;
                        {/* CKA vs CAR Section */}
                        &lt;div&gt;
                            &lt;h3 className="font-headline text-xl font-semibold mb-2"&gt;{storCkaCarConcept.ckaCar.title}&lt;/h3&gt;
                            &lt;p className="text-sm text-muted-foreground mb-4"&gt;{storCkaCarConcept.ckaCar.description}&lt;/p&gt;
                            &lt;div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"&gt;
                                &lt;div className="p-4 bg-secondary/30 rounded-lg"&gt;
                                    &lt;h4 className="font-bold text-base flex items-center"&gt;Client Knowledge Assessment (CKA)&lt;/h4&gt;
                                    &lt;p className="text-sm text-muted-foreground mt-2"&gt;{storCkaCarConcept.ckaCar.cka}&lt;/p&gt;
                                &lt;/div&gt;
                                &lt;div className="p-4 bg-secondary/30 rounded-lg"&gt;
                                    &lt;h4 className="font-bold text-base flex items-center"&gt;Customer Account Review (CAR)&lt;/h4&gt;
                                    &lt;p className="text-sm text-muted-foreground mt-2"&gt;{storCkaCarConcept.ckaCar.car}&lt;/p&gt;
                                &lt;/div&gt;
                            &lt;/div&gt;
                            &lt;h4 className="font-headline text-lg font-semibold mb-2"&gt;Summary of Subtlety&lt;/h4&gt;
                             &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Acronym&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;Type of Proof&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[45%]"&gt;Required Action by FA&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {storCkaCarConcept.ckaCar.summaryTable.map(item =&gt; (
                                        &lt;TableRow key={item.acronym}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.acronym}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.type}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.action}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/div&gt;
                    &lt;/CardContent&gt;
                &lt;/Card&gt;
                &lt;div className="w-full max-w-6xl space-y-8"&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;FileCheck className="mr-3 h-7 w-7 text-primary"/&gt;
                                {lifeInsuranceFormConcept.title}
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;{lifeInsuranceFormConcept.description}&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent className="space-y-6"&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;Defining the Scope&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4"&gt;{lifeInsuranceFormConcept.definition}&lt;/p&gt;
                            &lt;/div&gt;
                            {lifeInsuranceFormConcept.sections.map((section, index) =&gt; (
                                &lt;div key={index}&gt;
                                    &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;{section.title}&lt;/h3&gt;
                                    &lt;ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground"&gt;
                                        {section.points.map((point, pIndex) =&gt; (
                                            &lt;li key={pIndex} dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                        ))}
                                    &lt;/ul&gt;
                                &lt;/div&gt;
                            ))}
                             &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg"&gt;
                                &lt;h4 className="font-bold text-base flex items-center"&gt;&lt;AlertTriangle className="mr-2 h-5 w-5 text-destructive" /&gt;Key Rote Learning Point&lt;/h4&gt;
                                &lt;p className="text-sm text-muted-foreground mt-2" dangerouslySetInnerHTML={{ __html: lifeInsuranceFormConcept.rationale }} /&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;ShieldBan className="mr-3 h-7 w-7 text-primary"/&gt;
                                {misalignedInterestConcept.title}
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;{misalignedInterestConcept.description}&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent className="space-y-6"&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;Defining the Concept&lt;/h3&gt;
                                &lt;Table&gt;
                                    &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead className="w-[30%]"&gt;Term&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Definition in Context&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;TableBody&gt;
                                        {misalignedInterestConcept.definition.map(item =&gt; (
                                            &lt;TableRow key={item.term}&gt;
                                                &lt;TableCell className="font-bold"&gt;{item.term}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.definition}&lt;/TableCell&gt;
                                            &lt;/TableRow&gt;
                                        ))}
                                    &lt;/TableBody&gt;
                                &lt;/Table&gt;
                            &lt;/div&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;How Primary Failures Differ&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: misalignedInterestConcept.rationale }} /&gt;
                                &lt;Table&gt;
                                    &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead&gt;Alternative Failure Type&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Primary Classification&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Why it is NOT a direct example&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;TableBody&gt;
                                        {misalignedInterestConcept.alternatives.map(item =&gt; (
                                            &lt;TableRow key={item.term}&gt;
                                                &lt;TableCell className="font-bold"&gt;{item.term}&lt;/TableCell&gt;
                                                &lt;TableCell className="font-sans text-sm"&gt;{item.classification}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.rationale}&lt;/TableCell&gt;
                                            &lt;/TableRow&gt;
                                        ))}
                                    &lt;/TableBody&gt;
                                &lt;/Table&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Ban className="mr-3 h-7 w-7 text-primary"/&gt;
                                The 7 Types of Prohibited Market Misconduct (SFA)
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;The seven categories of civil market misconduct prohibited under the Securities and Futures Act.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[5%]"&gt;#&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[30%]"&gt;Type of Misconduct&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[65%]"&gt;Description&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {marketMisconductTypes.map(item =&gt; (
                                        &lt;TableRow key={item.id}&gt;
                                            &lt;TableCell className="font-bold text-center"&gt;{item.id}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-semibold"&gt;{item.type}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.description}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;ShoppingCart className="mr-3 h-7 w-7 text-primary"/&gt;
                                The 12 Market Conduct Safeguards (FSG-G02)
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Rules for marketing financial products at retailers and public places.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[5%]"&gt;#&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Focus Area&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[45%]"&gt;Requirement&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[35%]"&gt;Marketing Relevance&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {marketConductSafeguards.map(item =&gt; (
                                        &lt;TableRow key={item.id}&gt;
                                            &lt;TableCell className="font-bold text-center"&gt;{item.id}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-semibold"&gt;{item.focus}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.requirement}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.relevance}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Globe className="mr-3 h-7 w-7 text-primary"/&gt;
                                ACMF Professional Mobility Framework
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Key criteria for cross-border financial advisory services within ASEAN.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Requirement Focus&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Criteria&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[45%]"&gt;Rationale&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Timeframe/Figure&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {acmfCriteria.map(item =&gt; (
                                        &lt;TableRow key={item.focus}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.focus}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.criteria}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.rationale}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-semibold"&gt;{item.timeframe}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;UserCheck className="mr-3 h-7 w-7 text-primary"/&gt;
                                Fit and Proper Declaration Timeframes
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Key "look-back" periods for assessing competence, integrity, and financial soundness under MAS Guidelines.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Criterion&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;Requirement / Declaration&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Look-back Period&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Rationale&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {fitAndProperTimeframes.map(item =&gt; (
                                        &lt;TableRow key={item.criterion}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.criterion}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.requirement}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-bold"&gt;{item.timeframe}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.rationale}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Award className="mr-3 h-7 w-7 text-primary"/&gt;
                                BSCF Supervisor Grading (FAA-N20)
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Mapping SVI entitlement percentages to supervisor grades and their consequences.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;SVI Entitlement Range&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Official MAS Grade&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Common Mock Exam Term&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[55%]"&gt;Meaning &amp; Consequence&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {bscfGrading.map(item =&gt; (
                                        &lt;TableRow key={item.grade}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.range}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-semibold"&gt;{item.grade}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.mockTerm}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.meaning}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;FileText className="mr-3 h-7 w-7 text-primary"/&gt;
                                Indemnity vs. Benefit Policies
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Understanding the legal principles governing insurance payouts.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Feature&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[42.5%]"&gt;Indemnity Policies&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[42.5%]"&gt;Benefit Policies&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {indemnityVsBenefit.map(item =&gt; (
                                        &lt;TableRow key={item.feature}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.feature}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.indemnity}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.benefit}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Repeat1 className="mr-3 h-7 w-7 text-primary"/&gt;
                                Churning vs. Switching: Regulatory Breakdown
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Understanding the critical difference between legitimate policy replacement and unethical sales practices.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Terminology&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[30%]"&gt;Definition&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Regulatory Status&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[35%]"&gt;MAS Focus (Why it's monitored)&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {churningSwitching.map(item =&gt; (
                                        &lt;TableRow key={item.term}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.term}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.definition}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-bold"&gt;{item.status}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.focus}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                             &lt;div className="mt-6 space-y-4 text-sm"&gt;
                                &lt;div&gt;
                                    &lt;h4 className="font-bold text-base"&gt;Why Switching is So Closely Monitored&lt;/h4&gt;
                                    &lt;ul className="list-disc pl-5 mt-2 text-muted-foreground space-y-1"&gt;
                                        &lt;li&gt;&lt;b&gt;Loss of Guarantees/Benefits:&lt;/b&gt; Old policies may have valuable guarantees or lower premium rates that are lost upon cancellation.&lt;/li&gt;
                                        &lt;li&gt;&lt;b&gt;New Fees/Charges:&lt;/b&gt; The client typically incurs new initial charges, transaction costs, and sometimes new waiting periods.&lt;/li&gt;
                                        &lt;li&gt;&lt;b&gt;Reset of Clauses:&lt;/b&gt; The 2-year incontestability and 1-year suicide clauses are reset, creating new risk periods for the client.&lt;/li&gt;
                                    &lt;/ul&gt;
                                &lt;/div&gt;
                                &lt;div&gt;
                                    &lt;h4 className="font-bold text-base"&gt;Regulatory Requirements for Switching&lt;/h4&gt;
                                     &lt;ul className="list-disc pl-5 mt-2 text-muted-foreground space-y-1"&gt;
                                        &lt;li&gt;&lt;b&gt;Demonstrate Benefit:&lt;/b&gt; The representative must prove the client will be better off after the switch.&lt;/li&gt;
                                        &lt;li&gt;&lt;b&gt;Full Written Disclosure:&lt;/b&gt; A clear written statement of all implications (lost benefits, new charges, reset clauses) is mandatory.&lt;/li&gt;
                                        &lt;li&gt;&lt;b&gt;Supervisory Review:&lt;/b&gt; Recommendations must be reviewed and signed off by a supervisor as a front-end monitoring procedure to prevent churning.&lt;/li&gt;
                                    &lt;/ul&gt;
                                &lt;/div&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Shield className="mr-3 h-7 w-7 text-primary"/&gt;
                                The Five Fair Dealing Outcomes (MAS)
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;The standards of conduct FIs are expected to meet at every stage of engagement with customers.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Outcome&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Focus / Principle&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[65%]"&gt;Definition (The Requirement)&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {fairDealingOutcomes.map(item =&gt; (
                                        &lt;TableRow key={item.outcome}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.outcome}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-semibold"&gt;{item.focus}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.definition}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Handshake className="mr-3 h-7 w-7 text-primary"/&gt;
                                Standard of Conduct: Key Duties
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;The core duties and terminology defining the conduct of a financial adviser.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Core Duty&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Specific Terminology&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[45%]"&gt;Key Requirement/Principle&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Relevant Notice/Guideline&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {standardOfConduct.map(item =&gt; (
                                        &lt;TableRow key={item.duty}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.duty}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-semibold"&gt;{item.term}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.requirement}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-mono text-xs"&gt;{item.guideline}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;ClipboardCheck className="mr-3 h-7 w-7 text-primary"/&gt;
                                Balanced Scorecard Framework (BSCF)
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;The 8 audit categories used by ISA, and the two types of infractions.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;8 Audit Categories (The "How")&lt;/h3&gt;
                            &lt;p className="text-sm text-muted-foreground mb-4"&gt;The 8 specific audit categories used by the Independent Sales Audit (ISA) unit to check for infractions against the 4 core non-sales KPIs.&lt;/p&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[5%]"&gt;#&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Audit Category / Risk Area&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Alignment with Core 4 KPIs&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[50%]"&gt;Focus of Audit Check&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {bscfAuditCategories.map(item =&gt; (
                                        &lt;TableRow key={item.id}&gt;
                                            &lt;TableCell className="font-bold text-center"&gt;{item.id}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-medium"&gt;{item.category}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.kpi}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.focus}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                            &lt;h3 className="font-headline text-lg font-semibold mt-8 mb-2"&gt;BSCF Infractions: Category 1 vs. Category 2&lt;/h3&gt;
                            &lt;p className="text-sm text-muted-foreground mb-4"&gt;The key difference is the impact on the client and the representative's integrity.&lt;/p&gt;
                             &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Infraction Category&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[35%]"&gt;Severity &amp; Definition&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Consequence &amp; Impact&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Testable Examples&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {bscfInfractionCategories.map(item =&gt; (
                                        &lt;TableRow key={item.category}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.category}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.severity}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-semibold"&gt;{item.consequence}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.examples}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                             &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg"&gt;
                                &lt;h4 className="font-bold text-base flex items-center"&gt;&lt;AlertTriangle className="mr-2 h-5 w-5 text-destructive" /&gt;Key Rote Learning Point&lt;/h4&gt;
                                &lt;p className="text-sm text-muted-foreground mt-2"&gt;
                                    For the exam, if the question uses the words: "Impinges on the fitness and propriety", "Fraud" or "Dishonesty", "Churning", or "Material adverse impact" — the answer is &lt;b&gt;Category 1&lt;/b&gt;.
                                &lt;/p&gt;
                             &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;BookText className="mr-3 h-7 w-7 text-primary"/&gt;
                                RES5 Rote Learning: Key Facts &amp; Figures
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Crucial figures, timeframes, and facts for exam recall.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Topic/Regulation&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[30%]"&gt;Specific Requirement&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Exact Figure (Value to Memorize)&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[35%]"&gt;Source/Context&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {res5RoteLearning.map(item =&gt; (
                                        &lt;TableRow key={item.topic}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.topic}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.requirement}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-bold"&gt;{item.figure}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.context}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Clock className="mr-3 h-7 w-7 text-primary"/&gt;
                                RES5 Timeframes: General &amp; ILP Redemption
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Crucial "days," "years," and "hours" mandates for financial advisers, including ILP T+X deadlines.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                             &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;General Regulatory Timeframes&lt;/h3&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Topic/Regulation&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Requirement&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Timeframe (Value to Memorize)&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;Source/Context&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {res5Reminders.map(reminder =&gt; (
                                        &lt;TableRow key={reminder.topic}&gt;
                                            &lt;TableCell className="font-bold"&gt;{reminder.topic}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{reminder.requirement}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-bold"&gt;{reminder.timeframe}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{reminder.context}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                             &lt;h3 className="font-headline text-lg font-semibold mt-8 mb-2"&gt;ILP Redemption Deadlines (T+X Days)&lt;/h3&gt;
                             &lt;Table&gt;
                                  &lt;TableHeader&gt;
                                     &lt;TableRow&gt;
                                         &lt;TableHead className="w-[20%]"&gt;Fund Type&lt;/TableHead&gt;
                                         &lt;TableHead className="w-[20%]"&gt;Redemption Deadline&lt;/TableHead&gt;
                                         &lt;TableHead className="w-[60%]"&gt;Rationale (Why)&lt;/TableHead&gt;
                                     &lt;/TableRow&gt;
                                 &lt;/TableHeader&gt;
                                 &lt;TableBody&gt;
                                     {redemptionDeadlines.map(item =&gt; (
                                         &lt;TableRow key={item.type}&gt;
                                             &lt;TableCell className="font-bold"&gt;{item.type}&lt;/TableCell&gt;
                                             &lt;TableCell className="font-sans text-sm font-bold"&gt;{item.deadline}&lt;/TableCell&gt;
                                             &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.rationale}&lt;/TableCell&gt;
                                         &lt;/TableRow&gt;
                                     ))}
                                 &lt;/TableBody&gt;
                             &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Scale className="mr-3 h-7 w-7 text-primary"/&gt;
                                Hierarchy of Financial Regulation
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Understanding the structure of financial laws in Singapore.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Level&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Type / Example&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Status&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;Compliance Standard&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {res5Hierarchy.map(item =&gt; (
                                        &lt;TableRow key={item.level}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.level}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.type}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm font-bold"&gt;{item.status}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.compliance}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                &lt;/div&gt;
               &lt;/&gt;
            )}
            {examId === 'm9a' &amp;&amp; (
                 &lt;div className="w-full max-w-6xl space-y-8"&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;BookLock className="mr-3 h-7 w-7 text-primary" /&gt;
                                M9A Regulatory Instruments Summary
                            &lt;/CardTitle&gt;
                             &lt;CardDescription&gt;Explaining the purpose of the key regulations for the M9A exam.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                             &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Regulation / Instrument&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Primary Purpose&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Scope &amp; Impact&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {regulatoryInstruments.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.instrument}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.purpose}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.impact }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Landmark className="mr-3 h-7 w-7 text-primary"/&gt;
                                Historical Context: Trading Floor Terminology
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Understanding the historical and functional origins of core trading terms.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent className="space-y-6"&gt;
                             &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;1. Long and Short Positions&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4"&gt;The terms relate to whether the trader &lt;b&gt;owns&lt;/b&gt; an asset or &lt;b&gt;owes&lt;/b&gt; an asset.&lt;/p&gt;
                                &lt;Table&gt;
                                    &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead className="w-[20%]"&gt;Term&lt;/TableHead&gt;
                                            &lt;TableHead className="w-[40%]"&gt;Historical/Etymological Origin&lt;/TableHead&gt;
                                            &lt;TableHead className="w-[40%]"&gt;Functional Meaning (Today)&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;TableBody&gt;
                                        {historicalTerminology.longShort.map(item =&gt; (
                                            &lt;TableRow key={item.term}&gt;
                                                &lt;TableCell className="font-bold"&gt;{item.term}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.origin }} /&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.meaning }} /&gt;
                                            &lt;/TableRow&gt;
                                        ))}
                                    &lt;/TableBody&gt;
                                &lt;/Table&gt;
                            &lt;/div&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;2. Call and Put Options&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4"&gt;The names define the action the &lt;b&gt;buyer/holder&lt;/b&gt; has the &lt;em&gt;right&lt;/em&gt; to initiate against the seller/writer.&lt;/p&gt;
                                &lt;Table&gt;
                                     &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead className="w-[20%]"&gt;Term&lt;/TableHead&gt;
                                            &lt;TableHead className="w-[40%]"&gt;Etymological Origin&lt;/TableHead&gt;
                                            &lt;TableHead className="w-[40%]"&gt;Functional Right (Option Holder)&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;TableBody&gt;
                                        {historicalTerminology.callPut.map(item =&gt; (
                                            &lt;TableRow key={item.term}&gt;
                                                &lt;TableCell className="font-bold"&gt;{item.term}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.origin }} /&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.meaning }} /&gt;
                                            &lt;/TableRow&gt;
                                        ))}
                                    &lt;/TableBody&gt;
                                &lt;/Table&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Key className="mr-3 h-7 w-7 text-primary" /&gt;
                                {trickyDistinction.title}
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;{trickyDistinction.description}&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Strategy&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Client's Intent to Own&lt;/TableHead&gt;
                                        &lt;TableHead&gt;When is Stock Acquired?&lt;/TableHead&gt;
                                        &lt;TableHead&gt;What is the "Discount"?&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {trickyDistinction.strategies.map((s, i) =&gt; (
                                        &lt;TableRow key={i}&gt;
                                            &lt;TableCell className="font-bold"&gt;{s.name}&lt;/TableCell&gt;
                                            &lt;TableCell dangerouslySetInnerHTML={{ __html: s.intent }} /&gt;
                                            &lt;TableCell dangerouslySetInnerHTML={{ __html: s.acquisition }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: s.discount }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;LinkIcon className="mr-3 h-7 w-7 text-primary"/&gt;
                                Chapter 3 Mastery: Interconnected Risk Framework
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;
                                A professional framework linking market drivers, option pricing, and risk profiles to replace simplistic analogies.
                            &lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent className="space-y-6"&gt;
                             &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;{interconnectedRiskFramework.chainOfReasoning.title}&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4"&gt;{interconnectedRiskFramework.chainOfReasoning.description}&lt;/p&gt;
                                &lt;Table&gt;
                                    &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead&gt;Stage&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Financial Component&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Key M9A Application&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;TableBody&gt;
                                        {interconnectedRiskFramework.chainOfReasoning.table.map((item, index) =&gt; (
                                            &lt;TableRow key={index}&gt;
                                                &lt;TableCell className="font-bold"&gt;{item.stage}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm"&gt;{item.component}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.application.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                            &lt;/TableRow&gt;
                                        ))}
                                    &lt;/TableBody&gt;
                                &lt;/Table&gt;
                            &lt;/div&gt;
                             &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;{interconnectedRiskFramework.riskProfileSummary.title}&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4"&gt;{interconnectedRiskFramework.riskProfileSummary.description}&lt;/p&gt;
                                &lt;Table&gt;
                                    &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead&gt;Strategy (Action)&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Market View&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Max Potential Gain&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Max Potential Loss&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Core Principle/Risk Source&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;TableBody&gt;
                                        {interconnectedRiskFramework.riskProfileSummary.table.map((item, index) =&gt; (
                                            &lt;TableRow key={index}&gt;
                                                &lt;TableCell className="font-bold"&gt;{item.strategy}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm"&gt;{item.view}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm"&gt;{item.gain}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm font-semibold"&gt;{item.loss}&lt;/TableCell&gt;
                                                &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.principle}&lt;/TableCell&gt;
                                            &lt;/TableRow&gt;
                                        ))}
                                    &lt;/TableBody&gt;
                                &lt;/Table&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Star className="mr-3 h-7 w-7 text-yellow-500" /&gt;
                                M9A Options Strategy Notecard
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;A quick-reference table for the core option strategies, their outlook, and risk profiles.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Strategy&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Action&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Market Outlook&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Max Profit&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Max Loss&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {optionsStrategyNotecard.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.strategy}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.action}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.outlook}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.maxProfit}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-semibold" dangerouslySetInnerHTML={{ __html: item.maxLoss }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Star className="mr-3 h-7 w-7 text-yellow-500" /&gt;
                                M9A Exotic Options Study Card
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;A quick-reference table for exotic options and their distinguishing features.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Exotic Option&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Payoff/Loss Profile (Buyer/Long Position)&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Key Distinguishing Feature&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {exoticOptionsNotecard.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.option}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.payoff}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.feature }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Key className="mr-3 h-7 w-7 text-primary" /&gt;
                                M9A Core Derivatives Summary
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;A summary of the four core derivative types and their key features.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Derivative Type&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Basic Explanation&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Key Feature (Obligation vs. Right)&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {derivativesSummary.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.type}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.explanation }} /&gt;
                                            &lt;TableCell className="text-sm font-semibold" dangerouslySetInnerHTML={{ __html: item.feature }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Link2 className="mr-3 h-7 w-7 text-primary"/&gt;
                                Asset-Risk Association Study Card
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Connecting assets to their primary associated risks.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Source / Asset Type&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Closely Related Risk Category&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Primary Impact / Why the Risk Exists&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {assetRiskAssociation.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.source}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.risk}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.impact}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;MinusCircle className="mr-3 h-7 w-7 text-destructive" /&gt;
                                Derivative Maximum Loss Profiles
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;A summary table detailing the maximum loss for both the buyer/holder (Long) and the seller/writer (Short) of key derivatives.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Instrument&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Party&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Position&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Maximum Potential Loss&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Supporting Detail&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {derivativeLossProfiles.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-semibold"&gt;{item.instrument}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.party}&lt;/TableCell&gt;
                                            &lt;TableCell&gt;{item.position}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-bold text-destructive"&gt;{item.maxLoss}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.detail}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                             &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg space-y-2"&gt;
                                &lt;h4 className="font-bold text-base"&gt;Additional Context on Leverage and Loss:&lt;/h4&gt;
                                &lt;p className="text-sm text-muted-foreground"&gt;The reason Futures and Naked Short Options/CFDs carry unlimited or greater-than-initial-cost losses is primarily due to:&lt;/p&gt;
                                &lt;ul className="list-decimal pl-5 space-y-1 text-sm text-muted-foreground"&gt;
                                    &lt;li&gt;&lt;b&gt;Leverage/Margin:&lt;/b&gt; These instruments only require an initial margin (a fraction of the full contract value). While this magnifies gains, it also magnifies losses.&lt;/li&gt;
                                    &lt;li&gt;&lt;b&gt;Obligation vs. Right:&lt;/b&gt;
                                        &lt;ul className="list-disc pl-5"&gt;
                                            &lt;li&gt;Buyers of Options have the &lt;em&gt;right&lt;/em&gt; to walk away, limiting their loss to the premium paid.&lt;/li&gt;
                                            &lt;li&gt;Futures participants and Option Sellers have an &lt;em&gt;obligation&lt;/em&gt; that must be fulfilled, even if the loss is catastrophic.&lt;/li&gt;
                                        &lt;/ul&gt;
                                    &lt;/li&gt;
                                &lt;/ul&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Waypoints className="mr-3 h-7 w-7 text-primary" /&gt;
                                M9A Basic Option Trading Strategies 🐂🐻
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;A summary of bullish and bearish option strategies and why they are used.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Strategy&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Action (Position)&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Market Outlook&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Why It's Used&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {basicOptionStrategies.map((section, sectionIndex) =&gt; (
                                        &lt;React.Fragment key={sectionIndex}&gt;
                                            &lt;TableRow className="bg-secondary"&gt;
                                                &lt;TableCell colSpan={4} className="font-bold text-secondary-foreground"&gt;{section.category}&lt;/TableCell&gt;
                                            &lt;/TableRow&gt;
                                            {section.strategies.map(strategy =&gt; (
                                                &lt;TableRow key={strategy.name}&gt;
                                                    &lt;TableCell className="font-semibold"&gt;{strategy.name}&lt;/TableCell&gt;
                                                    &lt;TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: strategy.action }} /&gt;
                                                    &lt;TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: strategy.outlook }} /&gt;
                                                    &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: strategy.reason }} /&gt;
                                                &lt;/TableRow&gt;
                                            ))}
                                        &lt;/React.Fragment&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;ShieldAlert className="mr-3 h-7 w-7 text-primary" /&gt;
                                M9A Risk Protection Strategies Table 🛡️
                            &lt;/CardTitle&gt;
                             &lt;CardDescription&gt;A consolidated table of strategies designed specifically for risk protection.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Strategy / Product&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Instrument(s) Used&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Primary Goal&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Protection Mechanism &amp; Key Feature&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {riskProtectionStrategies.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-semibold"&gt;{item.strategy}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm" dangerouslySetInnerHTML={{ __html: item.instruments }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.goal}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.mechanism }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                             &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;GitCompare className="mr-3 h-7 w-7 text-primary"/&gt;
                                Swap Comparisons for Beginners 🔄
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;A comparison of the three main types of Swaps for the M9A exam.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Swap Type&lt;/TableHead&gt;
                                        &lt;TableHead&gt;What is Exchanged?&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Key Goal / Use&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Netting Feature&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {swapComparisons.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.type}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.exchange }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.goal }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.netting }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;TrendingUp className="mr-3 h-7 w-7 text-primary" /&gt;
                                {betaConcept.title}
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;{betaConcept.description}&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent className="space-y-6"&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead&gt;Beta Value&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Interpretation&lt;/TableHead&gt;
                                        &lt;TableHead&gt;Investor Impact&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {betaConcept.betaTable.map((item, index) =&gt; (
                                        &lt;TableRow key={index}&gt;
                                            &lt;TableCell className="font-mono font-bold"&gt;{item.beta}&lt;/TableCell&gt;
                                            &lt;TableCell dangerouslySetInnerHTML={{ __html: item.interpretation }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.impact}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;{betaConcept.hedgeRatio.title}&lt;/h3&gt;
                                &lt;div className="p-4 bg-muted rounded-md text-center font-mono text-sm sm:text-base mb-4"&gt;
                                    {betaConcept.hedgeRatio.formula}
                                &lt;/div&gt;
                                &lt;div className="p-4 border rounded-lg"&gt;
                                    &lt;h4 className="font-semibold"&gt;Example: Question 20 of 50&lt;/h4&gt;
                                    &lt;p className="text-sm text-muted-foreground mt-2 mb-4"&gt;{betaConcept.hedgeRatio.example.question}&lt;/p&gt;
                                    &lt;ul className="list-decimal pl-5 space-y-2 text-sm"&gt;
                                        {betaConcept.hedgeRatio.example.steps.map((step, i) =&gt; (
                                            &lt;li key={i} dangerouslySetInnerHTML={{ __html: step}} /&gt;
                                        ))}
                                    &lt;/ul&gt;
                                &lt;/div&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;BarChart className="mr-3 h-7 w-7 text-primary"/&gt;
                                Participation Certificates: Investor Risk Profile
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Participation Products are for Aggressive Investors, offering full upside with NO principal guarantee. The key is the quality of downside risk management.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                             &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Certificate Type&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[30%]"&gt;Structure (Downside Feature)&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[35%]"&gt;Target Investor Profile&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Risk Level&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {participationCertificates.map(item =&gt; (
                                        &lt;TableRow key={item.type}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.type}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.downside.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.profile.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                            &lt;TableCell className="font-semibold" dangerouslySetInnerHTML={{ __html: item.risk.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                            &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg"&gt;
                                &lt;h4 className="font-bold text-base flex items-center"&gt;&lt;Star className="mr-2 h-5 w-5 text-yellow-500" /&gt;Exam Conclusion&lt;/h4&gt;
                                &lt;p className="text-sm text-muted-foreground mt-2"&gt;
                                    When asked about an investor who is aggressive but wants the &lt;b&gt;lowest risk&lt;/b&gt; within this category, the &lt;b&gt;Airbag Certificate&lt;/b&gt; is correct because it offers a "soft landing" by reducing the rate of loss, unlike the all-or-nothing protection of the other types.
                                &lt;/p&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;DollarSign className="mr-3 h-7 w-7 text-primary"/&gt;
                                M9A Fee Comparison: All Investment Products
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Common charges across Unit Trusts, Structured Products, and ILPs.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Charge Category / Name&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Product Where It Applies&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[50%]"&gt;M9A Rationale (Why it Exists)&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {m9aFeeComparison.map((section, sectionIndex) =&gt; (
                                        &lt;React.Fragment key={sectionIndex}&gt;
                                            &lt;TableRow className="bg-secondary"&gt;
                                                &lt;TableCell colSpan={3} className="font-bold text-secondary-foreground"&gt;{section.category}&lt;/TableCell&gt;
                                            &lt;/TableRow&gt;
                                            {section.charges.map(charge =&gt; (
                                                &lt;TableRow key={charge.name}&gt;
                                                    &lt;TableCell className="font-semibold"&gt;{charge.name}&lt;/TableCell&gt;
                                                    &lt;TableCell className="text-sm text-muted-foreground"&gt;{charge.applies}&lt;/TableCell&gt;
                                                    &lt;TableCell className="text-sm text-muted-foreground"&gt;{charge.rationale}&lt;/TableCell&gt;
                                                &lt;/TableRow&gt;
                                            ))}
                                        &lt;/React.Fragment&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                            &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg space-y-4"&gt;
                                &lt;h4 className="font-bold text-base flex items-center"&gt;&lt;AlertTriangle className="mr-2 h-5 w-5 text-destructive" /&gt;Key Exam Traps&lt;/h4&gt;
                                &lt;ol className="list-decimal pl-5 text-sm text-muted-foreground space-y-1"&gt;
                                    &lt;li&gt;&lt;b&gt;Expense Ratio:&lt;/b&gt; This metric measures the Fund's internal costs (Management, Admin) relative to its NAV, but &lt;b&gt;EXCLUDES&lt;/b&gt; external costs like the ISC and Redemption Fees.&lt;/li&gt;
                                    &lt;li&gt;&lt;b&gt;Portfolio Bonds:&lt;/b&gt; This HNW wrapper includes &lt;b&gt;ALL&lt;/b&gt; categories of fees (Product, Fund, Mortality, and Dealing) due to its specialized, high-service nature.&lt;/li&gt;
                                &lt;/ol&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Star className="mr-3 h-7 w-7 text-primary"/&gt;
                                M9A Rote Learning: Top 10 Must-Know Facts
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Frequently tested concepts requiring exact recall.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Concept&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;The Rule to Memorize&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;Rationale/Context&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {m9aReminders.map(reminder =&gt; (
                                        &lt;TableRow key={reminder.concept}&gt;
                                            &lt;TableCell className="font-bold"&gt;{reminder.concept}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm" dangerouslySetInnerHTML={{ __html: reminder.rule.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{reminder.rationale}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;ListTree className="mr-3 h-7 w-7 text-primary"/&gt;
                                Standard vs. Structured ILP: The Fund Choice Distinction
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Understanding why Structured ILPs fundamentally limit investor choice.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                             &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Feature&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[30%]"&gt;Standard ILP (The Choice Model)&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[30%]"&gt;Structured ILP (The Pre-Built Model)&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Rationale&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {structuredIlpComparison.map(item =&gt; (
                                        &lt;TableRow key={item.feature}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.feature}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.standard.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.structured.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.rationale}&lt;/TableCell&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                            &lt;div className="mt-6 space-y-4"&gt;
                                &lt;h3 className="font-headline text-lg font-semibold"&gt;What Choice Does the Policy Owner Have?&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground"&gt;The policy owner doesn't choose the &lt;em&gt;fund&lt;/em&gt;; they choose the &lt;b&gt;payoff profile&lt;/b&gt; (the product itself). For example, an insurer might offer:&lt;/p&gt;
                                &lt;ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground"&gt;
                                    &lt;li&gt;&lt;b&gt;Series A (Capital Protected):&lt;/b&gt; By choosing this, the client is choosing the pre-built fund containing the ZCB.&lt;/li&gt;
                                    &lt;li&gt;&lt;b&gt;Series B (Yield Enhancement):&lt;/b&gt; By choosing this, the client is accepting the higher risk profile of that specific structure.&lt;/li&gt;
                                &lt;/ul&gt;
                                &lt;p className="text-sm text-muted-foreground"&gt;This choice is the final commitment—the policy owner chooses the level of risk they are willing to bear upfront.&lt;/p&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Package className="mr-3 h-7 w-7 text-primary"/&gt;
                                M9A Wrapper Comparison: Core Distinctions
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;The legal structure, regulator, and key features of the four primary product wrappers.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;/CardContent&gt;
                     &lt;CardContent&gt;
                             &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Wrapper&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[15%]"&gt;Primary Issuer&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[25%]"&gt;Legal Status &amp; Regulator&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[45%]"&gt;Key Differentiating Feature&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {m9aWrappers.map(item =&gt; (
                                        &lt;TableRow key={item.wrapper}&gt;
                                            &lt;TableCell className="font-bold"&gt;{item.wrapper}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.issuer}&lt;/TableCell&gt;
                                            &lt;TableCell className="font-sans text-sm"&gt;{item.legal}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.feature.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                            &lt;div className="mt-6 space-y-4"&gt;
                                &lt;h3 className="font-headline text-lg font-semibold"&gt;The Three Critical Indicators&lt;/h3&gt;
                                &lt;ul className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground"&gt;
                                    &lt;li&gt;&lt;b&gt;Who Issued It?&lt;/b&gt; If the issuer is a &lt;b&gt;Life Insurer&lt;/b&gt;, it &lt;b&gt;MUST&lt;/b&gt; be an &lt;b&gt;ILP&lt;/b&gt;.&lt;/li&gt;
                                    &lt;li&gt;&lt;b&gt;Is the Principal Protected?&lt;/b&gt; If the product is not covered by deposit insurance, it is likely a &lt;b&gt;Structured Deposit&lt;/b&gt; (testing the legal trap).&lt;/li&gt;
                                    &lt;li&gt;&lt;b&gt;Does it have Policyholder Priority?&lt;/b&gt; If yes, it is an &lt;b&gt;ILP&lt;/b&gt; (Insurance Act benefit).&lt;/li&gt;
                                &lt;/ul&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                     &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;Shield className="mr-3 h-7 w-7 text-primary"/&gt;
                                {counterpartyRiskConcept.title}
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;{counterpartyRiskConcept.description}&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent className="space-y-6"&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;Defining Counterparty Risk (CR)&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4"&gt;{counterpartyRiskConcept.definition}&lt;/p&gt;
                            &lt;/div&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;The Zero-Risk Mechanism: Central Clearing House (CCH)&lt;/h3&gt;
                                &lt;p className="text-sm text-muted-foreground mb-4"&gt;{counterpartyRiskConcept.zeroRiskMechanism}&lt;/p&gt;
                                &lt;Table&gt;
                                    &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead&gt;Product Type&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Counterparty Risk Level&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;TableBody&gt;
                                        {counterpartyRiskConcept.comparison.map(item =&gt; (
                                            &lt;TableRow key={item.type}&gt;
                                                &lt;TableCell className="font-bold"&gt;{item.type}&lt;/TableCell&gt;
                                                &lt;TableCell className={`font-sans text-sm font-semibold ${item.cr.startsWith('Zero') ? 'text-green-600' : 'text-destructive'}`}&gt;{item.cr}&lt;/TableCell&gt;
                                            &lt;/TableRow&gt;
                                        ))}
                                    &lt;/TableBody&gt;
                                &lt;/Table&gt;
                            &lt;/div&gt;
                            &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg"&gt;
                                &lt;h4 className="font-bold text-base flex items-center"&gt;&lt;Zap className="mr-2 h-5 w-5 text-yellow-500" /&gt;Key Exam Trap&lt;/h4&gt;
                                &lt;p className="text-sm text-muted-foreground mt-2" dangerouslySetInnerHTML={{ __html: counterpartyRiskConcept.examTrap }} /&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;ShieldCheckIcon className="mr-3 h-7 w-7 text-primary"/&gt;
                                ILP Sub-Fund Risk Governance (MAS Notice 307)
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;Key risks and the corresponding regulatory mandates for ILP sub-funds.&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent&gt;
                            &lt;Table&gt;
                                &lt;TableHeader&gt;
                                    &lt;TableRow&gt;
                                        &lt;TableHead className="w-[20%]"&gt;Risk Category&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;Definition &amp; Impact&lt;/TableHead&gt;
                                        &lt;TableHead className="w-[40%]"&gt;Regulatory Requirement (The Mandate)&lt;/TableHead&gt;
                                    &lt;/TableRow&gt;
                                &lt;/TableHeader&gt;
                                &lt;TableBody&gt;
                                    {ilpGovernanceRisks.map(risk =&gt; (
                                        &lt;TableRow key={risk.category}&gt;
                                            &lt;TableCell className="font-bold"&gt;{risk.category}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground"&gt;{risk.definition}&lt;/TableCell&gt;
                                            &lt;TableCell className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: risk.mandate.replace(/\*\*(.*?)\*\*/g, '&lt;strong&gt;$1&lt;/strong&gt;') }} /&gt;
                                        &lt;/TableRow&gt;
                                    ))}
                                &lt;/TableBody&gt;
                            &lt;/Table&gt;
                            &lt;div className="mt-6 p-4 bg-secondary/50 rounded-lg"&gt;
                               &lt;h4 className="font-bold text-base flex items-center"&gt;&lt;Star className="mr-2 h-5 w-5 text-yellow-500" /&gt;Key Exam Conclusion&lt;/h4&gt;
                               &lt;p className="text-sm text-muted-foreground mt-2"&gt;
                                   The underlying reason for all these restrictions is the &lt;b&gt;quasi-trust status&lt;/b&gt; of ILP assets. Because the policy owner is directly exposed to these investment risks, the regulator (MAS) mandates these strict guidelines to prevent catastrophic failure in the fund structure.
                               &lt;/p&gt;
                            &lt;/div&gt;
                        &lt;/CardContent&gt;
                    &lt;/Card&gt;
                    &lt;Card&gt;
                        &lt;CardHeader&gt;
                            &lt;CardTitle className="font-headline text-2xl flex items-center"&gt;
                                &lt;ScrollText className="mr-3 h-7 w-7 text-primary"/&gt;
                                {disclosureMandates.title}
                            &lt;/CardTitle&gt;
                            &lt;CardDescription&gt;{disclosureMandates.description}&lt;/CardDescription&gt;
                        &lt;/CardHeader&gt;
                        &lt;CardContent className="space-y-8"&gt;
                            &lt;div&gt;
                                &lt;h3 className="font-headline text-lg font-semibold mb-2"&gt;Point-of-Sale Disclosure (Before Signing)&lt;/h3&gt;
                                &lt;Table&gt;
                                    &lt;TableHeader&gt;
                                        &lt;TableRow&gt;
                                            &lt;TableHead&gt;Document&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Purpose&lt;/TableHead&gt;
                                            &lt;TableHead&gt;Focus Area&lt;/TableHead&gt;
                                        &lt;/TableRow&gt;
                                    &lt;/TableHeader&gt;
                                    &lt;/TableHeader&gt;
                                &lt;/TableBody&gt;
                                {disclosureMandates.pos.map(item =&gt; (
                                    &lt;TableRow key={item.type}&gt;
                                        &lt;TableCell className="font-semibold"&gt;{item.type}&lt;/TableCell&gt;
                                        &lt;TableCell className="text-sm"&gt;{item.purpose}&lt;/TableCell&gt;
                                        &lt;TableCell className="text-sm text-muted-foreground"&gt;{item.focus}&lt;/TableCell&gt;
                                    &lt;/TableRow&gt;
                                ))}
                            &lt;/TableBody&gt;
                        &lt;/Table&gt;
                    
                         </TableRow>
                                    </TableRow>
                                TableHead Document Purpose
                                 TheTableBody = () =&gt; {
                    return (
                       
                            TableRow
                             A function that takes each item in the
                       map, and display in the corresponding TableCell
                        {disclosureMandates.afterSales.map(item =&gt; (
                                   
                                       {item.type}
                                        {item.purpose}
                                        {item.focus}
                                   
                                ))}
                       
                    )
                }
                This custom TableBody
            
                        
        )}
            
                        
                        Coherence Reminders: M9 Calculations
                    
                   
                                   Goal
                                   Sequence of Steps
                               
                           
                        
                            {m9Reminders.map(reminder =&gt; (
                                
                                    {reminder.goal}
                                    {reminder.steps}
                                
                            ))}
                       
                   
               
            
            
              onStartExam={handleStartExam} 
              examId={examId}
              questionSets={questionSets}
              matchingQuestionSets={matchingQuestionSets}
              onStartAiQuiz={handleStartAiQuiz}
              hasAiQuiz={examId !== 'm9'}
            /&gt;
        
      );
    }

    if (examState.type === 'matching') {
      return (
        
          partName={`${examState.questionSet} - ${examState.part}`}
          items={examState.questions}
          onGoBack={handleGoBack}
        /&gt;
      );
    }
    
    if (examState.type === 'ai-quiz') {
        return (
            
                partName={examState.part}
                onGoBack={handleGoBack}
                textbookContent={textbookContent}
                examId={examId}
                allQuestions={Object.values(questionSets).flat()}
            /&gt;
        );
    }

    return (
      
        partName={`${examState.questionSet} - ${examState.part}`}
        questions={examState.questions}
        duration={examState.part === 'Part I' ? 110 : (examState.part === 'Speed Quiz' ? 20 : 40)}
        onGoBack={handleGoBack}
        textbookContent={textbookContent}
        examId={examId}
      /&gt;
    );
  }

  return (
    
      
        
          {examName} Mock Exam
        
        
          
          
          A digital version of your mock exam.
        
        
          
            
            
            Hub
          
        
      
      {renderContent()}
    
  );
}

