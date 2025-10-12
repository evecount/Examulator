
import type { QuestionWithAnswer } from '../../types';

// The answer key should map the question id to the correct option letter.
const answerKeyPart1_Set1: { [key: number]: string } = {
    1: 'B', 2: 'A', 3: 'B', 4: 'B', 5: 'B', 6: 'B', 7: 'C', 8: 'C', 9: 'C', 10: 'C',
    11: 'C', 12: 'D', 13: 'C', 14: 'B', 15: 'D', 16: 'B', 17: 'A', 18: 'C', 19: 'B', 20: 'D',
    21: 'B', 22: 'C', 23: 'A', 24: 'B', 25: 'A', 26: 'D', 27: 'D', 28: 'A', 29: 'C', 30: 'C',
    31: 'B', 32: 'D', 33: 'A', 34: 'C', 35: 'C', 36: 'A', 37: 'B', 38: 'B', 39: 'C', 40: 'B',
    41: 'C', 42: 'C', 43: 'C', 44: 'C', 45: 'B', 46: 'B', 47: 'C', 48: 'A', 49: 'C', 50: 'C'
};

const answerKeyPart2_Set1: { [key: number]: string } = {
    51: 'B', 52: 'B', 53: 'B', 54: 'B', 55: 'C', 56: 'B', 57: 'B', 58: 'B', 59: 'B', 60: 'C',
    61: 'D', 62: 'B', 63: 'C', 64: 'C', 65: 'B', 66: 'B', 67: 'A', 68: 'B', 69: 'C', 70: 'D',
    71: 'C', 72: 'A', 73: 'B', 74: 'A', 75: 'C', 76: 'C', 77: 'B', 78: 'B', 79: 'C', 80: 'B',
    81: 'C', 82: 'A', 83: 'C', 84: 'B', 85: 'C', 86: 'D', 87: 'C', 88: 'D', 89: 'A', 90: 'C',
    91: 'C', 92: 'A', 93: 'C', 94: 'D', 95: 'C', 96: 'A', 97: 'D', 98: 'A', 99: 'B', 100: 'C'
};


// Paste the raw questions for Set 1 here.
const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation'>[] = [
  {
    id: 1,
    part: 'Part I',
    questionText: 'An event that pays out insurance benefits for a small loss will drive up the cost for such insurance protection in relation to the potential loss. Which of the following requirements of insurable risks addresses this issue?',
    options: [
        'A. The loss must be definite.',
        'B. The loss must be significant in financial terms.',
        'C. The loss must not be catastrophic to the insurer.',
        'D. The loss must occur by chance.'
    ]
  },
  {
    id: 2,
    part: 'Part I',
    questionText: 'When an individual applies for a sum assured that is way in excess of others who are in the same financial situation would buy, there may be the presence of ________ hazard.',
    options: [ 'A. moral', 'B. health', 'C. physical', 'D. economic' ]
  },
  {
    id: 3,
    part: 'Part I',
    questionText: 'Insurers use which one of the following methods to address the issue of anti-selection in Life Insurance?',
    options: [ 'A. Averaging.', 'B. Underwriting.', 'C. Claims reserving.', 'D. Offering policies with extensions.' ]
  },
  {
    id: 4,
    part: 'Part I',
    questionText: 'Which of the following scenarios would be classified as a Moral Hazard in the context of an insurance application?',
    options: [
        'A. An applicant for Critical Illness insurance who has a family history of heart disease.',
        'B. An applicant who is a heavy smoker but submits a false medical declaration stating they have never used tobacco.',
        'C. A professional skydiver applying for a Whole Life policy, requiring the insurer to charge an extra premium due to their occupation.',
        'D. A person applying for a policy with a sum assured that is marginally less than their Human Capital value.'
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    id: 23,
    part: 'Part I',
    questionText: "Terminal Bonus is a lump sum payment added only when the policy terminates (e.g., on death, maturity, or surrender after a minimum period).",
    options: [ "A. True", "B. False" ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    id: 30,
    part: 'Part I',
    questionText: "When a principal allows another person to appear as if he is his agent, when in fact he is not, this is an example of:",
    options: [ "A. ratification.", "B. express consent.", "C. apparent authority.", "D. usual authority." ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    id: 39,
    part: 'Part I',
    questionText: "Which of the following are amendments to an insurance policy that become a part of the insurance contract, and they expand or limit the benefits payable?",
    options: [ "A. Warranties.", "B. Cover notes.", "C. Endorsements.", "D. Policy schedules." ]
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
    ]
  },
  {
    id: 41,
    part: 'Part I',
    questionText: "What is the maximum prescribed amount that an insurer is permitted to advance to a Proper Claimant (e.g., spouse or sibling) upon the death of the life insured, without requiring the production of a Grant of Probate or Letter of Administration?",
    options: [
        "A. S50,000,perinsurancecompany.B.S100,000, across all policies and all insurance companies.",
        "C. S$150,000, per insurance company, across all policies issued by that company on the life of the deceased.",
        "D. The full sum assured, provided a Revocable Nomination was in force at the time of death."
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    id: 48,
    part: 'Part I',
    questionText: "Under a trust nomination, the policy owner must give written notice to the nominee within how many days of the nomination?",
    options: [ "A. 7 days.", "B. 14 days.", "C. 30 days.", "D. 90 days." ]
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
    ]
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
    ]
  },
  {
    id: 51,
    part: 'Part II',
    questionText: "In the context of the ILP unit allocation, why is the Bid Price used for unit cancellation when administrative or mortality charges are deducted?",
    options: [
        "A. To ensure that the policy owner pays the highest possible price for the unit cancellation.",
        "B. Because the Bid Price is the price at which the insurer buys back (cashes out) units from the policy owner.",
        "C. Because the Bid Price reflects the net value after deducting the annual sub-fund management fee.",
        "D. To align with the forward pricing convention, which always uses the lower of the Bid or Offer Price."
    ]
  },
  {
    id: 52,
    part: 'Part II',
    questionText: "In the context of the ILP unit pricing, the principle 'Buy at Offer, Sell at Bid' (BOSB) is primarily designed to recover which of the following costs?",
    options: [
        "A. The recurrent mortality and administrative charges.",
        "B. The one-off distribution and acquisition costs (Initial Sales Charge).",
        "C. The fixed annual sub-fund management fees.",
        "D. The full investment risk assumed by the policy owner."
    ]
  },
  {
    id: 53,
    part: 'Part II',
    questionText: "In a Regular Premium ILP with a front-end loaded structure, what characteristic applies to the percentage of premium allocated to purchase units in the initial policy years?",
    options: [
        "A. It is exactly 100% of the premium from year one, plus bonus units.",
        "B. It is less than 100% of the premium, with the remainder used to pay distribution and administrative costs.",
        "C. It is calculated using the Bid Price to reduce the perceived cost to the policy owner.",
        "D. It is entirely dependent on the investment performance of the underlying sub-fund."
    ]
  },
  {
    id: 54,
    part: 'Part II',
    questionText: "If a Regular Premium ILP is structured with a back-end load, what is the primary consequence if the policy owner surrenders the policy in the early years?",
    options: [
        "A. They receive 100% of the premium paid to date, as all premiums were allocated from inception.",
        "B. A substantial surrender charge is deducted from the unit value to recoup the insurer's upfront acquisition costs.",
        "C. The policy is automatically converted to an Extended Term Insurance policy for a fixed number of years.",
        "D. The unit allocation rate is retrospectively adjusted downwards to compensate for the early termination."
    ]
  },
  {
    id: 55,
    part: 'Part II',
    questionText: "What is the primary factor that causes the Insurance Coverage Charges (Mortality Charges) to typically increase year-by-year for an older ILP policy owner?",
    options: [
        "A. The policy owner's decreasing investment returns due to shifting funds into lower-risk assets.",
        "B. The mandatory conversion of the policy from DB4 to DB3 upon reaching a specified age.",
        "C. The actuarially increasing risk of death and illness as the life insured's age advances.",
        "D. The policy owner's increased premium allocation to compensate for rising administrative expenses."
    ]
  },
  {
    id: 56,
    part: 'Part II',
    questionText: "In the calculation of a Regular Premium ILP with DB4 (Higher of Units or Sum Assured), why is the mortality charge typically lower than in a DB3 calculation (Units + Sum Assured)?",
    options: [
        "A. The Sum Assured in DB4 is always set at a lower amount than in a comparable DB3 structure.",
        "B. The mortality charge is only applied to the Net Amount at Risk (Sum Assured minus Value of Units).",
        "C. The mortality charge is funded by the Bid-Offer Spread, which is only charged once at policy inception.",
        "D. The mortality charge is only applied to the portion of the death benefit that is guaranteed."
    ]
  },
  {
    id: 57,
    part: 'Part II',
    questionText: "Under a Regular Premium ILP using forward pricing, how is the exact number of units allocated to the policy owner determined when a premium payment is made?",
    options: [
        "A. By reference to the Bid Price published on the date the premium is received by the insurer.",
        "B. By the Offer Price established on the next valuation date immediately following the receipt of the premium.",
        "C. By the Net Asset Value (NAV) of the sub-fund at the time the client's cheque clears the bank.",
        "D. By the average of the Bid and Offer prices over the previous 30 days."
    ]
  },
  {
    id: 58,
    part: 'Part II',
    questionText: "A Single Premium Investment-Linked Policy (ILP) is typically utilized for which purpose, rather than being a primary driver of the death benefit?",
    options: [
        "A. It is primarily used as a temporary income replacement plan due to its low initial cost.",
        "B. It is primarily designed as a wealth accumulation and investment vehicle with an ancillary (secondary) protection element.",
        "C. It is designed to maximize the mortality charge by using a DB3 calculation method.",
        "D. It is designed to guarantee a capital return due to its single lump sum upfront payment."
    ]
  },
  {
    id: 59,
    part: 'Part II',
    questionText: "When switching investments from one ILP sub-fund to another, the transaction is most commonly executed on which price basis?",
    options: [
        "A. Offer-to-Offer, to ensure the full value of the investment is retained during the transfer.",
        "B. Bid-to-Bid, to avoid re-applying the initial sales charge (Bid-Offer Spread) on the sale and purchase.",
        "C. NAV (Net Asset Value) at the time of switching, to provide the most transparent market value.",
        "D. Bid-to-Offer, to compensate the insurer for administrative costs associated with the transfer."
    ]
  },
  {
    id: 60,
    part: 'Part II',
    questionText: "Which product disclosure document, mandatory for ILPs, is specifically designed to clarify the unbundled fees and charges, and the fact that returns are not guaranteed?",
    options: [ "A. Policy Illustration.", "B. Policy Contract.", "C. Product Highlights Sheet (PHS).", "D. Product Summary." ]
  },
  {
    id: 61,
    part: 'Part II',
    questionText: "Which type of insurance policy is specifically designed to provide income to hedge against Longevity Risk?",
    options: [ "A. Term Insurance.", "B. Universal Life Insurance.", "C. Endowment Insurance.", "D. Annuities." ]
  },
{
    id: 62,
    part: 'Part II',
    questionText: "Which of the following statements regarding an Immediate Annuity is TRUE?",
    options: [
        "A. The annuity owner can make premium payments on a regular basis.",
        "B. The annuity payouts made by the insurer can be on a monthly basis.",
        "C. The annuity payments can begin only 5 years after the policy start date.",
        "D. The annuity owner is not allowed to cancel the policy before the annuity payments commence."
    ]
},
{
    id: 63,
    part: 'Part II',
    questionText: "If an annuity owner dies after the payout period has commenced on a Pure Life Annuity, what benefit is the beneficiary entitled to receive?",
    options: [
        "A. The difference between the purchase price and the total annuity payments already made.",
        "B. The guaranteed minimum annuity payments for the remainder of the period certain.",
        "C. No further benefits, and the policy is immediately terminated.",
        "D. The cash surrender value of the annuity."
    ]
},
{
    id: 64,
    part: 'Part II',
    questionText: "Which annuity payout structure guarantees a lifetime income but eliminates the risk of premature death resulting in a total loss of the remaining initial capital?",
    options: [
        "A. Pure Life Annuity.",
        "B. Fixed Period Payment Annuity.",
        "C. Life Income With Refund Annuity.",
        "D. Life Annuity With Period Certain."
    ]
},
{
    id: 65,
    part: 'Part II',
    questionText: "The increase in monthly payouts for the CPF LIFE Escalating Plan is designed to mitigate which financial risk?",
    options: [ "A. Investment Risk.", "B. Inflation Risk (Purchasing Power Risk).", "C. Longevity Risk.", "D. Mortality Risk." ]
},
{
    id: 66,
    part: 'Part II',
    questionText: "What happens to the policy proceeds of a validly executed Revocable Nomination if the single named nominee dies before the policy owner?",
    options: [
        "A. The policy proceeds go to the nominee's estate.",
        "B. The nomination is automatically revoked, and the policy proceeds are distributed according to the policy owner's Will or Intestacy laws.",
        "C. The nomination remains in force, and the deceased nominee's share is transferred equally to all surviving secondary nominees.",
        "D. The policy proceeds revert to the policy owner's CPF Ordinary Account for retirement savings."
    ]
},
{
    id: 67,
    part: 'Part II',
    questionText: "Which of the following describes the most accurate difference between Statutory Income and Chargeable Income for a resident individual taxpayer?",
    options: [
        "A. Statutory Income is the income before allowable expenses; Chargeable Income is the amount after personal reliefs are deducted.",
        "B. Statutory Income is derived from a trade or business; Chargeable Income is derived from employment.",
        "C. Statutory Income is based on the current tax year; Chargeable Income is based on the preceding year's income.",
        "D. Statutory Income is reduced by allowances; Chargeable Income is reduced by rebates."
    ]
},
{
    id: 68,
    part: 'Part II',
    questionText: "Which of the following statements regarding income tax reliefs in Singapore is TRUE?",
    options: [
        "A. Step-children are not eligible for Qualifying Child Relief.",
        "B. Personal Reliefs are granted only to resident individuals.",
        "C. The Foreign Maid Levy is three times the amount of maid levy paid.",
        "D. Course fees reliefs are eligible for recreational or leisure related courses."
    ]
},
{
    id: 69,
    part: 'Part II',
    questionText: "A self-employed resident individual calculates their total compulsory CPF contribution to be S$3,500 for the previous year. If the statutory limit for Life Insurance Relief is S$5,000, what is the maximum amount of life insurance premium they can claim relief for, assuming they paid S$2,000 in qualifying premiums?",
    options: [ "A. S$5,000", "B. S$2,000", "C. S$1,500", "D. S$0" ]
},
{
    id: 70,
    part: 'Part II',
    questionText: "Which of the following is exempted from income tax in Singapore?",
    options: [
        "A. Gains and profits from employment.",
        "B. Gains and profits from any trade, business or profession.",
        "C. Income from royalties.",
        "D. Dividends received from companies under the one-tier corporate tax system."
    ]
},
{
    id: 71,
    part: 'Part II',
    questionText: "Course fees reliefs are NOT eligible for:",
    options: [
        "A. Any course, seminar or conference he attended in the previous year leading to an approved academic, professional or vocation qualification.",
        "B. Any course, seminar or conference that he completed two years before the previous year which is relevant to his new employment.",
        "C. Courses, seminars or conferences for general skills or knowledge (e.g. basic website building skills).",
        "D. Any course, seminar or conference he attended in the previous year that is relevant to his current employment."
    ]
},
{
    id: 72,
    part: 'Part II',
    questionText: "Which of the following is an example of an asset that is creditor-protected by statute in Singapore, even in the event of the individual's bankruptcy?",
    options: [
        "A. The cash value of a Whole Life policy subject to a Revocable Nomination.",
        "B. A property held in trust by the bankrupt for any other person.",
        "C. A private residential property held jointly by the bankrupt and their spouse.",
        "D. Proceeds from a non-trust nominated policy advanced to a Proper Claimant."
    ]
},
{
    id: 73,
    part: 'Part II',
    questionText: "(DB4 Calculation - Verbatim Mock Q98) Under an ILP, the death benefit payable is the higher of the value of units or the sum assured. Samantha's ILP has 27,027 units and the sum assured is S$50,000. Offer price: S$1.91. Bid-offer spread: 5%. What would be the death benefit payable if she were to die?",
    options: [ "A. S$48,919", "B. S$50,000", "C. S$51,622", "D. S$54,324" ]
},
{
    id: 74,
    part: 'Part II',
    questionText: "(Reverse TVM / FVIF - Verbatim Mock Q95) Calculate the return on gross premium at the end of five years for a single premium ILP. Single premium: S$30,000. Bid price at inception: S$1.50. BOS: 3%. Growth rate of unit values: 6% p.a. Units remaining: 19,104.84. What is the return on gross premium per annum?",
    options: [ "A. 5% p.a.", "B. 6% p.a.", "C. 7% p.a.", "D. 8% p.a." ]
},
{
    id: 75,
    part: 'Part II',
    questionText: "(Unit Cancellation - Verbatim Mock Q97) Monthly policy fee: S$8. Mortality charge for the month: S$22.69. Bid price of units: S$1.55. How many units will be cancelled? (Round to nearest unit)",
    options: [ "A. 15 units.", "B. 18 units.", "C. 20 units.", "D. 22 units." ]
},
{
    id: 76,
    part: 'Part II',
    questionText: "(CRB Calculation - Verbatim Image_59817e) Darren purchased a life insurance policy with an initial sum assured of S$250,000. CRB is S$10 per S$1,000 sum assured each year (1% compounding rate). Calculate the total sum assured at the end of Year 3.",
    options: [ "A. S$250,000", "B. S$252,500", "C. S$257,575", "D. S$257,625" ]
},
{
    id: 77,
    part: 'Part II',
    questionText: "(Effective Interest Rate - Verbatim Image_59729d) A loan amount of S$50,000 has been borrowed from the bank at a 10% nominal annual interest. The bank has stated that the interest is payable twice a year, and that it is compounded. Calculate the effective interest rate of this loan.",
    options: [ "A. 10.00%", "B. 10.25%", "C. 10.38%", "D. 10.45%" ]
},
{
    id: 78,
    part: 'Part II',
    questionText: "(Net Unit Change - Verbatim Mock Q96) Annual premium: S$1,000. Offer price: S$2.11. BOS: 5%. Allocation rate: 80%. Policy fee and other charges: S$63. By how many units will his total units increase, after the premium is paid and charges have been deducted? (Round to nearest unit)",
    options: [ "A. 344 units.", "B. 348 units.", "C. 354 units.", "D. 442 units." ]
},
{
    id: 79,
    part: 'Part II',
    questionText: "(CRB Calculation - Verbatim Image_57bba4) Cassandra purchased a Life Insurance policy with an initial sum assured of S$120,000. CRB is S$10 per S$1,000 sum assured each year. Over the last three years, the insurer has declared a compound reversionary bonus of S$10 per S$1,000 sum assured each year. Based on the information above, the total sum assured at the end of the third policy year would be:",
    options: [ "A. S$120,000", "B. S$123,636", "C. S$125,600", "D. S$126,500" ]
},
{
    id: 80,
    part: 'Part II',
    questionText: "(DB4 Payout - Verbatim Mock Q98) Samantha's ILP has 27,027 units and the sum assured is S$50,000. Offer price: S$1.91. Bid-offer spread: 5%. What would be the death benefit payable if she were to die?",
    options: [ "A. S$48,919", "B. S$50,000", "C. S$51,622", "D. S$54,324" ]
},
{
    id: 81,
    part: 'Part II',
    questionText: "Which type of life insurance policy pays out the benefit only on the second death?",
    options: [
        "A. A third-party policy.",
        "B. A group policy.",
        "C. A joint life - last survivor policy.",
        "D. A single life policy."
    ]
},
{
    id: 82,
    part: 'Part II',
    questionText: "Which of the following insurance policies reimburses the in-patient expenses incurred?",
    options: [
        "A. Hospital and Surgical Insurance.",
        "B. Hospital Income Insurance.",
        "C. Critical Illness.",
        "D. Long-Term Care Insurance."
    ]
},
{
    id: 83,
    part: 'Part II',
    questionText: "Which statement about a physical hazard is TRUE?",
    options: [
        "A. Its presence in an intending insured increases the persistency of the policy.",
        "B. Anyone with a physical hazard will not be insurable.",
        "C. An intending insured with a physical hazard may have an economic loss linked to higher-than-average medical expenses.",
        "D. Those with physical hazards are limited to only endowment insurance policies."
    ]
},
{
    id: 84,
    part: 'Part II',
    questionText: "As an insurer relies on the truthfulness and integrity of the proposer when it issues a life insurance contract, the stringent principle of ________ is applied.",
    options: [ "A. caveat emptor", "B. uberrima fides", "C. consistency", "D. non est factum" ]
},
{
    id: 85,
    part: 'Part II',
    questionText: "When calculating the mortality rate, the actuary is more concerned about:",
    options: [
        "A. how long a person at each age may continue to live.",
        "B. the risk of a group of individuals at each age terminating their policies early.",
        "C. the number of individuals in a large group who may die in a given period of time.",
        "D. the expected death rate is close to what the actual death rate is."
    ]
},
{
    id: 86,
    part: 'Part II',
    questionText: "For a Limited Premium Payment Whole Life policy,",
    options: [
        "A. the shorter the premium payment period, the lower will each premium amount be.",
        "B. the cash value starts accumulating after the premium payments have ended.",
        "C. the sum assured is payable at the end of the premium payment period.",
        "D. it provides a larger fund for use in an emergency compared to an ordinary whole life policy."
    ]
},
{
    id: 87,
    part: 'Part II',
    questionText: "Mr Lim wants to provide for his 10-year-old son's tertiary education through an insurance policy. Which product would be most appropriate?",
    options: [
        "A. Participating Whole Life Insurance.",
        "B. Renewable Term Insurance.",
        "C. Ordinary Endowment Insurance.",
        "D. Level Term Insurance."
    ]
},
{
    id: 88,
    part: 'Part II',
    questionText: "In a Multiple Pay CI policy, a claim can be made:",
    options: [
        "A. for any number of times as long as premium is paid and the life insured has not reached the maximum age.",
        "B. if the medical condition deteriorates from the early stage to the intermediate stage, subject to the waiting period each time.",
        "C. in a lump sum from the early stage of the CI.",
        "D. for more than one CI."
    ]
},
{
    id: 89,
    part: 'Part II',
    questionText: "Less than 100% of the premiums will be used to purchase units in the initial years of:",
    options: [
        "A. a front-end loaded regular premium ILP.",
        "B. a back-end loaded regular premium ILP.",
        "C. any premium top-up.",
        "D. a single premium ILP Annuity."
    ]
},
{
    id: 90,
    part: 'Part II',
    questionText: "The annual cost of life cover is largely dependent on the:",
    options: [
        "A. single or regular premium invested.",
        "B. sub-fund chosen.",
        "C. age of the life insured.",
        "D. medical history of the life insured."
    ]
},
{
    id: 91,
    part: 'Part II',
    questionText: "Calculate the annual mortality charge of a S$10,000 single premium ILP with an initial unit offer price of S$1.50. The sum assured is 120% of the single premium. The death benefit payable is the sum of the value of the units and the sum assured. The annual cost of life cover is S$1.10 per S$1,000.",
    options: [ "A. S$1.32", "B. S$12.30", "C. S$13.20", "D. S$15.00" ]
},
{
    id: 92,
    part: 'Part II',
    questionText: "Which statement about mortality charges is TRUE?",
    options: [
        "A. They are charged periodically and can be different from the frequency of the premium payment.",
        "B. They are calculated based on the entry age at the time of purchase of the ILP.",
        "C. They are payable periodically, in cash.",
        "D. They are not payable if the death benefit is less than a stated amount."
    ]
},
{
    id: 93,
    part: 'Part II',
    questionText: "Which statement about annuities is TRUE?",
    options: [
        "A. They provide protection against premature death.",
        "B. The lump sum benefit payment is made when the annuitant reaches a specified age.",
        "C. The annuity payments are made for as long as the annuitant lives.",
        "D. They are suitable for those with serious medical conditions."
    ]
},
{
    id: 94,
    part: 'Part II',
    questionText: "The CPF LIFE monthly payout is NOT dependent on:",
    options: [
        "A. the amount of savings in the Retirement Account.",
        "B. CPF interest rates.",
        "C. the choice of LIFE plan chosen by the CPF member.",
        "D. the health risk of the CPF member."
    ]
},
{
    id: 95,
    part: 'Part II',
    questionText: "Under Section 150(12) of the Insurance Act 1966, who is a proper claimant?",
    options: [ "A. First cousins.", "B. Uncles and Aunts.", "C. Siblings.", "D. Ex-spouse." ]
},
{
    id: 96,
    part: 'Part II',
    questionText: "When an individual was made to sign a contract because of a threat made to his family's safety, the contract is invalid on the basis of:",
    options: [ "A. duress.", "B. misrepresentation.", "C. undue influence.", "D. non est factum." ]
},
{
id: 97,
    part: 'Part II',
    questionText: "A coroner's report is required at the time of claim when the:",
    options: [
        "A. life insured is hospitalised for a coronary by-pass surgery.",
        "B. policy matures.",
        "C. policy is converted to an extended term insurance policy.",
        "D. life insured's death is due to unnatural causes."
    ]
},
{
    id: 98,
    part: 'Part II',
    questionText: "Which one of the following riders will increase the benefit payable on death?",
    options: [
        "A. Term Rider.",
        "B. Critical Illness Rider.",
        "C. Waiver of Premium Rider.",
        "D. Total and Permanent Disability (TPD) Rider."
    ]
},
{
    id: 99,
    part: 'Part II',
    questionText: "A life insurance policy owner makes a valid Trust Nomination and names a trustee other than themselves. In the event of the policy owner's death, to whom is the death benefit initially paid?",
    options: [
        "A. The policy owner's Executor or Administrator, who then distributes the funds according to the Will.",
        "B. The named trustee, who holds the policy proceeds in trust for the benefit of the nominees.",
        "C. The nominees who have attained the age of 18, and the parents of minor nominees.",
        "D. The Official Assignee, as Trust Nominations only protect against creditors during the owner's lifetime."
    ]
},
{
    id: 100,
    part: 'Part II',
    questionText: "The total amount added to the net premium to cover all of the insurer's expenses (and to provide for a margin of profit) is called the:",
    options: [ "A. consideration.", "B. net premium.", "C. loading.", "D. gross premium." ]
}
];


// This function combines the raw questions with the answer key to create the final question set.
export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    let correctAnswerLetter: string | undefined;
    let questionNumberInPart: number;

    if (q.part === 'Part I') {
        questionNumberInPart = q.id;
        correctAnswerLetter = answerKeyPart1_Set1[questionNumberInPart];
    } else { // Part II
        questionNumberInPart = q.id;
        correctAnswerLetter = answerKeyPart2_Set1[questionNumberInPart];
    }

    if (!correctAnswerLetter) {
        // Fallback for placeholder questions without an answer key entry
        correctAnswerLetter = 'A';
    }

    const correctOption = q.options.find(opt => opt.startsWith(`${correctAnswerLetter}.`));

    // A placeholder explanation
    const explanation = `This is a placeholder explanation for M9 Set 1, question ${q.id}. The correct option is ${correctAnswerLetter}.`;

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

    