export type NavTab =
  | 'dashboard'
  | 'curriculum'
  | 'story-lab'
  | 'data-model'
  | 'exam-prep';

export type ExamDomain =
  | 'Customer Discovery'
  | 'Collaboration with Stakeholders'
  | 'Business Process Mapping'
  | 'Requirements & User Stories'
  | 'Salesforce Platform & Data Model'
  | 'UAT & Release';

export interface KnowledgeCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  baPitfall: string;
  sfTip: string;
  check: KnowledgeCheck;
}

export interface LearningModule {
  id: string;
  number: number;
  title: string;
  domain: ExamDomain;
  duration: string;
  xp: number;
  description: string;
  objectives: string[];
  sections: LessonSection[];
}

export interface StoryTemplate {
  id: string;
  title: string;
  cloud: 'Sales Cloud' | 'Service Cloud' | 'Platform';
  persona: string;
  action: string;
  value: string;
  capability: string;
  criteria: { given: string; when: string; then: string }[];
}

export interface SfObjectNode {
  id: string;
  name: string;
  apiName: string;
  cloud: 'Sales' | 'Service' | 'Core';
  description: string;
  keyFields: string[];
  relationships: {
    target: string;
    type: 'Lookup' | 'Master-Detail' | 'Conversion';
    note: string;
  }[];
  baQuestions: string[];
}

export interface SolutionScenario {
  id: string;
  title: string;
  requirement: string;
  options: {
    label: string;
    tool: string;
    isBest: boolean;
    feedback: string;
  }[];
}

export interface ExamQuestion {
  id: string;
  domain: ExamDomain;
  difficulty: 'Foundational' | 'Intermediate' | 'Scenario';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
