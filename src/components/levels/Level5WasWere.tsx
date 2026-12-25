import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { L5_COMPLETE_ITEMS, L5_QUIZ_ITEMS, L5_WAS_WERE_CHALLENGE } from '../../data/curriculum';
import { FeedbackBanner, SpeakButton } from '../CommonUI';
import type { LevelProgress } from '../../types/app';

interface Level5Props {
  progress: LevelProgress;
  onSound: (kind: 'correct' | 'wrong') => void;
  onRecordActivity: (activityId: string, score: number, maxScore: number) => void;
  onMaterialRead: () => void;
}

export function Level5WasWere({
  progress,
  onSound,
  onRecordActivity,
  onMaterialRead,
}: Level5Props) {
  const [tab, setTab] = useState<'material' | 'challenge' | 'complete' | 'quiz'>('material');
  const [wwAnswers, setWwAnswers] = useState<Record<string, string>>({});
  const [completeAnswers, setCompleteAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const wwDone = Object.keys(wwAnswers).length === L5_WAS_WERE_CHALLENGE.length;
  const completeDone = Object.keys(completeAnswers).length === L5_COMPLETE_ITEMS.length;
  const quizDone = Object.keys(quizAnswers).length === L5_QUIZ_ITEMS.length;

  useEffect(() => {
    if (wwDone) {
      const score = L5_WAS_WERE_CHALLENGE.reduce((s, item) => s + (wwAnswers[item.id] === item.answer ? 1 : 0), 0);
      onRecordActivity('l5_was_were', score, L5_WAS_WERE_CHALLENGE.length);
    }
  }, [wwDone]);

  useEffect(() => {
    if (completeDone) {
      const score = L5_COMPLETE_ITEMS.reduce((s, item) => s + (completeAnswers[item.id] === item.answer ? 1 : 0), 0);
      onRecordActivity('l5_complete', score, L5_COMPLETE_ITEMS.length);
    }
  }, [completeDone]);

  useEffect(() => {
    if (quizDone) {
      const score = L5_QUIZ_ITEMS.reduce((s, item) => s + (quizAnswers[item.id] === item.answer ? 1 : 0), 0);
      onRecordActivity('l5_quiz', score, L5_QUIZ_ITEMS.length);
    }
  }, [quizDone]);

  const handleWw = (id: string, choice: 'was' | 'were', answer: string) => {
    setWwAnswers((prev) => {
      if (prev[id]) return prev;
      onSound(choice === answer ? 'correct' : 'wrong');
      return { ...prev, [id]: choice };
    });
  };

  const handleComplete = (id: string, opt: string, answer: string) => {
    setCompleteAnswers((prev) => {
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
          { id: 'material', label: '1. Tabel Was / Were' },
          { id: 'challenge', label: `2. Was or Were? ${progress.activities.l5_was_were?.completed ? '✓' : ''}` },
          { id: 'complete', label: `3. Lengkapi Kalimat ${progress.activities.l5_complete?.completed ? '✓' : ''}` },
          { id: 'quiz', label: `4. Grammar Quiz ${progress.activities.l5_quiz?.completed ? '✓' : ''}` },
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
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Subject-To Be Table */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
                Pasangan Subjek &amp; To Be Lampau
              </h3>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-4 py-2.5">Subject</th>
                      <th className="px-4 py-2.5">To Be (+)</th>
                      <th className="px-4 py-2.5">Negatif (−)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F172A]">I</td>
                      <td className="px-4 py-3 font-bold text-[#1E3A8A]">was</td>
                      <td className="px-4 py-3 text-slate-600">was not / wasn’t</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F172A]">He, She, It</td>
                      <td className="px-4 py-3 font-bold text-[#1E3A8A]">was</td>
                      <td className="px-4 py-3 text-slate-600">was not / wasn’t</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F172A]">You</td>
                      <td className="px-4 py-3 font-bold text-[#0D9488]">were</td>
                      <td className="px-4 py-3 text-slate-600">were not / weren’t</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#0F172A]">We, They</td>
                      <td className="px-4 py-3 font-bold text-[#0D9488]">were</td>
                      <td className="px-4 py-3 text-slate-600">were not / weren’t</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Kalimat tanya (?): pindahkan Was/Were ke depan → <strong>Was she at home?</strong> / <strong>Were they tired?</strong>
              </p>
            </div>

            {/* Verbal vs Nominal Contrast */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
                Verbal (did) vs Nominal (was / were)
              </h3>
              <div className="rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/8 p-4">
                <p className="text-xs font-semibold text-[#0369A1]">Kalimat Verbal (ada kata kerja aksi)</p>
                <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                  Did you <span className="underline">play</span> football yesterday?
                </p>
                <p className="text-xs text-slate-600">Memakai <strong>did / didn’t</strong> + Verb 1. Jangan pakai was/were!</p>
              </div>
              <div className="rounded-xl border border-[#0D9488]/35 bg-[#0D9488]/8 p-4">
                <p className="text-xs font-semibold text-[#0F766E]">Kalimat Nominal (sifat / tempat / benda)</p>
                <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                  <span className="underline">Were</span> you happy yesterday?
                </p>
                <p className="text-xs text-slate-600">Memakai <strong>was / were</strong> karena tidak ada kata kerja aksi (happy = kata sifat).</p>
              </div>
            </div>
          </div>

          {/* Required Example Sentences */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { en: 'I was happy yesterday.', id: 'Saya senang kemarin.' },
              { en: 'She was at home.', id: 'Dia berada di rumah.' },
              { en: 'They were tired.', id: 'Mereka merasa lelah.' },
              { en: 'We were at school.', id: 'Kami berada di sekolah.' },
            ].map((ex) => (
              <div key={ex.en} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <p className="font-display text-base font-semibold text-[#1E3A8A]">{ex.en}</p>
                <p className="text-xs text-slate-500">{ex.id}</p>
                <SpeakButton text={ex.en} label="Audio" />
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onMaterialRead();
                setTab('challenge');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Mulai Tantangan Was/Were</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {tab === 'challenge' && (
        <div className="grid gap-4 md:grid-cols-2 animate-soft-pop">
          {L5_WAS_WERE_CHALLENGE.map((item) => {
            const picked = wwAnswers[item.id];
            const answered = Boolean(picked);
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <p className="font-display text-lg font-semibold text-[#0F172A]">
                  <span className="text-[#1E3A8A]">{item.subject}</span>{' '}
                  <span className="inline-block min-w-[54px] border-b-2 border-[#0D9488] text-center text-[#0D9488]">
                    {picked || '___'}
                  </span>{' '}
                  {item.rest}
                </p>
                <div className="flex gap-2">
                  {(['was', 'were'] as const).map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      disabled={answered}
                      onClick={() => handleWw(item.id, choice, item.answer)}
                      className={`min-h-[42px] flex-1 rounded-xl border px-4 py-2 text-sm font-semibold ${
                        answered && choice === item.answer
                          ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]'
                          : answered && picked === choice
                          ? 'border-amber-400 bg-amber-50 text-amber-900'
                          : 'border-slate-300 bg-white text-[#1E3A8A] hover:border-[#38BDF8] cursor-pointer'
                      }`}
                    >
                      {choice}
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
      )}

      {tab === 'complete' && (
        <div className="grid gap-4 md:grid-cols-2 animate-soft-pop">
          {L5_COMPLETE_ITEMS.map((item) => {
            const picked = completeAnswers[item.id];
            const answered = Boolean(picked);
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <p className="font-display text-base font-semibold text-[#0F172A]">{item.prompt}</p>
                <div className="grid grid-cols-2 gap-2">
                  {item.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handleComplete(item.id, opt, item.answer)}
                      className={`min-h-[42px] rounded-xl border px-3 py-2 text-sm font-semibold ${
                        answered && opt === item.answer
                          ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]'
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
      )}

      {tab === 'quiz' && (
        <div className="grid gap-4 md:grid-cols-2 animate-soft-pop">
          {L5_QUIZ_ITEMS.map((item) => {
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
      )}
    </div>
  );
}
