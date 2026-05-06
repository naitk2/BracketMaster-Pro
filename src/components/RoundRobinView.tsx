import React, { useState } from 'react';
import { RoundRobinMatch, RoundRobinStanding } from '../types';
import '../styles/round-robin-view.css';

interface RoundRobinViewProps {
  matches: RoundRobinMatch[];
  standings: RoundRobinStanding[];
  onUpdateScore: (matchId: string, score1: number, score2: number) => void;
}

export const RoundRobinView: React.FC<RoundRobinViewProps> = ({
  matches,
  standings,
  onUpdateScore,
}) => {
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [editScore1, setEditScore1] = useState<string>('');
  const [editScore2, setEditScore2] = useState<string>('');

  const weeks = Array.from({ length: Math.max(...matches.map((m) => m.week)) }, (_, i) => i + 1);

  const handleEditMatch = (match: RoundRobinMatch) => {
    setEditingMatchId(match.matchId);
    setEditScore1(match.score1.toString());
    setEditScore2(match.score2.toString());
  };

  const handleSaveScore = () => {
    if (!editingMatchId) return;
    const score1 = parseInt(editScore1) || 0;
    const score2 = parseInt(editScore2) || 0;
    onUpdateScore(editingMatchId, score1, score2);
    setEditingMatchId(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveScore();
    } else if (e.key === 'Escape') {
      setEditingMatchId(null);
    }
  };

  return (
    <div className="round-robin-container">
      <div className="round-robin-content">
        {/* Matches by Week */}
        <div className="matches-section">
          <h2 className="section-title">Match Schedule</h2>

          {weeks.map((week) => {
            const weekMatches = matches.filter((m) => m.week === week);
            return (
              <div key={week} className="week-block">
                <h3 className="week-title">Week {week}</h3>
                <div className="matches-grid">
                  {weekMatches.map((match) => (
                    <div key={match.matchId} className="match-row">
                      {editingMatchId === match.matchId ? (
                        <div className="match-edit-mode">
                          <span className="team-name-edit">{match.team1.name}</span>
                          <input
                            type="number"
                            value={editScore1}
                            onChange={(e) => setEditScore1(e.target.value)}
                            onKeyDown={handleKeyPress}
                            autoFocus
                            min="0"
                            className="score-input"
                          />
                          <span className="vs-text">vs</span>
                          <input
                            type="number"
                            value={editScore2}
                            onChange={(e) => setEditScore2(e.target.value)}
                            onKeyDown={handleKeyPress}
                            min="0"
                            className="score-input"
                          />
                          <span className="team-name-edit">{match.team2.name}</span>
                          <button onClick={handleSaveScore} className="btn-save">
                            ✓
                          </button>
                          <button
                            onClick={() => setEditingMatchId(null)}
                            className="btn-cancel"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div
                          className="match-display"
                          onClick={() => handleEditMatch(match)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleEditMatch(match);
                            }
                          }}
                        >
                          <span
                            className={`team-name ${
                              match.score1 > match.score2 ? 'team-winner' : ''
                            }`}
                          >
                            {match.team1.name}
                          </span>
                          <span className="score-display">
                            {match.score1} - {match.score2}
                          </span>
                          <span
                            className={`team-name ${
                              match.score2 > match.score1 ? 'team-winner' : ''
                            }`}
                          >
                            {match.team2.name}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Standings Table */}
        <div className="standings-section">
          <h2 className="section-title">Standings</h2>
          <div className="standings-table-wrapper">
            <table className="standings-table">
              <thead>
                <tr className="standings-header">
                  <th className="col-rank">Rank</th>
                  <th className="col-team">Team</th>
                  <th className="col-stat">P</th>
                  <th className="col-stat">W</th>
                  <th className="col-stat">L</th>
                  <th className="col-stat">PF</th>
                  <th className="col-stat">PA</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((standing, index) => (
                  <tr key={standing.team.id} className="standings-row">
                    <td className="col-rank">{index + 1}</td>
                    <td className="col-team">
                      <span className="team-name">{standing.team.name}</span>
                    </td>
                    <td className="col-stat">{standing.played}</td>
                    <td className="col-stat">
                      <span className="stat-wins">{standing.wins}</span>
                    </td>
                    <td className="col-stat">
                      <span className="stat-losses">{standing.losses}</span>
                    </td>
                    <td className="col-stat">{standing.pointsFor}</td>
                    <td className="col-stat">{standing.pointsAgainst}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="standings-legend">
            <p><strong>P</strong> = Played | <strong>W</strong> = Wins | <strong>L</strong> = Losses | <strong>PF</strong> = Points For | <strong>PA</strong> = Points Against</p>
          </div>
        </div>
      </div>
    </div>
  );
};
