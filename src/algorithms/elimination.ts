import { Team, Bracket, BracketRound, Match } from '../types';
import { addByesToTeams, calculateRounds, isBye } from './byeCalculator';

/**
 * Generate a single elimination bracket from a list of teams
 * Automatically handles byes for non-power-of-two team counts
 */
export const generateElimination = (teams: Team[]): Bracket => {
  if (teams.length < 2) {
    throw new Error('Minimum 2 teams required');
  }

  const teamsWithByes = addByesToTeams(teams);
  const rounds: BracketRound[] = [];
  const totalRounds = calculateRounds(teams.length);

  // Create first round matches
  let currentRound: Match[] = [];
  for (let i = 0; i < teamsWithByes.length; i += 2) {
    const match: Match = {
      id: `r1-m${i / 2}`,
      team1: (teamsWithByes[i] as Team) || null,
      team2: (teamsWithByes[i + 1] as Team) || null,
      winner: null,
      round: 1,
      matchIndex: i / 2,
    };
    currentRound.push(match);
  }

  rounds.push({
    roundNumber: 1,
    matches: currentRound,
  });

  // Generate subsequent rounds (empty matches that will be filled as winners progress)
  for (let round = 2; round <= totalRounds; round++) {
    const matchCount = Math.pow(2, totalRounds - round);
    const matches: Match[] = [];

    for (let i = 0; i < matchCount; i++) {
      matches.push({
        id: `r${round}-m${i}`,
        team1: null,
        team2: null,
        winner: null,
        round,
        matchIndex: i,
      });
    }

    rounds.push({
      roundNumber: round,
      matches,
    });
  }

  return {
    rounds,
    champion: null,
  };
};

/**
 * Update bracket after a winner is selected
 * Advances the winner to the next round's corresponding match
 */
export const updateBracketWithWinner = (
  bracket: Bracket,
  roundNumber: number,
  matchIndex: number,
  winner: Team
): Bracket => {
  const newBracket = JSON.parse(JSON.stringify(bracket)) as Bracket;

  // Update the current match
  if (newBracket.rounds[roundNumber - 1]) {
    newBracket.rounds[roundNumber - 1].matches[matchIndex].winner = winner;
  }

  // Advance to next round if not final
  if (roundNumber < newBracket.rounds.length) {
    const nextRoundIndex = roundNumber;
    const nextMatchIndex = Math.floor(matchIndex / 2);
    const isFirstTeamSlot = matchIndex % 2 === 0;

    if (newBracket.rounds[nextRoundIndex]) {
      const nextMatch = newBracket.rounds[nextRoundIndex].matches[nextMatchIndex];
      if (nextMatch) {
        if (isFirstTeamSlot) {
          nextMatch.team1 = winner;
        } else {
          nextMatch.team2 = winner;
        }
      }
    }
  } else {
    // This is the final match, set champion
    newBracket.champion = winner;
  }

  return newBracket;
};

/**
 * Reset a match and cascade changes back to next round
 */
export const resetMatch = (
  bracket: Bracket,
  roundNumber: number,
  matchIndex: number
): Bracket => {
  const newBracket = JSON.parse(JSON.stringify(bracket)) as Bracket;

  if (!newBracket.rounds[roundNumber - 1]) return newBracket;

  const match = newBracket.rounds[roundNumber - 1].matches[matchIndex];
  if (match) {
    match.winner = null;
  }

  // Clear corresponding position in next round
  if (roundNumber < newBracket.rounds.length) {
    const nextRoundIndex = roundNumber;
    const nextMatchIndex = Math.floor(matchIndex / 2);
    const isFirstTeamSlot = matchIndex % 2 === 0;

    if (newBracket.rounds[nextRoundIndex]) {
      const nextMatch = newBracket.rounds[nextRoundIndex].matches[nextMatchIndex];
      if (nextMatch) {
        if (isFirstTeamSlot) {
          nextMatch.team1 = null;
        } else {
          nextMatch.team2 = null;
        }
      }
    }
  } else {
    newBracket.champion = null;
  }

  return newBracket;
};
