import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, RotateCcw, Trophy } from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS, FINAL_ASSESSMENT_QUESTIONS } from '../data/assessments';
import {
  COMPETENCY_META,
  COMPETENCY_ORDER,
  isFinalAssessmentUnlocked,
  scoreAssessment,
  shuffleAssessment,
} from '../lib/engine';
import { FeedbackBanner } from './CommonUI';
import type { AppState, AssessmentAttempt, LevelId, PageRoute } from '../types/app';

interface AssessmentPageProps {
  mode: 'diagnostic' | 'final';
  state: AppState;
  onSound: (kind: 'correct' | 'wrong' | 'unlock') => void;
  onComplete: (attempt: AssessmentAttempt) => void;
  onOpenLevel: (id: LevelId) => void;
  onNavigate: (route: PageRoute) => void;
}

export function AssessmentPage({
  mode,
  state,
  onSound,
  onComplete,
  onOpenLevel,
  onNavigate,
}: AssessmentPageProps) {
  const isFinal = mode === 'final';
  const locked = isFinal && !isFinalAssessmentUnlocked(state.levels);
  const existing = isFinal ? state.finalAssessment : state.diagnostic;

  const [seed, setSeed] = useState<number>(() => Math.floor(Date.now() % 100000));
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [submittedAttempt, setSubmittedAttempt] = useState<AssessmentAttempt | null>(null);
  const [showInstantFeedback, setShowInstantFeedback] = useState(!isFinal);

  const questions = useMemo(() => {
    const bank = isFinal ? FINAL_ASSESSMENT_QUESTIONS : DIAGNOSTIC_QUESTIONS;
    return shuffleAssessment(bank, seed);
  }, [isFinal, seed]);

  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  const handleSelectOption = (optionIdx: number) => {
    if (submittedAttempt) return;
    // In instant feedback mode, prevent changing once answered
    if (showInstantFeedback && answers[currentQ.id] !== undefined) return;
    const next = { ...answers, [currentQ.id]: optionIdx };
    setAnswers(next);
    if (showInstantFeedback) {
      onSound(optionIdx === currentQ.correctIndex ? 'correct' : 'wrong');
    }
  };

  const handleFinish = () => {
    const xpPerCorrect = isFinal ? 10 : 15;
    const attempt = scoreAssessment(questions, answers, xpPerCorrect);
    setSubmittedAttempt(attempt);
    onSound(attempt.scorePercent >= 60 ? 'unlock' : 'correct');
    onComplete(attempt);
  };

  const handleRestart = () => {
    setSeed((s) => s + 17);
    setAnswers({});
    setCurrentIdx(0);
    setSubmittedAttempt(null);
  };

  if (locked) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6">
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Lock className="mx-auto h-10 w-10 text-slate-400" />
          <h1 className="mt-3 font-display text-2xl font-bold text-[#1E3A8A]">
            Evaluasi Akhir Belum Terbuka
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Selesaikan seluruh Level 1 sampai 6 (minimal 1 bintang di setiap level) sebelum mengerjakan Evaluasi Akhir 30 soal.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Kembali ke Peta Petualangan
          </button>
        </div>
      </div>
    );
  }

  // Results & Competency Analysis view
  if (submittedAttempt) {
    const weakCompetencies = COMPETENCY_ORDER.filter(
      (c) => submittedAttempt.byCompetency[c].percent < 70
    );

    return (
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 space-y-6 animate-soft-pop">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBBF24]/25 text-amber-900">
                <Trophy className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0D9488]">
                  {isFinal ? 'Hasil Evaluasi Akhir (Summative)' : 'Hasil Tes Diagnostik (Baseline)'}
                </p>
                <h1 className="font-display text-3xl font-bold text-[#1E3A8A] tabular-nums">
                  Skor: {submittedAttempt.scorePercent}%
                </h1>
                <p className="text-sm text-slate-600 tabular-nums">
                  {submittedAttempt.correctCount} benar dari {submittedAttempt.totalQuestions} soal · +{submittedAttempt.xpAwarded} XP
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Acak &amp; Ulangi</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate(isFinal ? 'report' : 'map')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                <span>{isFinal ? 'Lihat Laporan Belajar' : 'Mulai Level 1 di Peta'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Competency Breakdown */}
          <div className="mt-8">
            <h2 className="font-display text-lg font-bold text-[#1E3A8A]">Analisis per Kompetensi</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {COMPETENCY_ORDER.map((comp) => {
                const stat = submittedAttempt.byCompetency[comp];
                const meta = COMPETENCY_META[comp];
                const strong = stat.percent >= 80;
                const mid = stat.percent >= 60 && stat.percent < 80;
                return (
                  <div key={comp} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-[#0F172A]">{meta.label}</span>
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          strong ? 'text-[#0F766E]' : mid ? 'text-amber-700' : 'text-red-700'
                        }`}
                      >
                        {stat.correct}/{stat.total} ({stat.percent}%)
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          strong ? 'bg-[#0D9488]' : mid ? 'bg-[#FBBF24]' : 'bg-red-500'
                        }`}
                        style={{ width: `${stat.percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-[#FFFDF5] p-5">
            <h3 className="font-display text-base font-bold text-[#1E3A8A]">
              Rekomendasi Belajar
            </h3>
            {weakCompetencies.length === 0 ? (
              <p className="mt-1 text-sm text-[#0F766E]">
                Luar biasa! Semua kompetensi sudah dikuasai dengan baik (≥ 70%). Kamu siap membuat lebih banyak cerita dalam Bahasa Inggris!
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {weakCompetencies.map((comp) => {
                  const meta = COMPETENCY_META[comp];
                  return (
                    <div
                      key={comp}
                      className="flex flex-wrap items-center justify-between gap-2 text-sm"
                    >
                      <p className="text-slate-700 flex-1">• {meta.tipId}</p>
                      <button
                        type="button"
                        onClick={() => onOpenLevel(meta.levelId)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer shrink-0"
                      >
                        Buka Level {meta.levelId}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Full Answer Review with Explanations */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#1E3A8A]">Pembahasan Lengkap</h2>
          {questions.map((q, idx) => {
            const picked = answers[q.id];
            const right = picked === q.correctIndex;
            return (
              <div key={q.id} className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0 space-y-2">
                <p className="text-xs font-semibold text-slate-500">
                  Soal {idx + 1} · {COMPETENCY_META[q.competency].shortLabel}
                </p>
                <p className="font-semibold text-sm text-[#0F172A] whitespace-pre-line">{q.prompt}</p>
                <p className="text-xs text-slate-700">
                  Jawabanmu:{' '}
                  <strong className={right ? 'text-[#0F766E]' : 'text-red-700'}>
                    {picked !== undefined ? q.options[picked] : '(Tidak dijawab)'}
                  </strong>
                  {!right && (
                    <>
                      {' · '}Jawaban benar:{' '}
                      <strong className="text-[#0F766E]">{q.options[q.correctIndex]}</strong>
                    </>
                  )}
                </p>
                <p className="text-xs text-slate-600">{q.explanationId}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Quiz UI
  const pickedForCurrent = answers[currentQ.id];
  const showCurrentFeedback = showInstantFeedback && pickedForCurrent !== undefined;
  const allAnswered = answeredCount === questions.length;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Dashboard</span>
          </button>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#1E3A8A] sm:text-3xl">
            {isFinal ? 'Evaluasi Akhir Simple Past Tense' : 'Diagnostic Test (Tes Awal)'}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            {questions.length} soal pilihan ganda · urutan soal &amp; opsi diacak setiap percobaan
            {existing ? ` · Skor sebelumnya: ${existing.scorePercent}%` : ''}
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={showInstantFeedback}
            onChange={(e) => setShowInstantFeedback(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#0D9488]"
          />
          <span>Pembahasan langsung</span>
        </label>
      </div>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
          <span>
            Soal {currentIdx + 1} dari {questions.length}
          </span>
          <span>
            Terjawab: {answeredCount}/{questions.length}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[#0D9488] transition-all duration-200"
            style={{ width: `${(answeredCount / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Active Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <p className="text-xs font-semibold text-[#0D9488]">
          {COMPETENCY_META[currentQ.competency].label}
        </p>

        {currentQ.context && (
          <div className="rounded-2xl border border-slate-200 bg-[#FFFDF5] p-4 text-sm leading-relaxed text-slate-800">
            {currentQ.context}
          </div>
        )}

        <h2 className="font-display text-xl font-bold text-[#0F172A] whitespace-pre-line">
          {currentQ.prompt}
        </h2>

        <div className="space-y-2.5">
          {currentQ.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = pickedForCurrent === idx;
            const isCorrect = idx === currentQ.correctIndex;
            let stateStyle =
              'border-slate-300 bg-white text-[#0F172A] hover:border-[#38BDF8] hover:bg-[#38BDF8]/6 cursor-pointer';

            if (showCurrentFeedback) {
              if (isCorrect) stateStyle = 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E] font-semibold';
              else if (isSelected) stateStyle = 'border-amber-400 bg-amber-50 text-amber-900';
              else stateStyle = 'border-slate-200 bg-slate-50 text-slate-400';
            } else if (isSelected) {
              stateStyle = 'border-[#1E3A8A] bg-[#1E3A8A]/8 text-[#1E3A8A] font-semibold ring-1 ring-[#1E3A8A]';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={showCurrentFeedback}
                onClick={() => handleSelectOption(idx)}
                className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${stateStyle}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-xs font-semibold text-slate-700">
                  {letter}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {showCurrentFeedback && (
          <FeedbackBanner
            isCorrect={pickedForCurrent === currentQ.correctIndex}
            explanation={currentQ.explanationId}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Sebelumnya</span>
          </button>

          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Berikutnya</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleFinish}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold ${
                allAnswered
                  ? 'bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Selesai &amp; Lihat Hasil</span>
            </button>
          )}
        </div>
      </div>

      {/* Question Number Grid */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-semibold text-slate-500 mb-2">Navigasi Nomor Soal</p>
        <div className="flex flex-wrap gap-1.5">
          {questions.map((q, idx) => {
            const answered = answers[q.id] !== undefined;
            const active = idx === currentIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`h-9 w-9 rounded-lg border text-xs font-mono font-semibold tabular-nums cursor-pointer ${
                  active
                    ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                    : answered
                    ? 'border-[#0D9488]/40 bg-[#0D9488]/10 text-[#0F766E]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#38BDF8]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
