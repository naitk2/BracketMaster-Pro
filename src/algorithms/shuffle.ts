import { Team } from '../types';

/**
 * Fisher-Yates shuffle algorithm
 * Randomizes the order of teams
 */
export const fisherYatesShuffle = (teams: Team[]): Team[] => {
  const arr = [...teams];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/**
 * Seeded arrangement - places higher-ranked teams at opposite ends
 * Assumes teams are already ranked (first team is rank 1, etc.)
 */
export const applySeeding = (teams: Team[]): Team[] => {
  const seeded: (Team | null)[] = new Array(teams.length).fill(null);
  let left = 0;
  let right = teams.length - 1;

  for (let i = 0; i < teams.length; i++) {
    if (i % 2 === 0) {
      seeded[left] = teams[i];
      left++;
    } else {
      seeded[right] = teams[i];
      right--;
    }
  }

  return seeded.filter((team): team is Team => team !== null);
};

/**
 * Arrange teams optimally by alternating sides
 * Places teams 1,3,5... on left side and 2,4,6... on right side
 */
export const arrangeBracket = (teams: Team[]): Team[] => {
  const arranged: Team[] = [];
  const left = teams.slice(0, Math.ceil(teams.length / 2));
  const right = teams.slice(Math.ceil(teams.length / 2));

  for (let i = 0; i < right.length; i++) {
    arranged.push(left[i]);
    arranged.push(right[i]);
  }

  // Add remaining teams from left if odd length
  if (left.length > right.length) {
    arranged.push(left[left.length - 1]);
  }

  return arranged;
};
