import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CalendarClock, Clapperboard, GraduationCap, Trophy } from 'lucide-react';
import { L1_TIMELINE_ITEMS, L1_TIME_EXPRESSIONS } from '../../data/curriculum';
import { FeedbackBanner, SpeakButton } from '../CommonUI';
import type { LevelProgress } from '../../types/app';

interface Level1Props {
  progress: LevelProgress;
  soundEnabled: boolean;
  onSound: (kind: 'correct' | 'wrong') => void;
  onRecordActivity: (activityId: string, score: number, maxScore: number) => void;
  onMaterialRead: () => void;
}

function SceneIcon({ scene }: { scene: string }) {
  if (scene === 'football') return <Trophy className="h-6 w-6 text-[#0D9488]" />;
  if (scene === 'movie') return <Clapperboard className="h-6 w-6 text-[#1E3A8A]" />;
  if (scene === 'study') return <GraduationCap className="h-6 w-6 text-[#0284C7]" />;
  return <CalendarClock className="h-6 w-6 text-[#D97706]" />;
}

export function Level1Discover({
  progress,
  onSound,
  onRecordActivity,
  onMaterialRead,
}: Level1Props) {
  const [tab, setTab] = useState<'material' | 'timeline' | 'expressions'>('material');
  const [tlAnswers, setTlAnswers] = useState<Record<string, boolean>>({});
  const [teAnswers, setTeAnswers] = useState<Record<string, boolean>>({});

  const tlDone = Object.keys(tlAnswers).length === L1_TIMELINE_ITEMS.length;
  const teDone = Object.keys(teAnswers).length === L1_TIME_EXPRESSIONS.length;

  const tlScore = L1_TIMELINE_ITEMS.reduce(
    (s, item) => s + (tlAnswers[item.id] === item.isPast ? 1 : 0),
    0
  );
  const teScore = L1_TIME_EXPRESSIONS.reduce(
    (s, item) => s + (teAnswers[item.id] === item.isPast ? 1 : 0),
    0
  );

  useEffect(() => {
    if (tlDone) {
      onRecordActivity('l1_timeline', tlScore, L1_TIMELINE_ITEMS.length);
    }
  }, [tlDone, tlScore]);

  useEffect(() => {
    if (teDone) {
      onRecordActivity('l1_time_expressions', teScore, L1_TIME_EXPRESSIONS.length);
    }
  }, [teDone, teScore]);

  const handleTlPick = (id: string, pickedPast: boolean, actualPast: boolean) => {
    setTlAnswers((prev) => {
      if (prev[id] !== undefined) return prev;
      onSound(pickedPast === actualPast ? 'correct' : 'wrong');
      return { ...prev, [id]: pickedPast };
    });
  };

  const handleTePick = (id: string, pickedPast: boolean, actualPast: boolean) => {
    setTeAnswers((prev) => {
      if (prev[id] !== undefined) return prev;
      onSound(pickedPast === actualPast ? 'correct' : 'wrong');
      return { ...prev, [id]: pickedPast };
    });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 w-fit" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'material'}
          onClick={() => setTab('material')}
          className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'material' ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-[#1E3A8A]'
          }`}
        >
          1. Materi Konsep
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'timeline'}
          onClick={() => {
            onMaterialRead();
            setTab('timeline');
          }}
          className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'timeline' ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-[#1E3A8A]'
          }`}
        >
          2. Masa Kini vs Masa Lalu {progress.activities.l1_timeline?.completed ? '✓' : ''}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'expressions'}
          onClick={() => {
            onMaterialRead();
            setTab('expressions');
          }}
          className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'expressions' ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-[#1E3A8A]'
          }`}
        >
          3. Time Expressions {progress.activities.l1_time_expressions?.completed ? '✓' : ''}
        </button>
      </div>

      {tab === 'material' && (
        <div className="space-y-6 animate-soft-pop">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1E3A8A]">
                <BookOpen className="h-4 w-4 text-[#0D9488]" />
                <span>Apa itu Simple Past Tense?</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Simple Past Tense digunakan untuk menceritakan aktivitas, kejadian, atau keadaan yang{' '}
                <strong>sudah terjadi dan selesai di masa lalu</strong>.
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Menceritakan kejadian kemarin, minggu lalu, atau liburan lalu.</li>
                <li>• Menceritakan pengalaman pribadi (teks recount).</li>
                <li>• Menggunakan kata kerja bentuk kedua (Verb 2) atau to be (was/were).</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1E3A8A]">
                <CalendarClock className="h-4 w-4 text-[#D97706]" />
                <span>Penanda Waktu (Time Expressions)</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                {[
                  ['yesterday', 'kemarin'],
                  ['last night', 'tadi malam'],
                  ['last Sunday', 'Minggu lalu'],
                  ['last week', 'minggu lalu'],
                  ['two days ago', '2 hari yang lalu'],
                  ['in 2024', 'pada tahun 2024'],
                ].map(([en, id]) => (
                  <div key={en} className="rounded-xl bg-[#FFFDF5] px-3 py-2">
                    <p className="font-semibold text-[#1E3A8A]">{en}</p>
                    <p className="text-xs text-slate-500">{id}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Present vs Past Side-by-Side */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
              Bandingkan: Sekarang vs Masa Lalu
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-xs font-semibold text-slate-500">Masa Kini (Simple Present)</p>
                <p className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                  I <span className="underline decoration-[#38BDF8] decoration-2 underline-offset-4">play</span> football every day.
                </p>
                <p className="mt-1 text-sm text-slate-600">Saya bermain sepak bola setiap hari.</p>
                <div className="mt-3">
                  <SpeakButton text="I play football every day." />
                </div>
              </div>
              <div className="rounded-2xl bg-[#0D9488]/8 p-5">
                <p className="text-xs font-semibold text-[#0F766E]">Masa Lalu (Simple Past)</p>
                <p className="mt-2 font-display text-xl font-bold text-[#1E3A8A]">
                  I <span className="underline decoration-[#FBBF24] decoration-4 underline-offset-4">played</span> football yesterday.
                </p>
                <p className="mt-1 text-sm text-slate-600">Saya bermain sepak bola kemarin.</p>
                <div className="mt-3">
                  <SpeakButton text="I played football yesterday." />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onMaterialRead();
                setTab('timeline');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Lanjut ke Latihan 1</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {tab === 'timeline' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600">
              Amati setiap aktivitas lalu pilih apakah kejadian tersebut berlangsung di <strong>masa lalu</strong> atau <strong>sekarang</strong>.
            </p>
            <button
              type="button"
              onClick={() => setTlAnswers({})}
              className="text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
            >
              Ulangi Latihan
            </button>
          </div>

          {L1_TIMELINE_ITEMS.map((item) => {
            const picked = tlAnswers[item.id];
            const answered = picked !== undefined;
            const correct = answered && picked === item.isPast;

            return (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF5] border border-slate-200">
                      <SceneIcon scene={item.scene} />
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-[#0F172A]">{item.sentence}</p>
                      <p className="text-xs text-slate-500">{item.translation}</p>
                    </div>
                  </div>
                  <SpeakButton text={item.sentence} label="Audio" />
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={answered}
                    onClick={() => handleTlPick(item.id, true, item.isPast)}
                    className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                      answered && item.isPast
                        ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]'
                        : answered && picked === true && !item.isPast
                        ? 'border-amber-400 bg-amber-50 text-amber-900'
                        : 'border-slate-300 bg-white text-[#1E3A8A] hover:border-[#1E3A8A] hover:bg-[#1E3A8A]/5 cursor-pointer'
                    }`}
                  >
                    Masa Lalu (Past)
                  </button>
                  <button
                    type="button"
                    disabled={answered}
                    onClick={() => handleTlPick(item.id, false, item.isPast)}
                    className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                      answered && !item.isPast
                        ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]'
                        : answered && picked === false && item.isPast
                        ? 'border-amber-400 bg-amber-50 text-amber-900'
                        : 'border-slate-300 bg-white text-[#1E3A8A] hover:border-[#1E3A8A] hover:bg-[#1E3A8A]/5 cursor-pointer'
                    }`}
                  >
                    Sekarang / Rutin
                  </button>
                </div>

                {answered && (
                  <FeedbackBanner isCorrect={correct} explanation={item.explanationId} />
                )}
              </div>
            );
          })}

          {Object.keys(tlAnswers).length === L1_TIMELINE_ITEMS.length && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/8 p-5">
              <p className="font-display text-base font-bold text-[#1E3A8A]">
                Skor Latihan 1: {tlScore} / {L1_TIMELINE_ITEMS.length}
              </p>
              <button
                type="button"
                onClick={() => setTab('expressions')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F766E] cursor-pointer"
              >
                <span>Lanjut: Time Expressions</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'expressions' && (
        <div className="space-y-4 animate-soft-pop">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600">
              Identifikasi mana penanda waktu yang digunakan dalam <strong>Simple Past Tense</strong>!
            </p>
            <button
              type="button"
              onClick={() => setTeAnswers({})}
              className="text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
            >
              Ulangi Tantangan
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {L1_TIME_EXPRESSIONS.map((item) => {
              const picked = teAnswers[item.id];
              const answered = picked !== undefined;
              const correct = answered && picked === item.isPast;

              return (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                  <div>
                    <p className="font-display text-xl font-bold text-[#1E3A8A]">{item.phrase}</p>
                    <p className="text-xs text-slate-500">Arti: {item.meaning}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={answered}
                      onClick={() => handleTePick(item.id, true, item.isPast)}
                      className={`min-h-[40px] flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        answered && item.isPast
                          ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]'
                          : 'border-slate-300 bg-white text-[#1E3A8A] hover:bg-slate-50 cursor-pointer'
                      }`}
                    >
                      Past Tense
                    </button>
                    <button
                      type="button"
                      disabled={answered}
                      onClick={() => handleTePick(item.id, false, item.isPast)}
                      className={`min-h-[40px] flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        answered && !item.isPast
                          ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]'
                          : 'border-slate-300 bg-white text-[#1E3A8A] hover:bg-slate-50 cursor-pointer'
                      }`}
                    >
                      Bukan Past Tense
                    </button>
                  </div>
                  {answered && (
                    <FeedbackBanner isCorrect={correct} explanation={item.explanationId} />
                  )}
                </div>
              );
            })}
          </div>

          {Object.keys(teAnswers).length === L1_TIME_EXPRESSIONS.length && (
            <div className="rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/8 p-5">
              <p className="font-display text-base font-bold text-[#1E3A8A]">
                Skor Tantangan Time Expressions: {teScore} / {L1_TIME_EXPRESSIONS.length}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Hebat! Jika skor total level ini sudah ≥ 50%, Level 2 (Verb Explorer) otomatis terbuka di Peta Petualangan.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
