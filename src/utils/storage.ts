import { TournamentState } from '../types';

const STORAGE_KEY = 'tournament-fixture-generator';

/**
 * Save tournament state to localStorage
 */
export const saveTournament = (state: TournamentState): void => {
  try {
    const data = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, data);
  } catch (error) {
    console.error('Failed to save tournament:', error);
  }
};

/**
 * Load tournament state from localStorage
 */
export const loadTournament = (): TournamentState | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as TournamentState;
  } catch (error) {
    console.error('Failed to load tournament:', error);
    return null;
  }
};

/**
 * Clear tournament data from localStorage
 */
export const clearTournament = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear tournament:', error);
  }
};

/**
 * Check if there's a saved tournament
 */
export const hasSavedTournament = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch (error) {
    return false;
  }
};

/**
 * Export tournament state as JSON file
 */
export const exportTournamentAsJSON = (state: TournamentState): void => {
  const dataStr = JSON.stringify(state, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `tournament-${state.tournamentName || 'export'}-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Import tournament state from JSON file
 */
export const importTournamentFromJSON = (file: File): Promise<TournamentState> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as TournamentState;
        resolve(data);
      } catch (error) {
        reject(new Error('Invalid tournament file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
