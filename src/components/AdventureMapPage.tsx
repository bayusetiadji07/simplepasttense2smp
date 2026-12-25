import React from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck, Lock, Star, Trophy } from 'lucide-react';
import { APP_ASSETS } from '../data/assets';
import { LEVELS_META } from '../data/curriculum';
import { isFinalAssessmentUnlocked, isLevelUnlocked } from '../lib/engine';
import { SafeImage, StarRating } from './CommonUI';
import type { AppState, LevelId, PageRoute } from '../types/app';

interface AdventureMapPageProps {
  state: AppState;
  onOpenLevel: (id: LevelId) => void;
  onNavigate: (route: PageRoute) => void;
}

export function AdventureMapPage({ state, onOpenLevel, onNavigate }: AdventureMapPageProps) {
  const finalUnlocked = isFinalAssessmentUnlocked(state.levels);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#0D9488]">Peta Dunia Petualangan Waktu</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#1E3A8A]">
            Adventure Map
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pilih wilayah yang sudah terbuka untuk belajar materi dan menyelesaikan tantangan.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('diagnostic')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4 text-[#0D9488]" />
            <span>{state.diagnostic ? 'Diagnostic ✓' : 'Diagnostic Test'}</span>
          </button>
          <button
            type="button"
            disabled={!finalUnlocked}
            onClick={() => onNavigate('assessment')}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
              finalUnlocked
                ? 'bg-[#D97706] text-white hover:bg-amber-700 cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {finalUnlocked ? <Trophy className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            <span>Evaluasi Akhir</span>
          </button>
        </div>
      </div>

      {/* Interactive Diorama Island Map (Desktop & Tablet) */}
      <div className="relative mt-6 hidden overflow-hidden rounded-3xl border border-slate-200 bg-[#1E3A8A] shadow-sm sm:block">
        <SafeImage
          src={APP_ASSETS.map}
          alt="Peta pulau petualangan waktu dengan enam wilayah belajar Simple Past Tense"
          fallbackTitle="Simple Past Adventure Map"
          className="aspect-[16/9] w-full object-cover"
        />

        {/* Subtle bottom scrim for clear contrast legend */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/65 to-transparent"
          aria-hidden="true"
        />

        {/* Interactive Landmark Pins */}
        {LEVELS_META.map((lvl) => {
          const lp = state.levels[lvl.id];
          const unlocked = isLevelUnlocked(lvl.id, state.levels);
          const mastered = lp.stars >= 1;

          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => unlocked && onOpenLevel(lvl.id)}
              disabled={!unlocked}
              aria-label={`Level ${lvl.id}: ${lvl.title} — ${unlocked ? `${lp.stars} bintang` : 'Terkunci'}`}
              style={{ left: `${lvl.mapX}%`, top: `${lvl.mapY}%` }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                unlocked ? 'hover:scale-105 cursor-pointer' : 'cursor-not-allowed opacity-90'
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white shadow-lg font-display text-base font-bold ${
                  mastered
                    ? 'bg-[#0D9488] text-white'
                    : unlocked
                    ? 'bg-[#FBBF24] text-[#0F172A]'
                    : 'bg-slate-700 text-slate-200'
                }`}
              >
                {unlocked ? lvl.id : <Lock className="h-5 w-5" />}
              </div>
              <div className="mt-1.5 rounded-xl bg-white/95 px-3 py-1.5 text-center shadow-md backdrop-blur-sm">
                <p className="font-display text-xs font-bold text-[#1E3A8A] whitespace-nowrap">
                  {lvl.title}
                </p>
                <div className="mt-0.5 flex items-center justify-center gap-0.5">
                  {[0, 1, 2].map((i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < lp.stars
                          ? 'fill-[#FBBF24] text-[#D97706]'
                          : 'fill-slate-100 text-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </button>
          );
        })}

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-white">
          <span>Urutan: Desa Jam Waktu → Hutan Kata Kerja → Kota Jembatan → Lentera → Mercusuar → Observatorium</span>
          <span className="hidden md:inline">Kuning: Siap dimainkan · Hijau Toska: Selesai · Abu: Terkunci</span>
        </div>
      </div>

      {/* Responsive Card Grid (primary mobile selector + accessible desktop list) */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LEVELS_META.map((lvl) => {
          const lp = state.levels[lvl.id];
          const unlocked = isLevelUnlocked(lvl.id, state.levels);
          const mastered = lp.stars >= 1;

          return (
            <div
              key={lvl.id}
              className={`flex flex-col rounded-2xl border p-5 transition-colors ${
                unlocked
                  ? 'border-slate-200 bg-white hover:border-[#38BDF8]'
                  : 'border-dashed border-slate-300 bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0D9488]">
                  Level {lvl.id} · {lvl.regionName}
                </span>
                <StarRating stars={lp.stars} />
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-[#1E3A8A]">{lvl.title}</h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{lvl.shortDescId}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  {mastered ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                      <span>Tuntas ({lp.bestPercent}%)</span>
                    </>
                  ) : unlocked ? (
                    <span>Siap dimulai</span>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      <span>Selesaikan Level {lvl.id - 1}</span>
                    </>
                  )}
                </span>
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onOpenLevel(lvl.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    unlocked
                      ? 'bg-[#1E3A8A] text-white hover:bg-[#1E40AF] cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>{mastered ? 'Ulangi' : 'Masuk'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
