import React from 'react';
import { ArrowRight, Printer } from 'lucide-react';
import { LEVELS_META } from '../data/curriculum';
import {
  BADGE_DEFINITIONS,
  COMPETENCY_META,
  COMPETENCY_ORDER,
  getOverallProgressPercent,
  getTotalStars,
} from '../lib/engine';
import { BadgeCard, ExplorerAvatar, StarRating } from './CommonUI';
import type { AppState, LevelId, PageRoute } from '../types/app';

interface LearningReportPageProps {
  state: AppState;
  onOpenLevel: (id: LevelId) => void;
  onNavigate: (route: PageRoute) => void;
}

export function LearningReportPage({
  state,
  onOpenLevel,
  onNavigate,
}: LearningReportPageProps) {
  const totalStars = getTotalStars(state.levels);
  const overallPercent = getOverallProgressPercent(state);

  const recommendedLevels = LEVELS_META.filter((l) => {
    const lp = state.levels[l.id];
    const finalComp = state.finalAssessment?.byCompetency[l.competency];
    return lp.bestPercent < 70 || (finalComp && finalComp.percent < 70);
  });

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0D9488]">Laporan Hasil Belajar</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#1E3A8A]">Learning Report</h1>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>Cetak Laporan</span>
        </button>
      </div>

      {/* Student Identity Summary */}
      <section className="print-container rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-4">
            <ExplorerAvatar avatarId={state.profile.avatarId} name={state.profile.name} size="lg" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">{state.profile.name}</h2>
              <p className="text-sm text-slate-600">
                Kelas {state.profile.className} · Simple Past Adventure (Fase D)
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="font-display text-2xl font-bold text-[#1E3A8A] tabular-nums">{state.totalXp}</p>
              <p className="text-xs text-slate-500">Total XP</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#D97706] tabular-nums">{totalStars}/18</p>
              <p className="text-xs text-slate-500">Bintang</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#0D9488] tabular-nums">{overallPercent}%</p>
              <p className="text-xs text-slate-500">Progres</p>
            </div>
          </div>
        </div>

        {/* Assessment Comparison */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[#FFFDF5] p-5">
            <p className="text-xs font-semibold text-slate-500">Diagnostic Test (Pre-Test)</p>
            {state.diagnostic ? (
              <div className="mt-2">
                <p className="font-display text-3xl font-bold text-[#1E3A8A] tabular-nums">
                  {state.diagnostic.scorePercent}%
                </p>
                <p className="text-xs text-slate-600 tabular-nums">
                  {state.diagnostic.correctCount}/{state.diagnostic.totalQuestions} benar
                </p>
              </div>
            ) : (
              <div className="mt-2">
                <p className="text-sm text-slate-600">Belum dikerjakan.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('diagnostic')}
                  className="no-print mt-2 text-xs font-semibold text-[#0D9488] underline cursor-pointer"
                >
                  Kerjakan sekarang
                </button>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#FFFDF5] p-5">
            <p className="text-xs font-semibold text-slate-500">Evaluasi Akhir (30 Soal)</p>
            {state.finalAssessment ? (
              <div className="mt-2">
                <p className="font-display text-3xl font-bold text-[#0D9488] tabular-nums">
                  {state.finalAssessment.scorePercent}%
                </p>
                <p className="text-xs text-slate-600 tabular-nums">
                  {state.finalAssessment.correctCount}/30 benar
                  {state.diagnostic && (
                    <span className="ml-2 font-semibold text-[#0F766E]">
                      ({state.finalAssessment.scorePercent - state.diagnostic.scorePercent >= 0 ? '+' : ''}
                      {state.finalAssessment.scorePercent - state.diagnostic.scorePercent}% dibanding pre-test)
                    </span>
                  )}
                </p>
              </div>
            ) : (
              <div className="mt-2">
                <p className="text-sm text-slate-600">Belum dikerjakan.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('map')}
                  className="no-print mt-2 text-xs font-semibold text-[#1E3A8A] underline cursor-pointer"
                >
                  Selesaikan 6 level untuk membuka
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Competency Table */}
        <div className="mt-8">
          <h3 className="font-display text-lg font-bold text-[#1E3A8A]">Rekap per Kompetensi</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Kompetensi</th>
                  <th className="px-4 py-3">Level</th>
                  <th className="px-4 py-3">Bintang</th>
                  <th className="px-4 py-3">Latihan</th>
                  <th className="px-4 py-3">Evaluasi Akhir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPETENCY_ORDER.map((comp) => {
                  const meta = COMPETENCY_META[comp];
                  const lp = state.levels[meta.levelId];
                  const finalStat = state.finalAssessment?.byCompetency[comp];
                  return (
                    <tr key={comp}>
                      <td className="px-4 py-3 font-medium text-[#0F172A]">{meta.label}</td>
                      <td className="px-4 py-3 text-slate-600">Level {meta.levelId}</td>
                      <td className="px-4 py-3">
                        <StarRating stars={lp.stars} />
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-700">
                        {lp.bestPercent}%
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-700">
                        {finalStat ? `${finalStat.correct}/${finalStat.total} (${finalStat.percent}%)` : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="print-container rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
          Rekomendasi Materi yang Perlu Dipelajari Kembali
        </h3>
        {recommendedLevels.length === 0 ? (
          <p className="mt-2 text-sm text-[#0F766E]">
            Hebat! Seluruh kompetensi telah mencapai penguasaan ≥ 70%.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-slate-100">
            {recommendedLevels.map((lvl) => (
              <div key={lvl.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-semibold text-[#0F172A]">
                    Level {lvl.id}: {lvl.title}
                  </p>
                  <p className="text-xs text-slate-600">{COMPETENCY_META[lvl.competency].tipId}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLevel(lvl.id)}
                  className="no-print inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer shrink-0"
                >
                  <span>Pelajari Ulang</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Published Digital Story */}
      {state.savedStory && (
        <section className="print-container rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#0D9488]">Karya Digital Story</p>
              <h3 className="font-display text-xl font-bold text-[#1E3A8A]">{state.savedStory.title}</h3>
            </div>
            <span className="font-mono text-sm font-bold text-[#0F766E] tabular-nums">
              Rubrik: {state.savedStory.rubric.totalScore}/{state.savedStory.rubric.maxScore} ({state.savedStory.rubric.percent}%)
            </span>
          </div>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-800">
            <p>{state.savedStory.orientation}</p>
            <p>{state.savedStory.events}</p>
            <p>{state.savedStory.reorientation}</p>
          </div>
        </section>
      )}

      {/* Earned Badges Summary */}
      <section className="print-container space-y-3">
        <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
          Badge Diraih ({state.unlockedBadges.length}/{BADGE_DEFINITIONS.length})
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGE_DEFINITIONS.map((b) => (
            <BadgeCard key={b.id} badge={b} unlocked={state.unlockedBadges.includes(b.id)} />
          ))}
        </div>
      </section>
    </div>
  );
}
