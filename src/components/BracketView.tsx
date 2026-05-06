import React, { useRef, useEffect } from 'react';
import { Bracket, Team } from '../types';
import { MatchCard } from './MatchCard';
import '../styles/bracket-view.css';

interface BracketViewProps {
  bracket: Bracket;
  onSelectWinner: (roundNumber: number, matchIndex: number, winner: Team) => void;
  onResetMatch: (roundNumber: number, matchIndex: number) => void;
}

export const BracketView: React.FC<BracketViewProps> = ({
  bracket,
  onSelectWinner,
  onResetMatch,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    drawConnectorLines();
  }, [bracket]);

  const drawConnectorLines = () => {
    if (!svgRef.current || !containerRef.current) return;

    const svg = svgRef.current;
    svg.innerHTML = '';

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();

    // Draw lines between rounds
    for (let round = 0; round < bracket.rounds.length - 1; round++) {
      const currentRound = bracket.rounds[round];
      const nextRound = bracket.rounds[round + 1];

      currentRound.matches.forEach((match, matchIndex) => {
        if (!match.winner) return;

        // Find which match in next round this winner goes to
        const nextMatchIndex = Math.floor(matchIndex / 2);
        const nextMatch = nextRound.matches[nextMatchIndex];

        if (!nextMatch) return;

        // Get positions of elements
        const currentMatchElement = document.querySelector(
          `[data-match-id="r${round + 1}-m${matchIndex}"]`
        );
        const nextMatchElement = document.querySelector(
          `[data-match-id="r${round + 2}-m${nextMatchIndex}"]`
        );

        if (!currentMatchElement || !nextMatchElement) return;

        const currentRect = currentMatchElement.getBoundingClientRect();
        const nextRect = nextMatchElement.getBoundingClientRect();

        // Calculate relative positions within SVG
        const x1 = currentRect.right - containerRect.left;
        const y1 = currentRect.top - containerRect.top + currentRect.height / 2;
        const x2 = nextRect.left - containerRect.left;
        const y2 = nextRect.top - containerRect.top + nextRect.height / 2;

        // Draw line with curve
        const midX = (x1 + x2) / 2;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute(
          'd',
          `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`
        );
        path.setAttribute('class', 'connector-line');
        svg.appendChild(path);
      });
    }
  };

  return (
    <div className="bracket-view-container">
      <div className="bracket-wrapper" ref={containerRef}>
        <svg ref={svgRef} className="connector-svg" />

        <div className="bracket-rounds">
          {bracket.rounds.map((round, roundIndex) => (
            <div key={round.roundNumber} className="bracket-round">
              <h3 className="round-title">
                {roundIndex === bracket.rounds.length - 1 ? 'Final' : `Round ${round.roundNumber}`}
              </h3>

              <div className="round-matches">
                {round.matches.map((match, matchIndex) => (
                  <div
                    key={match.id}
                    data-match-id={`r${round.roundNumber}-m${matchIndex}`}
                    className="match-wrapper"
                  >
                    <MatchCard
                      team1={match.team1}
                      team2={match.team2}
                      winner={match.winner}
                      onTeam1Click={() =>
                        onSelectWinner(round.roundNumber, matchIndex, match.team1!)
                      }
                      onTeam2Click={() =>
                        onSelectWinner(round.roundNumber, matchIndex, match.team2!)
                      }
                      onReset={() => onResetMatch(round.roundNumber, matchIndex)}
                      isComplete={!!match.winner}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {bracket.champion && (
        <div className="bracket-champion">
          <h2 className="champion-title">Champion 🏆</h2>
          <div className="champion-card">
            <p className="champion-name">{bracket.champion.name}</p>
          </div>
        </div>
      )}
    </div>
  );
};
