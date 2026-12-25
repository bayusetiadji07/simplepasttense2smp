export type PageRoute =
  | 'landing'
  | 'dashboard'
  | 'map'
  | 'profile'
  | 'level'
  | 'diagnostic'
  | 'assessment'
  | 'report';

export type CompetencyKey =
  | 'function'
  | 'verbs'
  | 'positive'
  | 'negative_interrogative'
  | 'was_were'
  | 'recount';

export type LevelId = 1 | 2 | 3 | 4 | 5 | 6;

export type AvatarId = 'explorer_boy' | 'explorer_girl' | 'compass_cadet' | 'journal_scout';

export interface StudentProfile {
  name: string;
  className: string;
  avatarId: AvatarId;
  createdAt: string;
  profileCompleted: boolean;
}

export interface ActivityProgress {
  completed: boolean;
  bestScore: number;
  maxScore: number;
  xpAwarded: number;
}

export interface LevelProgress {
  levelId: LevelId;
  materialRead: boolean;
  activities: Record<string, ActivityProgress>;
  bestPercent: number;
  stars: number;
  xpEarned: number;
  completedAt?: string;
}

export interface AssessmentQuestion {
  id: string;
  competency: CompetencyKey;
  prompt: string;
  context?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationId: string;
}

export interface ShuffledQuestion {
  id: string;
  competency: CompetencyKey;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface AssessmentAttempt {
  takenAt: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  byCompetency: Record<CompetencyKey, { correct: number; total: number; percent: number }>;
  xpAwarded: number;
}

export interface RecountRubricResult {
  grammar: { score: number; label: string; noteId: string };
  vocabulary: { score: number; label: string; noteId: string };
  structure: { score: number; label: string; noteId: string };
  organization: { score: number; label: string; noteId: string };
  totalScore: number;
  maxScore: number;
  percent: number;
  wordCount: number;
  detectedPastVerbs: string[];
  detectedConnectors: string[];
  detectedTimeExpressions: string[];
  flaggedErrors: string[];
}

export interface SavedStory {
  themeId: string;
  themeTitle: string;
  title: string;
  orientation: string;
  events: string;
  reorientation: string;
  rubric: RecountRubricResult;
  updatedAt: string;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  descriptionId: string;
  criteriaId: string;
  accent: 'deep' | 'sky' | 'teal' | 'yellow';
}

export interface AppState {
  version: number;
  profile: StudentProfile;
  soundEnabled: boolean;
  diagnostic?: AssessmentAttempt;
  levels: Record<LevelId, LevelProgress>;
  finalAssessment?: AssessmentAttempt;
  savedStory?: SavedStory;
  totalXp: number;
  unlockedBadges: string[];
}

export interface LevelMeta {
  id: LevelId;
  competency: CompetencyKey;
  title: string;
  regionName: string;
  shortDescId: string;
  objectiveId: string;
  mapX: number; // percentage 0-100
  mapY: number; // percentage 0-100
  accentHex: string;
  activityIds: string[];
  maxActivityScore: number;
}
