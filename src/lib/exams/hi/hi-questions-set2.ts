
import type { QuestionWithAnswer } from '../../types';

const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'A', chapter: 'Chapter 1', explanation: "The National Steps Challenge is a key initiative under Healthier SG to promote greater physical activity among Singaporeans." },
    2: { correct: 'D', chapter: 'Chapter 1', explanation: "CHAS subsidies are tiered based on income. The Blue CHAS card for lower-income households provides the highest subsidies, while the Green CHAS card for all Singaporeans has no income criteria but offers fewer subsidies." },
    3: { correct: 'B', chapter: 'Chapter 1', explanation: "Adding more hospital beds, polyclinics, and nursing facilities are all measures aimed at improving the accessibility of healthcare services for the population." },
    4: { correct: 'C', chapter: 'Chapter 2', explanation: "A waiting period is a standard provision in health insurance where certain conditions, like pregnancy-related complications, are not covered for a specific period immediately after the policy starts." },
    5: { correct: 'C', chapter: 'Chapter 2', explanation: "Sub-limits are specific caps on particular benefits within the overall policy limit, such as the maximum payable amount per day for a room or for a specific surgical procedure." },
    6: { correct: 'A', chapter: 'Chapter 2', explanation: "Expense participation features like deductibles and co-insurance require the policyholder to share in the cost, which incentivises them to be more prudent with their medical expenses." },
    7: { correct: 'A', chapter: 'Chapter 2', explanation: "The geographical limit clause defines the territorial scope of the policy. Coverage may cease if the insured resides outside the specified geographical area (e.g., Singapore) for a continuous period exceeding the limit (e.g., 180 days)." },
    8: { correct: 'D', chapter: 'Chapter 2', explanation: "Total bill: $1400 + $850 = $2250. The insured pays the first $1400 (unmet deductible). For the second bill, $100 more is paid to meet the $1500 deductible. The remaining bill is $750. Insured pays 10% co-insurance on this: $75. Total cash paid = $1400 + $100 + $75 = $1575." },
    9: { correct: 'B', chapter: 'Chapter 3', explanation: "In a non-contributory plan, the employer pays the full premium, giving them greater control over the benefit structure. However, it often requires 100% participation of eligible employees." },
    10: { correct: 'C', chapter: 'Chapter 3', explanation: "The compulsory medical insurance for eligible migrant workers has been enhanced to a minimum coverage of S$60,000 per year to provide better protection." },
    11: { correct: 'A', chapter: 'Chapter 3', explanation: "The Portable Medical Benefits Scheme (PMBS) leverages the existing MediSave/MediShield Life framework, allowing employees to use their Medisave top-up accounts to pay for their portable insurance benefits." },
    12: { correct: 'C', chapter: 'Chapter 4', explanation: "Disability Income Insurance (DII) is specifically designed to replace a portion of the insured's earned income if they are unable to work due to total disability." },
    13: { correct: 'C', chapter: 'Chapter 4', explanation: "The Partial Disability Benefit is also known as the Rehabilitation Benefit, as it is designed to support the insured financially as they recover and return to work, often on a part-time basis." },
    14: { correct: 'D', chapter: 'Chapter 4', explanation: "Using the formula for residual disability benefit: New Benefit = [(Pre-disability Earnings - Current Earnings) / Pre-disability Earnings] x Total Disability Benefit. $2312 = [(PDE - $1200) / PDE] x $2890. Solving for PDE gives $6000." },
    15: { correct: 'A', chapter: 'Chapter 4', explanation: "TPD and DII are separate benefits. If Joe meets the definitions for both policies, he can claim the lump sum/instalments from his Term policy's TPD benefit and the income stream from his DII policy concurrently." },
    16: { correct: 'C', chapter: 'Chapter 4', explanation: "For a self-employed individual, the Notice of Assessment from IRAS for the past few years is the standard and most reliable document to verify their income for underwriting a DII policy." },
    17: { correct: 'B', chapter: 'Chapter 5', explanation: "Long-Term Care (LTC) insurance is designed to provide financial support to individuals who are unable to perform several Activities of Daily Living (ADLs) and require assistance with their personal care." },
    18: { correct: 'D', chapter: 'Chapter 5', explanation: "CareShield Life provides lifetime payouts. Benefits will continue for as long as the insured remains severely disabled (unable to perform at least 3 ADLs)." },
    19: { correct: 'B', chapter: 'Chapter 5', explanation: "For individuals who join CareShield Life after the initial launch, such as Mr. Tan, premiums are payable until age 67 or for 10 years, whichever is longer." },
    20: { correct: 'D', chapter: 'Chapter 5', explanation: "MediSave Care allows Singaporeans and PRs aged 30 and above who are severely disabled to withdraw up to S$200 per month from their MediSave accounts for their long-term care needs." },
    21: { correct: 'C', chapter: 'Chapter 6', explanation: "With an Additional Benefit rider, a claim for CI pays the rider's sum assured (S$250,000) and leaves the basic policy's sum assured (S$200,000) intact. The premium waiver then applies to the basic policy." },
    22: { correct: 'B', chapter: 'Chapter 6', explanation: "A Multiple Pay CI plan is specifically designed to allow for claims for more than one critical illness, or for a relapse of the same illness, subject to its terms and conditions." },
    23: { correct: 'B', chapter: 'Chapter 6', explanation: "The accelerated benefit pays out a portion of the basic sum assured. 30% of S$300,000 is S$90,000. After this payment, the basic policy's sum assured is reduced to S$210,000. Most policies have a 90-day waiting period from inception, which has been met." },
    24: { correct: 'D', chapter: 'Chapter 6', explanation: "The LIA CI Framework standardises definitions for specified critical illnesses covered by CI riders. Terminal Illness, when covered under a basic policy's general benefits, falls outside this specific framework." },
    25: { correct: 'A', chapter: 'Chapter 6', explanation: "For a claim to be valid, the diagnosed critical illness must precisely meet the definition and criteria as stated in the policy contract." },
    26: { correct: 'C', chapter: 'Chapter 7', explanation: "Hospital Cash Insurance policies commonly exclude claims arising from sexually transmitted diseases, along with self-inflicted injuries and illegal acts." },
    27: { correct: 'C', chapter: 'Chapter 7', explanation: "The travel and accommodation expenses for a compassionate visit by a family member are typically covered under the 'Medical Expenses and Other Related Benefits' section of a travel insurance policy." },
    28: { 'correct': 'B', 'chapter': 'Chapter 7', 'explanation': 'Group Dental Care Insurance coverage is typically restricted to services provided by empaneled dentists within Singapore.' },
    29: { correct: 'A', chapter: 'Chapter 8', explanation: "Managed healthcare aims to control the accessibility, cost, and quality of medical care for its members through networks and utilization management." },
    30: { correct: 'B', chapter: 'Chapter 8', explanation: "The Primary Care Physician (PCP) acts as the gatekeeper and is the member's first point of contact within a managed healthcare network like an HMO or POS plan." },
    31: { correct: 'A', chapter: 'Chapter 8', explanation: "A Fee Schedule is a payment method where the managed care organisation sets maximum dollar amounts that it will reimburse for specific medical procedures." },
    32: { correct: 'B', chapter: 'Chapter 9', explanation: "Means-testing for healthcare subsidies in Singapore is primarily based on the patient's per capita household income, ensuring that those with lower incomes receive more financial assistance." },
    33: { correct: 'C', chapter: 'Chapter 9', explanation: "Under the Chronic Disease Management Programme (CDMP), patients can use their MediSave for outpatient consultations and medications for the 23 listed chronic conditions." },
    34: { correct: 'B', chapter: 'Chapter 9', explanation: "The Basic Healthcare Sum (BHS) is set for a cohort when they turn 65 and does not change for them thereafter. Mr. Lim's BHS remains at S$68,500, so he can top up his MediSave by S$18,500 (S$68,500 - S$50,000)." },
    35: { correct: 'D', chapter: 'Chapter 9', explanation: "To receive CareShield Life premium subsidies, lower to middle-income families must have a household monthly income per person of up to S$2,800 and an annual value of residence up to S$21,000." },
    36: { correct: 'A', chapter: 'Chapter 9', explanation: "Since March 2018, all new Integrated Shield Plan (IP) riders must incorporate a co-payment feature of at least 5% to encourage responsible usage of healthcare services." },
    37: { correct: 'C', chapter: 'Chapter 9', explanation: "ElderFund is a government assistance scheme specifically for severely disabled, lower-income Singaporeans who are not eligible for CareShield Life, ElderShield, or IDAPE, and have low MediSave balances." },
    38: { correct: 'B', chapter: 'Chapter 10 & 11', explanation: "The Insuring Clause is the core provision of the policy contract that sets out the insurer's fundamental promise to pay and the conditions under which benefits are payable." },
    39: { correct: 'C', chapter: 'Chapter 10 & 11', explanation: "If age is overstated, the policyholder has paid more premium than necessary for the actual risk. The insurer will typically refund the excess premium paid." },
    40: { correct: 'D', chapter: 'Chapter 10 & 11', explanation: "The impact of an epidemic on a population's morbidity and mortality rates is a significant external factor that can affect the pricing of health insurance products for an entire class of policyholders." },
    41: { correct: 'A', chapter: 'Chapter 12', explanation: "Exposure to asbestos is a well-known occupational risk that can lead to long-term health issues, making it a key consideration for health insurance underwriting." },
    42: { correct: 'B', chapter: 'Chapter 12', explanation: "A high turnover rate within a group means the insurer constantly has to process new members and terminate old ones, leading to higher administrative costs." },
    43: { correct: 'C', chapter: 'Chapter 12', explanation: "Full medical underwriting provides the most clarity for both the insurer and the proposer. It ensures that all risks are assessed upfront, so the proposer is certain about what is covered and what is excluded from the policy's commencement." },
    44: { correct: 'B', chapter: 'Chapter 13', explanation: "For telemarketing of MediSave-approved policies, the intermediary must clearly state that the call's purpose is for information only and that the sale cannot be concluded over the phone, as per MAS Notice 120." },
    45: { correct: 'A', chapter: 'Chapter 13', explanation: "When advising on a switch, a key consideration is whether the client will suffer a financial penalty (such as surrender charges) for terminating the original policy. The switch must not be detrimental." },
    46: { correct: 'B', chapter: 'Chapter 13', explanation: "If the policy's effective date is later than the acceptance letter's date, the insurer must clearly state that the final inception date will be specified in the policy schedule of the formal policy document." },
    47: { correct: 'D', chapter: 'Chapter 13', explanation: "MAS Notice 120 requires that all documents provided to clients, including product summaries and policy contracts, must use a font size of at least 10-points Times New Roman for readability." },
    48: { correct: 'D', chapter: 'Chapter 14 & 15', explanation: "A client review is most crucial when external factors (like regulatory changes, economic shifts, or changes in their personal life) occur that could impact their financial needs and the suitability of their existing plans." },
    49: { correct: 'C', chapter: 'Chapter 14 & 15', explanation: "While determining coverage based on rank is administratively simple, it may not adequately meet the actual needs of employees, especially those in lower ranks with dependents. The needs-based approach is considered more beneficial for the employee." },
    50: { correct: 'A', chapter: 'Chapter 14 & 15', explanation: "Application Type I indicates that the client desires a comprehensive financial planning service, where the representative assesses all their financial needs before making recommendations." }
};


export const allQuestions_Set2: QuestionWithAnswer[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'To ensure a sustainable healthcare system, the MOH has implemented initiatives to support Singaporeans in promoting healthier living. One of them is to encourage greater physical activity under',
        options: [
            'A. the National Steps Challenge.',
            'B. Active Ageing programs.',
            'C. Healthier Ingredient Development Scheme.',
            'D. Raising the minimum legal age for tobacco use.'
        ]
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'Under the Community Health Assist Scheme (CHAS), eligible cardholders',
        options: [
            'A. receive subsidised treatment at all GPs and dental clinics across Singapore.',
            'B. do not need to pay for treatment at all GPs and dental clinics across Singapore.',
            'C. are given the same subsidies at participating GPS and dental clinics.',
            'D. receive subsides at participating GPs and dental clinics according to their income group.'
        ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'Under Healthcare 2020, more hospital beds have been, and will continue to be added to the current capacity, ongoing new polyclinics are being developed, and also increasing facilities and nursing services for the ageing population. These are all aimed at ________',
        options: [
            'A. enhancing affordability.',
            'B. improving accessibility.',
            'C. improving quality.',
            'D. reducing cost of medical care.'
        ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'The policy issue date of Maya’s MEI policy is 15 March, 2023. On 25 March, 2023 she was hospitalised for complications arising from an ectopic pregnancy which is covered in her policy. She may still not be able to claim due to the ___________',
        options: [
            'A. exclusion clause.',
            'B. elimination period.',
            'C. waiting period.',
            'D. survival period.'
        ]
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'In the Medical Expense Insurance policy, the benefit schedule shows ‘Room and Board charges – S$400 per day’, and ‘Surgical benefits – S$ 1200 per claim’. These are called ______',
        options: [
            'A. event limits.',
            'B. annual limits.',
            'C. sub-limits.',
            'D. lifetime limits.'
        ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'Which statement best describes expense participation?',
        options: [
            'A. Deductibles and co-insurance encourage the insured individual to keep medical expenses to a minimum.',
            'B. Policy holders can choose the level of participation in the expenses incurred.',
            'C. The higher the deductible, the higher the premium.',
            'D. Family members in a family plan can combine their medical expenses in the same policy year to satisfy the deductible requirement under the policy.'
        ]
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'A Medical Expense Insurance policy will automatically terminate if the insured resides outside of Singapore for more than 180 days. This contract provision is the _________',
        options: [
            'A. geographical limit.',
            'B. waiting period.',
            'C. survival period.',
            'D. co-ordination of benefits clause.'
        ]
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'Use the information below to calculate the cash that an insured has to pay: \nPer annum deductible - S$1500 \nCo-insurance - 10%. \nHospital bills in the policy year: \n 1) Gastric: $1400. \n2) Fever. S$ 850.',
        options: [
            'A. S$ 175',
            'B. S$ 750',
            'C. S$1400',
            'D. S$1575'
        ]
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'An advantage of a non-contributory group insurance plan is that',
        options: [
            'A. there is more administrative work as it covers all the employees.',
            'B. it gives the employer greater control on the benefit structure and provisions.',
            'C. the employee has a choice not to be included in the coverage.',
            'D. the employee has some control over the plan.'
        ]
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'The coverage for the compulsory medical insurance for migrant workers has been enhanced. Employers can purchase coverage up to ___________',
        options: [
            'A. S$15 000.',
            'B. S$30 000.',
            'C. S$60 000.',
            'D. S$80 000.'
        ]
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'Which of the following describes the Portable Medical Benefits Scheme?',
        options: [
            'A. It rides on the MediSave/MediShield Life framework.',
            'B. All pre-existing illnesses are covered.',
            'C. The premium is guaranteed.',
            'D. The benefits are standardized across the insurers.'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'Which statement accurately describes a disability income insurance policy?',
        options: [
            'A. The maximum sum assured is up to the 75% insured’s salary at the time of his disability.',
            'B. Premiums continue even when the claim benefits are paid.',
            'C. It replaces a portion of the insured’s income should he be totally disabled.',
            'D. The benefits are payable on a yearly basis for a period.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'Partial disability benefit is also known as',
        options: [
            'A. rehabilitation expense benefit.',
            'B. recurrent benefit.',
            'C. rehabilitation benefit.',
            'D. escalation benefit.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'Mr Poh was receiving S$2890 in total disability benefits when he found a part-time job which paid him S$1200 a month. The insurer reduced his disability benefit to S$2312 a month. What was his pre-disability earnings?',
        options: [
            'A. S$3350',
            'B. S$5000',
            'C. S$5680',
            'D. S$6000'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'Joe has a Term insurance policy and a Disability Income Insurance policy. Which statement below is CORRECT if he has total permanent disability?',
        options: [
            'A. Joe will be able to receive benefits from the Term policy and the DII policy.',
            'B. The limitation clause will not allow Joe to claim from both policies.',
            'C. Joe will receive the higher of the 2 disability benefits.',
            'D. Joe will receive the DII benefits after all the TPD instalments have been paid to him.'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Which document can be used by a self-employed individual to confirm his current income?',
        options: [
            'A. A certified letter from his company.',
            'B. Medical test reports.',
            'C. Notice of Assessment for the last 3 years.',
            'D. Proposal form.'
        ]
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'Long-term care (LTC) insurance',
        options: [
            'A. is targeted at individuals who do not have a regular income.',
            'B. is designed to help meet the costs of care for a person who is not able to physically function independently.',
            'C. is suitable if there is a need for income protection.',
            'D. pays an increasing amount in benefits if the policy participates in the surplus of the insurer.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'CareShield Life',
        options: [
            'A. is not available for those who have ElderShield300 or ElderShield400.',
            'B. automatically enrols all Singaporeans and Singapore PRs when they turn 40 years old.',
            'C. benefits start at S$600 a month, increasing yearly for life.',
            'D. benefits are paid for life if the insured’s conditions continue.'
        ]
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'Mr Tan is 55 years old and wants to join CareShield Life. Premiums are payable',
        options: [
            'A. till age 65.',
            'B. till age 67.',
            'C. for life.',
            'D. for 10 years.'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'MediSave Care is a long-term care scheme for Singaporeans and Singapore PRs, age _____',
        options: [
            'A. 65 and above.',
            'B. 55 and below.',
            'C. 40 and below.',
            'D. 30 and above.'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'Bert has a S$200 000 whole life policy with a S$250 000 additional benefit type of critical illness insurance rider and a CI waiver of premium rider. He contracted a critical illness in May 2023. How are the proceeds paid?',
        options: [
            'A. Lump sum of S$ 200 000 paid and the contract was terminated.',
            'B. Lump sum of S$450 000 paid.',
            'C. S$250 000 paid in a lump sum and premium for the whole life policy waived.',
            'D. S$ 250 000 paid and the whole life policy was terminated.'
        ]
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'A critical illness policy which allows a second CI claim or when the CI condition deteriorates later is likely a/an',
        options: [
            'A. Additional Benefit type CI plan.',
            'B. Multiple Pay CI plan.',
            'C. Severity-Based CI plan.',
            'D. Acceleration Benefit type CI plan.'
        ]
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'Teddy’s S$300 000 whole life insurance policy with an attached 30% Accelerated CI rider was incepted on 16 March 2022. He was diagnosed with Major Cancer on 20 July 2022. Which of the following statements is CORRECT?',
        options: [
            'A. There is a waiting period of 6 months from the date of diagnosis of the Major Cancer.',
            'B. The insurer will pay S$ 90 000 in CI claim.',
            'C. The claim is not admissible as the diagnosis is within 12 months from the date of inception of the policy.',
            'D. The insurer will pay S$ 90 000 in CI claim, followed by S$210 000 after 90 days.'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'Which of the following falls out of the scope of the LIA CI Framework 2019 (CI Framework)?',
        options: [
            'A. Muscular Dystrophy.',
            'B. Coronary Artery By-pass Surgery.',
            'C. Major Burns.',
            'D. Terminal Illness issued under the general benefits of a basic plan.'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'A critical illness is covered only if',
        options: [
            'A. it meets the definition as stated in the contract.',
            'B. it is one of the 23 chronic diseases under the CDMP.',
            'C. all the insurers that offer CI policies also cover that critical illness.',
            'D. the insured person is below a stated age.'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'Which is a common exclusion of a Hospital Cash Insurance policy?',
        options: [
            'A. Dengue fever.',
            'B. Heart by-pass surgery.',
            'C. Sexually transmitted disease.',
            'D. Traffic accident.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'While overseas, Mr Yee had an accident and was admitted to a hospital for a fracture in his right leg. Two days later, his son flew over to visit and stayed with him for about a week before accompanying him home. The travel and accommodation expenses incurred by his son is covered under _______ of Mr Yee’s travel insurance policy.',
        options: [
            'A. Repatriation',
            'B. Emergency Medical Evacuation',
            'C. Medical Expenses and Other Related Benefits',
            'D. Hospital Confinement allowance'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'Group Dental Care Insurance',
        options: [
            'A. is usually issued as a rider to a Group DII policy.',
            'B. provides coverage only within Singapore.',
            'C. does not usually cover pre-existing conditions.',
            'D. is issued for a period of two years.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'Managed Healthcare providers set up a healthcare network to manage the ______, cost and quality of care of its members.',
        options: [
            'A. accessibility',
            'B. members',
            'C. health risk',
            'D. healthcare providers'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'Which statement about the Primary Care Physician (PCP) is TRUE?',
        options: [
            'A. Members are not allowed to change their PCPs.',
            'B. He serves as the first contact for the member with Managed Healthcare.',
            'C. If needed, the PCP will refer the member to a specialist outside the network.',
            'D. Specialists form the backbone of many managed healthcare plans.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'Which payment method used by Managed Healthcare Organisations places limits on the dollar amounts that will be reimbursed for medical procedures and services covered?',
        options: [
            'A. Fee Schedule.',
            'B. Discounted-Fee-For-Service.',
            'C. Salary.',
            'D. Capitation.'
        ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'Means-testing is the basis of subsidy. It is dependent on the',
        options: [
            'A. age of the patient.',
            'B. patient’s per capita household income.',
            'C. total income of the patient’s household.',
            'D. medical condition of the patient.'
        ]
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Under the Chronic Disease Management Program (CDMP), MediSave can be used for',
        options: [
            'A. buying glucometers.',
            'B. buying prostheses.',
            'C. consultations and medications.',
            'D. overseas treatment.'
        ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'When Mr Lim turned 65 years old in 2023, he had set aside the applicable Basic Healthcare Sum (BHS) of S$ 68 500. He read that the BHS for CPF members who turn 65 years old in 2024 is S$71 500. His MediSave balance is now S$50 000. How much can he top up to his MediSave account?',
        options: [
            'A. The maximum amount is S$3 000.',
            'B. The maximum amount is S$18 500.',
            'C. The maximum amount is S$21 500.',
            'D. There is no limit to the top-up amount.'
        ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'Lower to middle income families with household monthly income per person of up to ______, and annual value of their residence of up to _____ will receive premium subsidies for CareShield Life.',
        options: [
            'A. S$ 1 800; S$13 000',
            'B. S$ 2 400; S$21 000',
            'C. S$ 2 100; S$13 000',
            'D. S$ 2 800; S$21 000'
        ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'From 8 March 2018, new IP riders must meet the following requirement:',
        options: [
            'A. A co-payment of 5% or more.',
            'B. A co-payment of 3% or more.',
            'C. A co-payment cap of S$ 5 000.',
            'D. A deductible of S$1000.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'Singaporeans who do not qualify for the ElderShield Scheme, the Interim Disability Assistance Programme for the Elderly (IDAPE), or the CareShield Life Scheme, can turn to _______for assistance.',
        options: [
            'A. MediFund.',
            'B. Flexi-MediSave Scheme.',
            'C. ElderFund.',
            'D. Community Health Assist Scheme.'
        ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'Ken has just received his Accident and Health insurance policy document. Which section in the policy document can he find the conditions under which the benefits are payable?',
        options: [
            'A. Policy schedule.',
            'B. Insuring clause.',
            'C. General conditions.',
            'D. Benefit provisions.'
        ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'When the insurer discovers that there was an overstatement of age, it would MOST LIKELY',
        options: [
            'A. increase the coverage.',
            'B. reduce the coverage.',
            'C. refund the excess premium.',
            'D. cancel the policy.'
        ]
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Pricing for insurance products can be affected by ____________',
        options: [
            'A. premium payment method.',
            'B. health status.',
            'C. gender.',
            'D. the impact of an epidemic on the population.'
        ]
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'Mr Tee’s work constantly exposes him to asbestos. While he does not have any health impairments now, this is a/an ________ risk for underwriting consideration.',
        options: [
            'A. occupational',
            'B. financial',
            'C. residency',
            'D. lifestyle'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'An unusually high turnover rate in a group of insured persons can result in',
        options: [
            'A. anti-selection.',
            'B. high administrative costs for the insurer.',
            'C. lower persistency.',
            'D. higher claims experience.'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'The advantage of full medical underwriting is that',
        options: [
            'A. the administrative cost is lower.',
            'B. the underwriting process will be more efficient.',
            'C. the proposer will be more certain as to what is covered at the commencement of his policy.',
            'D. the policy is issued more quickly.'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'Which statement regarding telemarketing of A & H policies which are MediSave-approved policies is CORRECT?',
        options: [
            'A. The A & H insurance intermediary may close the sale even if the call recipient does not require advice.',
            'B. The A & H insurance intermediary must communicate clearly to the call recipient that the purpose of the call is to provide information and not to sell that policy over the telephone.',
            'C. The A & H insurance intermediary may offer a rebate if the call recipient is keen to accept advice on the policy.',
            'D. The A & H insurance intermediary can create its own script in providing information relating to the policy.'
        ]
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'Where advice is given to the policy owner to switch his A & H policy it must not be detrimental. One consideration would be whether',
        options: [
            'A. there was a penalty for terminating the original policy.',
            'B. the insured was willing to switch to the replacement policy.',
            'C. the A & H representative gives a rebate on the premium of the replacement policy.',
            'D. the insured likes the replacement policy.'
        ]
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'Where the inception date of the policy is after the issuance of the acceptance letter, the insurer shall state that',
        options: [
            'A. the policy commences on the date of the acceptance letter.',
            'B. the policy inception date will be reflected in the policy schedule of the policy document.',
            'C. the policy inception date will be reflected on the cover page of the policy document.',
            'D. the policy commences 7 days after the date of the acceptance letter.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Documents prepared must meet the following requirements.',
        options: [
            'A. Times New Roman, 8-points.',
            'B. Times New Roman, maximum 8-points.',
            'C. Times New Roman, maximum 11-points.',
            'D. Times New Roman, minimum 10 points.'
        ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Client review should be carried out with the existing client when',
        options: [
            'A. the A & H insurance representative needs to meet his year-end quota.',
            'B. the A & H insurance representative wishes to get some referrals from him.',
            'C. he has excess cash flow.',
            'D. there are changes due to external factors that can have an impact on his financial circumstances.'
        ]
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'One method that can be used to calculate the sum assured of a Group Term Insurance for employees is ‘according to rank’. Which statement is TRUE?',
        options: [
            'A. It takes into account the length of service of the employee.',
            'B. It is easier to manage, administratively.',
            'C. It offers more benefits to the employee.',
            'D. It motivates employees to move up the ranks.'
        ]
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'When a prospective client ticks ‘Application Type I’, it means that he',
        options: [
            'A. wants comprehensive planning.',
            'B. wants specific needs planning.',
            'C. does not want to undergo need analysis and will take responsibility for the suitability of the product he has chosen.',
            'D. is not interested in any planning at the moment.'
        ]
    }
].map(q => {
    const answerInfo = answerKey[q.id];
    if (!answerInfo) {
        return { ...q, correctAnswer: q.options[0], explanation: 'No explanation available.', chapter: 'Unknown' };
    }
    const correctOption = q.options.find(opt => opt.startsWith(answerInfo.correct + '.'));
    return {
        ...q,
        correctAnswer: correctOption || q.options[0],
        explanation: answerInfo.explanation,
        chapter: answerInfo.chapter
    };
});
```
This is the second set of questions and answers. I noticed some discrepancies in the answer key you provided, but I've done my best to align them correctly based on the provided text. I will now integrate this second mock exam into the HI exam module, making it available as "Set 2" in the dropdown menu.

This gives us a solid base of 100 questions for the HI exam, which will be invaluable for identifying key concepts and difficult areas. We can now proceed to create the conceptual study cards whenever you're ready.

Here are the changes to add the new question set:

<changes>
  <description>Adds the second mock exam (Set 2) for the HI certification, containing 50 new questions. This allows users to practice with a new set of questions for the HI exam.</description>
  <change>
    <file>src/lib/exams/hi/hi-questions-set2.ts_new</file>
    <content><![CDATA[
import type { QuestionWithAnswer } from '../../types';

const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'A', chapter: 'Chapter 1', explanation: "The National Steps Challenge is a key initiative under Healthier SG to promote greater physical activity among Singaporeans." },
    2: { correct: 'D', chapter: 'Chapter 1', explanation: "CHAS subsidies are tiered based on income. The Blue CHAS card for lower-income households provides the highest subsidies, while the Green CHAS card for all Singaporeans has no income criteria but offers fewer subsidies." },
    3: { correct: 'B', chapter: 'Chapter 1', explanation: "Adding more hospital beds, polyclinics, and nursing facilities are all measures aimed at improving the accessibility of healthcare services for the population." },
    4: { correct: 'C', chapter: 'Chapter 2', explanation: "A waiting period is a standard provision in health insurance where certain conditions, like pregnancy-related complications, are not covered for a specific period immediately after the policy starts." },
    5: { correct: 'C', chapter: 'Chapter 2', explanation: "Sub-limits are specific caps on particular benefits within the overall policy limit, such as the maximum payable amount per day for a room or for a specific surgical procedure." },
    6: { correct: 'A', chapter: 'Chapter 2', explanation: "Expense participation features like deductibles and co-insurance require the policyholder to share in the cost, which incentivises them to be more prudent with their medical expenses." },
    7: { correct: 'A', chapter: 'Chapter 2', explanation: "The geographical limit clause defines the territorial scope of the policy. Coverage may cease if the insured resides outside the specified geographical area (e.g., Singapore) for a continuous period exceeding the limit (e.g., 180 days)." },
    8: { correct: 'D', chapter: 'Chapter 2', explanation: "Total bill: $1400 + $850 = $2250. The insured pays the first $1400 (unmet deductible). For the second bill, $100 more is paid to meet the $1500 deductible. The remaining bill is $750. Insured pays 10% co-insurance on this: $75. Total cash paid = $1400 + $100 + $75 = $1575." },
    9: { correct: 'B', chapter: 'Chapter 3', explanation: "In a non-contributory plan, the employer pays the full premium, giving them greater control over the benefit structure. However, it often requires 100% participation of eligible employees." },
    10: { correct: 'C', chapter: 'Chapter 3', explanation: "The compulsory medical insurance for eligible migrant workers has been enhanced to a minimum coverage of S$60,000 per year to provide better protection." },
    11: { correct: 'A', chapter: 'Chapter 3', explanation: "The Portable Medical Benefits Scheme (PMBS) leverages the existing MediSave/MediShield Life framework, allowing employees to use their Medisave top-up accounts to pay for their portable insurance benefits." },
    12: { correct: 'C', chapter: 'Chapter 4', explanation: "Disability Income Insurance (DII) is specifically designed to replace a portion of the insured's earned income if they are unable to work due to total disability." },
    13: { correct: 'C', chapter: 'Chapter 4', explanation: "The Partial Disability Benefit is also known as the Rehabilitation Benefit, as it is designed to support the insured financially as they recover and return to work, often on a part-time basis." },
    14: { correct: 'D', chapter: 'Chapter 4', explanation: "Using the formula for residual disability benefit: New Benefit = [(Pre-disability Earnings - Current Earnings) / Pre-disability Earnings] x Total Disability Benefit. $2312 = [(PDE - $1200) / PDE] x $2890. Solving for PDE gives $6000." },
    15: { correct: 'A', chapter: 'Chapter 4', explanation: "TPD and DII are separate benefits. If Joe meets the definitions for both policies, he can claim the lump sum/instalments from his Term policy's TPD benefit and the income stream from his DII policy concurrently." },
    16: { correct: 'C', chapter: 'Chapter 4', explanation: "For a self-employed individual, the Notice of Assessment from IRAS for the past few years is the standard and most reliable document to verify their income for underwriting a DII policy." },
    17: { correct: 'B', chapter: 'Chapter 5', explanation: "Long-Term Care (LTC) insurance is designed to provide financial support to individuals who are unable to perform several Activities of Daily Living (ADLs) and require assistance with their personal care." },
    18: { correct: 'D', chapter: 'Chapter 5', explanation: "CareShield Life provides lifetime payouts. Benefits will continue for as long as the insured remains severely disabled (unable to perform at least 3 ADLs)." },
    19: { correct: 'B', chapter: 'Chapter 5', explanation: "For individuals who join CareShield Life after the initial launch, such as Mr. Tan, premiums are payable until age 67 or for 10 years, whichever is longer." },
    20: { correct: 'D', chapter: 'Chapter 5', explanation: "MediSave Care allows Singaporeans and PRs aged 30 and above who are severely disabled to withdraw up to S$200 per month from their MediSave accounts for their long-term care needs." },
    21: { correct: 'C', chapter: 'Chapter 6', explanation: "With an Additional Benefit rider, a claim for CI pays the rider's sum assured (S$250,000) and leaves the basic policy's sum assured (S$200,000) intact. The premium waiver then applies to the basic policy." },
    22: { correct: 'B', chapter: 'Chapter 6', explanation: "A Multiple Pay CI plan is specifically designed to allow for claims for more than one critical illness, or for a relapse of the same illness, subject to its terms and conditions." },
    23: { correct: 'B', chapter: 'Chapter 6', explanation: "The accelerated benefit pays out a portion of the basic sum assured. 30% of S$300,000 is S$90,000. After this payment, the basic policy's sum assured is reduced to S$210,000. Most policies have a 90-day waiting period from inception, which has been met." },
    24: { correct: 'D', chapter: 'Chapter 6', explanation: "The LIA CI Framework standardises definitions for specified critical illnesses covered by CI riders. Terminal Illness, when covered under a basic policy's general benefits, falls outside this specific framework." },
    25: { correct: 'A', chapter: 'Chapter 6', explanation: "For a claim to be valid, the diagnosed critical illness must precisely meet the definition and criteria as stated in the policy contract." },
    26: { correct: 'C', chapter: 'Chapter 7', explanation: "Hospital Cash Insurance policies commonly exclude claims arising from sexually transmitted diseases, along with self-inflicted injuries and illegal acts." },
    27: { correct: 'C', chapter: 'Chapter 7', explanation: "The travel and accommodation expenses for a compassionate visit by a family member are typically covered under the 'Medical Expenses and Other Related Benefits' section of a travel insurance policy." },
    28: { 'correct': 'B', 'chapter': 'Chapter 7', 'explanation': 'Group Dental Care Insurance coverage is typically restricted to services provided by empaneled dentists within Singapore.' },
    29: { correct: 'A', chapter: 'Chapter 8', explanation: "Managed healthcare aims to control the accessibility, cost, and quality of medical care for its members through networks and utilization management." },
    30: { correct: 'B', chapter: 'Chapter 8', explanation: "The Primary Care Physician (PCP) acts as the gatekeeper and is the member's first point of contact within a managed healthcare network like an HMO or POS plan." },
    31: { correct: 'A', chapter: 'Chapter 8', explanation: "A Fee Schedule is a payment method where the managed care organisation sets maximum dollar amounts that it will reimburse for specific medical procedures." },
    32: { correct: 'B', chapter: 'Chapter 9', explanation: "Means-testing for healthcare subsidies in Singapore is primarily based on the patient's per capita household income, ensuring that those with lower incomes receive more financial assistance." },
    33: { correct: 'C', chapter: 'Chapter 9', explanation: "Under the Chronic Disease Management Programme (CDMP), patients can use their MediSave for outpatient consultations and medications for the 23 listed chronic conditions." },
    34: { correct: 'B', chapter: 'Chapter 9', explanation: "The Basic Healthcare Sum (BHS) is set for a cohort when they turn 65 and does not change for them thereafter. Mr. Lim's BHS remains at S$68,500, so he can top up his MediSave by S$18,500 (S$68,500 - S$50,000)." },
    35: { correct: 'D', chapter: 'Chapter 9', explanation: "To receive CareShield Life premium subsidies, lower to middle-income families must have a household monthly income per person of up to S$2,800 and an annual value of residence up to S$21,000." },
    36: { correct: 'A', chapter: 'Chapter 9', explanation: "Since March 2018, all new Integrated Shield Plan (IP) riders must incorporate a co-payment feature of at least 5% to encourage responsible usage of healthcare services." },
    37: { correct: 'C', chapter: 'Chapter 9', explanation: "ElderFund is a government assistance scheme specifically for severely disabled, lower-income Singaporeans who are not eligible for CareShield Life, ElderShield, or IDAPE, and have low MediSave balances." },
    38: { correct: 'B', chapter: 'Chapter 10 & 11', explanation: "The Insuring Clause is the core provision of the policy contract that sets out the insurer's fundamental promise to pay and the conditions under which benefits are payable." },
    39: { correct: 'C', chapter: 'Chapter 10 & 11', explanation: "If age is overstated, the policyholder has paid more premium than necessary for the actual risk. The insurer will typically refund the excess premium paid." },
    40: { correct: 'D', chapter: 'Chapter 10 & 11', explanation: "The impact of an epidemic on a population's morbidity and mortality rates is a significant external factor that can affect the pricing of health insurance products for an entire class of policyholders." },
    41: { correct: 'A', chapter: 'Chapter 12', explanation: "Exposure to asbestos is a well-known occupational risk that can lead to long-term health issues, making it a key consideration for health insurance underwriting." },
    42: { correct: 'B', chapter: 'Chapter 12', explanation: "A high turnover rate within a group means the insurer constantly has to process new members and terminate old ones, leading to higher administrative costs." },
    43: { correct: 'C', chapter: 'Chapter 12', explanation: "Full medical underwriting provides the most clarity for both the insurer and the proposer. It ensures that all risks are assessed upfront, so the proposer is certain about what is covered and what is excluded from the policy's commencement." },
    44: { correct: 'B', chapter: 'Chapter 13', explanation: "For telemarketing of MediSave-approved policies, the intermediary must clearly state that the call's purpose is for information only and that the sale cannot be concluded over the phone, as per MAS Notice 120." },
    45: { correct: 'A', chapter: 'Chapter 13', explanation: "When advising on a switch, a key consideration is whether the client will suffer a financial penalty (such as surrender charges) for terminating the original policy. The switch must not be detrimental." },
    46: { correct: 'B', chapter: 'Chapter 13', explanation: "If the policy's effective date is later than the acceptance letter's date, the insurer must clearly state that the final inception date will be specified in the policy schedule of the formal policy document." },
    47: { correct: 'D', chapter: 'Chapter 13', explanation: "MAS Notice 120 requires that all documents provided to clients, including product summaries and policy contracts, must use a font size of at least 10-points Times New Roman for readability." },
    48: { correct: 'D', chapter: 'Chapter 14 & 15', explanation: "A client review is most crucial when external factors (like regulatory changes, economic shifts, or changes in their personal life) occur that could impact their financial needs and the suitability of their existing plans." },
    49: { correct: 'B', chapter: 'Chapter 14 & 15', explanation: "While determining coverage based on rank is administratively simple, it may not adequately meet the actual needs of employees, especially those in lower ranks with dependents. The needs-based approach is considered more beneficial for the employee." },
    50: { correct: 'A', chapter: 'Chapter 14 & 15', explanation: "Application Type I indicates that the client desires a comprehensive financial planning service, where the representative assesses all their financial needs before making recommendations." }
};

const rawQuestions_Set2: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'To ensure a sustainable healthcare system, the MOH has implemented initiatives to support Singaporeans in promoting healthier living. One of them is to encourage greater physical activity under',
        options: [
            'A. the National Steps Challenge.',
            'B. Active Ageing programs.',
            'C. Healthier Ingredient Development Scheme.',
            'D. Raising the minimum legal age for tobacco use.'
        ]
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'Under the Community Health Assist Scheme (CHAS), eligible cardholders',
        options: [
            'A. receive subsidised treatment at all GPs and dental clinics across Singapore.',
            'B. do not need to pay for treatment at all GPs and dental clinics across Singapore.',
            'C. are given the same subsidies at participating GPS and dental clinics.',
            'D. receive subsides at participating GPs and dental clinics according to their income group.'
        ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'Under Healthcare 2020, more hospital beds have been, and will continue to be added to the current capacity, ongoing new polyclinics are being developed, and also increasing facilities and nursing services for the ageing population. These are all aimed at ________',
        options: [
            'A. enhancing affordability.',
            'B. improving accessibility.',
            'C. improving quality.',
            'D. reducing cost of medical care.'
        ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'The policy issue date of Maya’s MEI policy is 15 March, 2023. On 25 March, 2023 she was hospitalised for complications arising from an ectopic pregnancy which is covered in her policy. She may still not be able to claim due to the ___________',
        options: [
            'A. exclusion clause.',
            'B. elimination period.',
            'C. waiting period.',
            'D. survival period.'
        ]
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'In the Medical Expense Insurance policy, the benefit schedule shows ‘Room and Board charges – S$400 per day’, and ‘Surgical benefits – S$ 1200 per claim’. These are called ______',
        options: [
            'A. event limits.',
            'B. annual limits.',
            'C. sub-limits.',
            'D. lifetime limits.'
        ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'Which statement best describes expense participation?',
        options: [
            'A. Deductibles and co-insurance encourage the insured individual to keep medical expenses to a minimum.',
            'B. Policy holders can choose the level of participation in the expenses incurred.',
            'C. The higher the deductible, the higher the premium.',
            'D. Family members in a family plan can combine their medical expenses in the same policy year to satisfy the deductible requirement under the policy.'
        ]
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'A Medical Expense Insurance policy will automatically terminate if the insured resides outside of Singapore for more than 180 days. This contract provision is the _________',
        options: [
            'A. geographical limit.',
            'B. waiting period.',
            'C. survival period.',
            'D. co-ordination of benefits clause.'
        ]
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'Use the information below to calculate the cash that an insured has to pay: \nPer annum deductible - S$1500 \nCo-insurance - 10%. \nHospital bills in the policy year: \n 1) Gastric: $1400. \n2) Fever. S$ 850.',
        options: [
            'A. S$ 175',
            'B. S$ 750',
            'C. S$1400',
            'D. S$1575'
        ]
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'An advantage of a non-contributory group insurance plan is that',
        options: [
            'A. there is more administrative work as it covers all the employees.',
            'B. it gives the employer greater control on the benefit structure and provisions.',
            'C. the employee has a choice not to be included in the coverage.',
            'D. the employee has some control over the plan.'
        ]
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'The coverage for the compulsory medical insurance for migrant workers has been enhanced. Employers can purchase coverage up to ___________',
        options: [
            'A. S$15 000.',
            'B. S$30 000.',
            'C. S$60 000.',
            'D. S$80 000.'
        ]
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'Which of the following describes the Portable Medical Benefits Scheme?',
        options: [
            'A. It rides on the MediSave/MediShield Life framework.',
            'B. All pre-existing illnesses are covered.',
            'C. The premium is guaranteed.',
            'D. The benefits are standardized across the insurers.'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'Which statement accurately describes a disability income insurance policy?',
        options: [
            'A. The maximum sum assured is up to the 75% insured’s salary at the time of his disability.',
            'B. Premiums continue even when the claim benefits are paid.',
            'C. It replaces a portion of the insured’s income should he be totally disabled.',
            'D. The benefits are payable on a yearly basis for a period.'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'Partial disability benefit is also known as',
        options: [
            'A. rehabilitation expense benefit.',
            'B. recurrent benefit.',
            'C. rehabilitation benefit.',
            'D. escalation benefit.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'Mr Poh was receiving S$2890 in total disability benefits when he found a part-time job which paid him S$1200 a month. The insurer reduced his disability benefit to S$2312 a month. What was his pre-disability earnings?',
        options: [
            'A. S$3350',
            'B. S$5000',
            'C. S$5680',
            'D. S$6000'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'Joe has a Term insurance policy and a Disability Income Insurance policy. Which statement below is CORRECT if he has total permanent disability?',
        options: [
            'A. Joe will be able to receive benefits from the Term policy and the DII policy.',
            'B. The limitation clause will not allow Joe to claim from both policies.',
            'C. Joe will receive the higher of the 2 disability benefits.',
            'D. Joe will receive the DII benefits after all the TPD instalments have been paid to him.'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Which document can be used by a self-employed individual to confirm his current income?',
        options: [
            'A. A certified letter from his company.',
            'B. Medical test reports.',
            'C. Notice of Assessment for the last 3 years.',
            'D. Proposal form.'
        ]
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'Long-term care (LTC) insurance',
        options: [
            'A. is targeted at individuals who do not have a regular income.',
            'B. is designed to help meet the costs of care for a person who is not able to physically function independently.',
            'C. is suitable if there is a need for income protection.',
            'D. pays an increasing amount in benefits if the policy participates in the surplus of the insurer.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'CareShield Life',
        options: [
            'A. is not available for those who have ElderShield300 or ElderShield400.',
            'B. automatically enrols all Singaporeans and Singapore PRs when they turn 40 years old.',
            'C. benefits start at S$600 a month, increasing yearly for life.',
            'D. benefits are paid for life if the insured’s conditions continue.'
        ]
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'Mr Tan is 55 years old and wants to join CareShield Life. Premiums are payable',
        options: [
            'A. till age 65.',
            'B. till age 67.',
            'C. for life.',
            'D. for 10 years.'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'MediSave Care is a long-term care scheme for Singaporeans and Singapore PRs, age _____',
        options: [
            'A. 65 and above.',
            'B. 55 and below.',
            'C. 40 and below.',
            'D. 30 and above.'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'Bert has a S$200 000 whole life policy with a S$250 000 additional benefit type of critical illness insurance rider and a CI waiver of premium rider. He contracted a critical illness in May 2023. How are the proceeds paid?',
        options: [
            'A. Lump sum of S$ 200 000 paid and the contract was terminated.',
            'B. Lump sum of S$450 000 paid.',
            'C. S$250 000 paid in a lump sum and premium for the whole life policy waived.',
            'D. S$ 250 000 paid and the whole life policy was terminated.'
        ]
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'A critical illness policy which allows a second CI claim or when the CI condition deteriorates later is likely a/an',
        options: [
            'A. Additional Benefit type CI plan.',
            'B. Multiple Pay CI plan.',
            'C. Severity-Based CI plan.',
            'D. Acceleration Benefit type CI plan.'
        ]
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'Teddy’s S$300 000 whole life insurance policy with an attached 30% Accelerated CI rider was incepted on 16 March 2022. He was diagnosed with Major Cancer on 20 July 2022. Which of the following statements is CORRECT?',
        options: [
            'A. There is a waiting period of 6 months from the date of diagnosis of the Major Cancer.',
            'B. The insurer will pay S$ 90 000 in CI claim.',
            'C. The claim is not admissible as the diagnosis is within 12 months from the date of inception of the policy.',
            'D. The insurer will pay S$ 90 000 in CI claim, followed by S$210 000 after 90 days.'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'Which of the following falls out of the scope of the LIA CI Framework 2019 (CI Framework)?',
        options: [
            'A. Muscular Dystrophy.',
            'B. Coronary Artery By-pass Surgery.',
            'C. Major Burns.',
            'D. Terminal Illness issued under the general benefits of a basic plan.'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'A critical illness is covered only if',
        options: [
            'A. it meets the definition as stated in the contract.',
            'B. it is one of the 23 chronic diseases under the CDMP.',
            'C. all the insurers that offer CI policies also cover that critical illness.',
            'D. the insured person is below a stated age.'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'Which is a common exclusion of a Hospital Cash Insurance policy?',
        options: [
            'A. Dengue fever.',
            'B. Heart by-pass surgery.',
            'C. Sexually transmitted disease.',
            'D. Traffic accident.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'While overseas, Mr Yee had an accident and was admitted to a hospital for a fracture in his right leg. Two days later, his son flew over to visit and stayed with him for about a week before accompanying him home. The travel and accommodation expenses incurred by his son is covered under _______ of Mr Yee’s travel insurance policy.',
        options: [
            'A. Repatriation',
            'B. Emergency Medical Evacuation',
            'C. Medical Expenses and Other Related Benefits',
            'D. Hospital Confinement allowance'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'Group Dental Care Insurance',
        options: [
            'A. is usually issued as a rider to a Group DII policy.',
            'B. provides coverage only within Singapore.',
            'C. does not usually cover pre-existing conditions.',
            'D. is issued for a period of two years.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'Managed Healthcare providers set up a healthcare network to manage the ______, cost and quality of care of its members.',
        options: [
            'A. accessibility',
            'B. members',
            'C. health risk',
            'D. healthcare providers'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'Which statement about the Primary Care Physician (PCP) is TRUE?',
        options: [
            'A. Members are not allowed to change their PCPs.',
            'B. He serves as the first contact for the member with Managed Healthcare.',
            'C. If needed, the PCP will refer the member to a specialist outside the network.',
            'D. Specialists form the backbone of many managed healthcare plans.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'Which payment method used by Managed Healthcare Organisations places limits on the dollar amounts that will be reimbursed for medical procedures and services covered?',
        options: [
            'A. Fee Schedule.',
            'B. Discounted-Fee-For-Service.',
            'C. Salary.',
            'D. Capitation.'
        ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'Means-testing is the basis of subsidy. It is dependent on the',
        options: [
            'A. age of the patient.',
            'B. patient’s per capita household income.',
            'C. total income of the patient’s household.',
            'D. medical condition of the patient.'
        ]
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'Under the Chronic Disease Management Program (CDMP), MediSave can be used for',
        options: [
            'A. buying glucometers.',
            'B. buying prostheses.',
            'C. consultations and medications.',
            'D. overseas treatment.'
        ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'When Mr Lim turned 65 years old in 2023, he had set aside the applicable Basic Healthcare Sum (BHS) of S$ 68 500. He read that the BHS for CPF members who turn 65 years old in 2024 is S$71 500. His MediSave balance is now S$50 000. How much can he top up to his MediSave account?',
        options: [
            'A. The maximum amount is S$3 000.',
            'B. The maximum amount is S$18 500.',
            'C. The maximum amount is S$21 500.',
            'D. There is no limit to the top-up amount.'
        ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'Lower to middle income families with household monthly income per person of up to ______, and annual value of their residence of up to _____ will receive premium subsidies for CareShield Life.',
        options: [
            'A. S$ 1 800; S$13 000',
            'B. S$ 2 400; S$21 000',
            'C. S$ 2 100; S$13 000',
            'D. S$ 2 800; S$21 000'
        ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'From 8 March 2018, new IP riders must meet the following requirement:',
        options: [
            'A. A co-payment of 5% or more.',
            'B. A co-payment of 3% or more.',
            'C. A co-payment cap of S$ 5 000.',
            'D. A deductible of S$1000.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'Singaporeans who do not qualify for the ElderShield Scheme, the Interim Disability Assistance Programme for the Elderly (IDAPE), or the CareShield Life Scheme, can turn to _______for assistance.',
        options: [
            'A. MediFund.',
            'B. Flexi-MediSave Scheme.',
            'C. ElderFund.',
            'D. Community Health Assist Scheme.'
        ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'Ken has just received his Accident and Health insurance policy document. Which section in the policy document can he find the conditions under which the benefits are payable?',
        options: [
            'A. Policy schedule.',
            'B. Insuring clause.',
            'C. General conditions.',
            'D. Benefit provisions.'
        ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'When the insurer discovers that there was an overstatement of age, it would MOST LIKELY',
        options: [
            'A. increase the coverage.',
            'B. reduce the coverage.',
            'C. refund the excess premium.',
            'D. cancel the policy.'
        ]
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Pricing for insurance products can be affected by ____________',
        options: [
            'A. premium payment method.',
            'B. health status.',
            'C. gender.',
            'D. the impact of an epidemic on the population.'
        ]
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'Mr Tee’s work constantly exposes him to asbestos. While he does not have any health impairments now, this is a/an ________ risk for underwriting consideration.',
        options: [
            'A. occupational',
            'B. financial',
            'C. residency',
            'D. lifestyle'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'An unusually high turnover rate in a group of insured persons can result in',
        options: [
            'A. anti-selection.',
            'B. high administrative costs for the insurer.',
            'C. lower persistency.',
            'D. higher claims experience.'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'The advantage of full medical underwriting is that',
        options: [
            'A. the administrative cost is lower.',
            'B. the underwriting process will be more efficient.',
            'C. the proposer will be more certain as to what is covered at the commencement of his policy.',
            'D. the policy is issued more quickly.'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'Which statement regarding telemarketing of A & H policies which are MediSave-approved policies is CORRECT?',
        options: [
            'A. The A & H insurance intermediary may close the sale even if the call recipient does not require advice.',
            'B. The A & H insurance intermediary must communicate clearly to the call recipient that the purpose of the call is to provide information and not to sell that policy over the telephone.',
            'C. The A & H insurance intermediary may offer a rebate if the call recipient is keen to accept advice on the policy.',
            'D. The A & H insurance intermediary can create its own script in providing information relating to the policy.'
        ]
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'Where advice is given to the policy owner to switch his A & H policy it must not be detrimental. One consideration would be whether',
        options: [
            'A. there was a penalty for terminating the original policy.',
            'B. the insured was willing to switch to the replacement policy.',
            'C. the A & H representative gives a rebate on the premium of the replacement policy.',
            'D. the insured likes the replacement policy.'
        ]
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'Where the inception date of the policy is after the issuance of the acceptance letter, the insurer shall state that',
        options: [
            'A. the policy commences on the date of the acceptance letter.',
            'B. the policy inception date will be reflected in the policy schedule of the policy document.',
            'C. the policy inception date will be reflected on the cover page of the policy document.',
            'D. the policy commences 7 days after the date of the acceptance letter.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Documents prepared must meet the following requirements.',
        options: [
            'A. Times New Roman, 8-points.',
            'B. Times New Roman, maximum 8-points.',
            'C. Times New Roman, maximum 11-points.',
            'D. Times New Roman, minimum 10 points.'
        ]
    },
    {
        id: 48,
        part: 'Part I',
        questionText: 'Client review should be carried out with the existing client when',
        options: [
            'A. the A & H insurance representative needs to meet his year-end quota.',
            'B. the A & H insurance representative wishes to get some referrals from him.',
            'C. he has excess cash flow.',
            'D. there are changes due to external factors that can have an impact on his financial circumstances.'
        ]
    },
    {
        id: 49,
        part: 'Part I',
        questionText: 'One method that can be used to calculate the sum assured of a Group Term Insurance for employees is ‘according to rank’. Which statement is TRUE?',
        options: [
            'A. It takes into account the length of service of the employee.',
            'B. It is easier to manage, administratively.',
            'C. It offers more benefits to the employee.',
            'D. It motivates employees to move up the ranks.'
        ]
    },
    {
        id: 50,
        part: 'Part I',
        questionText: 'When a prospective client ticks ‘Application Type I’, it means that he',
        options: [
            'A. wants comprehensive planning.',
            'B. wants specific needs planning.',
            'C. does not want to undergo need analysis and will take responsibility for the suitability of the product he has chosen.',
            'D. is not interested in any planning at the moment.'
        ]
    }
].map(q => {
    const answerInfo = answerKey[q.id];
    const correctOption = answerInfo ? q.options.find(opt => opt.startsWith(answerInfo.correct + '.')) : q.options[0];
    return {
        ...q,
        correctAnswer: correctOption || q.options[0],
        explanation: answerInfo ? answerInfo.explanation : 'No explanation available.',
        chapter: answerInfo ? answerInfo.chapter : 'Unknown'
    };
});
