import React, { useState } from 'react';
import { useTournament } from './hooks/useTournament';
import { TeamInput } from './components/TeamInput';
import { BracketView } from './components/BracketView';
import { RoundRobinView } from './components/RoundRobinView';
import { exportTournamentAsJSON } from './utils/storage';
import './styles/app.css';

export default function App() {
  const tournament = useTournament();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleReset = () => {
    if (tournament.state.bracket || tournament.state.roundRobinMatches) {
      setShowResetConfirm(true);
    } else {
      tournament.resetTournament();
    }
  };

  const confirmReset = () => {
    tournament.resetTournament();
    setShowResetConfirm(false);
  };

  const hasStarted = !!tournament.state.bracket || !!tournament.state.roundRobinMatches;

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Tournament Fixture Generator</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="btn-theme-toggle"
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="app-main">
        {!hasStarted ? (
          // Setup Phase
          <div className="setup-phase">
            <div className="setup-container">
              <div className="tournament-name-input">
                <label htmlFor="tournament-name">Tournament Name</label>
                <input
                  id="tournament-name"
                  type="text"
                  value={tournament.state.tournamentName}
                  onChange={(e) => tournament.setTournamentName(e.target.value)}
                  placeholder="e.g., Spring Championship 2024"
                  maxLength={100}
                  className="name-input"
                />
              </div>

              <div className="format-selector">
                <label>Tournament Format</label>
                <div className="format-buttons">
                  <button
                    onClick={() => tournament.setFormat('elimination')}
                    className={`btn-format ${tournament.state.format === 'elimination' ? 'active' : ''}`}
                  >
                    Single Elimination
                  </button>
                  <button
                    onClick={() => tournament.setFormat('roundRobin')}
                    className={`btn-format ${tournament.state.format === 'roundRobin' ? 'active' : ''}`}
                  >
                    Round Robin
                  </button>
                </div>
              </div>

              <TeamInput
                teams={tournament.state.teams}
                onAddTeam={tournament.addTeam}
                onRemoveTeam={tournament.removeTeam}
                onBulkAdd={tournament.bulkAddTeams}
                onClear={tournament.clearTeams}
                errors={tournament.errors}
              />

              <div className="generate-section">
                <button
                  onClick={tournament.generateTournament}
                  disabled={tournament.state.teams.length < 2}
                  className="btn btn-generate"
                >
                  Generate Tournament
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Tournament Active Phase
          <div className="tournament-phase">
            <div className="tournament-header">
              <div className="tournament-info">
                <h2 className="tournament-name">{tournament.state.tournamentName}</h2>
                <p className="tournament-meta">
                  Format: {tournament.state.format === 'elimination' ? 'Single Elimination' : 'Round Robin'} • 
                  Teams: {tournament.state.teams.length}
                </p>
              </div>
              <div className="tournament-actions">
                <button
                  onClick={() => exportTournamentAsJSON(tournament.state)}
                  className="btn btn-secondary"
                >
                  Export as JSON
                </button>
                <button onClick={handleReset} className="btn btn-danger">
                  Reset Tournament
                </button>
              </div>
            </div>

            {tournament.state.format === 'elimination' && tournament.state.bracket ? (
              <BracketView
                bracket={tournament.state.bracket}
                onSelectWinner={tournament.selectWinner}
                onResetMatch={tournament.resetMatchResult}
              />
            ) : tournament.state.format === 'roundRobin' &&
              tournament.state.roundRobinMatches &&
              tournament.state.roundRobinStandings ? (
              <RoundRobinView
                matches={tournament.state.roundRobinMatches}
                standings={tournament.state.roundRobinStandings}
                onUpdateScore={tournament.updateMatchScore}
              />
            ) : null}
          </div>
        )}
      </main>

      {/* Reset Confirmation Dialog */}
      {showResetConfirm && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <h3>Reset Tournament?</h3>
            <p>This will clear all teams and results. This action cannot be undone.</p>
            <div className="modal-actions">
              <button onClick={confirmReset} className="btn btn-danger">
                Reset
              </button>
              <button onClick={() => setShowResetConfirm(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
