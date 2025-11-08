


export type QuestionWithAnswer = {
    id: number;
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
    m8_diagnostic_filter_result: "Pass" | "Fail" | "N/A";
  };
  state_vector_S: {
    current_friction_score_Fs: number;
    coherence_latency_CL: number;
    conceptual_distance_score_CDS: number;
    session_coherence_gamma: number;
    knowledge_decay_rate_lambda_d: number;
    cognitive_warm_up_latency_delta_tw: number;
    explicit_confidence_vs_Fs_gap: number;
    recent_error_correction_vector: "TryNewQuestion" | "ReadExplanation" | "QuitSession";
    attempts_since_last_intervention: number;
  };
}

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
    action_payload: {
        // Payload varies based on action_type
        // e.g., for SHOW_CONCEPT_CARD, this could be { ctid: 'M5_C_04_Derivatives' }
        // e.g., for GENERATE_AI_QUESTION, this could be { topic: '...', ctid: '...' }
        [key: string]: any;
    };
    confidence_score: number; // The RL Agent's confidence in this action
}
