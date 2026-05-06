import React, { useState } from 'react';
import { parseTeamNames, MAX_TEAMS, MIN_TEAMS } from '../utils/validation';
import '../styles/team-input.css';

interface TeamInputProps {
  teams: Array<{ id: string; name: string }>;
  onAddTeam: (name: string) => void;
  onRemoveTeam: (teamId: string) => void;
  onBulkAdd: (names: string[]) => void;
  onClear: () => void;
  errors: string[];
}

export const TeamInput: React.FC<TeamInputProps> = ({
  teams,
  onAddTeam,
  onRemoveTeam,
  onBulkAdd,
  onClear,
  errors,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkInputValue, setBulkInputValue] = useState('');

  const handleAddTeam = () => {
    if (inputValue.trim()) {
      onAddTeam(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTeam();
    }
  };

  const handleBulkAdd = () => {
    const names = parseTeamNames(bulkInputValue);
    if (names.length > 0) {
      onBulkAdd(names);
      setBulkInputValue('');
      setBulkMode(false);
    }
  };

  const addDummyTeams = () => {
    const dummyTeams = [
      'Team Alpha',
      'Team Beta',
      'Team Gamma',
      'Team Delta',
      'Team Epsilon',
      'Team Zeta',
      'Team Eta',
      'Team Theta',
    ];
    onBulkAdd(dummyTeams);
  };

  return (
    <div className="team-input-container">
      <div className="team-input-header">
        <h2 className="team-input-title">Tournament Teams</h2>
        <span className="team-count">{teams.length}/{MAX_TEAMS}</span>
      </div>

      {errors.length > 0 && (
        <div className="error-alert">
          {errors.map((error, idx) => (
            <p key={idx}>{error}</p>
          ))}
        </div>
      )}

      {!bulkMode ? (
        <div className="single-input-section">
          <div className="input-group">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter team name"
              className="team-name-input"
              disabled={teams.length >= MAX_TEAMS}
              maxLength={50}
            />
            <button
              onClick={handleAddTeam}
              className="btn btn-primary"
              disabled={!inputValue.trim() || teams.length >= MAX_TEAMS}
            >
              Add Team
            </button>
          </div>

          <div className="quick-actions">
            <button onClick={() => setBulkMode(true)} className="btn btn-secondary">
              Bulk Upload (CSV/Text)
            </button>
            <button onClick={addDummyTeams} className="btn btn-secondary">
              Quick Populate
            </button>
            {teams.length > 0 && (
              <button onClick={onClear} className="btn btn-danger">
                Clear All
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bulk-input-section">
          <p className="bulk-instructions">
            Paste team names (one per line, or comma/semicolon separated):
          </p>
          <textarea
            value={bulkInputValue}
            onChange={(e) => setBulkInputValue(e.target.value)}
            placeholder="Team A&#10;Team B&#10;Team C&#10;..."
            className="bulk-textarea"
            rows={8}
          />
          <div className="bulk-actions">
            <button onClick={handleBulkAdd} className="btn btn-primary">
              Import Teams
            </button>
            <button onClick={() => setBulkMode(false)} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      {teams.length > 0 && (
        <div className="teams-list">
          <h3 className="teams-list-title">Teams ({teams.length})</h3>
          <ul className="teams-ul">
            {teams.map((team) => (
              <li key={team.id} className="team-item">
                <span className="team-name">{team.name}</span>
                <button
                  onClick={() => onRemoveTeam(team.id)}
                  className="btn-remove"
                  aria-label={`Remove ${team.name}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
