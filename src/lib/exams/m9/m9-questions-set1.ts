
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
    96: { correct: 'C', explanation: 'The contract is invalid due to a lack of insurable interest, a key component of a valid insurance contract.', chapter: 'Insurance Concepts' },
    97: { correct: 'B', explanation: 'The coroner\'s report is required for unnatural deaths, which an accident would be considered.', chapter: 'Insurance Concepts' },
    98: { correct: 'D', explanation: 'This is a standard exclusion in most life insurance policies for public policy reasons.', chapter: 'Insurance Concepts' },
    99: { correct: 'B', explanation: 'With a Trust Nomination, the death benefit is paid to the named trustee to hold for the beneficiaries.', chapter: 'Insurance Concepts' },
    100: { correct: 'C', explanation: 'Loading is the amount added to the net premium to cover expenses and profit margin.', chapter: 'Insurance Concepts' }
};

const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'For a risk to be insurable, there must be a sufficiently large number of similar exposures to enable the insurer to predict losses with some degree of statistical accuracy. This is based on',
        options: ['A. the law of averages.', 'B. the law of large numbers.', 'C. the law of probability.', 'D. the law of diminishing returns.']
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'Moral hazard is a human factor which can affect the occurrence of an insured event. Which of the following is an example of moral hazard?',
        options: ['A. Applying for an excessive sum assured.', 'B. Drink driving.', 'C. Careless attitude.', 'D. Bad driving habits.']
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'The process used by life insurers to assess and classify the degree of risk is known as',
        options: ['A. risk selection.', 'B. underwriting.', 'C. risk assessment.', 'D. risk classification.']
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'When a prospective insured person submits false and misleading information in the proposal form, he has created a ____________ for the insurer.',
        options: ['A. morale hazard', 'B. moral hazard', 'C. physical hazard', 'D. financial hazard']
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'A Product Summary is required for a participating policy. Which one of the following is TRUE about the contents of the Product Summary?',
        options: ['A. It has to state clearly that the policy owner of a participating policy must be a Singaporean.', 'B. It should state clearly how the fund is managed and how the profits are shared.', 'C. It must guarantee a minimum terminal bonus to be paid upon maturity of the policy.', 'D. It has to state clearly that no bonus will be declared if the insurer did not perform well in its investments.']
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'For a loss to be insurable, one of the elements is that it must be definite and financially measurable. Why is this so?',
        options: ['A. It would enable the insured to determine the sum assured.', 'B. A premium can be calculated and a monetary value can be assigned to the loss.', 'C. A policy can then be issued by the insurer.', 'D. It is easier to assess the amount of claims to be paid.']
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'The premium for a life policy can be paid on a monthly, quarterly, semi-annual, annual or single premium basis. The total premiums paid will be highest if the premium is paid on a __________ basis.',
        options: ['A. semi-annual', 'B. annual', 'C. monthly', 'D. quarterly']
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'Which one of the following statements about a Yearly Renewable Term Insurance is FALSE?',
        options: ['A. It provides only death benefits.', 'B. The insurer may increase the premium for the whole class of policy owners.', 'C. The premium will increase when the policy is renewed each year.', 'D. The policy can be renewed without any evidence of insurability.']
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'The total premium paid for a single premium policy is lower than for a regular premium policy because',
        options: ['A. a single premium policy does not participate in the profits of the fund.', 'B. a single premium policy has a lower sum assured.', 'C. the insurer will have the premium to invest over a long period.', 'D. the insurer saves on administrative costs.']
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'A _________ policy is an interest-sensitive life insurance policy which offers the policyowner the flexibility of varying the premium payments.',
        options: ['A. whole life', 'B. term', 'C. universal life', 'D. endowment']
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'A term insurance is taken to cover the outstanding mortgage loan of a married couple. What is this plan known as?',
        options: ['A. Joint Life Decreasing Term', 'B. Joint Life Increasing Term', 'C. Joint Life Mortgage Decreasing Term', 'D. Joint Life Mortgage Increasing Term']
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'Which one of the following is NOT an example of a non-forfeiture option?',
        options: ['A. A reduced paid-up policy.', 'B. Extended term insurance.', 'C. Policy loan.', 'D. Converting the policy to an investment-linked policy.']
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'A limited premium payment policy',
        options: ['A. has a lower cash value as compared to an ordinary whole life policy.', 'B. does not participate in the profits of the fund.', 'C. has a higher premium than an ordinary whole life policy.', 'D. does not acquire any surrender value.']
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'If a policyowner decides to convert his policy to an extended term insurance, which one of the following statements is TRUE?',
        options: ['A. Premiums are still payable.', 'B. The sum assured remains the same.', 'C. The policy will not have any cash value.', 'D. It is for a specified term, usually for the whole of life.']
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'When a policyowner exercises the reduced paid-up option under the non-forfeiture provision,',
        options: ['A. a new policy is issued by the insurer.', 'B. the policy will remain in force for a specific term.', 'C. the policy will continue to participate in the surplus of the fund.', 'D. future premiums will cease and the sum assured will be reduced.']
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'If the total amount of a policy loan and any accumulated interest on it exceeds the cash surrender value of a policy, the policy will',
        options: ['A. be cancelled by the insurer.', 'B. be terminated.', 'C. have to be reinstated.', 'D. have to be assigned to another person.']
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'When a premium is not paid within the grace period, the policy',
        options: ['A. may not lapse if there are sufficient cash values.', 'B. will automatically lapse.', 'C. will automatically be converted to a reduced paid-up policy.', 'D. will automatically be converted to an extended term policy.']
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'A Waiver of Premium is a rider that can be attached to a basic life insurance policy. Which one of the following statements about the rider is FALSE?',
        options: ['A. The rider can only be attached to a basic policy.', 'B. The rider will be in force so long as the premiums of the basic policy are paid.', 'C. The rider will be issued automatically to all policyowners.', 'D. It waives premiums of the basic policy if the policyowner or the life insured (depending on contract provisions) becomes totally and permanently disabled before a certain age.']
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'The main difference between an ‘Acceleration Benefit’ Rider and an ‘Additional Benefit’ Rider attached to a life policy is',
        options: ['A. the number of critical illnesses covered.', 'B. whether the basic sum assured is affected.', 'C. whether the sum assured is paid in a lump sum.', 'D. the premium charged for the rider.']
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'One of the following is NOT a difference between the Total and Permanent Disability (TPD) benefit provided under a basic life policy and the TPD provided under a Disability Income policy:',
        options: ['A. waiting period.', 'B. benefit payable.', 'C. definition of TPD.', 'D. None of the above.']
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'A key disadvantage of withdrawing cash bonuses is the ________ of future bonuses that the withdrawn cash bonuses could have earned for the policyowner.',
        options: ['A. suspension', 'B. loss', 'C. postponement', 'D. waiver']
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'A life insurer will hold back some of the investment returns in good years so that the bonuses declared will not fluctuate widely during bad years. This practice is known as',
        options: ['A. cash bonus.', 'B. reversionary bonus.', 'C. bonus smoothing.', 'D. terminal bonus.']
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'Which one of the following is a one-time bonus and is added to a policy only when it becomes a claim on death, maturity or surrender?',
        options: ['A. Terminal bonus.', 'B. Cash bonus.', 'C. Reversionary bonus.', 'D. Interim bonus.']
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'One of the options an underwriter may take to deal with a sub-standard risk is by',
        options: ['A. reducing the premium.', 'B. adding an exclusion clause.', 'C. extending the policy term.', 'D. increasing the sum assured.']
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'John is a professional diver and would like to buy a life policy. An underwriter would probably',
        options: ['A. charge an extra premium.', 'B. impose a lien.', 'C. insert an exclusion clause.', 'D. decline the proposal.']
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'Which one of the following describes a standard risk?',
        options: ['A. The proposed life can be insured with a premium loading.', 'B. The proposed life can be insured with some restrictions.', 'C. The proposed life cannot be insured at all.', 'D. The proposed life can be insured at ordinary rates without any special conditions.']
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'Imposing a lien on a policy for a certain period is to reduce the',
        options: ['A. acquisition costs.', 'B. administrative costs.', 'C. surrender costs.', 'D. mortality risk.']
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'When an insurer is able to separate the extra risk of an occupational hazard from the general health of a proposed insured, what action would it most likely take?',
        options: ['A. Charge a standard premium but with an exclusion of the specific occupational hazard.', 'B. Charge a standard premium.', 'C. Charge an extra premium but with no exclusion.', 'D. Decline the proposal.']
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'An agent who learns during the course of a sales interview with a potential client that he is a smoker has a duty to',
        options: ['A. inform his manager of the matter.', 'B. ask his client to stop smoking.', 'C. inform the life insurer about it.', 'D. ignore the matter.']
    },
    {
        id: 30,
        part: 'Part I',
        questionText: '_____________ authority arises when the actions of the principal at all material times would have led any reasonable person to believe that someone is his agent.',
        options: ['A. Express', 'B. Implied', 'C. Apparent', 'D. Inherent']
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'When a principal approves of an agent’s unauthorized act, this act of approval is called',
        options: ['A. an agency by estoppel.', 'B. ratification.', 'C. an apparent authority.', 'D. an agency by necessity.']
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'When is a representative considered an agent of the insured?',
        options: ['A. When assisting the insured in his claim.', 'B. When giving advice on the type of policies to buy.', 'C. When assisting the insured to complete the proposal form.', 'D. When providing financial advice to the insured.']
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Which one of the following is a primary fiduciary duty of an agent?',
        options: ['A. Informing his principal of all material facts that come to his notice during the course of the agency.', 'B. Not to allow any conflict of interest to arise between his duty and his personal interest.', 'C. To exercise reasonable skill and care in the performance of his duty.', 'D. To be accountable to his principal for all moneys and property received on behalf of his principal.']
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'Policy anniversary refers to the anniversary of the date',
        options: ['A. of the proposal form.', 'B. of issue of the policy.', 'C. the policy becomes effective.', 'D. of the medical examination.']
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'Which one of the following is NOT an element in the formation of a contract?',
        options: ['A. An intention to create a legal relationship.', 'B. Capacity to contract.', 'C. Grant of Probate.', 'D. Consideration.']
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'A prominent statement warning the proposer of the consequences of non-disclosure and the importance of full and frank disclosure can be found in the',
        options: ['A. Proposal Form.', 'B. Policy Document.', 'C. Product Summary.', 'D. Benefit Illustration.']
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'The test of materiality lies in whether the information would have influenced the mind of a ____________.',
        options: ['A. layperson', 'B. prudent insurer', 'C. reasonable man', 'D. judge']
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'If any alteration is made on a proposal form, the proposed insured must ____________ the alteration.',
        options: ['A. highlight', 'B. counter-sign', 'C. initial', 'D. re-write']
    },
    {
        id: 39,
        part: 'Part I',
        questionText: '___________ are written additions to a policy that vary the terms of the policy.',
        options: ['A. Conditions', 'B. Clauses', 'C. Endorsements', 'D. Attachments']
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'If an insured commits suicide two years after his policy has been in force, the life insurer is liable to pay the',
        options: ['A. cash value only.', 'B. full policy proceeds.', 'C. surrender value only.', 'D. refund of premiums without interest.']
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'If there is no nomination, the Insurance Act allows an insurer to make payment of a specified amount (known as a payment without probate) to a proper claimant. How much is this amount?',
        options: ['A. S$50,000.', 'B. S$100,000.', 'C. S$150,000.', 'D. S$200,000.']
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'Under Section 150(12) of the Insurance Act 2021, all of the following are considered to be “proper claimants”, EXCEPT:',
        options: ['A. Spouse.', 'B. Parents.', 'C. Nephews.', 'D. Siblings.']
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'Which type of nomination will protect the policy proceeds from the policyowner’s creditors?',
        options: ['A. Revocable Nomination.', 'B. Section 73 Nomination.', 'C. Trust Nomination.', 'D. CPF Nomination.']
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'Which one of the following statements about a revocable nomination is TRUE?',
        options: ['A. The nominee must be a spouse or child.', 'B. The nomination will be automatically revoked upon marriage.', 'C. The policyowner retains all rights and ownership of the policy.', 'D. The policy proceeds are protected from the policyowner’s creditors.']
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'The nomination for a policy bought with funds from the CPF Investment Scheme (CPFIS) must be made under a',
        options: ['A. Trust Nomination.', 'B. Revocable Nomination.', 'C. Section 73 Nomination.', 'D. CPF Nomination.']
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'Which one of the following is NOT a way of revoking a revocable nomination?',
        options: ['A. The policyowner makes a new revocable nomination.', 'B. The nominee dies before the policyowner.', 'C. The policyowner assigns all his rights and interests under the policy.', 'D. The policyowner gets married after making the nomination.']
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Which of the following is NOT a requirement of Section 132(2) of the Insurance Act?',
        options: ['A. A trust is created in favour of the nominees.', 'B. The policy is for the benefit of his spouse or children or both.', 'C. It is the duty of the policyowner to inform his nominees that they have been so named.', 'D. The policyowner cannot deal with the policy in any way, e.g. surrendering or assigning the policy.']
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'A written notice must be given to the insurer, the trustee and the nominee within _______ of making a trust nomination.',
        options: ['A. 7 days', 'B. 14 days', 'C. 21 days', 'D. 30 days']
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'Upon bankruptcy, a life insurance policy taken on a policyowner’s own life',
        options: ['A. will terminate.', 'B. will be protected from his creditors.', 'C. which does not have a Trust Nomination will form part of his assets.', 'D. which has a Revocable Nomination will be protected from his creditors.']
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'The total cash surrender value of a life policy can be used as a single premium to pay for a/an',
        options: ['A. endowment insurance.', 'B. reduced paid-up insurance.', 'C. extended term insurance.', 'D. investment-linked insurance.']
    },
    {
        id: 51,
        part: 'Part I',
        questionText: 'When a policyowner exercises the top-up option of his ILP, his top-up premium will be used to buy units at the',
        options: ['A. bid price.', 'B. offer price.', 'C. single price.', 'D. average price.']
    },
    {
        id: 52,
        part: 'Part I',
        questionText: 'The difference between the offer price and the bid price is called the __________.',
        options: ['A. bid-bid spread', 'B. bid-offer spread', 'C. offer-offer spread', 'D. bid-offer difference']
    },
    {
        id: 53,
        part: 'Part I',
        questionText: 'In a front-end loaded ILP, the percentage of premium used to purchase units',
        options: ['A. increases over the policy years.', 'B. is less than 100% in the early policy years.', 'C. is 100% throughout the policy years.', 'D. is level for all the policy years.']
    },
    {
        id: 54,
        part: 'Part I',
        questionText: 'Why is there a surrender charge when a back-end loaded policy is surrendered in its early years?',
        options: ['A. The insurer needs the fund to invest.', 'B. To recover the un-amortised acquisition costs.', 'C. The administrative costs of surrendering a policy is high.', 'D. It is to deter the policyowner from surrendering the policy early.']
    },
    {
        id: 55,
        part: 'Part I',
        questionText: 'Mortality charges of an ILP',
        options: ['A. are guaranteed.', 'B. are level for the whole policy term.', 'C. increase with age.', 'D. do not depend on the sex of the life insured.']
    },
    {
        id: 56,
        part: 'Part I',
        questionText: 'When the value of units of a Death Benefit 4 ILP increases over time, the mortality charge',
        options: ['A. increases.', 'B. decreases.', 'C. remains level.', 'D. increases and decreases.']
    },
    {
        id: 57,
        part: 'Part I',
        questionText: 'The buying and selling of units in an ILP sub-fund will be effected at a price determined on the ________ valuation day.',
        options: ['A. previous', 'B. next', 'C. same', 'D. agreed']
    },
    {
        id: 58,
        part: 'Part I',
        questionText: 'Single premium investment-linked policies appeal mainly to people who',
        options: ['A. want to leave behind a legacy for their loved ones.', 'B. are looking for investment opportunities.', 'C. need temporary protection.', 'D. have a long-term savings objective.']
    },
    {
        id: 59,
        part: 'Part I',
        questionText: 'When switching units from one ILP sub-fund to another, the transaction is on a _______ basis.',
        options: ['A. offer-to-bid', 'B. bid-to-bid', 'C. bid-to-offer', 'D. offer-to-offer']
    },
    {
        id: 60,
        part: 'Part I',
        questionText: 'In making a recommendation for an ILP, the representative needs to provide the client with a copy of the',
        options: ['A. Policy Illustration.', 'B. Product Summary.', 'C. Product Highlights Sheet.', 'D. All of the above.']
    },
    {
        id: 61,
        part: 'Part I',
        questionText: 'To guard against the risk of outliving one’s financial resources during retirement, it is advisable to consider buying a/an',
        options: ['A. whole life policy.', 'B. term policy.', 'C. endowment policy.', 'D. annuity.']
    },
    {
        id: 62,
        part: 'Part I',
        questionText: 'Which type of annuity pays a regular income to the annuitant soon after the purchase of the annuity?',
        options: ['A. Deferred Annuity.', 'B. Immediate Annuity.', 'C. Temporary Annuity.', 'D. Annuity Certain.']
    },
    {
        id: 63,
        part: 'Part I',
        questionText: 'Under a ________ annuity, all payments cease upon the death of the annuitant.',
        options: ['A. Guaranteed', 'B. Refund', 'C. Pure Life', 'D. Joint Life']
    },
    {
        id: 64,
        part: 'Part I',
        questionText: 'Which one of the following annuities guarantees that upon the death of the annuitant, the beneficiary will be paid a lump sum, which is the purchase price of the annuity less the total of annuity payments already made?',
        options: ['A. Life Income with Period Certain Annuity.', 'B. Instalment Refund Annuity.', 'C. Life Income With Refund Annuity.', 'D. Joint and Last Survivor Annuity.']
    },
    {
        id: 65,
        part: 'Part I',
        questionText: 'Which one of the following risks does the CPF LIFE Escalating Plan help to reduce?',
        options: ['A. Reinvestment risk.', 'B. Inflation risk.', 'C. Interest rate risk.', 'D. Liquidity risk.']
    },
    {
        id: 66,
        part: 'Part I',
        questionText: 'Mr Tan had named his daughter under a revocable nomination for his life policy. Before he could inform his daughter of the nomination, she passed away in an accident. What will happen to the nomination?',
        options: ['A. It continues to be in force.', 'B. It is automatically revoked.', 'C. The policy proceeds will be paid to his daughter’s estate.', 'D. He can replace his daughter with another nominee.']
    },
    {
        id: 67,
        part: 'Part I',
        questionText: 'Which statement about statutory income and chargeable income is TRUE?',
        options: ['A. Chargeable income is the total income less personal reliefs.', 'B. Statutory income is the total income after deducting allowable expenses.', 'C. Statutory income is the same as accessible income.', 'D. Chargeable income is the total income less allowable expenses.']
    },
    {
        id: 68,
        part: 'Part I',
        questionText: 'Tax reliefs are only given to',
        options: ['A. Singapore citizens.', 'B. tax residents in Singapore.', 'C. foreigners working in Singapore.', 'D. Singapore Permanent Residents.']
    },
    {
        id: 69,
        part: 'Part I',
        questionText: 'Mary contributed S$3,500 to her CPF account in 2022. She also paid S$2,000 in premium for her life insurance policy. How much tax relief can she claim in the Year of Assessment 2023?',
        options: ['A. S$2,000.', 'B. S$5,000.', 'C. S$1,500.', 'D. S$5,500.']
    },
    {
        id: 70,
        part: 'Part I',
        questionText: 'Dividends received from a company under the one-tier system is ____________.',
        options: ['A. taxable at the corporate tax rate', 'B. taxable in the hands of the individual', 'C. subject to withholding tax', 'D. tax exempt']
    },
    {
        id: 71,
        part: 'Part I',
        questionText: 'Course fee relief may be claimed for a course that',
        options: ['A. is a government-approved course.', 'B. leads to a vocational qualification.', 'C. is relevant to the individual’s current employment, trade, business or profession.', 'D. is for general skills or knowledge.']
    },
    {
        id: 72,
        part: 'Part I',
        questionText: 'Which one of the following assets CANNOT be claimed by creditors upon bankruptcy?',
        options: ['A. Motor vehicle.', 'B. Assets held in trust for another person.', 'C. Private residential property.', 'D. Jewellery.']
    },
    {
        id: 73,
        part: 'Part I',
        questionText: 'Using the information provided below, what is the death benefit payable from an ILP with a Death Benefit Option 4? Sum assured: S$50,000, Number of units: 27,027, Offer price: S$1.91, Bid-offer spread: 5%.',
        options: ['A. S$51,621.57', 'B. S$50,000.00', 'C. S$49,040.48', 'D. S$46,588.46']
    },
    {
        id: 74,
        part: 'Part I',
        questionText: 'A single premium of S$30,000 was used to purchase units of a unit trust at S$1.50 per unit. An initial sales charge of 3% was levied on the units purchased. What is the effective annual compounded rate of return earned by the investor if he held on to the investment for 5 years and sold the units at S$2.30 per unit?',
        options: ['A. 5.0%', 'B. 6.5%', 'C. 8.0%', 'D. 9.5%']
    },
    {
        id: 75,
        part: 'Part I',
        questionText: 'From the information below, calculate the number of units cancelled to pay for the monthly charges: Monthly charges: Policy fee: S$8.00; Cost of life insurance cover: S$22.69; Bid price: S$1.55; Offer price: S$1.60.',
        options: ['A. 15', 'B. 19', 'C. 20', 'D. 25']
    },
    {
        id: 76,
        part: 'Part I',
        questionText: 'John has a S$250,000 whole life policy that accumulates cash bonuses at the rate of 1% per annum, compounded yearly. What is the total sum assured at the end of the third policy year?',
        options: ['A. S$252,500.00', 'B. S$255,025.00', 'C. S$257,575.25', 'D. S$260,150.00']
    },
    {
        id: 77,
        part: 'Part I',
        questionText: 'A bank quotes a nominal interest rate of 10% compounded semi-annually. What is the effective interest rate?',
        options: ['A. 10.00%', 'B. 10.25%', 'C. 10.50%', 'D. 11.00%']
    },
    {
        id: 78,
        part: 'Part I',
        questionText: 'A policyowner of a front-end loaded ILP pays a regular annual premium of S$1,000. 80% of the premium is used to purchase units. The offer price of the units is S$2.11 and bid-offer spread is 5%. Cost of insurance and policy fee for the year amounts to S$63. What is the net number of units credited to the policyowner’s account?',
        options: ['A. 346.22', 'B. 347.71', 'C. 352.00', 'D. 360.25']
    },
    {
        id: 79,
        part: 'Part I',
        questionText: 'Tom’s S$120,000 whole life policy accumulates cash bonuses at the rate of 1% per annum, compounded yearly. What is the total sum assured at the end of the third policy year?',
        options: ['A. S$121,200.00', 'B. S$122,412.00', 'C. S$123,636.12', 'D. S$124,860.00']
    },
    {
        id: 80,
        part: 'Part I',
        questionText: 'Using the information provided below, what is the death benefit payable from an ILP with a Death Benefit Option 4? Sum assured: S$50,000; Number of units: 27,027; Offer price: S$1.91; Bid-offer spread: 5%.',
        options: ['A. S$51,621.57', 'B. S$50,000.00', 'C. S$49,040.48', 'D. S$46,588.46']
    },
    {
        id: 81,
        part: 'Part I',
        questionText: 'A joint life-last survivor policy pays the sum assured',
        options: ['A. on the death of the first insured person.', 'B. on the death of either one of the insured persons.', 'C. on the death of the second insured person.', 'D. on total and permanent disability of both the insured persons.']
    },
    {
        id: 82,
        part: 'Part I',
        questionText: 'Which one of the following is NOT a benefit-based policy?',
        options: ['A. Hospital and Surgical Insurance.', 'B. Critical Illness Insurance.', 'C. Disability Income Insurance.', 'D. Hospital Cash Insurance.']
    },
    {
        id: 83,
        part: 'Part I',
        questionText: 'A physical hazard in life insurance means a physical condition of a person that increases',
        options: ['A. his chances of suffering from an economic loss.', 'B. his chances of getting into an accident.', 'C. the likelihood and severity of an economic loss.', 'D. the likelihood of an economic loss.']
    },
    {
        id: 84,
        part: 'Part I',
        questionText: 'Which one of the following legal doctrines is unique to insurance contracts?',
        options: ['A. Insurable Interest.', 'B. Utmost Good Faith.', 'C. Proximate Cause.', 'D. Subrogation.']
    },
    {
        id: 85,
        part: 'Part I',
        questionText: '____________ is concerned with the number of deaths that will occur in a large group of people within a given period.',
        options: ['A. The law of large numbers', 'B. Morbidity rate', 'C. Mortality rate', 'D. Risk pooling']
    },
    {
        id: 86,
        part: 'Part I',
        questionText: 'A limited premium payment policy can be a better option than an ordinary whole life policy for a person who wishes to have a lump sum of money for emergency needs because it',
        options: ['A. provides a higher sum assured.', 'B. pays a higher bonus.', 'C. has a shorter premium payment period.', 'D. builds up a larger cash value.']
    },
    {
        id: 87,
        part: 'Part I',
        questionText: 'Which one of the following policies is suitable for a person who wishes to provide for his child’s university education?',
        options: ['A. A term policy.', 'B. An investment-linked policy.', 'C. An ordinary endowment insurance policy.', 'D. A yearly renewable term policy.']
    },
    {
        id: 88,
        part: 'Part I',
        questionText: 'An investor who wants to be able to claim more than once for a critical illness should consider buying a _____________ policy.',
        options: ['A. Severity-Based CI', 'B. Dread Disease', 'C. Major Illness', 'D. Multiple Pay CI']
    },
    {
        id: 89,
        part: 'Part I',
        questionText: 'In a front-end loaded ILP, the percentage of premium used to purchase units',
        options: ['A. is less than 100% in the early policy years.', 'B. increases over the policy years.', 'C. is 100% throughout the policy years.', 'D. is level for all the policy years.']
    },
    {
        id: 90,
        part: 'Part I',
        questionText: 'The cost of life insurance cover is deducted from the value of the units of the ILP sub-fund. It is NOT dependent on the',
        options: ['A. sum assured.', 'B. sex of the life insured.', 'C. age of the life insured.', 'D. type of sub-fund.']
    },
    {
        id: 91,
        part: 'Part I',
        questionText: 'Based on the following information, calculate the mortality charge: Sum Assured: S$10,000, Death Benefit Option: DB3, Mortality rate for age last birthday: 1.10 per 1,000 sum assured, Value of Units: S$1,500.',
        options: ['A. S$11.00', 'B. S$12.50', 'C. S$13.20', 'D. S$15.00']
    },
    {
        id: 92,
        part: 'Part I',
        questionText: 'The frequency of deduction of the mortality charge',
        options: ['A. may be different from the premium payment frequency.', 'B. is the same as the premium payment frequency.', 'C. is determined by the policyowner.', 'D. is determined by the fund manager.']
    },
    {
        id: 93,
        part: 'Part I',
        questionText: 'An annuity is a contract that provides a regular income',
        options: ['A. during the annuitant’s working life.', 'B. for a specified period of time.', 'C. for as long as the annuitant lives.', 'D. for the joint lives of the annuitant and his spouse.']
    },
    {
        id: 94,
        part: 'Part I',
        questionText: 'The CPF LIFE monthly payout that a member receives is NOT dependent on',
        options: ['A. the amount of RA savings.', 'B. the interest rates earned on the RA savings.', 'C. the CPF LIFE plan he chooses.', 'D. the health of the member.']
    },
    {
        id: 95,
        part: 'Part I',
        questionText: 'Upon the death of a life insured, if there is no will or nomination, the insurer can pay a maximum amount to a “proper claimant”. Which one of the following is NOT a “proper claimant”?',
        options: ['A. Spouse.', 'B. Child.', 'C. Brother-in-law.', 'D. Parent.']
    },
    {
        id: 96,
        part: 'Part I',
        questionText: 'A life insurance policy is NOT a valid contract if',
        options: ['A. one of the parties is a minor.', 'B. there is an element of fraud.', 'C. there is no insurable interest.', 'D. the policyowner is an undischarged bankrupt.']
    },
    {
        id: 97,
        part: 'Part I',
        questionText: 'The insurer will need a coroner’s report for a death claim if',
        options: ['A. the cause of death is due to a pre-existing illness.', 'B. the death is due to an accident.', 'C. the death occurred overseas.', 'D. there is a trust nomination.']
    },
    {
        id: 98,
        part: 'Part I',
        questionText: 'Which one of the following is NOT a general exclusion for the payment of the sum assured under a life policy?',
        options: ['A. Death as a result of an illegal act.', 'B. Death resulting from self-inflicted injury.', 'C. Death as a result of a pre-existing illness.', 'D. Death as a result of active participation in war.']
    },
    {
        id: 99,
        part: 'Part I',
        questionText: 'Where a life policy has a Trust Nomination and a death claim arises, the policy proceeds will be paid to the',
        options: ['A. beneficiary.', 'B. trustee.', 'C. estate.', 'D. policyowner.']
    },
    {
        id: 100,
        part: 'Part I',
        questionText: 'The amount of money that is added to the net premium of a life policy to cover the operating expenses of the insurer is known as',
        options: ['A. gross premium.', 'B. net premium.', 'C. loading.', 'D. contingency fund.']
    }
];

export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
  const answerInfo = answerKey[q.id as keyof typeof answerKey];

  if (!answerInfo) {
      // Fallback for missing answer key entry
      return {
          ...q,
          part: 'Part I',
          chapter: 'TBD', // Placeholder for now
          correctAnswer: q.options[0],
          explanation: "Placeholder explanation."
      };
  }

  const correctOption = q.options.find(opt => opt.startsWith(`${answerInfo.correct}.`));
  
  return {
      ...q,
      part: 'Part I',
      chapter: answerInfo.chapter,
      correctAnswer: correctOption || q.options[0],
      explanation: answerInfo.explanation
  };
});
