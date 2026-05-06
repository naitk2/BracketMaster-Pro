import React from 'react';
import { Team } from '../types';
import { isBye } from '../algorithms/byeCalculator';
import '../styles/match-card.css';

interface MatchCardProps {
  team1: Team | null;
  team2: Team | null;
  winner: Team | null;
  onTeam1Click: () => void;
  onTeam2Click: () => void;
  onReset: () => void;
  isComplete: boolean;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  team1,
  team2,
  winner,
  onTeam1Click,
  onTeam2Click,
  onReset,
  isComplete,
}) => {
  const team1IsBye = isBye(team1);
  const team2IsBye = isBye(team2);
  const matchIsEmpty = !team1 && !team2;

  return (
    <div className={`match-card ${winner ? 'match-complete' : 'match-pending'} ${matchIsEmpty ? 'match-empty' : ''}`}>
      <div
        className={`match-team match-team-1 ${team1IsBye ? 'team-bye' : ''} ${winner?.id === team1?.id ? 'team-winner' : ''}`}
        onClick={!team1IsBye && team1 && !winner ? onTeam1Click : undefined}
        role={!team1IsBye && team1 && !winner ? 'button' : undefined}
        tabIndex={!team1IsBye && team1 && !winner ? 0 : undefined}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !team1IsBye && team1 && !winner) {
            onTeam1Click();
          }
        }}
      >
        <span className="team-label">{team1 ? team1.name : '—'}</span>
        {winner?.id === team1?.id && <span className="winner-badge">W</span>}
      </div>

      <div className="match-divider" />

      <div
        className={`match-team match-team-2 ${team2IsBye ? 'team-bye' : ''} ${winner?.id === team2?.id ? 'team-winner' : ''}`}
        onClick={!team2IsBye && team2 && !winner ? onTeam2Click : undefined}
        role={!team2IsBye && team2 && !winner ? 'button' : undefined}
        tabIndex={!team2IsBye && team2 && !winner ? 0 : undefined}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !team2IsBye && team2 && !winner) {
            onTeam2Click();
          }
        }}
      >
        <span className="team-label">{team2 ? team2.name : '—'}</span>
        {winner?.id === team2?.id && <span className="winner-badge">W</span>}
      </div>

      {winner && (
        <button onClick={onReset} className="btn-reset-match" aria-label="Reset match result">
          ↻
        </button>
      )}
    </div>
  );
};
