import { AppState } from '../types';
import { defaultState } from '../data/defaultData';

const STORAGE_KEY = 'eduplanner_pro_state_v2';

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      profile: { ...defaultState.profile, ...parsed.profile },
      timetable: parsed.timetable || defaultState.timetable,
      todos: parsed.todos || defaultState.todos,
      contacts: parsed.contacts || defaultState.contacts,
      counselings: parsed.counselings || defaultState.counselings,
      ddays: parsed.ddays || defaultState.ddays,
    };
  } catch (e) {
    console.error('Failed to load state from localStorage:', e);
    return defaultState;
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state to localStorage:', e);
  }
}

export function resetAppState(): AppState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error(e);
  }
  return defaultState;
}
