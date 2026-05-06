import { useState, useCallback, useEffect } from 'react';
import { Team, TournamentState, Bracket, RoundRobinMatch } from '../types';
import { generateElimination, updateBracketWithWinner, resetMatch } from '../algorithms/elimination';
import { generateRoundRobin, updateRoundRobinMatch, calculateStandings } from '../algorithms/roundRobin';
import { saveTournament, loadTournament, clearTournament } from '../utils/storage';
import { validateTeamList } from '../utils/validation';

const initialState: TournamentState = {
  teams: [],
  format: 'elimination',
  isSaved: false,
  createdAt: Date.now(),
  lastModified: Date.now(),
  tournamentName: 'New Tournament',
};

export const useTournament = () => {
  const [state, setState] = useState<TournamentState>(initialState);
  const [errors, setErrors] = useState<string[]>([]);

  // Load saved tournament on mount
  useEffect(() => {
    const saved = loadTournament();
    if (saved) {
      setState(saved);
    }
  }, []);

  // Auto-save on state changes
  useEffect(() => {
    if (state.teams.length > 0) {
      saveTournament(state);
    }
  }, [state]);

  const setTournamentName = useCallback((name: string) => {
    setState((prev) => ({
      ...prev,
      tournamentName: name,
      lastModified: Date.now(),
    }));
  }, []);

  const addTeam = useCallback((name: string) => {
    setErrors([]);
    const trimmedName = name.trim();

    if (!trimmedName) {
      setErrors(['Team name cannot be empty']);
      return;
    }

    if (state.teams.some((t) => t.name.toLowerCase() === trimmedName.toLowerCase())) {
      setErrors(['Team already exists']);
      return;
    }

    if (state.teams.length >= 64) {
      setErrors(['Maximum 64 teams allowed']);
      return;
    }

    const newTeam: Team = {
      id: `team-${Date.now()}-${Math.random()}`,
      name: trimmedName,
    };

    setState((prev) => ({
      ...prev,
      teams: [...prev.teams, newTeam],
      lastModified: Date.now(),
      // Reset bracket/matches when teams change
      bracket: undefined,
      roundRobinMatches: undefined,
      roundRobinStandings: undefined,
    }));
  }, [state.teams]);

  const removeTeam = useCallback((teamId: string) => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.filter((t) => t.id !== teamId),
      lastModified: Date.now(),
      bracket: undefined,
      roundRobinMatches: undefined,
      roundRobinStandings: undefined,
    }));
  }, []);

  const bulkAddTeams = useCallback((names: string[]) => {
    setErrors([]);
    
    const validationErrors = validateTeamList(names);
    if (validationErrors.length > 0) {
      setErrors(validationErrors.map((e) => e.message));
      return;
    }

    const newTeams: Team[] = names.map((name) => ({
      id: `team-${Date.now()}-${Math.random()}`,
      name: name.trim(),
    }));

    setState((prev) => ({
      ...prev,
      teams: newTeams,
      lastModified: Date.now(),
      bracket: undefined,
      roundRobinMatches: undefined,
      roundRobinStandings: undefined,
    }));
  }, []);

  const clearTeams = useCallback(() => {
    setState((prev) => ({
      ...prev,
      teams: [],
      lastModified: Date.now(),
      bracket: undefined,
      roundRobinMatches: undefined,
      roundRobinStandings: undefined,
    }));
  }, []);

  const setFormat = useCallback((format: 'elimination' | 'roundRobin') => {
    setState((prev) => ({
      ...prev,
      format,
      lastModified: Date.now(),
      bracket: undefined,
      roundRobinMatches: undefined,
      roundRobinStandings: undefined,
    }));
  }, []);

  const generateTournament = useCallback(() => {
    setErrors([]);

    if (state.teams.length < 2) {
      setErrors(['Minimum 2 teams required']);
      return;
    }

    try {
      if (state.format === 'elimination') {
        const bracket = generateElimination(state.teams);
        setState((prev) => ({
          ...prev,
          bracket,
          roundRobinMatches: undefined,
          roundRobinStandings: undefined,
          lastModified: Date.now(),
        }));
      } else {
        const matches = generateRoundRobin(state.teams);
        const standings = calculateStandings(state.teams, matches);
        setState((prev) => ({
          ...prev,
          roundRobinMatches: matches,
          roundRobinStandings: standings,
          bracket: undefined,
          lastModified: Date.now(),
        }));
      }
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'Failed to generate tournament']);
    }
  }, [state.teams, state.format]);

  const selectWinner = useCallback(
    (roundNumber: number, matchIndex: number, winner: Team) => {
      if (!state.bracket) return;

      const updatedBracket = updateBracketWithWinner(
        state.bracket,
        roundNumber,
        matchIndex,
        winner
      );

      setState((prev) => ({
        ...prev,
        bracket: updatedBracket,
        lastModified: Date.now(),
      }));
    },
    [state.bracket]
  );

  const resetMatchResult = useCallback(
    (roundNumber: number, matchIndex: number) => {
      if (!state.bracket) return;

      const updatedBracket = resetMatch(state.bracket, roundNumber, matchIndex);

      setState((prev) => ({
        ...prev,
        bracket: updatedBracket,
        lastModified: Date.now(),
      }));
    },
    [state.bracket]
  );

  const updateMatchScore = useCallback(
    (matchId: string, score1: number, score2: number) => {
      if (!state.roundRobinMatches) return;

      const updatedMatches = updateRoundRobinMatch(state.roundRobinMatches, matchId, score1, score2);
      const updatedStandings = calculateStandings(state.teams, updatedMatches);

      setState((prev) => ({
        ...prev,
        roundRobinMatches: updatedMatches,
        roundRobinStandings: updatedStandings,
        lastModified: Date.now(),
      }));
    },
    [state.roundRobinMatches, state.teams]
  );

  const resetTournament = useCallback(() => {
    setState(initialState);
    clearTournament();
  }, []);

  return {
    state,
    errors,
    setTournamentName,
    addTeam,
    removeTeam,
    bulkAddTeams,
    clearTeams,
    setFormat,
    generateTournament,
    selectWinner,
    resetMatchResult,
    updateMatchScore,
    resetTournament,
  };
};
