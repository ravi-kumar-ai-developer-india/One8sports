import { AthleteProfile, MatchScore, Tournament, Ground, Coach, CommunityPost, NotificationItem } from './types';

// ============================================================================
// Real-world, zero-fake data configuration for One8Sports.
// All initial arrays start completely clean so the platform only displays
// authentic data created by real registered users, organizers, and verified coaches.
// ============================================================================

export const initialAthletes: AthleteProfile[] = [];

export const initialMatches: MatchScore[] = [];

export const initialTournaments: Tournament[] = [];

export const initialGrounds: Ground[] = [];

export const initialCoaches: Coach[] = [];

export const initialCommunityPosts: CommunityPost[] = [];

export const initialNotifications: NotificationItem[] = [];

// ============================================================================
// LocalStorage Persistence Helpers for Real User Data
// ============================================================================
const STORAGE_PREFIX = 'one8sports_';

export function loadStoredData<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Filter out any leftover fake coaches from previous iterations
      if (key === 'coaches' && Array.isArray(parsed)) {
        const cleanCoaches = parsed.filter(
          (c: any) => c && c.id && !c.id.startsWith('coh-ranjit-bajaj') && !c.id.startsWith('coh-pullela') && !c.id.startsWith('coh-sairaj') && !c.id.startsWith('coh-sardar') && !c.id.startsWith('coh-mehrajuddin') && !c.id.startsWith('coh-balwan')
        );
        return cleanCoaches as unknown as T;
      }
      if (key === 'athletes' && Array.isArray(parsed)) {
        return parsed.filter((a: any) => a && a.name !== 'New User') as unknown as T;
      }
      return parsed;
    }
  } catch (err) {
    console.warn(`Could not read ${key} from storage:`, err);
  }
  return fallback;
}

export function saveStoredData<T>(key: string, data: T): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(data));
  } catch (err) {
    console.warn(`Could not save ${key} to storage:`, err);
  }
}

export function clearAllStoredData(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch (err) {
    console.warn('Could not clear stored data:', err);
  }
}
