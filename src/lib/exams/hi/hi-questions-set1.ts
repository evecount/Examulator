
import type { QuestionWithAnswer } from '../../types';

const answerKey: { [key: number]: { correct: string, explanation: string, chapter: string } } = {
    1: { correct: 'C', chapter: 'Chapter 1', explanation: "The Pioneer and Merdeka Generation packages are key initiatives under Healthcare 2020 to enhance affordability for seniors." },
    2: { correct: 'A', chapter: 'Chapter 1', explanation: "Under Healthier SG, GP service fee payments are based on the progress made in the enrolled resident's health outcomes, encouraging proactive care." },
    3: { correct: 'D', chapter: 'Chapter 1', explanation: "Centre-based services, like day care centres, cater to seniors who need care during the day on a regular basis." },
    4: { correct: 'C', chapter: 'Chapter 2', explanation: "Medical Expense Insurance is commonly known as Hospital and Surgical Insurance." },
    5: { correct: 'B', chapter: 'Chapter 2', explanation: "Treatment and monitoring at an A&E department without being admitted to a regular ward fall under the Short-stay Ward benefit." },
    6: { correct: 'D', chapter: 'Chapter 2', explanation: "For family coverage, each family member can typically choose a different hospital plan to suit their individual needs." },
    7: { correct: 'B', chapter: 'Chapter 2', explanation: "The policyowner's total payable amount is the sum of the pro-ration penalty and their share of the pro-rated bill. Pro-rated amount = S$8,400. Insurer pays: (S$8,400 - S$3,500 deductible) * 90% = S$4,410. Total bill was S$24,000. Policyowner pays: S$24,000 - S$4,410 = S$19,590." },
    8: { correct: 'A', chapter: 'Chapter 2', explanation: "Major Outpatient Treatment coverage specifically includes cancer drug treatments that are listed on the official Cancer Drug List (CDL)." },
    9: { correct: 'C', chapter: 'Chapter 2', explanation: "The Co-ordination of Benefits clause prevents an insured from profiting from an illness by claiming more than the total actual medical expenses from multiple insurance policies." },
    10: { correct: 'C', chapter: 'Chapter 3', explanation: "To be part of a group insurance scheme, individuals must meet the eligibility requirements defined in the master policy, such as being a full-time employee." },
    11: { correct: 'D', chapter: 'Chapter 3', explanation: "Employers receive a higher tax deduction (up to 2% of total remuneration) if they implement the Portable Medical Benefits Scheme (PMBS), which enhances benefit portability for employees." },
    12: { correct: 'B', chapter: 'Chapter 3', explanation: "Under the Transferable Medical Insurance Scheme (TMIS), a TMIC must be submitted for pre-existing condition claims made within the first 12 months of joining a new employer." },
    13: { correct: 'A', chapter: 'Chapter 4', explanation: "Disability Income Insurance (DII) provides an income replacement (a stream of payments), whereas Total Permanent Disability (TPD) typically pays out a lump sum." },
    14: { correct: 'C', chapter: 'Chapter 4', explanation: "This definition refers to 'Modified own occupation disability', where the insured cannot perform their own occupation and is not working in any other gainful occupation." },
    15: { correct: 'D', chapter: 'Chapter 4', explanation: "Total annual benefits are the sum of all policies. TPD: S$15,000/yr. DII: S$2,000/mth * 12 = S$24,000/yr. Group Term: S$10,000/yr. Total for first 5 years = (15000 + 24000 + 10000) * 5 = $245,000" },
    16: { correct: 'C', chapter: 'Chapter 4', explanation: "A DII policy cannot be written as a third-party policy because the insurable interest (loss of income) is personal to the insured." },
    17: { correct: 'B', chapter: 'Chapter 4', explanation: "A courier driver has a higher occupational risk class compared to office-based professions, and is therefore likely to pay an extra premium for a DII policy." },
    18: { correct: 'A', chapter: 'Chapter 5', explanation: "The Pioneer Generation Disability Assistance Scheme (PioneerDAS) provides a lifetime cash assistance of S$100 per month for Pioneers with moderate disability (difficulty with at least 3 ADLs)." },
    19: { correct: 'C', chapter: 'Chapter 5', explanation: "The Seniors' Mobility and Enabling Fund (SMF) provides subsidies for assistive devices and home healthcare items after a needs assessment." },
    20: { correct: 'C', chapter: 'Chapter 5', explanation: "Premiums for ElderShield400 can be paid in full using the policyowner's MediSave account." },
    21: { correct: 'B', chapter: 'Chapter 5', explanation: "Singaporeans born in 1980 or later (like Jay, born in 1993) are mandatorily covered under CareShield Life from age 30." },
    22: { correct: 'B', chapter: 'Chapter 6', explanation: "If the policy has a 10-day survival period, the benefit is only paid if the insured survives for at least 10 days after the diagnosis of the critical illness." },
    23: { correct: 'C', chapter: 'Chapter 6', explanation: "A lien imposes a waiting period during which the insurer will pay less than 100% of the benefits if a claim is made. The percentage payable typically increases over the lien period." },
    24: { correct: 'A', chapter: 'Chapter 6', explanation: "If the insured dies from an accident, the basic Term Insurance sum assured of S$250,000 is paid. The CI rider is not triggered. The entire contract then terminates." },
    25: { correct: 'D', chapter: 'Chapter 6', explanation: "As a rule of thumb for financial planning, individuals should consider CI coverage of at least 4 times their annual income to provide a sufficient buffer for recovery and expenses." },
    26: { correct: 'C', chapter: 'Chapter 7', explanation: "Hospital Income Insurance provides a daily cash benefit which is independent of the actual hospital bill. This cash can be used for any purpose, such as covering household expenses." },
    27: { correct: 'D', chapter: 'Chapter 7', explanation: "Maternity insurance policies typically exclude elective or non-medically necessary abortions." },
    28: { correct: 'B', chapter: 'Chapter 7', explanation: "Travel insurance is for unforeseen medical emergencies while travelling; it commonly excludes routine health check-ups." },
    29: { correct: 'B', chapter: 'Chapter 8', explanation: "Capitation is a payment method where the healthcare provider receives a fixed, pre-paid amount per member per month, regardless of the services used." },
    30: { correct: 'A', chapter: 'Chapter 8', explanation: "A Point-of-Service (POS) plan combines features of an HMO (requiring a Primary Care Physician) and a PPO (allowing out-of-network care at a higher cost)." },
    31: { correct: 'C', chapter: 'Chapter 9', explanation: "The Blue CHAS card is for lower-income households and provides the highest level of subsidies at participating clinics." },
    32: { correct: 'B', chapter: 'Chapter 9', explanation: "IDAPE is specifically for Singaporeans who were not eligible to join ElderShield when it was launched, typically because they were too old or already had disabilities." },
    33: { correct: 'C', chapter: 'Chapter 9', explanation: "MediFund is a safety net for Singapore Citizens only, who are unable to afford their medical bills after government subsidies and other means of payment." },
    34: { correct: 'D', chapter: 'Chapter 9', explanation: "The claims protocol prioritises non-MediSave private insurance first, followed by MediShield Life/IP, and finally MediSave, to preserve the member's medical savings." },
    35: { correct: 'B', chapter: 'Chapter 9', explanation: "The Standard Integrated Shield Plan is specifically designed to cover bills for Class B1 wards in government restructured hospitals." },
    36: { correct: 'A', chapter: 'Chapter 9', explanation: "While MediSave can be used for MediShield Life, CareShield Life, and ElderShield, any optional supplements (like a CareShield Life Supplement) have their own separate withdrawal limits." },
    37: { correct: 'D', chapter: 'Chapter 10 & 11', explanation: "In a guaranteed renewable policy, the insurer cannot cancel the policy but can increase premiums for an entire class of policyholders, not on an individual basis." },
    38: { correct: 'C', chapter: 'Chapter 10 & 11', explanation: "To reinstate a lapsed policy, the policyowner must pay all overdue premiums, often with interest as determined by the insurer." },
    39: { correct: 'D', chapter: 'Chapter 10 & 11', explanation: "While age, gender, and morbidity are key factors, the investment income earned by the insurer on the collected premiums is also a crucial component in health insurance pricing." },
    40: { correct: 'B', chapter: 'Chapter 12', explanation: "Modifications of cover for a sub-standard risk can include charging an extra premium (premium loading) to compensate for the higher risk." },
    41: { correct: 'A', chapter: 'Chapter 12', explanation: "A Guaranteed Issuance Offer (GIO) provides immediate coverage without any medical underwriting, typically for group insurance policies." },
    42: { correct: 'A', chapter: 'Chapter 12', explanation: "For Critical Illness insurance underwriting, family history is a very important factor as it can indicate a genetic predisposition to certain illnesses." },
    43: { correct: 'C', chapter: 'Chapter 12', explanation: "An insurer will view a company that frequently changes insurers as having low 'expected persistency', which is an unfavorable trait during group underwriting." },
    44: { correct: 'C', chapter: 'Chapter 13', explanation: "Best practice requires that information disclosed to clients should not be ambiguous in language or presentation, ensuring clarity and understanding." },
    45: { correct: 'B', chapter: 'Chapter 13', explanation: "When switching an A&H policy, the representative's supervisor must review the recommendation and indicate in writing whether they agree with the switch." },
    46: { correct: 'D', chapter: 'Chapter 13', explanation: "Policyowners must be informed that they can terminate their IP if they have affordability concerns and will still be covered under the basic MediShield Life scheme." },
    47: { correct: 'A', chapter: 'Chapter 13', explanation: "Division 4 of MAS Notice 120 specifically covers the requirements for conducting a proper needs analysis for A&H products." },
    48: { correct: 'D', chapter: 'Chapter 14 & 15', explanation: "A client review is necessary when there are changes in external factors (e.g., regulatory changes, economic shifts) that could impact their financial situation." },
    49: { correct: 'B', chapter: 'Chapter 14 & 15', explanation: "Using 'rank' to determine group insurance coverage is administratively simpler than methods based on salary or individual needs." },
    50: { correct: 'A', chapter: 'Chapter 14 & 15', explanation: "Application Type I indicates that the client wants a comprehensive financial planning service, covering all aspects of their financial needs." }
};

const rawQuestions_Set1: Omit<QuestionWithAnswer, 'correctAnswer' | 'explanation' | 'chapter'>[] = [
    {
        id: 1,
        part: 'Part I',
        questionText: 'Under Healthcare 2020, enhanced affordability has been achieved through',
        options: [
            'A. expanded use of MediFund for more treatments for all residents in Singapore.',
            'B. enhanced grants for Singaporeans in all income groups.',
            'C. the Pioneer Generation package and the Merdeka Generation package to give these groups of seniors more support for their healthcare costs.',
            'D. the Integrated Shield Plans from private insurers.'
        ]
    },
    {
        id: 2,
        part: 'Part I',
        questionText: 'Under Healthier SG, residents are encouraged to enrol with a GP clinic to manage their health holistically. The GPs receive annual service fee payments for those who enrol. These payments are based on a few criteria. One of them is',
        options: [
            'A. the progress made in terms of preventive or chronic disease management of the enrolled resident.',
            'B. the income group of the enrolled resident.',
            'C. the age of the enrolled resident.',
            'D. the gender of the enrolled resident.'
        ]
    },
    {
        id: 3,
        part: 'Part I',
        questionText: 'Aged Care Services that cater to seniors who require care services during the day on a regular basis is provided under _____________',
        options: [
            'A. residential care facilities.',
            'B. palliative care services.',
            'C. home-based services.',
            'D. centre-based services.'
        ]
    },
    {
        id: 4,
        part: 'Part I',
        questionText: 'What is Medical Expense Insurance also known as?',
        options: [
            'A. Permanent Health Insurance.',
            'B. Hospital Cash Insurance.',
            'C. Hospital and Surgical Insurance.',
            'D. Accidental and Dismemberment Insurance.'
        ]
    },
    {
        id: 5,
        part: 'Part I',
        questionText: 'Jake had gone to the Accident and Emergency Department for head injury after a fall. He was asked to stay for a few hours at the A & E department for treatment and monitoring before going home. Which of the following items would the expenses incurred fall under?',
        options: [
            'A. Daily Room & Board Charges.',
            'B. Short-stay Ward.',
            'C. High Dependency Ward.',
            'D. Hospital Miscellaneous Expenses.'
        ]
    },
    {
        id: 6,
        part: 'Part I',
        questionText: 'For family coverage under Medical Expense Insurance,',
        options: [
            'A. immediate and non-immediate family members who stay in the same household as the policyowner can be included.',
            'B. the deductible is applicable only to the medical expenses incurred by the policyowner.',
            'C. a premium discount is given if the total premium is above a specified amount.',
            'D. each family member can choose a different hospital plan.'
        ]
    },
    {
        id: 7,
        part: 'Part I',
        questionText: 'Mr Tan has an ‘as-charged’ medical insurance plan that entitles him to stay in the B1 Ward of a government restructured hospital. Use the information below to calculate the amount that will be borne by him for his recent stay in a B1 Ward of a private hospital. Total medical expenses: S$24 000 Pro-rated amount: S$ 8 400 Deductible: S$ 3 500 Co-insurance 10%',
        options: [
            'A. S$24 000.',
            'B. S$19 590.',
            'C. S$15 600.',
            'D. S$ 4 410.'
        ]
    },
    {
        id: 8,
        part: 'Part I',
        questionText: 'What charges are covered under Major Outpatient Treatment?',
        options: [
            'A. Cancer drug treatments listed on the Cancer Drug List (CDL).',
            'B. Major organ transplant.',
            'C. Pre-hospitalisation treatment.',
            'D. Stem cell transplant.'
        ]
    },
    {
        id: 9,
        part: 'Part I',
        questionText: 'The purpose of the Co-ordination of Benefits Clause is to',
        options: [
            'A. streamline the claims procedure.',
            'B. discourage small claims by the policy owner.',
            'C. ensure that the total amount claimed does not exceed the total actual medical expenses incurred.',
            'D. ensure that the policyowner is paid from all eligible sources.'
        ]
    },
    {
        id: 10,
        part: 'Part I',
        questionText: 'Which of the following statements about Group Insurance is TRUE?',
        options: [
            'A. Every member of the group holds a policy document.',
            'B. The cost of coverage is higher due to the number of individuals being insured.',
            'C. Members in the group must meet the eligibility requirements as stated in the Group Insurance policy.',
            'D. Coverage continues until the individual chooses to cancel it.'
        ]
    },
    {
        id: 11,
        part: 'Part I',
        questionText: 'To incentivise employers to enhance the portability of inpatient or hospitalisation medical benefits for their employees, they are given a higher tax deduction of up to 2% of total employees’ remuneration when they ___________',
        options: [
            'A. provide group term insurance plans.',
            'B. hire employees who are seniors.',
            'C. have a healthier group of employees.',
            'D. implement the Portable Medical Benefits Scheme.'
        ]
    },
    {
        id: 12,
        part: 'Part I',
        questionText: 'An employee must submit a Transferable Medical Insurance Certificate (TMIC) under TMIS to the insurer of the new employer for a pre-existing condition claim that is made within the first ____ of joining the new employer.',
        options: [
            'A. 6 months',
            'B. 12 months',
            'C. 18 months',
            'D. 24 months'
        ]
    },
    {
        id: 13,
        part: 'Part I',
        questionText: 'Disability Income Insurance differs from Total Permanent Disability in that',
        options: [
            'A. it provides an income replacement if the insured is unable to work resulting from incapacitation.',
            'B. it pays out a lump sum upon the insured’s total and permanent disability.',
            'C. there is no restriction on non-working adults.',
            'D. there is usually a 12-month waiting period from the policy issue date.'
        ]
    },
    {
        id: 14,
        part: 'Part I',
        questionText: 'To which form of disability does the following definition refer to? “the insured’s inability to perform any gainful occupation or similar occupation for which the insured is reasonably suited by reason of education, training or experience”.',
        options: [
            'A. Own occupation disability',
            'B. Severe disability.',
            'C. Modified own occupation disability.',
            'D. Any occupation disability.'
        ]
    },
    {
        id: 15,
        part: 'Part I',
        questionText: 'Joe has a Whole Life policy that pays total disability (TPD) benefits of S$15 000 annually for 5 years. He also has a DII policy that pays S$2000 a month for 20 years. He is covered under his company’s Group Term Insurance that pays an annual TPD benefit of S$10 000 for 5 years. How much will Joe receive in annual disability benefits for the first 5 years?',
        options: [
            'A. S$ 24 000.',
            'B. S$ 25 000.',
            'C. S$134 000.',
            'D. S$245 000.'
        ]
    },
    {
        id: 16,
        part: 'Part I',
        questionText: 'Which of the following features of a DII policy is TRUE?',
        options: [
            'A. Disability benefits continue to be paid even if the insured resides outside Singapore beyond the stated number of days.',
            'B. Premium rates are guaranteed.',
            'C. The policy cannot be written as a third-party policy.',
            'D. The policy may be surrendered for its cash value after the stated number of years.'
        ]
    },
    {
        id: 17,
        part: 'Part I',
        questionText: 'Who is LIKELY to pay extra premium for his DII policy, if insured?',
        options: [
            'A. An accountant.',
            'B. A courier driver.',
            'C. A school teacher.',
            'D. A housewife.'
        ]
    },
    {
        id: 18,
        part: 'Part I',
        questionText: 'Under the Pioneer Generation Disability Assistance Scheme (PioneerDAS), Pioneers who suffer from moderate disability and require assistance with at least 3 out or 6 ADLs, will receive cash assistance of ________ per month for life.',
        options: [
            'A. S$100',
            'B. S$150',
            'C. S$200',
            'D. S$250'
        ]
    },
    {
        id: 19,
        part: 'Part I',
        questionText: 'Jane’s parent needs an assistive device to move around at home. After a needs assessment he was able to purchase the device with subsidies. The fund that provides for this is the_______',
        options: [
            'A. Pioneer Disability Assistance Scheme.',
            'B. Home Caregiving Grant.',
            'C. Seniors Mobility and Enabling Fund.',
            'D. CareShield Life.'
        ]
    },
    {
        id: 20,
        part: 'Part I',
        questionText: 'Which statement about ElderShield400 is TRUE?',
        options: [
            'A. The payout duration is 60 months.',
            'B. The Government gave incentives for CPF members to be covered under ElderShield400.',
            'C. The premiums can be paid in full from MediSave.',
            'D. Premium is payable for life.'
        ]
    },
    {
        id: 21,
        part: 'Part I',
        questionText: 'Who is insured under CareShield Life?',
        options: [
            'A. Joyce, who is 68 years old and has fully paid up the premiums for ElderShield300.',
            'B. Jay, who was born in 1993 and has no medical conditions.',
            'C. Jai, who is covered under the ElderShield400 Scheme.',
            'D. Joe, aged 67, has fully claimed under his ElderShield400 Scheme.'
        ]
    },
    {
        id: 22,
        part: 'Part I',
        questionText: 'Jagir’s critical illness policy was issued on 1 May 2022. It has a survival period of 10 days. If he is diagnosed with a critical illness on 3 August 2022,',
        options: [
            'A. the benefit is not payable.',
            'B. the benefit will be paid after 10 days if he is alive.',
            'C. the benefit will be paid after 10 days as a death benefit.',
            'D. the full benefit is payable.'
        ]
    },
    {
        id: 23,
        part: 'Part I',
        questionText: 'Mr Koh’s critical illness policy was issued with a lien for 3 years. This means that',
        options: [
            'A. there will be premium loading.',
            'B. the insurer will include additional restrictions within the first 3 years.',
            'C. the insurer will pay less than 100% of the benefits for any eligible claim within the first 3 years.',
            'D. not all the critical illnesses in the contract will be covered.'
        ]
    },
    {
        id: 24,
        part: 'Part I',
        questionText: 'Wang Chang has a S$250 000 Term Insurance policy that expires when he is 80 years old. He has attached a S$100 000 Critical Illness (CI) rider, and a CI Waiver of Premium rider. He died in a road accident at age 40. Which of the following is TRUE?',
        options: [
            'A. S$250 000 will be paid and the entire contract terminates.',
            'B. $100 000 will be paid and the entire contract terminates.',
            'C. S$350 000 will be paid and the entire contract terminates.',
            'D. Nothing is paid.'
        ]
    },
    {
        id: 25,
        part: 'Part I',
        questionText: 'Tess read about the data regarding cancer risk in Singapore. As a rule of thumb, she should consider a minimum amount of ________ her annual income, after considering debts.',
        options: [
            'A. 1 time',
            'B. 2 times',
            'C. 3 times',
            'D. 4 times'
        ]
    },
    {
        id: 26,
        part: 'Part I',
        questionText: 'Lynn who is self-employed has a MediSave-approved Integrated Shield plan for stay in an A ward of a government restructured hospital. She also has a Hospital Income Insurance standalone policy that pays S$100 per day. Which statement is TRUE?',
        options: [
            'A. If hospitalised, she can only claim from either one of them.',
            'B. The premiums for both policies can be paid in full from her MediSave.',
            'C. The S$100 daily hospital cash helps to pay for some monthly household expenses during her hospitalisation.',
            'D. The daily benefit will increase yearly to hedge against inflation.'
        ]
    },
    {
        id: 27,
        part: 'Part I',
        questionText: 'Maternity insurance provides benefits for both the mother and the newborn. Which is NOT a benefit?',
        options: [
            'A. It is a single premium term policy, valid for 3 years from the policy start date.',
            'B. Coverage continues until all benefits for both mother and child end, or at the end of policy term, whichever is earlier.',
            'C. Covers specific pregnancy complications and congenital illnesses as in insurer’s list.',
            'D. Abortions decided by insured, and not medically necessary.'
        ]
    },
    {
        id: 28,
        part: 'Part I',
        questionText: 'A common exclusion in a travel insurance policy is',
        options: [
            'A. Medical repatriation.',
            'B. Routine health check-up.',
            'C. Overseas hospitalisation in Intensive Care Unit.',
            'D. Treatment by Traditional Chinese Medicine physician.'
        ]
    },
    {
        id: 29,
        part: 'Part I',
        questionText: 'Under one payment method to healthcare providers, the Managed Healthcare Organisation pre-pays a fixed amount to the provider for each member’s medical care on a monthly basis. This amount paid is regardless of the number of times the member seeks medical attention, or the cost of the medical care. Which of the following payment methods fits this description?',
        options: [
            'A. Discounted-fee-for-service.',
            'B. Capitation.',
            'C. Salary.',
            'D. Fee Schedule.'
        ]
    },
    {
        id: 30,
        part: 'Part I',
        questionText: 'The Point of Service (POS) Plan',
        options: [
            'A. is a combination of HMO and a PPO.',
            'B. is the most restrictive of the 3 managed healthcare plans.',
            'C. requires members to choose a PCP in order for the plan to cover the expenses.',
            'D. will not be reimbursed for expenses incurred if the member sees a non-network provider.'
        ]
    },
    {
        id: 31,
        part: 'Part I',
        questionText: 'Who is eligible for the highest subsidies for medical and/or dental care at participating General Practitioners and dental clinics?',
        options: [
            'A. PAssion EZ-link cardholders.',
            'B. Orange CHAS cardholders.',
            'C. Blue CHAS cardholders.',
            'D. Green CHAS cardholders.'
        ]
    },
    {
        id: 32,
        part: 'Part I',
        questionText: 'The Interim Disability Assistance Programme for the Elderly (IDAPE) is aimed at helping',
        options: [
            'A. Singaporeans who opted out of the ElderShield scheme.',
            'B. Singaporeans with severe disability and were not eligible to join the ElderShield scheme.',
            'C. Low-income Singaporeans who could not afford the premiums for the ElderShield scheme.',
            'D. Singaporeans who may need additional monthly benefits on top of that provided under the ElderShield scheme.'
        ]
    },
    {
        id: 33,
        part: 'Part I',
        questionText: 'To qualify for MediFund assistance, the individual',
        options: [
            'A. is at least 40 years old.',
            'B. must make a co-payment of 5%.',
            'C. be a Singaporean.',
            'D. must meet all of the above requirements.'
        ]
    },
    {
        id: 34,
        part: 'Part I',
        questionText: 'For CPF members covered under multiple schemes, the claims protocol ensures that there is no duplicate payouts. Which is the first to claim from?',
        options: [
            'A. MediShield Life.',
            'B. MediSave.',
            'C. Integrated Shield Plan (IP).',
            'D. Non-MediSave private medical insurance.'
        ]
    },
    {
        id: 35,
        part: 'Part I',
        questionText: 'Standard IP is targeted to cover hospital bills and selected outpatient treatments in ________ward.',
        options: [
            'A. Class A',
            'B. Class B1',
            'C. Class C',
            'D. Community'
        ]
    },
    {
        id: 36,
        part: 'Part I',
        questionText: 'Which of the following can MediSave be used to pay the premiums up to the withdrawal limit?',
        options: [
            'A. CareShield Life Supplement.',
            'B. CareShield Life.',
            'C. ElderShield300.',
            'D. MediShield Life.'
        ]
    },
    {
        id: 37,
        part: 'Part I',
        questionText: 'Which statement about a guaranteed renewable policy is TRUE?',
        options: [
            'A. The insurer has the right to cancel the policy at any time, with prior notice.',
            'B. The policy will not be renewed if there is any health deterioration of the life insured.',
            'C. Premium is guaranteed.',
            'D. Any increase in the premium will be on a class basis.'
        ]
    },
    {
        id: 38,
        part: 'Part I',
        questionText: 'When reinstating a lapsed policy,',
        options: [
            'A. the insurer will approve it if it is done within the stipulated period.',
            'B. any new medical condition that occurs after the lapse will be included after the reinstatement of the policy.',
            'C. the policyowner must pay all overdue premiums, with or without interest as determined by the insurer.',
            'D. the insured will not be subjected to underwriting by the insurer.'
        ]
    },
    {
        id: 39,
        part: 'Part I',
        questionText: 'Which is an important key factor used in calculating health insurance premiums?',
        options: [
            'A. Mortality rate.',
            'B. Age.',
            'C. Gender.',
            'D. Investment income.'
        ]
    },
    {
        id: 40,
        part: 'Part I',
        questionText: 'Modifications of cover may include',
        options: [
            'A. increasing the benefit-paying period.',
            'B. charging an extra premium.',
            'C. reducing the elimination period.',
            'D. increasing the benefits.'
        ]
    },
    {
        id: 41,
        part: 'Part I',
        questionText: 'Which of the following underwriting methods gives immediate coverage to the applicant?',
        options: [
            'A. Guaranteed Issuance Offer (GIO).',
            'B. Simplified Issuance Offer (SIO).',
            'C. Counter Offer.',
            'D. Full medical underwriting.'
        ]
    },
    {
        id: 42,
        part: 'Part I',
        questionText: 'For Critical Illness Insurance underwriting, important factors for consideration include the proposer’s',
        options: [
            'A. family history.',
            'B. leisure activities.',
            'C. occupation.',
            'D. dietary habits.'
        ]
    },
    {
        id: 43,
        part: 'Part I',
        questionText: 'Company XYZ has a history of changing insurers for their Group Insurance once each contract expires. An insurer will look at the company’s _____________ less favorably during underwriting.',
        options: [
            'A. group size',
            'B. nature of business',
            'C. expected persistency',
            'D. group stability'
        ]
    },
    {
        id: 44,
        part: 'Part I',
        questionText: 'When providing advice, the best practice standard that an A & H insurance intermediary should adopt is',
        options: [
            'A. using only technical terms to fully convey the contract terms to ensure accuracy.',
            'B. disclosing only just enough information to meet compliance requirements under the Act and MAS Notice 120 to avoid confusion.',
            'C. disclosing information that is not ambiguous in language and presentation.',
            'D. disclosing only what the client is able to handle.'
        ]
    },
    {
        id: 45,
        part: 'Part I',
        questionText: 'When a policyowner switches his A & H insurance policy, the supervisor of the representative is required to',
        options: [
            'A. expedite the process so that the policyowner gets the best cover as soon as possible.',
            'B. review the switching recommendation, and indicate in writing, whether he agrees with the switch.',
            'C. interview the policyowner to assess his motivation to switch.',
            'D. check if the switch is detrimental to the representative and the company.'
        ]
    },
    {
        id: 46,
        part: 'Part I',
        questionText: 'Under ‘Option to Downgrade an Existing Integrated Shield Plan’, the policyowner must be informed that',
        options: [
            'A. he can change to a plan with a lower coverage but will be subjected to underwriting again.',
            'B. he can change to another integrated shield plan only after 30 days from the issuance date of the termination letter.',
            'C. he will no longer be covered under the MediShield Life Scheme if he terminates his integrated shield plan.',
            'D. he may terminate his integrated shield plan if he has affordability concerns but will continue to be covered under the MediShield Life Scheme.'
        ]
    },
    {
        id: 47,
        part: 'Part I',
        questionText: 'Which of the following comes under Division 4 of Notice: MAS 120?',
        options: [
            'A. Needs analysis.',
            'B. Disclosure of the policy benefits.',
            'C. Policy owners are given up-to-date documents.',
            'D. Additional disclosure requirements by direct insurers.'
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
];

export const allQuestions_Set1: QuestionWithAnswer[] = rawQuestions_Set1.map(q => {
    const answerInfo = answerKey[q.id];

    if (!answerInfo) {
        // Fallback for missing answer key entry
        return {
            ...q,
            part: 'Part I',
            chapter: 'Unknown',
            correctAnswer: q.options[0],
            explanation: 'No explanation available.'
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
