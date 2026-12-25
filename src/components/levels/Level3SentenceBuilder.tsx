import React, { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { L3_PICK_V2_ITEMS, L3_SCENE_FILL_ITEMS, L3_SCRAMBLE_ITEMS } from '../../data/curriculum';
import { FeedbackBanner, SpeakButton } from '../CommonUI';
import type { LevelProgress } from '../../types/app';

interface Level3Props {
  progress: LevelProgress;
  onSound: (kind: 'correct' | 'wrong') => void;
  onRecordActivity: (activityId: string, score: number, maxScore: number) => void;
  onMaterialRead: () => void;
}

export function Level3SentenceBuilder({
  progress,
  onSound,
  onRecordActivity,
  onMaterialRead,
}: Level3Props) {
  const [tab, setTab] = useState<'material' | 'scramble' | 'pick' | 'scene'>('material');
  const [built, setBuilt] = useState<Record<string, string[]>>({});
  const [scrambleResults, setScrambleResults] = useState<Record<string, boolean>>({});
  const [pickAnswers, setPickAnswers] = useState<Record<string, string>>({});
  const [sceneAnswers, setSceneAnswers] = useState<Record<string, string>>({});

  const pickDone = Object.keys(pickAnswers).length === L3_PICK_V2_ITEMS.length;
  const sceneDone = Object.keys(sceneAnswers).length === L3_SCENE_FILL_ITEMS.length;
  const pickScore = L3_PICK_V2_ITEMS.reduce((s, item) => s + (pickAnswers[item.id] === item.answer ? 1 : 0), 0);
  const sceneScore = L3_SCENE_FILL_ITEMS.reduce((s, item) => s + (sceneAnswers[item.id] === item.answer ? 1 : 0), 0);

  useEffect(() => {
    if (pickDone) onRecordActivity('l3_pick_v2', pickScore, L3_PICK_V2_ITEMS.length);
  }, [pickDone, pickScore]);

  useEffect(() => {
    if (sceneDone) onRecordActivity('l3_scene_fill', sceneScore, L3_SCENE_FILL_ITEMS.length);
  }, [sceneDone, sceneScore]);

  const toggleWord = (id: string, word: string) => {
    if (scrambleResults[id] !== undefined) return;
    setBuilt((prev) => {
      const current = prev[id] || [];
      return {
        ...prev,
        [id]: current.includes(word) ? current.filter((w) => w !== word) : [...current, word],
      };
    });
  };

  const checkScramble = (id: string, answer: string) => {
    const attempt = (built[id] || []).join(' ');
    if (!attempt) return;
    const ok = attempt === answer;
    setScrambleResults((prev) => {
      const next = { ...prev, [id]: ok };
      if (Object.keys(next).length === L3_SCRAMBLE_ITEMS.length) {
        onRecordActivity('l3_scramble', Object.values(next).filter(Boolean).length, L3_SCRAMBLE_ITEMS.length);
      }
      return next;
    });
    onSound(ok ? 'correct' : 'wrong');
  };

  const handlePick = (id: string, opt: string, answer: string) => {
    setPickAnswers((prev) => {
      if (prev[id]) return prev;
      onSound(opt === answer ? 'correct' : 'wrong');
      return { ...prev, [id]: opt };
    });
  };

  const handleScene = (id: string, opt: string, answer: string) => {
    setSceneAnswers((prev) => {
      if (prev[id]) return prev;
      onSound(opt === answer ? 'correct' : 'wrong');
      return { ...prev, [id]: opt };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 w-fit" role="tablist">
        {[
          { id: 'material', label: '1. Pola Kalimat (+)' },
          { id: 'scramble', label: `2. Susun Kata ${progress.activities.l3_scramble?.completed ? '✓' : ''}` },
          { id: 'pick', label: `3. Pilih V2 ${progress.activities.l3_pick_v2?.completed ? '✓' : ''}` },
          { id: 'scene', label: `4. Lengkapi Situasi ${progress.activities.l3_scene_fill?.completed ? '✓' : ''}` },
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
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
              Pola Kalimat Positif Simple Past Tense
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-sm sm:text-base">
              <span className="rounded-xl bg-[#1E3A8A] px-4 py-2 font-semibold text-white">Subject</span>
              <span className="text-slate-400">+</span>
              <span className="rounded-xl bg-[#0D9488] px-4 py-2 font-semibold text-white">Verb 2</span>
              <span className="text-slate-400">+</span>
              <span className="rounded-xl bg-[#38BDF8]/20 px-4 py-2 font-semibold text-[#0369A1]">Object / Complement</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Kabar baiknya: pada Simple Past Tense, <strong>semua subjek</strong> (I, You, We, They, He, She, It) memakai bentuk Verb 2 yang <strong>sama</strong> — tidak perlu menambahkan -s/-es!
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              { s: 'I', v: 'visited', o: 'my grandmother.', id: 'Saya mengunjungi nenek saya.' },
              { s: 'She', v: 'watched', o: 'a movie.', id: 'Dia menonton sebuah film.' },
              { s: 'They', v: 'went', o: 'to the beach.', id: 'Mereka pergi ke pantai.' },
            ].map((ex) => {
              const full = `${ex.s} ${ex.v} ${ex.o}`;
              return (
                <div key={full} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                  <p className="font-display text-lg font-semibold text-[#0F172A]">
                    <span className="text-[#1E3A8A]">{ex.s}</span>{' '}
                    <span className="text-[#0D9488] underline decoration-2">{ex.v}</span>{' '}
                    <span>{ex.o}</span>
                  </p>
                  <p className="text-xs text-slate-500">{ex.id}</p>
                  <SpeakButton text={full} />
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onMaterialRead();
                setTab('scramble');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Mulai Susun Kalimat</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {tab === 'scramble' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">
              Ketuk potongan kata secara berurutan untuk membentuk kalimat positif yang benar.
            </p>
            <button
              type="button"
              onClick={() => {
                setBuilt({});
                setScrambleResults({});
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          {L3_SCRAMBLE_ITEMS.map((item) => {
            const chosen = built[item.id] || [];
            const res = scrambleResults[item.id];
            const locked = res !== undefined;
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <p className="text-xs font-semibold text-[#0D9488]">Arti: {item.hintId}</p>
                {/* Drop preview slot */}
                <div className="flex min-h-[52px] flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-[#FFFDF5] p-3">
                  {chosen.length === 0 ? (
                    <span className="text-xs text-slate-400">Ketuk kata di bawah untuk menyusun kalimat...</span>
                  ) : (
                    chosen.map((w) => (
                      <button
                        key={w}
                        type="button"
                        disabled={locked}
                        onClick={() => toggleWord(item.id, w)}
                        className="min-h-[36px] rounded-lg bg-[#1E3A8A] px-3 py-1.5 text-sm font-semibold text-white cursor-pointer"
                      >
                        {w}
                      </button>
                    ))
                  )}
                </div>

                {/* Available words */}
                <div className="flex flex-wrap gap-2">
                  {item.words.map((w) => {
                    const used = chosen.includes(w);
                    return (
                      <button
                        key={w}
                        type="button"
                        disabled={used || locked}
                        onClick={() => toggleWord(item.id, w)}
                        className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors ${
                          used
                            ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-not-allowed'
                            : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#38BDF8] cursor-pointer'
                        }`}
                      >
                        {w}
                      </button>
                    );
                  })}
                </div>

                {!locked && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={chosen.length !== item.words.length}
                      onClick={() => checkScramble(item.id, item.answer)}
                      className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold ${
                        chosen.length === item.words.length
                          ? 'bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Periksa Jawaban
                    </button>
                    <button
                      type="button"
                      onClick={() => setBuilt({ ...built, [item.id]: [] })}
                      className="text-xs font-medium text-slate-500 hover:text-[#1E3A8A] cursor-pointer"
                    >
                      Bersihkan
                    </button>
                  </div>
                )}

                {locked && (
                  <FeedbackBanner
                    isCorrect={res}
                    explanation={`${item.explanationId} Jawaban benar: "${item.answer}"`}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'pick' && (
        <div className="grid gap-4 md:grid-cols-2 animate-soft-pop">
          {L3_PICK_V2_ITEMS.map((item) => {
            const picked = pickAnswers[item.id];
            const answered = Boolean(picked);
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <p className="text-xs text-slate-500">Kata dasar: ({item.baseVerb})</p>
                <p className="font-display text-lg font-semibold text-[#0F172A]">
                  {item.before}{' '}
                  <span className="inline-block min-w-[70px] border-b-2 border-[#0D9488] text-center text-[#0D9488]">
                    {picked || '___'}
                  </span>{' '}
                  {item.after}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {item.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handlePick(item.id, opt, item.answer)}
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

      {tab === 'scene' && (
        <div className="grid gap-4 md:grid-cols-2 animate-soft-pop">
          {L3_SCENE_FILL_ITEMS.map((item) => {
            const picked = sceneAnswers[item.id];
            const answered = Boolean(picked);
            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <p className="text-xs font-medium text-[#0D9488]">{item.contextId}</p>
                <p className="font-display text-lg font-semibold text-[#0F172A]">{item.prompt}</p>
                <div className="grid grid-cols-2 gap-2">
                  {item.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handleScene(item.id, opt, item.answer)}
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
    </div>
  );
}
