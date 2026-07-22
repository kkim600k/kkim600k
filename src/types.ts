export type StepNumber = 1 | 2 | 3 | 4 | 5;

export interface UserInputs {
  jobTitle: string;
  careerBreakInfo: string;
  draftText: string;
  targetCompany: string;
}

export interface EvaluationReport {
  overallEvaluation: {
    grade: 'A' | 'B' | 'C';
    oneLiner: string;
    summary: string;
  };
  topWeaknesses: Array<{
    title: string;
    analysis: string;
  }>;
  careerBreakStrategy: {
    gapActivity: string;
    reframingProposal: string;
    transferableCompetency: string;
  };
  sentenceResuscitation: Array<{
    worstSentence: string;
    improvedSentence: string;
    fixPoint: string;
  }>;
  hrSecretTip: {
    content: string;
    recommendedPrograms: string[];
  };
  completeRevisedDraft: string;
}

export interface ChatMessage {
  id: string;
  sender: 'consultant' | 'user';
  text: string;
  step?: StepNumber;
  timestamp: string;
  options?: string[];
}

export interface SavedReport {
  id: string;
  createdAt: string;
  inputs: UserInputs;
  report: EvaluationReport;
}
