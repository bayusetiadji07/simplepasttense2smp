import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPETENCY_ORDER,
  calculateStars,
  computeXpDelta,
  createInitialState,
  evaluateRecountStory,
  getUnlockedBadges,
  isFinalAssessmentUnlocked,
  isLevelUnlocked,
  scoreAssessment,
  shuffleAssessment,
} from './engine';
import { DIAGNOSTIC_QUESTIONS, FINAL_ASSESSMENT_QUESTIONS } from '../data/assessments';
import { IRREGULAR_VERBS, REGULAR_VERBS } from '../data/curriculum';

test('verb curriculum lists contain exact required regular and irregular verbs', () => {
  assert.equal(REGULAR_VERBS.length, 7);
  assert.equal(IRREGULAR_VERBS.length, 10);
});

test('final assessment has exactly 30 valid questions (5 per competency)', () => {
  assert.equal(FINAL_ASSESSMENT_QUESTIONS.length, 30);
  const counts: Record<string, number> = {};
  const ids = new Set<string>();

  for (const q of FINAL_ASSESSMENT_QUESTIONS) {
    assert.ok(!ids.has(q.id), `Duplicate id: ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4, `Duplicate options in ${q.id}`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    counts[q.competency] = (counts[q.competency] || 0) + 1;
  }

  for (const comp of COMPETENCY_ORDER) {
    assert.equal(counts[comp], 5, `Expected 5 questions for ${comp}`);
  }
});

test('diagnostic test covers all 6 competencies with 1 question each', () => {
  assert.equal(DIAGNOSTIC_QUESTIONS.length, 6);
  const set = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.competency));
  assert.equal(set.size, 6);
});

test('calculateStars assigns 0-3 stars accurately', () => {
  assert.equal(calculateStars(0), 0);
  assert.equal(calculateStars(49), 0);
  assert.equal(calculateStars(50), 1);
  assert.equal(calculateStars(69), 1);
  assert.equal(calculateStars(70), 2);
  assert.equal(calculateStars(89), 2);
  assert.equal(calculateStars(90), 3);
  assert.equal(calculateStars(100), 3);
});

test('computeXpDelta prevents double-farming XP', () => {
  assert.equal(computeXpDelta(0, 60), 60);
  assert.equal(computeXpDelta(60, 60), 0);
  assert.equal(computeXpDelta(60, 40), 0);
  assert.equal(computeXpDelta(60, 100), 40);
});

test('level unlock and final exam unlock enforce sequential progression', () => {
  const state = createInitialState();
  assert.equal(isLevelUnlocked(1, state.levels), true);
  assert.equal(isLevelUnlocked(2, state.levels), false);
  assert.equal(isFinalAssessmentUnlocked(state.levels), false);

  state.levels[1].stars = 1;
  assert.equal(isLevelUnlocked(2, state.levels), true);
  assert.equal(isLevelUnlocked(3, state.levels), false);

  ([1, 2, 3, 4, 5, 6] as const).forEach((id) => {
    state.levels[id].stars = 1;
  });
  assert.equal(isFinalAssessmentUnlocked(state.levels), true);
});

test('shuffleAssessment preserves correct answer text after option shuffling', () => {
  const shuffled = shuffleAssessment(FINAL_ASSESSMENT_QUESTIONS, 42);
  assert.equal(shuffled.length, 30);

  for (const sq of shuffled) {
    const orig = FINAL_ASSESSMENT_QUESTIONS.find((q) => q.id === sq.id)!;
    assert.equal(sq.options[sq.correctIndex], orig.options[orig.correctIndex]);
  }
});

test('scoreAssessment calculates overall and per-competency breakdown accurately', () => {
  const shuffled = shuffleAssessment(FINAL_ASSESSMENT_QUESTIONS, 7);
  const allCorrect: Record<string, number> = {};
  for (const q of shuffled) {
    allCorrect[q.id] = q.correctIndex;
  }
  const perfect = scoreAssessment(shuffled, allCorrect, 10);
  assert.equal(perfect.correctCount, 30);
  assert.equal(perfect.scorePercent, 100);
  assert.equal(perfect.xpAwarded, 300);
  for (const comp of COMPETENCY_ORDER) {
    assert.equal(perfect.byCompetency[comp].correct, 5);
    assert.equal(perfect.byCompetency[comp].percent, 100);
  }
});

test('badge unlocks match honest criteria', () => {
  const state = createInitialState();
  assert.deepEqual(getUnlockedBadges(state), []);
  state.levels[1].stars = 1;
  state.levels[2].stars = 2;
  const badges = getUnlockedBadges(state);
  assert.ok(badges.includes('first_step'));
  assert.ok(badges.includes('time_traveler'));
  assert.ok(badges.includes('verb_hunter'));
  assert.ok(!badges.includes('grand_explorer'));
});

test('evaluateRecountStory rewards well-formed recount text and flags common errors', () => {
  const good = evaluateRecountStory({
    title: 'My Last Holiday',
    orientation: 'Last Sunday, I went to the beach with my family.',
    events:
      'We arrived in the morning. First, I played in the sand and swam with my brother. Then, we ate delicious food together and took many photos.',
    reorientation: 'I felt very happy. It was a wonderful day.',
  });
  assert.equal(good.flaggedErrors.length, 0);
  assert.ok(good.totalScore >= 14);
  assert.ok(good.detectedPastVerbs.includes('went'));
  assert.ok(good.detectedTimeExpressions.includes('last sunday'));

  const flawed = evaluateRecountStory({
    title: 'Bad Day',
    orientation: 'I goed to school yesterday.',
    events: "I didn't went to the park and we was sad.",
    reorientation: 'It ended.',
  });
  assert.ok(flawed.flaggedErrors.length >= 2);
});
