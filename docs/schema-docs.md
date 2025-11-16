# Empirical Input Schema Specification

This document provides a consolidated specification of all empirical data points collected by the Examulator Learning Engine, organized by data source.

---

## 1. Explicit User Data (The Hypothesis)
*Direct inputs from the user, primarily from the diagnostic assessment. This data is treated as an initial hypothesis to be validated by behavioral analysis.*

| Field Name | Data Type | Purpose |
|---|---|---|
| **Self-Reported Confidence** | Integer (1-5) | Establishes a baseline for the user's initial psychological state. |
| **Perceived Weakness** | String (Enum) | Provides the initial seed for the AI to prioritize certain question types. |
| **Stated Study Method** | String (Enum) | Helps the system understand the user's current learning strategy. |
| **Goal Motivation (Cost/Time)** | String (Enum) | Gauges the extrinsic motivation level of the user. |

---

## 2. User Performance Data (The Results)
*Summative metrics that measure the outcome of the user's learning activities.*

| Field Name | Data Type | Purpose |
|---|---|---|
| **Question Accuracy** | Boolean | The most basic measure of knowledge. |
| **Score per Chapter/Concept (CTID)** | Float / Record | Aggregated accuracy (e.g., 75% or {correct: 8, incorrect: 2}) for all questions tagged with a specific CTID. Pinpoints areas of conceptual weakness. |
| **Exam Pass/Fail Rate** | Boolean | The ultimate summative metric of success or failure for a mock exam. |
| **Time to Completion** | Integer (seconds) | Measures overall speed and fluency. |

---

## 3. Implicit Behavioral Data (System Logs)
*High-resolution data captured from user interactions, measuring the cognitive process.*

| Field Name | Data Type | Purpose |
|---|---|---|
| **TTA (Time-to-Answer)** | Float (seconds) | Measures cognitive latency. A long TTA indicates struggle. |
| **ACF (Answer Change Frequency)** | Integer | Directly measures dissonance and self-doubt. |
| **Distractor Fixation Score** | Float (seconds) | Identifies "plausible distractors" and helps the AI understand why a concept is confusing. |
| **Session Interruption Rate** | Float | Measures system engagement and fatigue. |
| **Error Correction Vector** | String (Enum) | Reveals the user's preferred method for resolving cognitive dissonance. |

---

## 4. Advanced Behavioral Metrics (Effort & Resilience)
*Metrics derived from patterns over time, designed to quantify student grit and persistence.*

| Field Name | Data Type | Purpose |
|---|---|---|
| **Resilience Signal ("Second-Chance")** | Integer (seconds) | Time latency between failing an exam and initiating a targeted recovery quiz. Measures resilience. |
| **Effort to Understand ("Explanation Dwell Time")** | Float (seconds) | Time spent reading explanations for incorrect answers. Measures genuine effort. |
| **Deliberate Practice Rate** | Integer | Frequency of a user re-testing themselves on a specific concept after failing it. |
| **Confidence Vector** | Float (ACF vs. Accuracy) | Measures the journey from guessing to mastery by plotting accuracy against answer changes over time. |
