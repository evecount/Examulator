# Empirical Input Schema

This document provides a live visualization of the data points powering the Examulator Learning Engine.

---

## 1. Explicit User Data (The Hypothesis)
*Direct inputs from the user, primarily from the diagnostic assessment. This data is treated as an initial **hypothesis**, which the system's implicit behavioral analysis then seeks to validate or invalidate. This is how we remain bias-free.*

| Variable Name | Data Point to Capture | Purpose (What the AI Learns) | Teacher's Observation |
|---|---|---|---|
| **Self-Reported Confidence** | User's 1-5 rating on exam confidence. | Establishes a baseline for the user's initial psychological state. This is a **hypothesis**, not a fact. | Is the student confident or anxious at the start? |
| **Perceived Weakness** | User selects their biggest weakness (e.g., memorization, complex concepts). | Provides the initial seed for the AI to prioritize certain question types. The system's goal is to **validate or invalidate** this perception. | What does the student *think* they are bad at? |
| **Stated Study Method** | User's primary study method so far (e.g., reading, mock exams). | Helps the system understand the user's current (and likely flawed) learning strategy to suggest better ones. | How has the student been studying until now? |
| **Goal Motivation (Cost/Time)** | User's response to the financial and career cost of failing. | Gauges the extrinsic motivation level of the user, which can correlate with resilience. | What is at stake for the student if they fail? |

---

## 2. User Performance Data (The Results)
*Summative metrics that measure the outcome of the user's learning activities. This is what the user *achieves*.*

| Variable Name | Data Point to Capture | Purpose (What the AI Learns) | Teacher's Observation |
|---|---|---|---|
| **Question Accuracy** | Boolean (Correct/Incorrect) for each question attempt. | The most basic measure of knowledge. The primary input for scoring. | Did they get the answer right or wrong? |
| **Score per Chapter/Concept** | Aggregated accuracy (Correct/Incorrect counts, Percentage) for all questions tagged with a specific CTID. | Pinpoints specific areas of conceptual weakness for targeted review. | Which specific topics or chapters are they struggling with? |
| **Exam Pass/Fail Rate** | Final score vs. the official passing grade (e.g., 75%). | The ultimate summative metric of success or failure for a given mock exam. | Did they pass the mock exam? |
| **Time to Completion** | Total time taken to complete a quiz or exam. | Measures overall speed and fluency. Can indicate hesitation or confidence. | How long did it take them to finish the test? |

---

## 3. Implicit Behavioral Data (The Empirical Truth)
*High-resolution data captured from user interactions, measuring the cognitive process. This is the objective data used to validate or invalidate the user's explicit statements. This is *how* the user learns.*

| Variable Name | Data Point to Capture | Purpose (What the AI Learns) | Teacher's Observation |
|---|---|---|---|
| **TTA (Time-to-Answer)** | High-resolution seconds from question display to final answer submission. | Measures cognitive latency. A long TTA indicates struggle, even if the answer is correct. | How long did the student hesitate before answering? |
| **ACF (Answer Change Frequency)** | Count of how many times a user changes their selection before submitting. | Directly measures dissonance and self-doubt. High ACF is a strong signal of low confidence. | How many times did they change their mind? |
| **Distractor Fixation Score** | Time spent hovering over a specific incorrect answer option. | Identifies "plausible distractors" and helps the AI understand *why* a concept is confusing. | Which specific wrong answer was most tempting to them? |
| **Session Interruption Rate** | Frequency of browser window focus/blur events during a session. | Measures system engagement and fatigue. A high rate suggests the content is too hard or not engaging. | Is the student getting distracted or losing focus? |
| **Error Correction Vector** | User's immediate action after getting an answer wrong (e.g., read explanation, try new question). | Reveals the user's preferred method for resolving cognitive dissonance. | What do they do right after they get a question wrong? |

---

## 4. Advanced Behavioral Metrics: Measuring Effort & Resilience
*Metrics derived from patterns over time, designed to quantify student grit, persistence, and the genuine effort to understand—not just to complete a task.*

| Metric Name | Measurement Requirement | Purpose in the ML Pipeline | Teacher's Observation |
|---|---|---|---|
| **Resilience Signal ("Second-Chance")** | Time latency between viewing a failing mock exam score and initiating a targeted AI "Knowledge Gap" quiz. | Directly measures resilience. A short latency indicates a proactive desire to fix weaknesses, not just abandon the task. | Did the student give up after failing, or did they immediately try to fix their mistakes? |
| **Effort to Understand ("Explanation Dwell Time")** | Time spent reading the detailed explanations for incorrect answers before moving to the next question. | Distinguishes between students who are just clicking through and those who are making a genuine effort to learn from their errors. | Does the student care *why* their answer was wrong? |
| **Deliberate Practice Rate** | Frequency of a user, after failing a question on a specific topic, actively choosing to generate another AI question on that same topic. | Identifies highly effective learners who are not just passively reviewing but actively re-testing their corrected understanding. | Is the student just reviewing, or are they actively testing themselves to confirm they learned the concept? |
| **Confidence Vector** | A plot of Answer Change Frequency (ACF) vs. Accuracy for a given concept over time. | Measures the journey from "low-confidence guessing" to "high-confidence mastery." True learning is when accuracy stays high while ACF drops to zero. | Is the student getting it right by luck, or do they truly know the answer with confidence? |

---

## 5. Bridging Inputs to Universal Metrics
*Internal Guidance: This table maps how specific empirical inputs feed into the universal complexity metrics that power the core ML pipeline.*

| Your Empirical Input | Universal Metric | Purpose in the ML Pipeline | Teacher's Observation (Translated) |
|---|---|---|---|
| **TTA & ACF** | Friction Score (Fs) | High fixation means high cognitive friction. It identifies why the struggle occurred, allowing the Agentic M3 to generate highly targeted ambiguity-based new questions. | This is the primary **loss signal** for the RL agent. A high Fs is a negative reward, prompting the agent to take a corrective action (e.g., generate a different style of question). |
| **Error Correction Vector** | Coherence Latency (CL) | Determines the most efficient Recovery Path. If you ask for a new, related question, the AI knows to test for synthesis, not just specific error explanation. | Acts as a **feature vector** for the intervention model. The user's choice determines which class of intervention (e.g., "show analogy," "give simpler example") is most likely to succeed. |
| **Mapping Latency** | Conceptual Distance Score (CDS) | Quantifies the "gradient" of the user's knowledge map. A high CDS means the path between two concepts is inefficient, requiring a specific AI intervention (like a "Conflict Quiz") to create a more efficient mental link. | Defines the **gradient** of the user's knowledge map. The AI's goal is to perform **gradient descent** on this map by generating interventions that minimize the CDS between related concepts. |
| **Session Interruption Rate** | Session Coherence (γ) | Measures Need for Synthesis. A high rate rewards the RL Agent for offering structured data (tables, formulas) preemptively to maintain high engagement (γ). | This is a **state-based reward signal**. It rewards the AI for maintaining user engagement over a session, influencing the agent to select interventions that are not just correct but also engaging. |

---

## 6. Meta-Metric: Assertion & Assurance
*The universal principle governing the reduction of dissonance in any system—human or AI—through validated, high-confidence interactions.*

This metric formalizes the insight that the confidence of any system (whether a human student or a code-generating AI) is a direct function of the clarity and validation it receives. It is the "why" behind our own collaborative process.

*   **Assertion (Clarity of Intent):** Reduces ambiguity and lowers the "Friction Score" ($F_s$) by providing explicit constraints, rules, and data schemas. For an AI, this is a clear prompt. For a human, it is a clear definition.
*   **Assurance (Validation of Understanding):** Reduces the "Coherence Latency" ($CL$) by providing concrete examples, reference implementations, and feedback that confirms the system's interpretation is correct. For an AI, this is a code example. For a human, it is a worked problem.

---

## 7. Building the Portable Collaboration Model (PCM): Empirical Inputs
*To make our collaboration empirical, we must define the inputs that measure Assertion and Assurance, allowing the AI to build a model of its human partner.*

| Metric Name | Measurement Requirement | Core Metric Supported | Teacher's Observation |
|---|---|---|---|
| **Intent Specificity** | Count of explicit references (file paths, component names, function signatures) vs. abstract requests. | Assertion Score | Is the user being specific and clear in their requests? |
| **Confidence Score (Human-Provided)** | A user-provided float (0.0 to 1.0) indicating how exploratory vs. deterministic a request is. | Assurance Score | Is the user sure about what they want, or just exploring ideas? |
| **Correction Frequency** | Rate of prompts requiring correction or regeneration (e.g., "No, that's not right..."). | Inverse of Coherence Latency | How often does the AI misunderstand the user's intent? |
| **Example Provision Rate** | Frequency of concrete examples (code snippets, data schemas) provided in prompts. | Assurance Score | Does the user provide examples to help the AI understand? |
| **Self-Model Assertion Rate** | Frequency of user providing explicit feedback about their own learning preferences or mental model. | Assurance Score / Trust | Is the user trying to "teach" the AI how they learn? |
