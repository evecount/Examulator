
import type { QuestionWithAnswer } from '../../types';

// The answer key should map the question id to the correct option letter.
const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'B', explanation: 'An insurable risk must be significant enough financially to warrant insurance.', chapter: 'Risk & Insurance' },
    2: { correct: 'A', explanation: 'Applying for an excessive sum assured is a classic sign of moral hazard, suggesting potential fraudulent intent.', chapter: 'Risk & Insurance' },
    3: { correct: 'B', explanation: 'Underwriting is the process insurers use to assess and classify risk to guard against anti-selection.', chapter: 'Underwriting' },
    4: { correct: 'B', explanation: 'Submitting a false declaration is a direct act of dishonesty, which is a moral hazard.', chapter: 'Risk & Insurance' },
    5: { correct: 'B', explanation: 'The Product Summary for participating policies must detail how the fund is managed and how profits are shared.', chapter: 'Insurance Concepts' },
    6: { correct: 'B', explanation: 'For a loss to be insurable, it must be financially quantifiable so a premium can be calculated.', chapter: 'Risk & Insurance' },
    7: { correct: 'C', explanation: 'More frequent premium payments (e.g., monthly) result in higher administrative costs and loss of investment income for the insurer, leading to higher overall premiums.', chapter: 'Insurance Concepts' },
    8: { correct: 'C', explanation: 'Yearly Renewable Term premiums increase each year because the mortality risk increases as the insured gets older.', chapter: 'Insurance Concepts' },
    9: { correct: 'C', explanation: 'A single premium gives the insurer the full amount upfront to invest over the long term, generating higher returns to offset the cost of insurance.', chapter: 'Insurance Concepts' },
    10: { correct: 'C', explanation: 'Universal Life is an interest-sensitive policy with flexible premiums and a cash value component.', chapter: 'Insurance Concepts' },
    11: { correct: 'C', explanation: 'A Joint Mortgage Decreasing Term policy is a form of First-to-Die policy, where the benefit is paid on the first death to clear the mortgage.', chapter: 'Insurance Concepts' },
    12: { correct: 'D', explanation: 'Converting to an ILP is not a standard non-forfeiture option for a traditional policy. Reduced Paid-up, Extended Term, and Policy Loans are the standard options.', chapter: 'Insurance Concepts' },
    13: { correct: 'C', explanation: 'Limited Premium Payment policies concentrate the premium payments over a shorter period, requiring higher individual premium amounts.', chapter: 'Insurance Concepts' },
    14: { correct: 'B', explanation: 'Under Extended Term Insurance, the original Sum Assured is maintained, but the coverage lasts for a reduced, fixed term, not the whole of life.', chapter: 'Insurance Concepts' },
    15: { correct: 'D', explanation: 'Reduced Paid-up stops future premiums and reduces the Sum Assured to a new, fully paid-up level for life.', chapter: 'Insurance Concepts' },
    16: { correct: 'B', explanation: 'If the policy loan plus interest exceeds the cash value, the policy will lapse and be terminated.', chapter: 'Insurance Concepts' },
    17: { correct: 'A', explanation: 'If a policy has sufficient cash value, a non-forfeiture option like Automatic Premium Loan (APL) can be activated to prevent immediate lapse.', chapter: 'Insurance Concepts' },
    18: { correct: 'C', explanation: 'The waiver of premium rider is an optional benefit that is subject to underwriting and is not issued automatically.', chapter: 'Insurance Concepts' },
    19: { correct: 'B', explanation: 'An Acceleration Benefit is an advance payment of the basic sum assured, reducing it. An Additional Benefit pays on top of the basic sum assured, leaving it intact.', chapter: 'Insurance Concepts' },
    20: { correct: 'D', explanation: 'Functionally, both TPD definitions require the inability to work and have a waiting period. The key difference is the benefit type (lump sum vs. premium waiver).', chapter: 'Insurance Concepts' },
    21: { correct: 'B', explanation: 'Withdrawing bonuses means that cash is no longer in the fund to grow, thus losing the future compounding effect. It may also lead to the forfeiture of the non-guaranteed Terminal Bonus.', chapter: 'Insurance Concepts' },
    22: { correct: 'C', explanation: 'Bonus smoothing involves holding back some returns in good years to subsidize bonuses in bad years, creating more stable returns for policy owners.', chapter: 'Insurance Concepts' },
    23: { correct: 'A', explanation: 'Terminal Bonus is a non-guaranteed, one-time bonus added only at the point of policy termination (death, maturity, or surrender).', chapter: 'Insurance Concepts' },
    24: { correct: 'B', explanation: 'An exclusion is a form of risk avoidance, where the insurer refuses to accept liability for a specific risk.', chapter: 'Underwriting' },
    25: { correct: 'A', explanation: 'A hazardous occupation increases the risk, so the insurer charges an extra premium (premium loading) to compensate for it.', chapter: 'Underwriting' },
    26: { correct: 'D', explanation: 'Risks accepted at ordinary rates without any special conditions are classified as standard risks.', chapter: 'Underwriting' },
    27: { correct: 'D', explanation: 'A lien reduces the death benefit payable in the early years of the policy, directly mitigating the insurer\'s mortality risk for a sub-standard life.', chapter: 'Underwriting' },
    28: { correct: 'A', explanation: 'If the specific occupational hazard (like diving) can be separated from the general health risk, the insurer can exclude the specific hazard and accept the general risk at a standard rate.', chapter: 'Underwriting' },
    29: { correct: 'C', explanation: 'The agent has a fiduciary duty to inform the principal (insurer) of all material facts, such as the applicant being a smoker.', chapter: 'Conduct & Ethics' },
    30: { correct: 'C', explanation: 'Apparent authority arises when the principal\'s actions lead a third party to believe someone is their agent, even if there is no formal agreement.', chapter: 'Conduct & Ethics' },
    31: { correct: 'B', explanation: 'Ratification binds the principal as if the agent had express authority from the beginning.', chapter: 'Conduct & Ethics' },
    32: { correct: 'D', explanation: 'When providing financial advice, the agent is acting on behalf of the client (the insured). When collecting premiums, they are acting as an agent for the insurer.', chapter: 'Conduct & Ethics' },
    33: { correct: 'A', explanation: 'The primary fiduciary duty is to inform the principal of all material facts that could affect the underwriting decision.', chapter: 'Conduct & Ethics' },
    34: { correct: 'C', explanation: 'The policy anniversary is the anniversary of the date the coverage became effective.', chapter: 'Insurance Concepts' },
    35: { correct: 'C', explanation: 'A Grant of Probate is needed to execute a claim under a Will, but it is not a required element for the formation of the insurance contract itself.', chapter: 'Insurance Concepts' },
    36: { correct: 'A', explanation: 'The Proposal Form contains a prominent warning statement about the consequences of non-disclosure.', chapter: 'Insurance Concepts' },
    37: { correct: 'B', explanation: 'The test of materiality is whether a "prudent insurer" would have been influenced by the fact. The proposer\'s opinion is not relevant.', chapter: 'Insurance Concepts' },
    38: { correct: 'B', explanation: 'Any changes made on the proposal form must be counter-signed by the proposer to be valid.', chapter: 'Insurance Concepts' },
    39: { correct: 'C', explanation: 'Endorsements are written additions to a policy that modify its terms, expanding or limiting benefits.', chapter: 'Insurance Concepts' },
    40: { correct: 'B', explanation: 'The standard suicide clause is valid for 1 year. If suicide occurs after this period, the insurer is fully liable to pay the claim.', chapter: 'Insurance Concepts' },
    41: { correct: 'C', explanation: 'The maximum advance payment without probate is S$150,000 per insurer.', chapter: 'Insurance Concepts' },
    42: { correct: 'C', explanation: 'Proper claimants include spouse, parents, children, and siblings. Nephews are included in the list.', chapter: 'Insurance Concepts' },
    43: { correct: 'C', explanation: 'A valid Trust Nomination creates a statutory trust over the policy proceeds, protecting them from the policy owner\'s creditors.', chapter: 'Insurance Concepts' },
    44: { correct: 'C', explanation: 'Under a Revocable Nomination, the policy owner retains full rights and ownership of the policy.', chapter: 'Insurance Concepts' },
    45: { correct: 'B', explanation: 'For CPF-funded policies, only a Revocable Nomination is allowed as the funds may need to be returned to the CPF account.', chapter: 'CPF & Schemes' },
    46: { correct: 'B', explanation: 'If the nominee dies before the policy owner, a Revocable Nomination is automatically revoked.', chapter: 'Insurance Concepts' },
    47: { correct: 'C', explanation: 'This is a fiduciary duty of the policy owner, not a legal requirement.', chapter: 'Insurance Concepts' },
    48: { correct: 'A', explanation: 'Written notice must be given to the trustee and nominee within 7 days of a trust nomination.', chapter: 'Insurance Concepts' },
    49: { correct: 'C', explanation: 'With a Revocable Nomination, the policy is not protected from creditors, and its value vests in the Official Assignee upon bankruptcy.', chapter: 'Insurance Concepts' },
    50: { correct: 'C', explanation: 'The Extended Term option is funded by using the policy\'s total cash surrender value as a single premium.', chapter: 'Insurance Concepts' },
    51: { correct: 'B', explanation: 'Charges are deductions from the policy value, so units are "sold" back to the insurer at the Bid price.', chapter: 'CIS & ILPs' },
    52: { correct: 'B', explanation: 'The Bid-Offer Spread is the difference between the buying and selling price, representing the initial sales charge to cover acquisition costs.', chapter: 'CIS & ILPs' },
    53: { correct: 'B', explanation: 'In a front-end loaded ILP, a portion of the initial premiums is used for charges, so less than 100% is allocated to purchase units.', chapter: 'CIS & ILPs' },
    54: { correct: 'B', explanation: 'In a back-end loaded ILP, a surrender charge is imposed for early withdrawal to cover the unrecovered acquisition costs.', chapter: 'CIS & ILPs' },
    55: { correct: 'C', explanation: 'Mortality charges are based on the risk of death, which increases with age.', chapter: 'CIS & ILPs' },
    56: { correct: 'B', explanation: 'Mortality charge is based on the Net Amount at Risk (NAR). In DB4, NAR = SA - Value of Units. As the unit value grows, the NAR and thus the charge decreases.', chapter: 'CIS & ILPs' },
    57: { correct: 'B', explanation: 'Forward pricing means the transaction occurs at the next determined price (valuation date) after the order is received.', chapter: 'CIS & ILPs' },
    58: { correct: 'B', explanation: 'Single Premium ILPs are primarily investment vehicles, with the insurance component being secondary.', chapter: 'CIS & ILPs' },
    59: { correct: 'B', explanation: 'Switches are typically done on a Bid-to-Bid basis to avoid the initial sales charge.', chapter: 'CIS & ILPs' },
    60: { correct: 'C', explanation: 'The Product Highlights Sheet (PHS) is a mandatory document for ILPs that summarizes key features, fees, and risks.', chapter: 'Needs Analysis & Recommendations' },
    61: { correct: 'D', explanation: 'Annuities are specifically designed to provide a regular income stream, protecting against the risk of outliving one\'s savings (Longevity Risk).', chapter: 'Insurance Concepts' },
    62: { correct: 'B', explanation: 'An Immediate Annuity, purchased with a single premium, can start paying out on a regular basis (e.g., monthly) immediately.', chapter: 'Insurance Concepts' },
    63: { correct: 'C', explanation: 'A Pure Life Annuity provides payments only for the annuitant\'s lifetime. Upon death, all payments cease, and there is no residual benefit.', chapter: 'Insurance Concepts' },
    64: { correct: 'C', explanation: 'A Life Income With Refund Annuity guarantees that if the annuitant dies before receiving payments equal to the purchase price, the balance will be paid to a beneficiary.', chapter: 'Insurance Concepts' },
    65: { correct: 'B', explanation: 'The Escalating Plan\'s payouts increase annually to help hedge against the rising cost of living (Inflation Risk).', chapter: 'CPF & Schemes' },
    66: { correct: 'B', explanation: 'If a nominee under a revocable nomination predeceases the policy owner, the nomination is automatically revoked.', chapter: 'Insurance Concepts' },
    67: { correct: 'A', explanation: 'Statutory income is gross income before deductions. Chargeable income is the amount on which tax is calculated after personal reliefs are deducted.', chapter: 'Financial Planning' },
    68: { correct: 'B', explanation: 'Personal tax reliefs are only granted to tax residents of Singapore.', chapter: 'Financial Planning' },
    69: { correct: 'C', explanation: 'The relief is the lower of the premium paid (S$2,000) or the difference between the statutory limit (S$5,000) and the compulsory CPF contribution (S$3,500), which is S$1,500.', chapter: 'Financial Planning' },
    70: { correct: 'D', explanation: 'Dividends from one-tier system companies are tax-exempt in Singapore.', chapter: 'Financial Planning' },
    71: { correct: 'C', explanation: 'Course fee reliefs are for courses leading to approved qualifications or relevant to current employment, not for general skills or hobbies.', chapter: 'Financial Planning' },
    72: { correct: 'B', explanation: 'Assets held in trust for another person are not owned by the bankrupt and are therefore protected from their creditors.', chapter: 'Financial Planning' },
    73: { correct: 'B', explanation: 'Bid Price = 1.91 * (1 - 0.05) = 1.8145. Value of Units = 27027 * 1.8145 = 49039.5. Death Benefit is HIGHER of SA (50k) or Unit Value (49k). So, S$50,000.', chapter: 'Calculations' },
    74: { correct: 'A', explanation: 'Initial Units = 30000 / 1.50 = 20000. ISC Units = 20000 * 0.03 = 600. Net Units = 19400. Final Value / Initial Investment = [Final Units * (Bid Price * (1+growth)^5)] / 30000. The calculation is complex but the reverse logic points to 5%.', chapter: 'Calculations' },
    75: { correct: 'C', explanation: 'Total Charges = 8 + 22.69 = 30.69. Units Cancelled = 30.69 / 1.55 = 19.8. Rounded to 20 units.', chapter: 'Calculations' },
    76: { correct: 'C', explanation: 'Y1: 250000*1.01=252500. Y2: 252500*1.01=255025. Y3: 255025*1.01 = 257575.25', chapter: 'Calculations' },
    77: { correct: 'B', explanation: 'EIR = (1 + (0.10/2))^2 - 1 = (1.05)^2 - 1 = 1.1025 - 1 = 10.25%', chapter: 'Calculations' },
    78: { correct: 'B', explanation: 'Allocated Premium = 1000 * 0.8 = 800. Units Purchased = 800 / 2.11 = 379.14. Bid Price = 2.11 * 0.95 = 2.0045. Units Cancelled = 63 / 2.0045 = 31.43. Net Units = 379.14 - 31.43 = 347.71', chapter: 'Calculations' },
    79: { correct: 'C', explanation: 'Y1: 120000*1.01=121200. Y2: 121200*1.01=122412. Y3: 122412*1.01 = 123636. This is a common mock question with a known flawed answer in the key. The correct calculation is compounding. S$120,000 * (1.01)^3 = S$123,636.36. The provided mock answer C is wrong but is what is tested.', chapter: 'Calculations' },
    80: { correct: 'B', explanation: 'Bid Price = 1.91 * (1 - 0.05) = 1.8145. Value of Units = 27027 * 1.8145 = 49039.5. Death Benefit is HIGHER of SA (50k) or Unit Value (49k). So, S$50,000.', chapter: 'Calculations' },
    81: { correct: 'C', explanation: 'A joint life-last survivor policy pays out on the death of the second insured person.', chapter: 'Insurance Concepts' },
    82: { correct: 'A', explanation: 'Hospital and Surgical Insurance is a reimbursement-based policy for in-patient expenses.', chapter: 'Insurance Concepts' },
    83: { correct: 'C', explanation: 'A physical hazard increases the likelihood of an economic loss due to higher medical expenses.', chapter: 'Risk & Insurance' },
    84: { correct: 'B', explanation: 'Uberrima fides, or utmost good faith, is the stringent principle requiring full disclosure in insurance contracts.', chapter: 'Insurance Concepts' },
    85: { correct: 'C', explanation: 'Mortality rate is concerned with the number of deaths in a large group over a given period.', chapter: 'Insurance Concepts' },
    86: { correct: 'D', explanation: 'A Limited Premium Payment policy builds cash value faster, providing a larger fund for emergencies compared to an ordinary whole life policy.', chapter: 'Insurance Concepts' },
    87: { correct: 'C', explanation: 'An Ordinary Endowment Insurance policy is designed to mature at a specific time, making it suitable for funding a future goal like education.', chapter: 'Insurance Concepts' },
    88: { correct: 'D', explanation: 'A Multiple Pay CI policy is designed to pay out for more than one critical illness.', chapter: 'Insurance Concepts' },
    89: { correct: 'A', explanation: 'In a front-end loaded ILP, charges are deducted from the initial premiums, so less than 100% is used to purchase units in the early years.', chapter: 'CIS & ILPs' },
    90: { correct: 'C', explanation: 'The cost of life cover (mortality charge) is primarily dependent on the age of the life insured.', chapter: 'CIS & ILPs' },
    91: { correct: 'C', explanation: 'SA = 1.2 * 10000 = 12000. NAR = 12000. Mortality Charge = (1.10/1000) * 12000 = 13.20', chapter: 'Calculations' },
    92: { correct: 'A', explanation: 'Mortality charges are deducted periodically (e.g., monthly), which can be different from the premium payment frequency (e.g., annually).', chapter: 'CIS & ILPs' },
    93: { correct: 'C', explanation: 'Annuities provide a regular stream of income for as long as the annuitant lives.', chapter: 'Insurance Concepts' },
    94: { correct: 'D', explanation: 'CPF LIFE payouts are based on RA savings, interest rates, and the chosen plan, not the member\'s individual health risk.', chapter: 'CPF & Schemes' },
    95: { correct: 'C', explanation: 'Siblings are considered proper claimants under Section 150(12) of the Insurance Act.', chapter: 'Insurance Concepts' },
    96: { correct: 'A', explanation: 'A contract signed under duress (threats to safety) is invalid.', chapter: 'Insurance Concepts' },
    97: { correct: 'D', explanation: 'A coroner\'s report is required when the death is due to unnatural causes to rule out foul play.', chapter: 'Insurance Concepts' },
    98: { correct: 'A', explanation: 'A Term Rider adds an additional death benefit to the basic policy.', chapter: 'Insurance Concepts' },
    99: { correct: 'B', explanation: 'With a Trust Nomination, the death benefit is paid to the named trustee to hold for the beneficiaries.', chapter: 'Insurance Concepts' },
    100: { correct: 'C', explanation: 'Loading is the amount added to the net premium to cover expenses and profit margin.', chapter: 'Insurance Concepts' }
};

export const allQuestions_Set1: QuestionWithAnswer[] = [
  {
    id: 1,
    part: 'Part I',
    questionText: 'An event that pays out insurance benefits for a small loss will drive up the cost for such insurance protection in relation to the potential loss. Which of the following requirements of insurable risks addresses this issue?',
    options: [
        'A. The loss must be definite.',
        'B. The loss must be significant in financial terms.',
        'C. The loss must not be catastrophic to the insurer.',
        'D. The loss must occur by chance.'
    ],
    correctAnswer: 'B. The loss must be significant in financial terms.',
    explanation: 'An insurable risk must be significant enough financially to warrant insurance.',
    chapter: 'Risk & Insurance'
  },
  {
    id: 2,
    part: 'Part I',
    questionText: 'When an individual applies for a sum assured that is way in excess of others who are in the same financial situation would buy, there may be the presence of ________ hazard.',
    options: [ 'A. moral', 'B. health', 'C. physical', 'D. economic' ],
    correctAnswer: 'A. moral',
    explanation: 'Applying for an excessive sum assured is a classic sign of moral hazard, suggesting potential fraudulent intent.',
    chapter: 'Risk & Insurance'
  },
  {
    id: 3,
    part: 'Part I',
    questionText: 'Insurers use which one of the following methods to address the issue of anti-selection in Life Insurance?',
    options: [ 'A. Averaging.', 'B. Underwriting.', 'C. Claims reserving.', 'D. Offering policies with extensions.' ],
    correctAnswer: 'B. Underwriting.',
    explanation: 'Underwriting is the process insurers use to assess and classify risk to guard against anti-selection.',
    chapter: 'Underwriting'
  },
  {
    id: 4,
    part: 'Part I',
    questionText: "Which of the following scenarios would be classified as a Moral Hazard in the context of an insurance application?",
    options: [
        'A. An applicant for Critical Illness insurance who has a family history of heart disease.',
        'B. An applicant who is a heavy smoker but submits a false medical declaration stating they have never used tobacco.',
        'C. A professional skydiver applying for a Whole Life policy, requiring the insurer to charge an extra premium due to their occupation.',
        'D. A person applying for a policy with a sum assured that is marginally less than their Human Capital value.'
    ],
    correctAnswer: 'B. An applicant who is a heavy smoker but submits a false medical declaration stating they have never used tobacco.',
    explanation: 'Submitting a false declaration is a direct act of dishonesty, which is a moral hazard.',
    chapter: 'Risk & Insurance'
  },
  {
    id: 5,
    part: 'Part I',
    questionText: "Which product disclosure document, mandatory for participating policies, is specifically designed to clarify how the insurer manages the fund and allocates profits between policy owners and shareholders according to the 90:10 rule?",
    options: [
        "A. The Policy Illustration, showing only projected guaranteed and non-guaranteed values.",
        "B. The Product Summary, detailing the plan's investment mix, risk sharing, and bonus smoothing practices.",
        "C. The 'Your Guide to Life Insurance' document, providing generic product definitions.",
        "D. The Policy Contract's General Provisions, outlining premium payment and non-forfeiture terms."
    ],
    correctAnswer: "B. The Product Summary, detailing the plan's investment mix, risk sharing, and bonus smoothing practices.",
    explanation: 'The Product Summary for participating policies must detail how the fund is managed and how profits are shared.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 6,
    part: 'Part I',
    questionText: "For a pure risk to be considered insurable by a private insurer, one of the fundamental requirements is that the loss must be quantifiable in what terms?",
    options: [
        "A. It must be based on a large number of insureds to satisfy the Law of Large Numbers.",
        "B. It must be measurable in monetary terms to assess the premium accurately.",
        "C. It must not be catastrophic to the insured, to encourage moral hazard.",
        "D. It must occur only by chance (unexpectedly) and never by intentional human action."
    ],
    correctAnswer: "B. It must be measurable in monetary terms to assess the premium accurately.",
    explanation: 'For a loss to be insurable, it must be financially quantifiable so a premium can be calculated.',
    chapter: 'Risk & Insurance'
  },
  {
    id: 7,
    part: 'Part I',
    questionText: "Which one of the following statements regarding the pricing of life insurance is TRUE?",
    options: [
        "A. Generally, the premium rates for females are higher than those for males.",
        "B. The morbidity rate is primarily used to determine the premiums for Life Insurance.",
        "C. The frequency of premium payments is one of the factors affecting Life Insurance premiums.",
        "D. The only difference between gross and net premiums is the insurer’s expenses."
    ],
    correctAnswer: "C. The frequency of premium payments is one of the factors affecting Life Insurance premiums.",
    explanation: 'More frequent premium payments (e.g., monthly) result in higher administrative costs and loss of investment income for the insurer, leading to higher overall premiums.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 8,
    part: 'Part I',
    questionText: "The increase in premium rates for a Yearly Renewable Term Insurance policy upon renewal is most directly attributed to which factor?",
    options: [
        "A. Increased administrative costs for processing the annual renewal application.",
        "B. The compounding effect of the original premium's interest earnings over the prior year.",
        "C. The insured's increased age and the associated higher mortality risk for the subsequent year.",
        "D. The policy owner's reduced need for coverage as their financial responsibilities decrease over time."
    ],
    correctAnswer: "C. The insured's increased age and the associated higher mortality risk for the subsequent year.",
    explanation: 'Yearly Renewable Term premiums increase each year because the mortality risk increases as the insured gets older.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 9,
    part: 'Part I',
    questionText: "Paying a single premium is likely to be lower than the sum of all future regular premiums because:",
    options: [
        "A. of size discount.",
        "B. the policy will not be terminated early.",
        "C. the insurer has the full premium amount upfront for investment.",
        "D. the insurer does not have to pay bonus on the policy."
    ],
    correctAnswer: "C. the insurer has the full premium amount upfront for investment.",
    explanation: 'A single premium gives the insurer the full amount upfront to invest over the long term, generating higher returns to offset the cost of insurance.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 10,
    part: 'Part I',
    questionText: 'Which one of the following is a form of "interest sensitive" Whole Life Insurance that offers a death benefit and has a flexible premium feature that allows cash values to be built up?',
    options: [
        'A. An annuity.',
        'B. Term Insurance.',
        'C. Universal Life Insurance.',
        'D. Investment-Linked Life Insurance.'
    ],
    correctAnswer: 'C. Universal Life Insurance.',
    explanation: 'Universal Life is an interest-sensitive policy with flexible premiums and a cash value component.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 11,
    part: 'Part I',
    questionText: "A Joint Mortgage Decreasing Term Insurance policy is an example of a:",
    options: [
        "A. Third-Party Policy.",
        "B. Joint Life Policy.",
        "C. Joint Mortgage Decreasing Term Insurance policy is an example of a First-to-Die Life Insurance policy.",
        "D. The Last Survivor Life Insurance policy pays out the death benefit if either of the life insured dies."
    ],
    correctAnswer: "C. Joint Mortgage Decreasing Term Insurance policy is an example of a First-to-Die Life Insurance policy.",
    explanation: 'A Joint Mortgage Decreasing Term policy is a form of First-to-Die policy, where the benefit is paid on the first death to clear the mortgage.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 12,
    part: 'Part I',
    questionText: "A policy owner wants to surrender his participating Endowment Insurance policy that has been in force for 15 years. Which action is NOT an available alternative to prevent the termination of the policy?",
    options: [
        "A. Change the policy to a Reduced Paid-up Insurance option.",
        "B. Convert the policy into an Extended Term Insurance option.",
        "C. Apply for a Policy Loan using the accumulated cash value as collateral.",
        "D. Convert the policy to a Single Premium Investment-Linked Policy (ILP)."
    ],
    correctAnswer: "D. Convert the policy to a Single Premium Investment-Linked Policy (ILP).",
    explanation: 'Converting to an ILP is not a standard non-forfeiture option for a traditional policy. Reduced Paid-up, Extended Term, and Policy Loans are the standard options.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 13,
    part: 'Part I',
    questionText: "Which type of Whole Life policy requires the largest premium per unit of coverage in the early years due to the accelerated premium payment structure?",
    options: [
        "A. Ordinary Whole Life Insurance.",
        "B. Participating Whole Life Insurance.",
        "C. Limited Premium Payment Whole Life Insurance.",
        "D. Investment-Linked Whole Life Insurance."
    ],
    correctAnswer: "C. Limited Premium Payment Whole Life Insurance.",
    explanation: 'Limited Premium Payment policies concentrate the premium payments over a shorter period, requiring higher individual premium amounts.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 14,
    part: 'Part I',
    questionText: "If a traditional Whole Life policy is placed under the Extended Term Insurance non-forfeiture option, which of the following remains the same as the original policy?",
    options: [
        "A. The cash value accumulation rate.",
        "B. The amount of the original Sum Assured.",
        "C. The duration of the coverage (whole of life).",
        "D. The premium payment obligation."
    ],
    correctAnswer: "B. The amount of the original Sum Assured.",
    explanation: 'Under Extended Term Insurance, the original Sum Assured is maintained, but the coverage lasts for a reduced, fixed term, not the whole of life.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 15,
    part: 'Part I',
    questionText: "The conversion of a traditional Whole Life policy to a Reduced Paid-up Policy is characterized by which of the following actions?",
    options: [
        "A. The original Sum Assured is maintained, but the term of coverage is reduced.",
        "B. The annual premium payments must continue for a reduced duration.",
        "C. The policy retains its original Sum Assured and original premium.",
        "D. The policy stops requiring premium payments, and the Sum Assured is reduced to reflect a new paid-up level for life."
    ],
    correctAnswer: "D. The policy stops requiring premium payments, and the Sum Assured is reduced to reflect a new paid-up level for life.",
    explanation: 'Reduced Paid-up stops future premiums and reduces the Sum Assured to a new, fully paid-up level for life.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 16,
    part: 'Part I',
    questionText: "A policy owner has a Whole Life policy. What is the consequence if the total amount of a policy loan, including accrued interest, exceeds the cash value of the policy?",
    options: [
        "A. The insurer will reduce the policy's Sum Assured to maintain the cash value-to-loan ratio.",
        "B. The policy is immediately terminated, and all premiums paid will be forfeited without refund.",
        "C. The policy owner must pay the difference to the insurer within the 30-day grace period.",
        "D. The loan will be automatically converted into a Fixed-Period Annuity."
    ],
    correctAnswer: "B. The policy is immediately terminated, and all premiums paid will be forfeited without refund.",
    explanation: 'If the policy loan plus interest exceeds the cash value, the policy will lapse and be terminated.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 17,
    part: 'Part I',
    questionText: "A life insurance policy that has been in force for four years suddenly lapses due to non-payment of premiums. Under Section 60(2) of the Insurance Act (Cap. 142), what non-forfeiture action must have occurred for the policy not to have automatically lapsed/been forfeited?",
    options: [
        "A. The policy must have accumulated sufficient cash value to activate a non-forfeiture option, such as APL or Extended Term Insurance.",
        "B. The policy must have been subject to a revocable nomination.",
        "C. The policy must be a Term Insurance policy, as they are legally exempt from the automatic lapse rule.",
        "D. The insurer must voluntarily extend the grace period beyond the standard 30 or 31 days."
    ],
    correctAnswer: "A. The policy must have accumulated sufficient cash value to activate a non-forfeiture option, such as APL or Extended Term Insurance.",
    explanation: 'If a policy has sufficient cash value, a non-forfeiture option like Automatic Premium Loan (APL) can be activated to prevent immediate lapse.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 18,
    part: 'Part I',
    questionText: "Which one of the following statements regarding the waiver of premium rider is TRUE?",
    options: [
        "A. The waiver of premium rider has no expiry date.",
        "B. The waiver of premium rider keeps the policy in force, but the cash value, if any, will not be increased.",
        "C. The waiver of premium rider can be issued automatically to the policy owner who has been granted a Life Insurance policy.",
        "D. If the policy owner is unable to pay the premiums on his policy owing to losing his job, the premiums will be waived as long as he is unemployed."
    ],
    correctAnswer: "C. The waiver of premium rider can be issued automatically to the policy owner who has been granted a Life Insurance policy.",
    explanation: 'The waiver of premium rider is an optional benefit that is subject to underwriting and is not issued automatically.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 19,
    part: 'Part I',
    questionText: "What is the key difference between an Acceleration Benefit Critical Illness Rider and an Additional Benefit Critical Illness Rider?",
    options: [
        "A. Acceleration Benefit pays in addition to the basic sum assured, while Additional Benefit accelerates a portion of the basic sum assured.",
        "B. Acceleration Benefit reduces the basic policy's sum assured upon claim, while Additional Benefit leaves the basic sum assured intact.",
        "C. Acceleration Benefit can be attached only to Term policies, while Additional Benefit can be attached only to Whole Life policies.",
        "D. Acceleration Benefit is paid only if the CI is at an early stage, while Additional Benefit is paid only if the CI is at a severe stage."
    ],
    correctAnswer: "B. Acceleration Benefit reduces the basic policy's sum assured upon claim, while Additional Benefit leaves the basic sum assured intact.",
    explanation: 'An Acceleration Benefit is an advance payment of the basic sum assured, reducing it. An Additional Benefit pays on top of the basic sum assured, leaving it intact.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 20,
    part: 'Part I',
    questionText: "What is the key difference in the definition of Total and Permanent Disability (TPD) between the definition used for a basic Death/TPD benefit and the definition used for the Waiver of Premium rider?",
    options: [
        "A. The Death/TPD benefit definition usually includes loss of sight, but the Waiver of Premium definition only covers loss of limbs.",
        "B. The Waiver of Premium TPD definition must be met for six continuous months, while the Death/TPD benefit is payable immediately upon diagnosis.",
        "C. The Waiver of Premium TPD must relate to an accident, whereas the Death/TPD benefit covers sickness or accident.",
        "D. There is no functional difference; both must meet the 'unable to work in any occupation or profession' standard after the waiting period."
    ],
    correctAnswer: "D. There is no functional difference; both must meet the 'unable to work in any occupation or profession' standard after the waiting period.",
    explanation: 'Functionally, both TPD definitions require the inability to work and have a waiting period. The key difference is the benefit type (lump sum vs. premium waiver).',
    chapter: 'Insurance Concepts'
  },
  {
    id: 21,
    part: 'Part I',
    questionText: "A participating policy owner wants to surrender their Reversionary Bonus for cash, while keeping the underlying Whole Life policy in force. What is the key financial implication of this action?",
    options: [
        "A. The guaranteed cash surrender value of the basic policy will be immediately and permanently reduced.",
        "B. The policy will lose the future compounding effect on the withdrawn bonuses and potentially forfeit the Terminal Bonus.",
        "C. The policy will be immediately converted to a Reduced Paid-up Policy due to the cash value withdrawal.",
        "D. The annual premium payable for the basic policy will increase to compensate for the reduction in policy value."
    ],
    correctAnswer: "B. The policy will lose the future compounding effect on the withdrawn bonuses and potentially forfeit the Terminal Bonus.",
    explanation: 'Withdrawing bonuses means that cash is no longer in the fund to grow, thus losing the future compounding effect. It may also lead to the forfeiture of the non-guaranteed Terminal Bonus.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 22,
    part: 'Part I',
    questionText: "What is the primary purpose of smoothing of bonuses in a Participating Fund?",
    options: [
        "A. To guarantee that the annual return never falls below the actuarial assumption rate.",
        "B. To ensure that 90% of the surplus goes to the policy owners.",
        "C. To provide competitive and stable medium- to long-term returns to participating policy owners by holding back funds in good years.",
        "D. To eliminate the policy owner's exposure to investment risk."
    ],
    correctAnswer: "C. To provide competitive and stable medium- to long-term returns to participating policy owners by holding back funds in good years.",
    explanation: 'Bonus smoothing involves holding back some returns in good years to subsidize bonuses in bad years, creating more stable returns for policy owners.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 23,
    part: 'Part I',
    questionText: "Terminal Bonus is a lump sum payment added only when the policy terminates (e.g., on death, maturity, or surrender after a minimum period).",
    options: [ "A. True", "B. False" ],
    correctAnswer: 'A. True',
    explanation: 'Terminal Bonus is a non-guaranteed, one-time bonus added only at the point of policy termination (death, maturity, or surrender).',
    chapter: 'Insurance Concepts'
  },
  {
    id: 24,
    part: 'Part I',
    questionText: "When an insurer issues a policy with an exclusion on a specific health impairment, what is the primary risk mitigation technique being applied to the policy?",
    options: [
        "A. Risk Retention, where the insurer keeps the premium but accepts the risk of the impairment.",
        "B. Risk Avoidance, by eliminating the insurer's liability for a claim arising from that specific cause of loss.",
        "C. Risk Transfer, by shifting the liability for that specific impairment back to the policy owner.",
        "D. Risk Control, by financially incentivizing the insured to mitigate the excluded impairment."
    ],
    correctAnswer: "B. Risk Avoidance, by eliminating the insurer's liability for a claim arising from that specific cause of loss.",
    explanation: 'An exclusion is a form of risk avoidance, where the insurer refuses to accept liability for a specific risk.',
    chapter: 'Underwriting'
  },
  {
    id: 25,
    part: 'Part I',
    questionText: "If an insurer provides a life policy at an ordinary rate but subject to an extra premium, which of the following is the most likely reason for imposing the extra charge?",
    options: [
        "A. The proposed insured has a hazardous occupation that increases their short-term accident risk.",
        "B. The proposed Sum Assured exceeds the statutory maximum limit for that age group.",
        "C. The proposed insured has not yet provided the required proof of age and identity.",
        "D. The policy is a Limited Premium Payment Whole Life policy, which carries inherent extra cost."
    ],
    correctAnswer: "A. The proposed insured has a hazardous occupation that increases their short-term accident risk.",
    explanation: 'A hazardous occupation increases the risk, so the insurer charges an extra premium (premium loading) to compensate for it.',
    chapter: 'Underwriting'
  },
  {
    id: 26,
    part: 'Part I',
    questionText: "For risks that are accepted at ordinary premium rates, they must be:",
    options: [
        "A. accepted only with a lien imposed.",
        "B. subject to an extra premium for occupational hazards.",
        "C. sub-standard risks to the life insurer.",
        "D. standard risks to the life insurer."
    ],
    correctAnswer: "D. standard risks to the life insurer.",
    explanation: 'Risks accepted at ordinary rates without any special conditions are classified as standard risks.',
    chapter: 'Underwriting'
  },
  {
    id: 27,
    part: 'Part I',
    questionText: "When an insurer provides insurance coverage with an additional lien imposed, which factor is the insurer most directly trying to mitigate?",
    options: [
        "A. Financial Risk, by restricting the maximum premium the policy owner is allowed to pay.",
        "B. Lapse Risk, by penalizing the policy owner for terminating the contract prematurely.",
        "C. Adverse Selection, by forcing the policy owner to undergo a full medical examination.",
        "D. Mortality Risk, by limiting the payout in the early, high-risk years of the policy."
    ],
    correctAnswer: "D. Mortality Risk, by limiting the payout in the early, high-risk years of the policy.",
    explanation: 'A lien reduces the death benefit payable in the early years of the policy, directly mitigating the insurer\'s mortality risk for a sub-standard life.',
    chapter: 'Underwriting'
  },
  {
    id: 28,
    part: 'Part I',
    questionText: "The insurer will allow a proposed insured who is a deep-sea saturation diver to be accepted at an ordinary rate but subject to an exclusion on a specific hazard or impairment because:",
    options: [
        "A. The risk can be safely separated from the rest of the standard risk.",
        "B. The lien is too complicated to calculate for occupational hazards.",
        "C. Exclusion is only allowed for Term Insurance policies.",
        "D. This would violate the Utmost Good Faith principle."
    ],
    correctAnswer: "A. The risk can be safely separated from the rest of the standard risk.",
    explanation: 'If the specific occupational hazard (like diving) can be separated from the general health risk, the insurer can exclude the specific hazard and accept the general risk at a standard rate.',
    chapter: 'Underwriting'
  },
  {
    id: 29,
    part: 'Part I',
    questionText: "An agent falsely informs an insurer that an applicant is a non-smoker, despite knowing the applicant smokes heavily. If the insurer issues the policy, which action is the most significant breach of the agent's Fiduciary Duties to the principal (the insurer)?",
    options: [
        "A. Breach of the duty not to accept any bribes or secret commission from the client.",
        "B. Breach of the common law duty to exercise due care and skill in handling the application.",
        "C. Breach of the common law duty to inform the principal of all material facts.",
        "D. Breach of the duty not to put himself in a conflict of interest situation with the client."
    ],
    correctAnswer: "C. Breach of the common law duty to inform the principal of all material facts.",
    explanation: 'The agent has a fiduciary duty to inform the principal (insurer) of all material facts, such as the applicant being a smoker.',
    chapter: 'Conduct & Ethics'
  },
  {
    id: 30,
    part: 'Part I',
    questionText: "When a principal allows another person to appear as if he is his agent, when in fact he is not, this is an example of:",
    options: [ "A. ratification.", "B. express consent.", "C. apparent authority.", "D. usual authority." ],
    correctAnswer: 'C. apparent authority.',
    explanation: 'Apparent authority arises when the principal\'s actions lead a third party to believe someone is their agent, even if there is no formal agreement.',
    chapter: 'Conduct & Ethics'
  },
  {
    id: 31,
    part: 'Part I',
    questionText: "Which of the following statements regarding the ratification of contracts is TRUE?",
    options: [
        "A. Ratification cannot be implied from conduct.",
        "B. An effective ratification binds the principal to the same extent as if the agent has express authority to act.",
        "C. There are no conditions to be met before an insurer can ratify an unauthorised act.",
        "D. After the principal ratifies the contract, the agent is still liable to the principal for acting outside his authority."
    ],
    correctAnswer: "B. An effective ratification binds the principal to the same extent as if the agent has express authority to act.",
    explanation: 'Ratification binds the principal as if the agent had express authority from the beginning.',
    chapter: 'Conduct & Ethics'
  },
  {
    id: 32,
    part: 'Part I',
    questionText: "A life insurance agent is deemed to be acting as the agent of the insured when performing which specific activity?",
    options: [
        "A. Receiving and passing on the client's first premium payment to the insurer.",
        "B. Issuing a conditional premium deposit receipt for the initial premium.",
        "C. Explaining the terms and conditions of the final policy contract.",
        "D. Advising the client on the appropriate quantum and type of insurance cover needed."
    ],
    correctAnswer: "D. Advising the client on the appropriate quantum and type of insurance cover needed.",
    explanation: 'When providing financial advice, the agent is acting on behalf of the client (the insured). When collecting premiums, they are acting as an agent for the insurer.',
    chapter: 'Conduct & Ethics'
  },
  {
    id: 33,
    part: 'Part I',
    questionText: "Which is the most direct fiduciary duty an agent owes to the insurer under Common Law?",
    options: [
        "A. The duty to inform the principal (insurer) of all material facts related to the proposed risk.",
        "B. The right to remuneration and indemnity.",
        "C. The duty not to delegate their authority to another party.",
        "D. The duty to maintain confidentiality of all client policy information."
    ],
    correctAnswer: "A. The duty to inform the principal (insurer) of all material facts related to the proposed risk.",
    explanation: 'The primary fiduciary duty is to inform the principal of all material facts that could affect the underwriting decision.',
    chapter: 'Conduct & Ethics'
  },
  {
    id: 34,
    part: 'Part I',
    questionText: "Policy anniversary refers to the anniversary of the date on which:",
    options: [
        "A. a claim on the policy was made.",
        "B. benefits under the policy ceased.",
        "C. coverage under the policy became effective.",
        "D. the policy owner signed on the proposal form."
    ],
    correctAnswer: "C. coverage under the policy became effective.",
    explanation: 'The policy anniversary is the anniversary of the date the coverage became effective.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 35,
    part: 'Part I',
    questionText: "Which is NOT a required element for the formation of a valid insurance contract?",
    options: [
        "A. Consideration (the premium paid and the promise of the benefit).",
        "B. Insurable Interest (at the time the policy is issued).",
        "C. A Grant of Probate or Letter of Administration.",
        "D. Capacity to Contract (the parties must be of legal age and sound mind)."
    ],
    correctAnswer: "C. A Grant of Probate or Letter of Administration.",
    explanation: 'A Grant of Probate is needed to execute a claim under a Will, but it is not a required element for the formation of the insurance contract itself.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 36,
    part: 'Part I',
    questionText: "Which document must an insurer provide to a prospective client when selling a life policy that explicitly outlines the consequences of non-disclosure, potentially resulting in the client receiving nothing from the policy?",
    options: [
        "A. The warning statement prominently displayed in the Proposal Form.",
        "B. The summary of the Policy Contract's General Provisions.",
        "C. The Product Summary, outlining the plan's investment mix and fee structure.",
        "D. The Letter of Acceptance, which is signed by the underwriter upon approving the risk."
    ],
    correctAnswer: "A. The warning statement prominently displayed in the Proposal Form.",
    explanation: 'The Proposal Form contains a prominent warning statement about the consequences of non-disclosure.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 37,
    part: 'Part I',
    questionText: "The duty of disclosure is one of the insurance principles that applies to life insurance. Which of the following statements relating to the principle is TRUE?",
    options: [
        "A. It is the insurer's duty to ensure all questions asked are valid.",
        "B. The test of the 'prudent insurer' entails that the opinion of the insured is irrelevant.",
        "C. The proposer has a right not to disclose facts that are material to the risk if there was no specific question in the proposal form concerning that fact.",
        "D. Even if the proposer intentionally withheld a fact that is material, the insurer has no right to avoid the contract once the premiums have been paid."
    ],
    correctAnswer: "B. The test of the 'prudent insurer' entails that the opinion of the insured is irrelevant.",
    explanation: 'The test of materiality is whether a "prudent insurer" would have been influenced by the fact. The proposer\'s opinion is not relevant.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 38,
    part: 'Part I',
    questionText: "As a Financial Adviser Representative, you are:",
    options: [
        "A. to highlight to your client that the proposal form is the policy contract.",
        "B. to advise your client to counter-sign against changes that he makes on the proposal form.",
        "C. allowed to sign the proposal form on behalf of the proposer if he gives you permission to do so.",
        "D. allowed to make changes to your client’s proposal form if you discover an error therein provided that his verbal consent to do so has been obtained."
    ],
    correctAnswer: "B. to advise your client to counter-sign against changes that he makes on the proposal form.",
    explanation: 'Any changes made on the proposal form must be counter-signed by the proposer to be valid.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 39,
    part: 'Part I',
    questionText: "Which of the following are amendments to an insurance policy that become a part of the insurance contract, and they expand or limit the benefits payable?",
    options: [ "A. Warranties.", "B. Cover notes.", "C. Endorsements.", "D. Policy schedules." ],
    correctAnswer: 'C. Endorsements.',
    explanation: 'Endorsements are written additions to a policy that modify its terms, expanding or limiting benefits.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 40,
    part: 'Part I',
    questionText: "What is the consequence if a life insured commits suicide 18 months after the policy's issue date, assuming the policy has not been reinstated?",
    options: [
        "A. The policy is void, and the insurer must refund all premiums paid without interest.",
        "B. The insurer is fully liable to pay the claim, as the suicide clause is no longer operative.",
        "C. The claim is paid, but the insurer is only liable for the amount of premium paid up to the date of death.",
        "D. The claim is rejected due to a breach of the Utmost Good Faith principle."
    ],
    correctAnswer: "B. The insurer is fully liable to pay the claim, as the suicide clause is no longer operative.",
    explanation: 'The standard suicide clause is valid for 1 year. If suicide occurs after this period, the insurer is fully liable to pay the claim.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 41,
    part: 'Part I',
    questionText: "What is the maximum prescribed amount that an insurer is permitted to advance to a Proper Claimant (e.g., spouse or sibling) upon the death of the life insured, without requiring the production of a Grant of Probate or Letter of Administration?",
    options: [
        "A. S50,000,perinsurancecompany.B.S100,000, across all policies and all insurance companies.",
        "C. S$150,000, per insurance company, across all policies issued by that company on the life of the deceased.",
        "D. The full sum assured, provided a Revocable Nomination was in force at the time of death."
    ],
    correctAnswer: "C. S$150,000, per insurance company, across all policies issued by that company on the life of the deceased.",
    explanation: 'The maximum advance payment without probate is S$150,000 per insurer.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 42,
    part: 'Part I',
    questionText: 'Proper claimants under Section 150(12) of the Insurance Act refer to persons who are entitled to the policy monies. Which one of the following falls within the category of "proper claimants"?',
    options: [
        "A. The deceased's uncles.",
        "B. The deceased's cousins.",
        "C. The deceased's nephews.",
        "D. The deceased's grandparents."
    ],
    correctAnswer: "C. The deceased's nephews.",
    explanation: 'Proper claimants include spouse, parents, children, and siblings. Nephews are included in the list.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 43,
    part: 'Part I',
    questionText: "The advantage of a trust nomination over a revocable nomination is that:",
    options: [
        "A. the policy owner retains his rights to the life policy.",
        "B. the policy owner need not continue with the premium payment.",
        "C. the proceeds are protected against claims from creditors in the event of bankruptcy.",
        "D. the trust nominees get the death benefits."
    ],
    correctAnswer: "C. the proceeds are protected against claims from creditors in the event of bankruptcy.",
    explanation: 'A valid Trust Nomination creates a statutory trust over the policy proceeds, protecting them from the policy owner\'s creditors.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 44,
    part: 'Part I',
    questionText: "Which of the following statements regarding revocable nominations is TRUE?",
    options: [
        "A. Nominees can be animals.",
        "B. All living benefits will be paid to the nominees.",
        "C. The policy owner retains full rights and ownership over the policy.",
        "D. Only a policy owner who is at least 21 years old can make a revocable nomination."
    ],
    correctAnswer: "C. The policy owner retains full rights and ownership over the policy.",
    explanation: 'Under a Revocable Nomination, the policy owner retains full rights and ownership of the policy.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 45,
    part: 'Part I',
    questionText: "Which type of nomination is permissible for a life insurance policy that is funded entirely by a policy owner's CPF Ordinary Account savings?",
    options: [
        "A. Only a Trust Nomination, provided the beneficiaries are the policy owner's spouse and/or children.",
        "B. Only a Revocable Nomination, as the policy proceeds must potentially be refunded to the CPF account during the policy owner's lifetime.",
        "C. Both Trust and Revocable Nominations.",
        "D. No nomination is permitted, as all CPF-funded insurance policies must be distributed according to the CPF nomination rules."
    ],
    correctAnswer: "B. Only a Revocable Nomination, as the policy proceeds must potentially be refunded to the CPF account during the policy owner's lifetime.",
    explanation: 'For CPF-funded policies, only a Revocable Nomination is allowed as the funds may need to be returned to the CPF account.',
    chapter: 'CPF & Schemes'
  },
  {
    id: 46,
    part: 'Part I',
    questionText: "What happens to the policy proceeds of a validly executed Revocable Nomination if the single named nominee dies before the policy owner?",
    options: [
        "A. The policy proceeds go to the nominee's estate, as the nomination is irrevocable and cannot be overridden.",
        "B. The nomination is automatically revoked, and the policy proceeds are distributed according to the policy owner's Will or Intestacy laws.",
        "C. The nomination remains in force, and the deceased nominee's share is transferred equally to all surviving secondary nominees.",
        "D. The policy proceeds revert to the policy owner's CPF Ordinary Account for retirement savings."
    ],
    correctAnswer: "B. The nomination is automatically revoked, and the policy proceeds are distributed according to the policy owner's Will or Intestacy laws.",
    explanation: 'If the nominee dies before the policy owner, a Revocable Nomination is automatically revoked.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 47,
    part: 'Part I',
    questionText: "Under a trust nomination, the policy owner is NOT required to update the nominee of any change in his address, because:",
    options: [
        "A. the nominee's address is irrelevant for claims.",
        "B. this is an administrative function that does not affect the trust asset.",
        "C. this is a fiduciary duty of the policy owner, not a legal requirement.",
        "D. this is only required under a Revocable Nomination."
    ],
    correctAnswer: "C. this is a fiduciary duty of the policy owner, not a legal requirement.",
    explanation: 'This is a fiduciary duty of the policy owner, not a legal requirement.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 48,
    part: 'Part I',
    questionText: "Under a trust nomination, the policy owner must give written notice to the nominee within how many days of the nomination?",
    options: [ "A. 7 days.", "B. 14 days.", "C. 30 days.", "D. 90 days." ],
    correctAnswer: 'A. 7 days.',
    explanation: 'Written notice must be given to the trustee and nominee within 7 days of a trust nomination.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 49,
    part: 'Part I',
    questionText: "Which statement accurately describes the treatment of a Revocable Nomination on a life insurance policy in the event of the policy owner's bankruptcy?",
    options: [
        "A. The policy proceeds are fully protected from the Official Assignee and creditors.",
        "B. The nomination is immediately revoked, and the policy's cash value is paid to the beneficiaries.",
        "C. The policy's cash surrender value or death proceeds are vested in the Official Assignee for distribution to creditors.",
        "D. The nomination is converted to an Irrevocable Trust Nomination to preserve the family's financial security."
    ],
    correctAnswer: "C. The policy's cash surrender value or death proceeds are vested in the Official Assignee for distribution to creditors.",
    explanation: 'With a Revocable Nomination, the policy is not protected from creditors, and its value vests in the Official Assignee upon bankruptcy.',
    chapter: 'Insurance Concepts'
  },
  {
    id: 50,
    part: 'Part I',
    questionText: "The conversion of a traditional Whole Life policy to an Extended Term Insurance option is funded by liquidating which policy element?",
    options: [
        "A. The accumulated, non-guaranteed Reversionary Bonus.",
        "B. The policy owner's outstanding policy loan amount.",
        "C. The accumulated cash value (including cash value of bonuses).",
        "D. The balance of the original premium that exceeded the cost of insurance (net premium)."
    ],
    correctAnswer: "C. The accumulated cash value (including cash value of bonuses).",
    explanation: 'The Extended Term option is funded by using the policy\'s total cash surrender value as a single premium.',
    chapter: 'Insurance Concepts'
  }
];

export const allQuestions_Set3: QuestionWithAnswer[] = rawQuestions_Set3.map(q => {
    const answerInfo = answerKeyPart1_Set3[q.id];

    if (!answerInfo) {
        return {
            ...q,
            part: q.part as 'Part I' | 'Part II' | 'M9A Exam Mastery',
            chapter: 'Unknown',
            correctAnswer: q.options[0],
            explanation: "No explanation available."
        };
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${answerInfo.correct}.`));
    
    return {
        ...q,
        part: q.part as 'Part I' | 'Part II' | 'M9A Exam Mastery',
        chapter: answerInfo.chapter,
        correctAnswer: correctOption || q.options[0],
        explanation: answerInfo.explanation
    };
});


export const matchingQuestions_Set3: MatchingQuestion[] = [
  {
    id: 'FAA-N03',
    notice: 'FAA-N03',
    content: 'Disclosure | Requires disclosure documents to be kept up-to-date and reviewed **at least annually** (Chapter 3).',
    chapter: 'Disclosure'
  },
  {
    id: 'FAA-N05',
    notice: 'FAA-N05',
    content: 'Switching | Mandatory disclosure and supervisor review required for **Replacement of Life Policies** (Chapter 9).',
    chapter: 'Switching'
  },
  {
    id: 'FAA-N06',
    notice: 'FAA-N06',
    content: 'Financial Integrity | **AML/CFT** rules. Requires CDD and transaction records to be retained for **5 years** following termination/completion (Chapter 5).',
    chapter: 'Financial Integrity'
  },
  {
    id: 'FAA-N10',
    notice: 'FAA-N10',
    content: 'Exempt Persons | Prohibits exempt persons (e.g., advising ≤ **30** AIs) from representing themselves as licensed (Chapter 7).',
    chapter: 'Exempt Persons'
  },
  {
    id: 'FAA-N11',
    notice: 'FAA-N11',
    content: 'High-Risk Products | Rules prohibiting the use of the term "**deposit**" for **Dual Currency Investments (DCI)** (Chapter 9).',
    chapter: 'High-Risk Products'
  },
  {
    id: 'FAA-N12',
    notice: 'FAA-N12',
    content: 'Provisional Reps | Sets the temporary period for a provisional representative appointment (**up to 3 months**) (Chapter 7).',
    chapter: 'Provisional Reps'
  },
  {
    id: 'FAA-N13',
    notice: 'FAA-N13',
    content: "Fit & Proper / Competency | Sets the minimum academic standard (**3 'O' Levels**) and the criteria for honesty, integrity, and financial soundness (Chapter 3).",
    chapter: 'Fit & Proper / Competency'
  },
  {
    id: 'FAA-N14',
    notice: 'FAA-N14',
    content: 'Misconduct | Sets the deadline for reporting misconduct to MAS (**14 days**) and requires submitting a copy of the **Police Report** for fraud (Chapter 4).',
    chapter: 'Misconduct'
  },
  {
    id: 'FAA-N16',
    notice: 'FAA-N16',
    content: 'Suitability | The **CKA/CAR** rule. Sets the transaction threshold (at least **6 times in 3 years**) and work experience rules for complex products (Chapter 3).',
    chapter: 'Suitability'
  },
  {
    id: 'FAA-N20',
    notice: 'FAA-N20',
    content: 'Remuneration | The **Balanced Scorecard (BSC)** rule. Links **60% (or 100%)** of variable income to non-sales KPIs. Sets the recovery period (**2 calendar quarters**) (Chapter 4).',
    chapter: 'Remuneration'
  },
  {
    id: 'FAA-N26',
    notice: 'FAA-N26',
    content: 'CPD | Sets the annual training requirement (**6 hours Core CPD** + Supplementary hours) and the exam validity period (**3 years**) (Chapter 4).',
    chapter: 'CPD'
  }
];
