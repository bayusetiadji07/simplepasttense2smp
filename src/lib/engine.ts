import type {
  AppState,
  AssessmentAttempt,
  AssessmentQuestion,
  BadgeDefinition,
  CompetencyKey,
  LevelId,
  LevelProgress,
  RecountRubricResult,
  ShuffledQuestion,
} from '../types/app';

export const COMPETENCY_ORDER: CompetencyKey[] = [
  'function',
  'verbs',
  'positive',
  'negative_interrogative',
  'was_were',
  'recount',
];

export const COMPETENCY_META: Record<
  CompetencyKey,
  { label: string; shortLabel: string; levelId: LevelId; tipId: string }
> = {
  function: {
    label: 'Fungsi & Penanda Waktu',
    shortLabel: 'Fungsi & Waktu',
    levelId: 1,
    tipId: 'Ulangi Level 1 (Discover the Past) untuk memahami perbedaan present dan past serta penanda waktu lampau.',
  },
  verbs: {
    label: 'Regular & Irregular Verbs',
    shortLabel: 'Kata Kerja',
    levelId: 2,
    tipId: 'Latih kembali Level 2 (Verb Explorer) agar hafal pasangan V1–V2 untuk kata kerja beraturan dan tak beraturan.',
  },
  positive: {
    label: 'Kalimat Positif (S + V2)',
    shortLabel: 'Positif',
    levelId: 3,
    tipId: 'Kunjungi Level 3 (Sentence Builder) untuk memperkuat pola kalimat positif Subject + Verb 2 + Object/Complement.',
  },
  negative_interrogative: {
    label: 'Kalimat Negatif & Tanya',
    shortLabel: 'Negatif & Tanya',
    levelId: 4,
    tipId: 'Pelajari Level 4 (Grammar Detective): setelah did / didn’t, kata kerja selalu kembali ke bentuk dasar (Verb 1)!',
  },
  was_were: {
    label: 'Penggunaan Was & Were',
    shortLabel: 'Was / Were',
    levelId: 5,
    tipId: 'Review Level 5 (Was or Were?) untuk membedakan subjek I/He/She/It (was) vs You/We/They (were), serta verbal vs nominal.',
  },
  recount: {
    label: 'Pemahaman Teks Recount',
    shortLabel: 'Teks Recount',
    levelId: 6,
    tipId: 'Buka Level 6 (My Story Challenge) untuk memahami struktur Orientation, Events, dan Reorientation.',
  },
};

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first_step',
    name: 'First Step',
    descriptionId: 'Memulai perjalanan waktu dengan menyelesaikan Diagnostic Test atau Level 1.',
    criteriaId: 'Selesaikan Tes Diagnostik atau raih bintang di Level 1',
    accent: 'sky',
  },
  {
    id: 'time_traveler',
    name: 'Time Traveler',
    descriptionId: 'Berhasil membedakan aktivitas masa kini dan masa lalu beserta time expressions.',
    criteriaId: 'Raih minimal 1 bintang di Level 1',
    accent: 'deep',
  },
  {
    id: 'verb_hunter',
    name: 'Verb Hunter',
    descriptionId: 'Menguasai regular dan irregular verbs dari Verb 1 ke Verb 2.',
    criteriaId: 'Raih minimal 2 bintang di Level 2',
    accent: 'teal',
  },
  {
    id: 'sentence_master',
    name: 'Sentence Master',
    descriptionId: 'Terampil menyusun kalimat positif Simple Past Tense yang tepat.',
    criteriaId: 'Raih minimal 2 bintang di Level 3',
    accent: 'yellow',
  },
  {
    id: 'grammar_detective',
    name: 'Grammar Detective',
    descriptionId: 'Jeli menemukan kesalahan penggunaan did, didn’t, dan Verb 1.',
    criteriaId: 'Raih minimal 2 bintang di Level 4',
    accent: 'deep',
  },
  {
    id: 'was_were_wizard',
    name: 'Was/Were Wizard',
    descriptionId: 'Tepat menggunakan was dan were pada kalimat nominal masa lalu.',
    criteriaId: 'Raih minimal 2 bintang di Level 5',
    accent: 'teal',
  },
  {
    id: 'past_storyteller',
    name: 'Past Storyteller',
    descriptionId: 'Berhasil menyusun dan menerbitkan Digital Story pengalaman pribadi.',
    criteriaId: 'Simpan cerita pribadi di Level 6',
    accent: 'yellow',
  },
  {
    id: 'grand_explorer',
    name: 'Grand Explorer',
    descriptionId: 'Menuntaskan evaluasi akhir 30 soal dengan hasil sangat baik.',
    criteriaId: 'Skor minimal 80% pada Evaluasi Akhir',
    accent: 'sky',
  },
];

export const XP_PER_CORRECT_BASE = 20;

export function createEmptyLevelProgress(levelId: LevelId): LevelProgress {
  return {
    levelId,
    materialRead: false,
    activities: {},
    bestPercent: 0,
    stars: 0,
    xpEarned: 0,
  };
}

export function createInitialState(): AppState {
  return {
    version: 1,
    profile: {
      name: '',
      className: 'VIII-A',
      avatarId: 'explorer_boy',
      createdAt: new Date().toISOString(),
      profileCompleted: false,
    },
    soundEnabled: true,
    levels: {
      1: createEmptyLevelProgress(1),
      2: createEmptyLevelProgress(2),
      3: createEmptyLevelProgress(3),
      4: createEmptyLevelProgress(4),
      5: createEmptyLevelProgress(5),
      6: createEmptyLevelProgress(6),
    },
    totalXp: 0,
    unlockedBadges: [],
  };
}

export function calculateStars(percent: number): 0 | 1 | 2 | 3 {
  if (percent >= 90) return 3;
  if (percent >= 70) return 2;
  if (percent >= 50) return 1;
  return 0;
}

/**
 * Only awards XP for *new* mastery above the previous best score.
 * This prevents farming XP by clicking buttons repeatedly.
 */
export function computeXpDelta(previousXpAwarded: number, targetXpForScore: number): number {
  const safeTarget = Math.max(0, Math.round(targetXpForScore));
  const safePrev = Math.max(0, Math.round(previousXpAwarded));
  return Math.max(0, safeTarget - safePrev);
}

export function isLevelUnlocked(levelId: LevelId, levels: Record<LevelId, LevelProgress>): boolean {
  if (levelId === 1) return true;
  const prevId = (levelId - 1) as LevelId;
  return levels[prevId]?.stars >= 1;
}

export function isFinalAssessmentUnlocked(levels: Record<LevelId, LevelProgress>): boolean {
  return ([1, 2, 3, 4, 5, 6] as LevelId[]).every((id) => levels[id]?.stars >= 1);
}

export function getTotalStars(levels: Record<LevelId, LevelProgress>): number {
  return ([1, 2, 3, 4, 5, 6] as LevelId[]).reduce((sum, id) => sum + (levels[id]?.stars || 0), 0);
}

export function getOverallProgressPercent(state: AppState): number {
  const unlockedCount = ([1, 2, 3, 4, 5, 6] as LevelId[]).filter(
    (id) => state.levels[id]?.stars >= 1
  ).length;
  const diagnosticWeight = state.diagnostic ? 1 : 0;
  const finalWeight = state.finalAssessment ? 1 : 0;
  return Math.round(((unlockedCount + diagnosticWeight + finalWeight) / 8) * 100);
}

export function getUnlockedBadges(state: AppState): string[] {
  const earned = new Set<string>();
  if (state.diagnostic || state.levels[1].stars >= 1) earned.add('first_step');
  if (state.levels[1].stars >= 1) earned.add('time_traveler');
  if (state.levels[2].stars >= 2) earned.add('verb_hunter');
  if (state.levels[3].stars >= 2) earned.add('sentence_master');
  if (state.levels[4].stars >= 2) earned.add('grammar_detective');
  if (state.levels[5].stars >= 2) earned.add('was_were_wizard');
  if (state.savedStory) earned.add('past_storyteller');
  if (state.finalAssessment && state.finalAssessment.scorePercent >= 80) earned.add('grand_explorer');
  return BADGE_DEFINITIONS.filter((b) => earned.has(b.id)).map((b) => b.id);
}

/** Deterministic PRNG (Mulberry32) so tests can verify shuffle stability and runtime can use Date.now(). */
export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleArray<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleAssessment(
  questions: readonly AssessmentQuestion[],
  seed: number
): ShuffledQuestion[] {
  const rng = createSeededRandom(seed);
  const shuffledQs = shuffleArray(questions, rng);
  return shuffledQs.map((q) => {
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOpts = shuffleArray(indexedOptions, rng);
    const correctIndex = shuffledOpts.findIndex((o) => o.isCorrect);
    return {
      id: q.id,
      competency: q.competency,
      prompt: q.prompt,
      context: q.context,
      options: shuffledOpts.map((o) => o.text),
      correctIndex,
      explanationId: q.explanationId,
    };
  });
}

export function scoreAssessment(
  questions: readonly ShuffledQuestion[],
  answers: Record<string, number>,
  xpPerCorrect: number
): AssessmentAttempt {
  const byCompetency = COMPETENCY_ORDER.reduce((acc, key) => {
    acc[key] = { correct: 0, total: 0, percent: 0 };
    return acc;
  }, {} as Record<CompetencyKey, { correct: number; total: number; percent: number }>);

  let correctCount = 0;
  for (const q of questions) {
    byCompetency[q.competency].total += 1;
    const picked = answers[q.id];
    if (picked !== undefined && picked === q.correctIndex) {
      correctCount += 1;
      byCompetency[q.competency].correct += 1;
    }
  }

  for (const key of COMPETENCY_ORDER) {
    const entry = byCompetency[key];
    entry.percent = entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0;
  }

  const totalQuestions = questions.length;
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    takenAt: new Date().toISOString(),
    totalQuestions,
    correctCount,
    scorePercent,
    byCompetency,
    xpAwarded: correctCount * xpPerCorrect,
  };
}

export function recalculateLevelStats(level: LevelProgress, totalPossibleScore: number): LevelProgress {
  const earnedScore = Object.values(level.activities).reduce((s, a) => s + a.bestScore, 0);
  const percent = totalPossibleScore > 0 ? Math.min(100, Math.round((earnedScore / totalPossibleScore) * 100)) : 0;
  const stars = calculateStars(percent);
  const xpEarned = Object.values(level.activities).reduce((s, a) => s + a.xpAwarded, 0);
  return {
    ...level,
    bestPercent: Math.max(level.bestPercent, percent),
    stars: Math.max(level.stars, stars),
    xpEarned,
    completedAt: stars >= 1 ? level.completedAt ?? new Date().toISOString() : undefined,
  };
}

export function recalculateTotalXp(state: AppState): number {
  const levelXp = ([1, 2, 3, 4, 5, 6] as LevelId[]).reduce(
    (sum, id) => sum + (state.levels[id]?.xpEarned || 0),
    0
  );
  const diagnosticXp = state.diagnostic?.xpAwarded || 0;
  const finalXp = state.finalAssessment?.xpAwarded || 0;
  const storyBonus = state.savedStory ? 60 : 0;
  return levelXp + diagnosticXp + finalXp + storyBonus;
}

const KNOWN_PAST_VERBS = [
  'played', 'watched', 'visited', 'studied', 'cleaned', 'cooked', 'walked',
  'arrived', 'stayed', 'enjoyed', 'laughed', 'helped', 'joined', 'called',
  'loved', 'liked', 'decided', 'finished', 'started', 'opened', 'listened',
  'went', 'ate', 'bought', 'saw', 'took', 'wrote', 'had', 'did', 'made', 'came',
  'swam', 'felt', 'was', 'were', 'met', 'read', 'slept', 'drank', 'gave', 'got',
  'ran', 'sang', 'said', 'told', 'found', 'left', 'spent', 'rode', 'won',
];

const KNOWN_TIME_EXPRESSIONS = [
  'yesterday', 'last sunday', 'last saturday', 'last monday', 'last weekend',
  'last week', 'last month', 'last year', 'last night', 'last holiday',
  'two days ago', 'three days ago', 'a week ago', 'ago', 'in the morning',
  'in the afternoon', 'in the evening', 'on sunday', 'on saturday',
];

const KNOWN_CONNECTORS = [
  'first', 'then', 'after that', 'next', 'finally', 'later', 'suddenly',
  'because', 'and', 'but', 'so', 'before', 'when',
];

const COMMON_MISTAKE_PATTERNS: { regex: RegExp; tip: string }[] = [
  { regex: /\bdidn'?t\s+(went|ate|bought|saw|took|wrote|had|made|came|played|watched|visited|studied|cleaned|cooked|walked)\b/i, tip: 'Setelah didn’t / did not, gunakan Verb 1 (bukan Verb 2). Contoh: "didn’t go".' },
  { regex: /\bdid\s+not\s+(went|ate|bought|saw|took|wrote|had|made|came|played|watched|visited|studied|cleaned|cooked|walked)\b/i, tip: 'Setelah did not, gunakan Verb 1. Contoh: "did not eat".' },
  { regex: /\b(i|he|she|it)\s+were\b/i, tip: 'Subjek I, He, She, dan It menggunakan "was", bukan "were".' },
  { regex: /\b(you|we|they)\s+was\b/i, tip: 'Subjek You, We, dan They menggunakan "were", bukan "was".' },
  { regex: /\bi\s+goed\b|\bwe\s+goed\b|\bthey\s+goed\b|\bshe\s+goed\b|\bhe\s+goed\b/i, tip: '"Go" adalah irregular verb — bentuk Verb 2-nya adalah "went", bukan "goed".' },
  { regex: /\b(i|we|they|she|he)\s+eated\b/i, tip: '"Eat" adalah irregular verb — bentuk Verb 2-nya adalah "ate", bukan "eated".' },
  { regex: /\b(i|we|they|she|he)\s+buyed\b/i, tip: '"Buy" adalah irregular verb — bentuk Verb 2-nya adalah "bought", bukan "buyed".' },
  { regex: /\b(i|we|they|she|he)\s+seed\b/i, tip: '"See" adalah irregular verb — bentuk Verb 2-nya adalah "saw", bukan "seed".' },
];

export function evaluateRecountStory(input: {
  title: string;
  orientation: string;
  events: string;
  reorientation: string;
}): RecountRubricResult {
  const fullText = `${input.orientation} ${input.events} ${input.reorientation}`.trim();
  const lower = fullText.toLowerCase();
  const words = fullText
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z’']/g, ''))
    .filter(Boolean);
  const wordCount = words.length;
  const wordSet = new Set(words.map((w) => w.toLowerCase()));

  const detectedPastVerbs = KNOWN_PAST_VERBS.filter((v) => wordSet.has(v));
  const detectedTimeExpressions = KNOWN_TIME_EXPRESSIONS.filter((expr) => lower.includes(expr));
  const detectedConnectors = KNOWN_CONNECTORS.filter((conn) =>
    new RegExp(`\\b${conn}\\b`, 'i').test(lower)
  );

  const flaggedErrors: string[] = [];
  for (const rule of COMMON_MISTAKE_PATTERNS) {
    if (rule.regex.test(fullText)) {
      flaggedErrors.push(rule.tip);
    }
  }

  // 1. Grammar accuracy (1-4)
  let grammarScore = 1;
  if (detectedPastVerbs.length >= 4 && flaggedErrors.length === 0) grammarScore = 4;
  else if (detectedPastVerbs.length >= 3 && flaggedErrors.length <= 1) grammarScore = 3;
  else if (detectedPastVerbs.length >= 1) grammarScore = 2;
  const grammarNote =
    flaggedErrors.length > 0
      ? `Ditemukan ${flaggedErrors.length} catatan tata bahasa. Periksa saran perbaikan di bawah.`
      : grammarScore >= 4
      ? `Hebat! Ditemukan ${detectedPastVerbs.length} bentuk Verb 2/to be lampau tanpa kesalahan umum.`
      : `Tambahkan lebih banyak kata kerja Verb 2 (misalnya: went, saw, played, ate, was/were).`;

  // 2. Vocabulary (1-4)
  let vocabScore = 1;
  if (wordCount >= 40 && detectedTimeExpressions.length >= 1 && detectedPastVerbs.length >= 4) {
    vocabScore = 4;
  } else if (wordCount >= 28 && (detectedTimeExpressions.length >= 1 || detectedPastVerbs.length >= 3)) {
    vocabScore = 3;
  } else if (wordCount >= 16) {
    vocabScore = 2;
  }
  const vocabNote =
    vocabScore >= 4
      ? 'Kosakata bervariasi, panjang cerita ideal, dan dilengkapi penanda waktu lampau.'
      : vocabScore >= 3
      ? 'Kosakata cukup baik. Tambahkan kata sifat perasaan (happy, excited, wonderful) atau time expression.'
      : 'Perpanjang ceritamu (target minimal 30–40 kata) dengan kosakata aktivitas sehari-hari.';

  // 3. Sentence structure (1-4)
  const sentences = fullText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).length >= 3);
  const startsWithCapital = sentences.length > 0 && sentences.filter((s) => /^[A-Z]/.test(s)).length >= Math.ceil(sentences.length * 0.7);
  let structScore = 1;
  if (sentences.length >= 5 && startsWithCapital && detectedConnectors.length >= 1) structScore = 4;
  else if (sentences.length >= 4 && startsWithCapital) structScore = 3;
  else if (sentences.length >= 2) structScore = 2;
  const structNote =
    structScore >= 4
      ? 'Kalimat runtut, huruf kapital rapi, dan memakai kata hubung yang tepat.'
      : 'Gunakan titik di akhir kalimat, huruf kapital di awal kalimat, dan kata hubung (then, after that, finally).';

  // 4. Story organization (1-4)
  const hasOrientation = input.orientation.trim().split(/\s+/).filter(Boolean).length >= 5;
  const hasEvents = input.events.trim().split(/\s+/).filter(Boolean).length >= 8;
  const hasReorientation = input.reorientation.trim().split(/\s+/).filter(Boolean).length >= 4;
  const hasTitle = input.title.trim().length >= 3;
  const orgParts = [hasTitle, hasOrientation, hasEvents, hasReorientation].filter(Boolean).length;
  const orgScore = Math.max(1, orgParts);
  const orgNote =
    orgScore === 4
      ? 'Struktur recount text lengkap: Judul, Orientation, Events, dan Reorientation!'
      : 'Lengkapi keempat bagian (Judul, Orientation, Events, dan Reorientation) agar alur cerita utuh.';

  const labelFor = (s: number) =>
    s === 4 ? 'Sangat Baik' : s === 3 ? 'Baik' : s === 2 ? 'Cukup' : 'Perlu Latihan';

  const totalScore = grammarScore + vocabScore + structScore + orgScore;
  const maxScore = 16;

  return {
    grammar: { score: grammarScore, label: labelFor(grammarScore), noteId: grammarNote },
    vocabulary: { score: vocabScore, label: labelFor(vocabScore), noteId: vocabNote },
    structure: { score: structScore, label: labelFor(structScore), noteId: structNote },
    organization: { score: orgScore, label: labelFor(orgScore), noteId: orgNote },
    totalScore,
    maxScore,
    percent: Math.round((totalScore / maxScore) * 100),
    wordCount,
    detectedPastVerbs,
    detectedConnectors,
    detectedTimeExpressions,
    flaggedErrors,
  };
}
