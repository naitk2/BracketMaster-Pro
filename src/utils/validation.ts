export const MIN_TEAMS = 2;
export const MAX_TEAMS = 64;

export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validate team name
 */
export const validateTeamName = (name: string): ValidationError | null => {
  const trimmed = name.trim();
  if (!trimmed) {
    return { field: 'name', message: 'Team name cannot be empty' };
  }
  if (trimmed.length > 50) {
    return { field: 'name', message: 'Team name must be 50 characters or less' };
  }
  return null;
};

/**
 * Validate team list
 */
export const validateTeamList = (teams: string[]): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (teams.length < MIN_TEAMS) {
    errors.push({
      field: 'teams',
      message: `Minimum ${MIN_TEAMS} teams required`,
    });
  }

  if (teams.length > MAX_TEAMS) {
    errors.push({
      field: 'teams',
      message: `Maximum ${MAX_TEAMS} teams allowed`,
    });
  }

  // Check for duplicates
  const uniqueTeams = new Set(teams.map((t) => t.trim().toLowerCase()));
  if (uniqueTeams.size !== teams.length) {
    errors.push({
      field: 'teams',
      message: 'Duplicate team names detected',
    });
  }

  return errors;
};

/**
 * Parse CSV or newline-separated team names
 */
export const parseTeamNames = (input: string): string[] => {
  return input
    .split(/[\n,;]/g)
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
};

/**
 * Validate tournament name
 */
export const validateTournamentName = (name: string): ValidationError | null => {
  const trimmed = name.trim();
  if (!trimmed) {
    return { field: 'tournamentName', message: 'Tournament name cannot be empty' };
  }
  if (trimmed.length > 100) {
    return { field: 'tournamentName', message: 'Tournament name must be 100 characters or less' };
  }
  return null;
};
