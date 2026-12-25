import React from 'react';
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { LEVELS_META } from '../data/curriculum';
import { isFinalAssessmentUnlocked, isLevelUnlocked } from '../lib/engine';
import { StarRating } from './CommonUI';
import { Level1Discover } from './levels/Level1Discover';
import { Level2VerbExplorer } from './levels/Level2VerbExplorer';
import { Level3SentenceBuilder } from './levels/Level3SentenceBuilder';
import { Level4GrammarDetective } from './levels/Level4GrammarDetective';
import { Level5WasWere } from './levels/Level5WasWere';
import { Level6MyStory } from './levels/Level6MyStory';
import type { AppState, LevelId, PageRoute, SavedStory } from '../types/app';

interface LevelViewProps {
  levelId: LevelId;
  state: AppState;
  onSound: (kind: 'correct' | 'wrong' | 'unlock') => void;
  onRecordActivity: (levelId: LevelId, activityId: string, score: number, maxScore: number) => void;
  onMaterialRead: (levelId: LevelId) => void;
  onSaveStory: (story: SavedStory) => void;
  onOpenLevel: (id: LevelId) => void;
  onNavigate: (route: PageRoute) => void;
}

export function LevelView({
  levelId,
  state,
  onSound,
  onRecordActivity,
  onMaterialRead,
  onSaveStory,
  onOpenLevel,
  onNavigate,
}: LevelViewProps) {
  const meta = LEVELS_META.find((l) => l.id === levelId)!;
  const progress = state.levels[levelId];
  const unlocked = isLevelUnlocked(levelId, state.levels);
  const nextId = levelId < 6 ? ((levelId + 1) as LevelId) : null;
  const nextUnlocked = nextId ? isLevelUnlocked(nextId, state.levels) : false;
  const finalUnlocked = isFinalAssessmentUnlocked(state.levels);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:text-[#1E3A8A] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Peta Petualangan</span>
          </button>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#1E3A8A] sm:text-3xl">
            Level {meta.id}: {meta.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {meta.regionName} · {meta.objectiveId}
          </p>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <div>
            <p className="text-xs text-slate-500">Penguasaan</p>
            <p className="font-mono text-base font-bold text-[#1E3A8A] tabular-nums">
              {progress.bestPercent}%
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-500">Bintang</p>
            <StarRating stars={progress.stars} size="md" />
          </div>
        </div>
      </div>

      {!unlocked ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Lock className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 font-display text-xl font-bold text-[#0F172A]">Level Ini Masih Terkunci</h2>
          <p className="mt-1 text-sm text-slate-600">
            Selesaikan Level {levelId - 1} dengan minimal 1 bintang (skor ≥ 50%) untuk membuka wilayah ini.
          </p>
          <button
            type="button"
            onClick={() => onOpenLevel((levelId - 1) as LevelId)}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Ke Level {levelId - 1}
          </button>
        </div>
      ) : (
        <div className="mt-6">
          {levelId === 1 && (
            <Level1Discover
              progress={progress}
              soundEnabled={state.soundEnabled}
              onSound={onSound}
              onRecordActivity={(aId, s, m) => onRecordActivity(1, aId, s, m)}
              onMaterialRead={() => onMaterialRead(1)}
            />
          )}
          {levelId === 2 && (
            <Level2VerbExplorer
              progress={progress}
              onSound={onSound}
              onRecordActivity={(aId, s, m) => onRecordActivity(2, aId, s, m)}
              onMaterialRead={() => onMaterialRead(2)}
            />
          )}
          {levelId === 3 && (
            <Level3SentenceBuilder
              progress={progress}
              onSound={onSound}
              onRecordActivity={(aId, s, m) => onRecordActivity(3, aId, s, m)}
              onMaterialRead={() => onMaterialRead(3)}
            />
          )}
          {levelId === 4 && (
            <Level4GrammarDetective
              progress={progress}
              onSound={onSound}
              onRecordActivity={(aId, s, m) => onRecordActivity(4, aId, s, m)}
              onMaterialRead={() => onMaterialRead(4)}
            />
          )}
          {levelId === 5 && (
            <Level5WasWere
              progress={progress}
              onSound={onSound}
              onRecordActivity={(aId, s, m) => onRecordActivity(5, aId, s, m)}
              onMaterialRead={() => onMaterialRead(5)}
            />
          )}
          {levelId === 6 && (
            <Level6MyStory
              progress={progress}
              studentName={state.profile.name}
              savedStory={state.savedStory}
              onSound={onSound}
              onRecordActivity={(aId, s, m) => onRecordActivity(6, aId, s, m)}
              onSaveStory={onSaveStory}
              onMaterialRead={() => onMaterialRead(6)}
            />
          )}

          {/* Footer Navigation Between Levels */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
            {levelId > 1 ? (
              <button
                type="button"
                onClick={() => onOpenLevel((levelId - 1) as LevelId)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Level {levelId - 1}</span>
              </button>
            ) : (
              <div />
            )}

            {nextId ? (
              <button
                type="button"
                disabled={!nextUnlocked}
                onClick={() => onOpenLevel(nextId)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold ${
                  nextUnlocked
                    ? 'bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                {nextUnlocked ? (
                  <>
                    <span>Lanjut ke Level {nextId}</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    <span>Raih 1 bintang untuk buka Level {nextId}</span>
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                disabled={!finalUnlocked}
                onClick={() => onNavigate('assessment')}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold ${
                  finalUnlocked
                    ? 'bg-[#D97706] text-white hover:bg-amber-700 cursor-pointer'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                <span>Menuju Evaluasi Akhir (30 Soal)</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
