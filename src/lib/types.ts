

export type QuestionWithAnswer = {
    id: string; // Changed from number to string for more flexible IDs (e.g., UUIDs)
    questionText: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    part: 'Part I' | 'Part II' | 'M9A Exam Mastery';
    chapter: string;
};

export type AIGeneratedQuestion = {
    questionText: string;
    options: {
        text: string;
        isCorrect: boolean;
        explanation: string;
    }[];
}

export type MatchingQuestion = {
    id: string;
    notice: string;
    content: string;
    chapter: string;
};

// --------------- ML Pipeline Data Structures ---------------

/**
 * Placeholder for the raw behavioral data payload from the frontend (M1 Input).
 * This will include raw user interaction metrics like TTA, ACF, etc.
 */
export interface M1RawInput {
    userId: string;
    sessionId: string;
    eventTimestamp: string;
    eventType: 'answer_submitted' | 'question_skipped' | 'session_end';
    questionId: string;
    timeToAnswer_ms: number;
    answerChangeFrequency: number;
    // ... other raw metrics
}


/**
 * The State Vector (S) payload sent from the Integrator (INT) to the ML Core.
 * This represents the learner's complete cognitive state at a specific event.
 */
export interface StateVector {
  learner_token: string; // From M8 Pseudonymization Service
  event_id: string; // e.g., "LOG_170322"
  timestamp_utc: string; // ISO 8601 format
  context: {
    question_id: string; // e.g., "Q_34_M5_C04"
    CTID: string; // Concept Tag ID, e.g., "M5_C_04_Derivatives"
    // Refined based on review: "Fail" is too ambiguous.
    m8_diagnostic_filter_result: "Pass" | "Outlier-Flagged" | "N/A";
  };
  state_vector_S: {
    current_friction_score_Fs: number;
    coherence_latency_CL: number;
    conceptual_distance_score_CDS: number;
    session_coherence_gamma: number;
    knowledge_decay_rate_lambda_d: number;
    cognitive_warm_up_latency_delta_tw: number;
    explicit_confidence_vs_Fs_gap: number;
    // This enum links to the "Error Correction Vector" metric from empirical-inputs.md
    recent_error_correction_vector: "TryNewQuestion" | "ReadExplanation" | "QuitSession";
    attempts_since_last_intervention: number;
  };
}

// --- Action Vector and Payloads ---

// Refined based on review: Define specific payload types for type safety.
interface ConceptCardPayload {
    ctid: string; // Concept Tag ID to display
}

interface AIQuestionPayload {
    topic: string;
    ctid: string; // Concept Tag ID to focus on
    difficulty: number; // e.g., 0.1 to 1.0
}

interface ConflictQuizPayload {
    ctid_A: string; // First concept in conflict
    ctid_B: string; // Second concept in conflict
}

interface BehavioralScaffoldingPayload {
    scaffold_type: 'frustration_prompt' | 're-engagement_prompt';
    prompt_text: string;
}

interface RecommendBreakPayload {
    duration_minutes: number;
    reason: 'fatigue_detected' | 'high_friction';
}

type ActionPayload = 
    | ConceptCardPayload
    | AIQuestionPayload
    | ConflictQuizPayload
    | BehavioralScaffoldingPayload
    | RecommendBreakPayload;

/**
 * The Action (A) command returned by the RL Agent in the ML Core.
 * This is the optimal corrective action for the Integrator (INT) to take.
 */
export interface ActionVector {
    event_id: string; // Correlates to the StateVector request
    action_type:
      | 'SHOW_CONCEPT_CARD'
      | 'GENERATE_AI_QUESTION'
      | 'INITIATE_CONFLICT_QUIZ'
      | 'TRIGGER_BEHAVIORAL_SCAFFOLDING'
      | 'RECOMMEND_BREAK';
    // Added based on review: This is the primary key for M3 content lookup
    content_target_id: string;
    // Refined based on review: Use a strongly-typed union instead of `any`.
    action_payload: ActionPayload;
    confidence_score: number; // The RL Agent's confidence in this action
}


/**
 * The validated, prescriptive output from the ML engine (PLM) written back to Firebase.
 * This represents the user's validated "cognitive fingerprint".
 */
export interface PLMOutputProfile {
    profileId: string; // e.g., "v1_validated"
    learner_token: string;
    last_validated_utc: string;
    validated_interventions: {
        concept_id: string;
        optimal_intervention: ActionVector['action_type'];
        effectiveness_score: number;
    }[];
    cognitive_biases: {
        bias_type: 'ADHD_Focus_Drop' | 'Confirmation_Bias' | 'Overconfidence';
        intervention_strategy: string; // e.g., "behavioral_scaffolding_prompt_5min"
    }[];
    validated_acceleration_rate: number; // e.g., 3.1 (for 3.1x faster)
    recommended_study_cadence_hours: number;
}
