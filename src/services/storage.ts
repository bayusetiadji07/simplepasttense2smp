import {
  createInitialState,
  getUnlockedBadges,
  recalculateTotalXp,
} from '../lib/engine';
import type { AppState, LevelId } from '../types/app';

/**
 * Storage repository interface designed so a future backend/database
 * (e.g., REST API or cloud student account sync) can replace LocalStorage
 * without changing UI components.
 */
export interface ProgressRepository {
  load(): AppState;
  save(state: AppState): void;
  reset(): AppState;
}

const STORAGE_KEY = 'simple_past_adventure_state_v1';

export class LocalStorageProgressRepository implements ProgressRepository {
  load(): AppState {
    if (typeof window === 'undefined') {
      return createInitialState();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw) as Partial<AppState>;
      const base = createInitialState();

      const mergedLevels = { ...base.levels };
      if (parsed.levels) {
        ([1, 2, 3, 4, 5, 6] as LevelId[]).forEach((id) => {
          const savedLevel = parsed.levels?.[id];
          if (savedLevel) {
            mergedLevels[id] = {
              ...base.levels[id],
              ...savedLevel,
              activities: savedLevel.activities ?? {},
            };
          }
        });
      }

      const mergedProfile = {
        ...base.profile,
        ...(parsed.profile ?? {}),
      };
      if (parsed.profile?.profileCompleted === undefined) {
        mergedProfile.profileCompleted =
          Boolean(parsed.profile?.name?.trim()) &&
          parsed.profile?.name !== 'Petualang Kelas VIII';
      }

      const next: AppState = {
        ...base,
        ...parsed,
        profile: mergedProfile,
        levels: mergedLevels,
      };
      next.totalXp = recalculateTotalXp(next);
      next.unlockedBadges = getUnlockedBadges(next);
      return next;
    } catch {
      return createInitialState();
    }
  }

  save(state: AppState): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  reset(): AppState {
    const fresh = createInitialState();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    }
    return fresh;
  }
}

export const progressRepository: ProgressRepository = new LocalStorageProgressRepository();
