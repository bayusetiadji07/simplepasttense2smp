import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  IRREGULAR_VERBS,
  L2_CLASSIFY_SUBSET,
  L2_GUESS_ITEMS,
  L2_MATCH_SUBSET,
  REGULAR_VERBS,
} from '../../data/curriculum';
import { FeedbackBanner, SpeakButton } from '../CommonUI';
import type { LevelProgress } from '../../types/app';

interface Level2Props {
  progress: LevelProgress;
  onSound: (kind: 'correct' | 'wrong') => void;
  onRecordActivity: (activityId: string, score: number, maxScore: number) => void;
  onMaterialRead: () => void;
}

export function Level2VerbExplorer({
  progress,
  onSound,
  onRecordActivity,
  onMaterialRead,
}: Level2Props) {
  const [tab, setTab] = useState<'material' | 'matching' | 'classify' | 'guess'>('material');

  // Matching state
  const [selectedV1, setSelectedV1] = useState<string | null>(null);
  const [matchedV1s, setMatchedV1s] = useState<string[]>([]);
  const [matchErrors, setMatchErrors] = useState(0);
  const [matchFeedback, setMatchFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const v2Shuffled = useMemo(() => {
    const order = [3, 0, 5, 2, 4, 1];
    return order.map((idx) => L2_MATCH_SUBSET[idx]);
  }, []);

  // Classify (Drag & Drop + Click-to-Sort) state
  const [classified, setClassified] = useState<Record<string, 'regular' | 'irregular'>>({});
  const [dragVerb, setDragVerb] = useState<string | null>(null);
  const [selectedSortVerb, setSelectedSortVerb] = useState<string | null>(null);

  // Guess state
  const [guessAnswers, setGuessAnswers] = useState<Record<string, string>>({});

  const handlePairAttempt = (v2Word: string) => {
    if (!selectedV1) return;
    const entry = L2_MATCH_SUBSET.find((e) => e.v1 === selectedV1);
    if (!entry) return;
    if (entry.v2 === v2Word) {
      const next = [...matchedV1s, entry.v1];
      setMatchedV1s(next);
      setSelectedV1(null);
      setMatchFeedback({ ok: true, msg: `Cocok! ${entry.v1} → ${entry.v2} (${entry.meaningId}).` });
      onSound('correct');
      if (next.length === L2_MATCH_SUBSET.length) {
        const score = Math.max(2, L2_MATCH_SUBSET.length - Math.floor(matchErrors / 2));
        onRecordActivity('l2_matching', score, L2_MATCH_SUBSET.length);
      }
    } else {
      setMatchErrors((c) => c + 1);
      setMatchFeedback({ ok: false, msg: `${entry.v1} tidak berpasangan dengan ${v2Word}. Coba lagi!` });
      onSound('wrong');
    }
  };

  const classifyDone = Object.keys(classified).length === L2_CLASSIFY_SUBSET.length;
  const guessDone = Object.keys(guessAnswers).length === L2_GUESS_ITEMS.length;
  const classifyScore = L2_CLASSIFY_SUBSET.reduce(
    (s, e) => s + (classified[e.v1] === e.type ? 1 : 0),
    0
  );
  const guessScore = L2_GUESS_ITEMS.reduce(
    (s, item) => s + (guessAnswers[item.id] === item.answer ? 1 : 0),
    0
  );

  useEffect(() => {
    if (classifyDone) {
      onRecordActivity('l2_classify', classifyScore, L2_CLASSIFY_SUBSET.length);
    }
  }, [classifyDone, classifyScore]);

  useEffect(() => {
    if (guessDone) {
      onRecordActivity('l2_guess', guessScore, L2_GUESS_ITEMS.length);
    }
  }, [guessDone, guessScore]);

  const assignVerbType = (v1: string, picked: 'regular' | 'irregular') => {
    const entry = L2_CLASSIFY_SUBSET.find((e) => e.v1 === v1);
    if (!entry) return;
    setClassified((prev) => {
      if (prev[v1]) return prev;
      onSound(entry.type === picked ? 'correct' : 'wrong');
      return { ...prev, [v1]: picked };
    });
    setSelectedSortVerb(null);
    setDragVerb(null);
  };

  const handleGuessPick = (id: string, option: string, answer: string) => {
    setGuessAnswers((prev) => {
      if (prev[id]) return prev;
      onSound(option === answer ? 'correct' : 'wrong');
      return { ...prev, [id]: option };
    });
  };

  const remainingToSort = L2_CLASSIFY_SUBSET.filter((e) => !classified[e.v1]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 w-fit" role="tablist">
        {[
          { id: 'material', label: '1. Kamus Kata Kerja' },
          { id: 'matching', label: `2. Verb Matching ${progress.activities.l2_matching?.completed ? '✓' : ''}` },
          { id: 'classify', label: `3. Drag & Klasifikasi ${progress.activities.l2_classify?.completed ? '✓' : ''}` },
          { id: 'guess', label: `4. Tebak V2 ${progress.activities.l2_guess?.completed ? '✓' : ''}` },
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
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0D9488]">
                Regular Verbs (7 Kata Kerja Beraturan)
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Pola umum: tambahkan akhiran <strong>-ed</strong> (atau <strong>-ied</strong> jika konsonan + y).
              </p>
              <div className="mt-4 divide-y divide-slate-100">
                {REGULAR_VERBS.map((v) => (
                  <div key={v.v1} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                    <div>
                      <span className="font-semibold text-[#0F172A]">{v.v1}</span>
                      <span className="mx-2 text-slate-400">→</span>
                      <span className="font-bold text-[#0D9488]">{v.v2}</span>
                      <span className="ml-2 text-xs text-slate-500">({v.meaningId})</span>
                    </div>
                    <SpeakButton text={`${v.v1}, ${v.v2}`} label="Audio" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
                Irregular Verbs (10 Kata Kerja Tak Beraturan)
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Bentuk Verb 2 berubah khusus — tidak cukup menambahkan akhiran -ed!
              </p>
              <div className="mt-4 divide-y divide-slate-100">
                {IRREGULAR_VERBS.map((v) => (
                  <div key={v.v1} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                    <div>
                      <span className="font-semibold text-[#0F172A]">{v.v1}</span>
                      <span className="mx-2 text-slate-400">→</span>
                      <span className="font-bold text-[#1E3A8A]">{v.v2}</span>
                      <span className="ml-2 text-xs text-slate-500">({v.meaningId})</span>
                    </div>
                    <SpeakButton text={`${v.v1}, ${v.v2}`} label="Audio" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onMaterialRead();
                setTab('matching');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Mulai Verb Matching</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {tab === 'matching' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600">
              Pilih satu kata <strong>Verb 1</strong> di kiri, lalu klik pasangan <strong>Verb 2</strong> yang benar di kanan.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedV1(null);
                setMatchedV1s([]);
                setMatchErrors(0);
                setMatchFeedback(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-500">Verb 1 (Bentuk Dasar)</p>
              {L2_MATCH_SUBSET.map((v) => {
                const done = matchedV1s.includes(v.v1);
                const selected = selectedV1 === v.v1;
                return (
                  <button
                    key={v.v1}
                    type="button"
                    disabled={done}
                    onClick={() => setSelectedV1(v.v1)}
                    className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      done
                        ? 'border-[#0D9488]/40 bg-[#0D9488]/10 text-[#0F766E]'
                        : selected
                        ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                        : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#38BDF8] cursor-pointer'
                    }`}
                  >
                    <span>{v.v1}</span>
                    <span className={`text-xs ${selected ? 'text-white/80' : 'text-slate-500'}`}>
                      {done ? '✓ Cocok' : v.meaningId}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-500">Verb 2 (Past Tense)</p>
              {v2Shuffled.map((v) => {
                const done = matchedV1s.includes(v.v1);
                return (
                  <button
                    key={v.v2}
                    type="button"
                    disabled={done || !selectedV1}
                    onClick={() => handlePairAttempt(v.v2)}
                    className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      done
                        ? 'border-[#0D9488]/40 bg-[#0D9488]/10 text-[#0F766E]'
                        : selectedV1
                        ? 'border-[#38BDF8] bg-[#38BDF8]/8 text-[#1E3A8A] hover:bg-[#38BDF8]/20 cursor-pointer'
                        : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <span>{v.v2}</span>
                    {done && <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {matchFeedback && (
            <FeedbackBanner isCorrect={matchFeedback.ok} explanation={matchFeedback.msg} />
          )}

          {matchedV1s.length === L2_MATCH_SUBSET.length && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setTab('classify')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F766E] cursor-pointer"
              >
                <span>Lanjut: Klasifikasi Verbs</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'classify' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600">
              Seret (drag &amp; drop) kata kerja ke kotak <strong>Regular</strong> atau <strong>Irregular</strong> — atau klik kata kerja lalu klik kotak tujuan.
            </p>
            <button
              type="button"
              onClick={() => {
                setClassified({});
                setSelectedSortVerb(null);
              }}
              className="text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Draggable / tappable pool */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">
              Sisa kata kerja ({remainingToSort.length})
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {remainingToSort.length === 0 ? (
                <p className="text-sm font-medium text-[#0D9488]">
                  Semua kata kerja sudah dikelompokkan! Skor: {classifyScore} / {L2_CLASSIFY_SUBSET.length}
                </p>
              ) : (
                remainingToSort.map((v) => {
                  const selected = selectedSortVerb === v.v1;
                  return (
                    <button
                      key={v.v1}
                      type="button"
                      draggable
                      onDragStart={() => setDragVerb(v.v1)}
                      onClick={() => setSelectedSortVerb(selected ? null : v.v1)}
                      className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-grab active:cursor-grabbing ${
                        selected
                          ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                          : 'border-slate-300 bg-[#FFFDF5] text-[#0F172A] hover:border-[#38BDF8]'
                      }`}
                    >
                      {v.v1} <span className={`font-normal text-xs ${selected ? 'text-white/80' : 'text-slate-500'}`}>({v.meaningId})</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Drop Zones */}
          <div className="grid gap-4 md:grid-cols-2">
            {(['regular', 'irregular'] as const).map((bucket) => {
              const itemsInBucket = L2_CLASSIFY_SUBSET.filter((e) => classified[e.v1] === bucket);
              return (
                <div
                  key={bucket}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragVerb) assignVerbType(dragVerb, bucket);
                  }}
                  className={`rounded-2xl border-2 border-dashed p-5 transition-colors ${
                    bucket === 'regular'
                      ? 'border-[#0D9488]/40 bg-[#0D9488]/5'
                      : 'border-[#1E3A8A]/35 bg-[#1E3A8A]/4'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`font-display text-base font-bold ${bucket === 'regular' ? 'text-[#0F766E]' : 'text-[#1E3A8A]'}`}>
                      {bucket === 'regular' ? 'Regular Verbs (+ed / +ied)' : 'Irregular Verbs (Bentuk Khusus)'}
                    </h4>
                    {selectedSortVerb && (
                      <button
                        type="button"
                        onClick={() => assignVerbType(selectedSortVerb, bucket)}
                        className="rounded-lg bg-[#1E3A8A] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                      >
                        Taruh “{selectedSortVerb}”
                      </button>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {itemsInBucket.map((e) => {
                      const right = e.type === bucket;
                      return (
                        <span
                          key={e.v1}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                            right
                              ? 'border-[#0D9488]/40 bg-white text-[#0F766E]'
                              : 'border-amber-300 bg-amber-50 text-amber-900'
                          }`}
                        >
                          {right ? '✓' : '✗'} {e.v1} → {e.v2}
                        </span>
                      );
                    })}
                    {itemsInBucket.length === 0 && (
                      <p className="text-xs text-slate-500">Seret atau pilih kata kerja untuk ditaruh di sini.</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {remainingToSort.length === 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setTab('guess')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F766E] cursor-pointer"
              >
                <span>Lanjut: Tebak Perubahan V2</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'guess' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">Pilih bentuk Verb 2 yang benar untuk setiap kata kerja berikut.</p>
            <button
              type="button"
              onClick={() => setGuessAnswers({})}
              className="text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
            >
              Ulangi
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {L2_GUESS_ITEMS.map((item) => {
              const picked = guessAnswers[item.id];
              const answered = Boolean(picked);
              const correct = picked === item.answer;
              return (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">Verb 1 · {item.meaning}</p>
                    <p className="font-display text-2xl font-bold text-[#1E3A8A]">{item.v1} → ?</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handleGuessPick(item.id, opt, item.answer)}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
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
                  {answered && <FeedbackBanner isCorrect={correct} explanation={item.explanationId} />}
                </div>
              );
            })}
          </div>
          {Object.keys(guessAnswers).length === L2_GUESS_ITEMS.length && (
            <div className="rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/8 p-5">
              <p className="font-display text-base font-bold text-[#1E3A8A]">
                Skor Tebak V2: {guessScore} / {L2_GUESS_ITEMS.length}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
