import { Team, RoundRobinMatch, RoundRobinStanding } from '../types';

/**
 * Generate round-robin schedule using the Circle Method
 * Ensures every team plays every other team exactly once
 * Works with both even and odd number of teams
 */
export const generateRoundRobin = (teams: Team[]): RoundRobinMatch[] => {
  if (teams.length < 2) {
    throw new Error('Minimum 2 teams required');
  }

  const matches: RoundRobinMatch[] = [];
  let workingTeams = [...teams];
  let matchId = 0;

  // If odd number of teams, add a virtual "bye" team
  const isBye = workingTeams.length % 2 !== 0;
  if (isBye) {
    workingTeams.push({ id: 'bye', name: 'BYE' });
  }

  const numTeams = workingTeams.length;
  const numWeeks = numTeams - 1;

  for (let week = 0; week < numWeeks; week++) {
    // Horizontal match at position 0 (fixed)
    if (workingTeams[0].name !== 'BYE' && workingTeams[numTeams - 1].name !== 'BYE') {
      matches.push({
        team1: workingTeams[0],
        team2: workingTeams[numTeams - 1],
        score1: 0,
        score2: 0,
        week: week + 1,
        matchId: `rrm-${matchId++}`,
      });
    }

    // Vertical matches
    for (let i = 1; i < numTeams / 2; i++) {
      const team1 = workingTeams[i];
      const team2 = workingTeams[numTeams - 1 - i];

      if (team1.name !== 'BYE' && team2.name !== 'BYE') {
        matches.push({
          team1,
          team2,
          score1: 0,
          score2: 0,
          week: week + 1,
          matchId: `rrm-${matchId++}`,
        });
      }
    }

    // Rotate teams for next week (keep first team fixed)
    const firstTeam = workingTeams[0];
    const lastTeam = workingTeams.pop()!;
    workingTeams.splice(1, 0, lastTeam);
  }

  return matches;
};

/**
 * Update a match result in round-robin
 */
export const updateRoundRobinMatch = (
  matches: RoundRobinMatch[],
  matchId: string,
  score1: number,
  score2: number
): RoundRobinMatch[] => {
  return matches.map((match) =>
    match.matchId === matchId
      ? { ...match, score1, score2 }
      : match
  );
};

/**
 * Calculate standings from matches
 */
export const calculateStandings = (
  teams: Team[],
  matches: RoundRobinMatch[]
): RoundRobinStanding[] => {
  const standings: Record<string, RoundRobinStanding> = {};

  // Initialize standings for each team
  teams.forEach((team) => {
    standings[team.id] = {
      team,
      played: 0,
      wins: 0,
      losses: 0,
      pointsFor: 0,
      pointsAgainst: 0,
    };
  });

  // Process each match
  matches.forEach((match) => {
    const team1Standing = standings[match.team1.id];
    const team2Standing = standings[match.team2.id];

    if (!team1Standing || !team2Standing) return;

    team1Standing.played++;
    team2Standing.played++;
    team1Standing.pointsFor += match.score1;
    team1Standing.pointsAgainst += match.score2;
    team2Standing.pointsFor += match.score2;
    team2Standing.pointsAgainst += match.score1;

    if (match.score1 > match.score2) {
      team1Standing.wins++;
      team2Standing.losses++;
    } else if (match.score2 > match.score1) {
      team2Standing.wins++;
      team1Standing.losses++;
    }
  });

  // Sort by wins (descending), then by points for (descending)
  const result = Object.values(standings).sort((a, b) => {
    if (b.wins !== a.wins) {
      return b.wins - a.wins;
    }
    return b.pointsFor - a.pointsFor;
  });

  return result;
};
