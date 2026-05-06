import { Team } from '../types';

/**
 * Calculate the number of byes needed
 * Formula: Byes = 2^⌈log₂(N)⌉ - N
 */
export const calculateByes = (teamCount: number): number => {
  if (teamCount <= 1) return 0;
  const powerOfTwo = Math.pow(2, Math.ceil(Math.log2(teamCount)));
  return powerOfTwo - teamCount;
};

/**
 * Get the next power of two greater than or equal to a number
 */
export const nextPowerOfTwo = (n: number): number => {
  if (n <= 1) return 1;
  return Math.pow(2, Math.ceil(Math.log2(n)));
};

/**
 * Add bye entries to teams to reach next power of two
 * Byes are represented as teams with name "BYE"
 */
export const addByesToTeams = (teams: Team[]): (Team | { name: string })[] => {
  const byeCount = calculateByes(teams.length);
  const byeTeams: { name: string }[] = Array.from({ length: byeCount }, (_, i) => ({
    name: `BYE`,
  }));

  return [...teams, ...byeTeams];
};

/**
 * Check if a team is a bye
 */
export const isBye = (team: Team | { name: string } | null): boolean => {
  return team !== null && team.name === 'BYE';
};

/**
 * Calculate the number of rounds needed for elimination
 */
export const calculateRounds = (teamCount: number): number => {
  return Math.ceil(Math.log2(teamCount));
};
