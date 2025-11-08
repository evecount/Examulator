

export type QuestionWithAnswer = {
    id: string; 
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

export type ConflictQuizContent = {
    ctid_primary: string;
    ctid_conflicting: string;
    primary_concept_summary: string;
    conflicting_concept_summary: string;
    comparison_explanation: string;
    linking_question: string; // A question that forces the user to apply both concepts
};


// --------------- ML Pipeline Data Structures ---------------

/**
 * The M1 Raw Input Contract (FB -> INT).
 * Defines the raw behavioral data payload from the frontend.
 */
export interface M1RawInput {
    user_id_raw: string;
    session_id: string;
    concept_tag_id: string; // CTID
    time_stamp: number;
    tta_seconds: number;
    num_attempts: number;
    answer_change_frequency: number;
    session_interruption_rate: number;
    is_correct: boolean;
    // New fields for Case Study context
    scenario_id?: string;
    decision_point_tag?: string; // DPT
    opposing_dpt_id?: string;
    is_application_question?: boolean;
}

/**
 * Status from the M8 Diagnostic Filter, part of the StateVector context.
 * Replaces "Fail" with "Outlier_Flagged" to reflect diagnostic nature.
 */
export type M8DiagnosticStatus = "Pass" | "Outlier_Flagged" | "N_A";


/**
 * The State Vector (S) payload sent from the Integrator (INT) to the ML Core.
 * This represents the learner's complete cognitive state at a specific event.
 */
export interface StateVector {
  learner_token: string;
  event_id: string;
  timestamp_utc: string;
  context: {
    question_id: string;
    CTID: string; 
    m8_diagnostic_filter_result: M8DiagnosticStatus;
  };
  state_vector_S: {
    current_friction_score_Fs: number; 
    coherence_latency_CL: number; 
    conceptual_distance_score_CDS: number;
    session_coherence_gamma: number; 
    knowledge_decay_rate_lambda_d: number;
    cognitive_warm_up_latency_delta_tw: number; 
    explicit_confidence_vs_Fs_gap: number; 
    /**
     * Links to the "Error Correction Vector" metric from empirical-inputs.md
     */
    recent_error_correction_vector: "TryNewQuestion" | "ReadExplanation" | "QuitSession";
    attempts_since_last_intervention: number;
  };
}

// --- Action Vector and Payloads ---

// Specific payload types for the ActionVector for type safety
interface ConceptCardPayload {
    ctid: string;
}

interface AIQuestionPayload {
    topic: string;
    ctid: string;
    difficulty: number;
}

interface ConflictQuizPayload {
    ctid_A: string;
    ctid_B: string;
}

interface BehavioralScaffoldingPayload {
    scaffold_type: 'frustration_prompt' | 're-engagement_prompt';
    prompt_text: string;
}

interface RecommendBreakPayload {
    duration_minutes: number;
    reason: 'fatigue_detected' | 'high_friction';
}

// A union of all possible action payloads
export type ActionPayload = 
    | ConceptCardPayload
    | AIQuestionPayload
    | ConflictQuizPayload
    | BehavioralScaffoldingPayload
    | RecommendBreakPayload;

export type ActionType = 
    | 'SHOW_CONCEPT_CARD'
    | 'GENERATE_AI_QUESTION'
    | 'INITIATE_CONFLICT_QUIZ'
    | 'TRIGGER_BEHAVIORAL_SCAFFOLDING'
    | 'RECOMMEND_BREAK'
    | 'INITIATE_SCENARIO_DISTINCTION_DRILL'
    | 'INITIATE_DECISION_TREE_REPLAY';

/**
 * The Action (A) command returned by the RL Agent in the ML Core.
 * This is the optimal corrective action for the Integrator (INT) to take.
 */
export interface ActionVector {
    event_id: string; // Correlates to the StateVector request
    content_target_id: string; // CRITICAL ADDITION: Mandatory key for the M3 Content Database lookup.
    action_type: ActionType;
    action_payload: ActionPayload;
    confidence_score: number;
}


/**
 * The validated, prescriptive output from the ML engine (PLM) written back to Firebase.
 * This represents the user's validated "cognitive fingerprint".
 */
export interface PLMOutputProfile {
    profileId: string; // e.g., "v1_validated"
    learner_token: string;
    last_validated_utc: string;
    final_q_matrix_summary_id: string;
    validated_conceptual_distance_map: { [key: string]: number };
    validated_interventions: {
        concept_id: string;
        optimal_intervention: ActionVector['action_type'];
        effectiveness_score: number;
    }[];
    cognitive_biases: {
        bias_type: 'ADHD_Focus_Drop' | 'Confirmation_Bias' | 'Overconfidence';
        intervention_strategy: string;
    }[];
    validated_acceleration_rate: number;
    recommended_study_cadence_hours: number;
}
