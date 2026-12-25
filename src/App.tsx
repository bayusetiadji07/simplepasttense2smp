import React, { useEffect, useState } from 'react';
import { AdventureMapPage } from './components/AdventureMapPage';
import { AssessmentPage } from './components/AssessmentPage';
import { DashboardPage } from './components/DashboardPage';
import { LandingPage } from './components/LandingPage';
import { LearningReportPage } from './components/LearningReportPage';
import { LevelView } from './components/LevelView';
import { ProfilePage } from './components/ProfilePage';
import { TopBar } from './components/TopBar';
import { LEVELS_META } from './data/curriculum';
import { playFeedbackSound } from './lib/audio';
import {
  XP_PER_CORRECT_BASE,
  computeXpDelta,
  getTotalStars,
  getUnlockedBadges,
  recalculateLevelStats,
  recalculateTotalXp,
} from './lib/engine';
import { progressRepository } from './services/storage';
import type {
  AppState,
  AssessmentAttempt,
  AvatarId,
  LevelId,
  PageRoute,
  SavedStory,
} from './types/app';

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'landing';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'dashboard';
  return 'landing';
}

export default function App() {
  const [state, setState] = useState<AppState>(() => progressRepository.load());
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [activeLevel, setActiveLevel] = useState<LevelId>(1);
  const [identityNotice, setIdentityNotice] = useState<string | null>(null);

  useEffect(() => {
    progressRepository.save(state);
  }, [state]);

  const scrollTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const requireIdentity = (): boolean => {
    if (!state.profile.profileCompleted) {
      setRoute('landing');
      setIdentityNotice('Isi nama siswa terlebih dahulu sebelum masuk ke aplikasi.');
      scrollTop();
      setTimeout(() => {
        document.getElementById('landing-student-name')?.focus();
      }, 60);
      return false;
    }
    setIdentityNotice(null);
    return true;
  };

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute !== 'landing' && !requireIdentity()) return;
    setRoute(nextRoute);
    scrollTop();
  };

  const openLevel = (levelId: LevelId) => {
    if (!requireIdentity()) return;
    setActiveLevel(levelId);
    setRoute('level');
    scrollTop();
  };

  const handleSound = (kind: 'correct' | 'wrong' | 'unlock' | 'click') => {
    playFeedbackSound(kind, state.soundEnabled);
  };

  const updateState = (updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const updated = updater(prev);
      const totalXp = recalculateTotalXp(updated);
      const unlockedBadges = getUnlockedBadges({ ...updated, totalXp });
      return { ...updated, totalXp, unlockedBadges };
    });
  };

  const handleSaveProfile = (name: string, className: string, avatarId: AvatarId) => {
    handleSound('click');
    setIdentityNotice(null);
    updateState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name,
        className,
        avatarId,
        profileCompleted: true,
      },
    }));
  };

  const handleSaveIdentityAndEnter = (
    name: string,
    className: string,
    avatarId: AvatarId,
    target: 'dashboard' | 'diagnostic'
  ) => {
    handleSound('click');
    setIdentityNotice(null);
    updateState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name,
        className,
        avatarId,
        profileCompleted: true,
      },
    }));
    setRoute(target);
    scrollTop();
  };

  const handleToggleSound = () => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleResetAll = () => {
    const fresh = progressRepository.reset();
    setState(fresh);
    setActiveLevel(1);
    navigate('landing');
  };

  const handleMaterialRead = (levelId: LevelId) => {
    updateState((prev) => {
      if (prev.levels[levelId].materialRead) return prev;
      return {
        ...prev,
        levels: {
          ...prev.levels,
          [levelId]: {
            ...prev.levels[levelId],
            materialRead: true,
          },
        },
      };
    });
  };

  const handleRecordActivity = (
    levelId: LevelId,
    activityId: string,
    score: number,
    maxScore: number
  ) => {
    updateState((prev) => {
      const meta = LEVELS_META.find((l) => l.id === levelId)!;
      const lvl = prev.levels[levelId];
      const existing = lvl.activities[activityId];
      const bestScore = Math.max(existing?.bestScore ?? 0, score);
      const targetXp = bestScore * XP_PER_CORRECT_BASE;
      const prevXp = existing?.xpAwarded ?? 0;
      const delta = computeXpDelta(prevXp, targetXp);
      const xpAwarded = prevXp + delta;

      const updatedLevel = recalculateLevelStats(
        {
          ...lvl,
          activities: {
            ...lvl.activities,
            [activityId]: {
              completed: true,
              bestScore,
              maxScore,
              xpAwarded,
            },
          },
        },
        meta.maxActivityScore
      );

      if (updatedLevel.stars >= 1 && lvl.stars === 0) {
        playFeedbackSound('unlock', prev.soundEnabled);
      }

      return {
        ...prev,
        levels: {
          ...prev.levels,
          [levelId]: updatedLevel,
        },
      };
    });
  };

  const handleSaveStory = (story: SavedStory) => {
    updateState((prev) => ({
      ...prev,
      savedStory: story,
    }));
  };

  const handleCompleteDiagnostic = (attempt: AssessmentAttempt) => {
    updateState((prev) => {
      const bestXp = Math.max(prev.diagnostic?.xpAwarded ?? 0, attempt.xpAwarded);
      const keepBest =
        !prev.diagnostic || attempt.scorePercent >= prev.diagnostic.scorePercent
          ? { ...attempt, xpAwarded: bestXp }
          : prev.diagnostic;
      return {
        ...prev,
        diagnostic: keepBest,
      };
    });
  };

  const handleCompleteFinal = (attempt: AssessmentAttempt) => {
    updateState((prev) => {
      const bestXp = Math.max(prev.finalAssessment?.xpAwarded ?? 0, attempt.xpAwarded);
      const keepBest =
        !prev.finalAssessment || attempt.scorePercent >= prev.finalAssessment.scorePercent
          ? { ...attempt, xpAwarded: bestXp }
          : prev.finalAssessment;
      return {
        ...prev,
        finalAssessment: keepBest,
      };
    });
  };

  const hasProgress = state.totalXp > 0 || Boolean(state.diagnostic);

  const primaryLabel = route === 'landing' ? 'Mulai Belajar' : 'Peta Level';
  const handlePrimaryAction = () => {
    navigate(route === 'landing' ? 'dashboard' : 'map');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF5] text-[#0F172A]">
      <TopBar
        currentRoute={route}
        onNavigate={navigate}
        primaryLabel={primaryLabel}
        onPrimaryAction={handlePrimaryAction}
      />

      <main className="flex-1">
        {route === 'landing' && (
          <LandingPage
            profile={state.profile}
            totalXp={state.totalXp}
            totalStars={getTotalStars(state.levels)}
            hasProgress={hasProgress}
            diagnosticDone={Boolean(state.diagnostic)}
            identityNotice={identityNotice}
            onSaveIdentityAndEnter={handleSaveIdentityAndEnter}
            onStart={() => navigate('dashboard')}
            onStartDiagnostic={() => navigate('diagnostic')}
            onOpenLevel={openLevel}
          />
        )}

        {route === 'dashboard' && (
          <DashboardPage state={state} onOpenLevel={openLevel} onNavigate={navigate} />
        )}

        {route === 'map' && (
          <AdventureMapPage state={state} onOpenLevel={openLevel} onNavigate={navigate} />
        )}

        {route === 'profile' && (
          <ProfilePage
            state={state}
            onSaveProfile={handleSaveProfile}
            onToggleSound={handleToggleSound}
            onResetAll={handleResetAll}
          />
        )}

        {route === 'level' && (
          <LevelView
            levelId={activeLevel}
            state={state}
            onSound={handleSound}
            onRecordActivity={handleRecordActivity}
            onMaterialRead={handleMaterialRead}
            onSaveStory={handleSaveStory}
            onOpenLevel={openLevel}
            onNavigate={navigate}
          />
        )}

        {route === 'diagnostic' && (
          <AssessmentPage
            mode="diagnostic"
            state={state}
            onSound={handleSound}
            onComplete={handleCompleteDiagnostic}
            onOpenLevel={openLevel}
            onNavigate={navigate}
          />
        )}

        {route === 'assessment' && (
          <AssessmentPage
            mode="final"
            state={state}
            onSound={handleSound}
            onComplete={handleCompleteFinal}
            onOpenLevel={openLevel}
            onNavigate={navigate}
          />
        )}

        {route === 'report' && (
          <LearningReportPage state={state} onOpenLevel={openLevel} onNavigate={navigate} />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white/70 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>Simple Past Adventure · Media Pembelajaran Bahasa Inggris Kelas VIII SMP</p>
          <p>Kurikulum Merdeka Fase D · Progres tersimpan otomatis</p>
        </div>
      </footer>
    </div>
  );
}
