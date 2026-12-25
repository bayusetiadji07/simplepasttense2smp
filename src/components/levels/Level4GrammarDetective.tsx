import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { L4_MISTAKE_ITEMS, L4_QUIZ_ITEMS, L4_TRANSFORM_ITEMS } from '../../data/curriculum';
import { FeedbackBanner, SpeakButton } from '../CommonUI';
import type { LevelProgress } from '../../types/app';

interface Level4Props {
  progress: LevelProgress;
  onSound: (kind: 'correct' | 'wrong') => void;
  onRecordActivity: (activityId: string, score: number, maxScore: number) => void;
  onMaterialRead: () => void;
}

export function Level4GrammarDetective({
  progress,
  onSound,
  onRecordActivity,
  onMaterialRead,
}: Level4Props) {
  const [tab, setTab] = useState<'material' | 'mistakes' | 'transform' | 'quiz'>('material');
  const [mistakePicks, setMistakePicks] = useState<Record<string, number>>({});
  const [transformAnswers, setTransformAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const mistakesDone = Object.keys(mistakePicks).length === L4_MISTAKE_ITEMS.length;
  const transformDone = Object.keys(transformAnswers).length === L4_TRANSFORM_ITEMS.length;
  const quizDone = Object.keys(quizAnswers).length === L4_QUIZ_ITEMS.length;

  useEffect(() => {
    if (mistakesDone) {
      const score = L4_MISTAKE_ITEMS.reduce((s, item) => s + (mistakePicks[item.id] === item.wrongIndex ? 1 : 0), 0);
      onRecordActivity('l4_find_mistake', score, L4_MISTAKE_ITEMS.length);
    }
  }, [mistakesDone]);

  useEffect(() => {
    if (transformDone) {
      const score = L4_TRANSFORM_ITEMS.reduce((s, item) => s + (transformAnswers[item.id] === item.answer ? 1 : 0), 0);
      onRecordActivity('l4_transform', score, L4_TRANSFORM_ITEMS.length);
    }
  }, [transformDone]);

  useEffect(() => {
    if (quizDone) {
      const score = L4_QUIZ_ITEMS.reduce((s, item) => s + (quizAnswers[item.id] === item.answer ? 1 : 0), 0);
      onRecordActivity('l4_quiz', score, L4_QUIZ_ITEMS.length);
    }
  }, [quizDone]);

  const handleWordClick = (id: string, idx: number, wrongIndex: number) => {
    setMistakePicks((prev) => {
      if (prev[id] !== undefined) return prev;
      onSound(idx === wrongIndex ? 'correct' : 'wrong');
      return { ...prev, [id]: idx };
    });
  };

  const handleTransform = (id: string, opt: string, answer: string) => {
    setTransformAnswers((prev) => {
      if (prev[id]) return prev;
      onSound(opt === answer ? 'correct' : 'wrong');
      return { ...prev, [id]: opt };
    });
  };

  const handleQuiz = (id: string, opt: string, answer: string) => {
    setQuizAnswers((prev) => {
      if (prev[id]) return prev;
      onSound(opt === answer ? 'correct' : 'wrong');
      return { ...prev, [id]: opt };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 w-fit" role="tablist">
        {[
          { id: 'material', label: '1. Aturan Negatif & Tanya' },
          { id: 'mistakes', label: `2. Cari Kesalahan ${progress.activities.l4_find_mistake?.completed ? '✓' : ''}` },
          { id: 'transform', label: `3. Ubah Kalimat ${progress.activities.l4_transform?.completed ? '✓' : ''}` },
          { id: 'quiz', label: `4. Detective Quiz ${progress.activities.l4_quiz?.completed ? '✓' : ''}` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => {
              if (item.id !== 'material') onMaterialRead();
              setTab(item.id as typeof tab);
            }}
            className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-[#1E3A8A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'material' && (
        <div className="space-y-6 animate-soft-pop">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E3A8A]">Kalimat Negatif (−)</h3>
              <p className="font-mono text-sm font-semibold text-[#0F766E]">
                Subject + did not (didn’t) + Verb 1
              </p>
              <div className="space-y-2 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FFFDF5] p-3 border border-slate-200/80">
                  <span>I <strong>did not play</strong> football.</span>
                  <SpeakButton text="I did not play football." label="Audio" />
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FFFDF5] p-3 border border-slate-200/80">
                  <span>She <strong>did not go</strong> to school.</span>
                  <SpeakButton text="She did not go to school." label="Audio" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#1E3A8A]">Kalimat Tanya (?)</h3>
              <p className="font-mono text-sm font-semibold text-[#0284C7]">
                Did + Subject + Verb 1 + ?
              </p>
              <div className="space-y-2 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FFFDF5] p-3 border border-slate-200/80">
                  <span><strong>Did</strong> you <strong>play</strong> football?</span>
                  <SpeakButton text="Did you play football?" label="Audio" />
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FFFDF5] p-3 border border-slate-200/80">
                  <span><strong>Did</strong> she <strong>go</strong> to school?</span>
                  <SpeakButton text="Did she go to school?" label="Audio" />
                </div>
              </div>
            </div>
          </div>

          {/* Common Mistake Spotlight */}
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
            <h3 className="font-display text-lg font-bold text-amber-950">
              Waspada Kesalahan Umum!
            </h3>
            <p className="mt-1 text-sm text-amber-900">
              Karena kata <strong>did / didn’t</strong> sudah menunjukkan masa lalu, kata kerja utama wajib kembali ke <strong>Verb 1</strong>.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-white p-4">
                <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                <div>
                  <p className="text-xs font-semibold text-red-600">SALAH</p>
                  <p className="font-display text-base font-semibold text-slate-800 line-through">
                    I didn’t went to school.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#0D9488]/40 bg-white p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="text-xs font-semibold text-[#0F766E]">BENAR</p>
                  <p className="font-display text-base font-semibold text-[#1E3A8A]">
                    I didn’t go to school.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onMaterialRead();
                setTab('mistakes');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Mulai Cari Kesalahan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {tab === 'mistakes' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">
              Jadilah detektif! Klik <strong>satu kata yang salah</strong> pada setiap kalimat di bawah ini.
            </p>
            <button
              type="button"
              onClick={() => setMistakePicks({})}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          {L4_MISTAKE_ITEMS.map((item) => {
            const pickedIdx = mistakePicks[item.id];
            const answered = pickedIdx !== undefined;
            const correct = answered && pickedIdx === item.wrongIndex;

            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {item.words.map((word, idx) => {
                    const isWrongWord = idx === item.wrongIndex;
                    const isPicked = idx === pickedIdx;
                    return (
                      <button
                        key={`${item.id}_${idx}`}
                        type="button"
                        disabled={answered}
                        onClick={() => handleWordClick(item.id, idx, item.wrongIndex)}
                        className={`min-h-[44px] rounded-xl border px-4 py-2 text-base font-semibold transition-colors ${
                          answered && isWrongWord
                            ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E] underline'
                            : answered && isPicked && !isWrongWord
                            ? 'border-amber-400 bg-amber-50 text-amber-900'
                            : 'border-slate-300 bg-[#FFFDF5] text-[#0F172A] hover:border-[#1E3A8A] hover:bg-[#38BDF8]/10 cursor-pointer'
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <FeedbackBanner
                    isCorrect={correct}
                    title={correct ? `Tepat! Kata "${item.words[item.wrongIndex]}" harus diganti "${item.correctWord}".` : `Kata yang salah adalah "${item.words[item.wrongIndex]}".`}
                    explanation={`${item.explanationId} Kalimat benar: "${item.corrected}"`}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'transform' && (
        <div className="space-y-4 animate-soft-pop">
          <p className="text-sm text-slate-600">
            Ubah kalimat positif berikut menjadi bentuk negatif (−) atau tanya (?) yang tepat.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {L4_TRANSFORM_ITEMS.map((item) => {
              const picked = transformAnswers[item.id];
              const answered = Boolean(picked);
              return (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0D9488]">Ubah ke {item.targetType}</p>
                    <p className="mt-1 font-display text-lg font-bold text-[#1E3A8A]">{item.positive}</p>
                  </div>
                  <div className="space-y-2">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handleTransform(item.id, opt, item.answer)}
                        className={`min-h-[42px] w-full rounded-xl border px-3.5 py-2 text-left text-sm font-medium ${
                          answered && opt === item.answer
                            ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E] font-semibold'
                            : answered && picked === opt
                            ? 'border-amber-400 bg-amber-50 text-amber-900'
                            : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#38BDF8] cursor-pointer'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <FeedbackBanner isCorrect={picked === item.answer} explanation={item.explanationId} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="grid gap-4 md:grid-cols-2">
            {L4_QUIZ_ITEMS.map((item) => {
              const picked = quizAnswers[item.id];
              const answered = Boolean(picked);
              return (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                  <p className="font-display text-base font-semibold text-[#0F172A]">{item.prompt}</p>
                  <div className="space-y-2">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handleQuiz(item.id, opt, item.answer)}
                        className={`min-h-[42px] w-full rounded-xl border px-3.5 py-2 text-left text-sm font-medium ${
                          answered && opt === item.answer
                            ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E] font-semibold'
                            : answered && picked === opt
                            ? 'border-amber-400 bg-amber-50 text-amber-900'
                            : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#38BDF8] cursor-pointer'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <FeedbackBanner isCorrect={picked === item.answer} explanation={item.explanationId} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
