export interface Team {
  id: string;
  name: string;
}

export interface Match {
  id: string;
  team1: Team | null;
  team2: Team | null;
  winner: Team | null;
  round: number;
  matchIndex: number;
}

export interface BracketRound {
  roundNumber: number;
  matches: Match[];
}

export interface Bracket {
  rounds: BracketRound[];
  champion: Team | null;
}

export interface RoundRobinMatch {
  team1: Team;
  team2: Team;
  score1: number;
  score2: number;
  week: number;
  matchId: string;
}

export interface RoundRobinStanding {
  team: Team;
  played: number;
  wins: number;
  losses: number;
  pointsFor: number;
  pointsAgainst: number;
}

export interface TournamentState {
  teams: Team[];
  format: 'elimination' | 'roundRobin';
  bracket?: Bracket;
  roundRobinMatches?: RoundRobinMatch[];
  roundRobinStandings?: RoundRobinStanding[];
  isSaved: boolean;
  createdAt: number;
  lastModified: number;
  tournamentName: string;
}
