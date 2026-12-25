import React from 'react';
import {
  ArrowRight,
  Award,
  ClipboardCheck,
  FileBarChart2,
  Lock,
  Map as MapIcon,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import { LEVELS_META } from '../data/curriculum';
import {
  BADGE_DEFINITIONS,
  COMPETENCY_META,
  getOverallProgressPercent,
  getTotalStars,
  isFinalAssessmentUnlocked,
  isLevelUnlocked,
} from '../lib/engine';
import { BadgeCard, ExplorerAvatar, StarRating } from './CommonUI';
import type { AppState, LevelId, PageRoute } from '../types/app';

interface DashboardPageProps {
  state: AppState;
  onOpenLevel: (id: LevelId) => void;
  onNavigate: (route: PageRoute) => void;
}

export function DashboardPage({ state, onOpenLevel, onNavigate }: DashboardPageProps) {
  const totalStars = getTotalStars(state.levels);
  const overallPercent = getOverallProgressPercent(state);
  const unlockedLevels = LEVELS_META.filter((l) => isLevelUnlocked(l.id, state.levels));
  const nextLevel =
    LEVELS_META.find((l) => isLevelUnlocked(l.id, state.levels) && state.levels[l.id].stars < 1) ||
    LEVELS_META[unlockedLevels.length - 1] ||
    LEVELS_META[0];
  const finalUnlocked = isFinalAssessmentUnlocked(state.levels);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      {/* Welcome Banner */}
      <section className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <ExplorerAvatar avatarId={state.profile.avatarId} name={state.profile.name} size="lg" />
          <div>
            <p className="text-xs font-medium text-[#0D9488]">
              Kelas {state.profile.className} · Dashboard Belajar
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#1E3A8A] sm:text-3xl">
              Halo, {state.profile.name}!
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {overallPercent === 100
                ? 'Seluruh misi petualangan sudah tuntas. Pertahankan kemampuanmu!'
                : `Berikutnya: Level ${nextLevel.id} — ${nextLevel.title}`}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onOpenLevel(nextLevel.id)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] cursor-pointer whitespace-nowrap"
          >
            <span>Lanjut Level {nextLevel.id}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <MapIcon className="h-4 w-4" />
            <span>Buka Peta</span>
          </button>
        </div>
      </section>

      {/* Core KPI Row */}
      <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Total XP</span>
            <Zap className="h-4 w-4 text-[#D97706]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#1E3A8A] tabular-nums">
            {state.totalXp}
          </p>
          <p className="mt-1 text-xs text-slate-500">Dari jawaban benar &amp; cerita</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Total Bintang</span>
            <Star className="h-4 w-4 fill-[#FBBF24] text-[#D97706]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#1E3A8A] tabular-nums">
            {totalStars}
            <span className="text-lg font-medium text-slate-400"> / 18</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">Maksimal 3 bintang per level</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Level Terbuka</span>
            <MapIcon className="h-4 w-4 text-[#0D9488]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#1E3A8A] tabular-nums">
            {unlockedLevels.length}
            <span className="text-lg font-medium text-slate-400"> / 6</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">Progres keseluruhan {overallPercent}%</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Badge Diraih</span>
            <Award className="h-4 w-4 text-[#0284C7]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#1E3A8A] tabular-nums">
            {state.unlockedBadges.length}
            <span className="text-lg font-medium text-slate-400"> / {BADGE_DEFINITIONS.length}</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">Penghargaan pencapaian</p>
        </div>
      </section>

      {/* Overall Progress Bar + Quick Assessments */}
      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#1E3A8A]">Progres Enam Level</h2>
            <span className="font-mono text-sm font-semibold text-[#0D9488] tabular-nums">
              {overallPercent}%
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1E3A8A] via-[#38BDF8] to-[#0D9488] transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>

          <div className="mt-5 divide-y divide-slate-100">
            {LEVELS_META.map((lvl) => {
              const lp = state.levels[lvl.id];
              const unlocked = isLevelUnlocked(lvl.id, state.levels);
              return (
                <div
                  key={lvl.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[#0D9488]">L{lvl.id}</span>
                      <span className="font-display text-sm font-semibold text-[#0F172A] truncate">
                        {lvl.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {COMPETENCY_META[lvl.competency].shortLabel} · Skor terbaik {lp.bestPercent}%
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StarRating stars={lp.stars} />
                    {unlocked ? (
                      <button
                        type="button"
                        onClick={() => onOpenLevel(lvl.id)}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 cursor-pointer whitespace-nowrap"
                      >
                        {lp.stars >= 1 ? 'Ulangi' : 'Buka'}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 text-xs text-slate-400">
                        <Lock className="h-3.5 w-3.5" />
                        Terkunci
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Assessment Cards */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#0369A1]">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0F172A]">Diagnostic Test</h3>
                <p className="text-xs text-slate-500">6 soal pemetaan kemampuan awal</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              {state.diagnostic
                ? `Selesai dengan skor awal ${state.diagnostic.scorePercent}% (${state.diagnostic.correctCount}/${state.diagnostic.totalQuestions} benar).`
                : 'Belum dikerjakan. Kerjakan dulu untuk melihat peningkatan belajarmu di laporan.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('diagnostic')}
              className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#0284C7]/30 bg-[#38BDF8]/10 px-4 py-2 text-sm font-semibold text-[#0369A1] hover:bg-[#38BDF8]/20 cursor-pointer"
            >
              <span>{state.diagnostic ? 'Kerjakan Ulang' : 'Mulai Tes Diagnostik'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBBF24]/25 text-amber-900">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Evaluasi Akhir (30 Soal)
                </h3>
                <p className="text-xs text-slate-500">6 kompetensi · 5 soal per topik</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              {state.finalAssessment
                ? `Skor terbaik terakhir: ${state.finalAssessment.scorePercent}% (${state.finalAssessment.correctCount}/30 benar).`
                : finalUnlocked
                ? 'Seluruh level sudah terbuka! Kamu siap menghadapi Evaluasi Akhir.'
                : 'Selesaikan Level 1 sampai 6 (minimal 1 bintang per level) untuk membuka Evaluasi Akhir.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!finalUnlocked}
                onClick={() => onNavigate('assessment')}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  finalUnlocked
                    ? 'bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {finalUnlocked ? <Trophy className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                <span>{state.finalAssessment ? 'Ulangi Evaluasi' : 'Mulai Evaluasi Akhir'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('report')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer"
              >
                <FileBarChart2 className="h-4 w-4" />
                <span>Laporan</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Badges Gallery */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-[#1E3A8A]">Koleksi Badge Petualang</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGE_DEFINITIONS.map((badge) => (
            <BadgeCard
              key={badge.id}
              badge={badge}
              unlocked={state.unlockedBadges.includes(badge.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
