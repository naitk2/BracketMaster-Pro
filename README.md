# Tournament Fixture Generator 🏆

A comprehensive, high-performance tournament orchestration engine that automates complex scheduling and bracket generation. Whether managing single-elimination brackets or round-robin leagues, this tool handles seeding, bye logic, and real-time progression with mathematical precision.

## Features

### Core Functionality
- **🎯 Single Elimination Brackets** - Generate optimized tournament brackets with automatic bye handling
- **🔄 Round Robin Scheduling** - Circle Method algorithm ensures every team plays every other team exactly once
- **⚙️ Intelligent Bye System** - Automatically calculates and places byes when team count is not a power of two
- **🎨 Dynamic Bracket Visualization** - Horizontal layout with SVG connector lines showing match progression
- **🖱️ Interactive Results** - Click to declare winners; automatically advances to the next round
- **💾 Persistent State** - Auto-saves tournament data to local storage; export as JSON

### Advanced Features
- **📝 Bulk Team Upload** - Import teams via CSV, text, or one-per-line input
- **✨ Quick Populate** - Generate test data instantly for prototyping
- **🌙 Dark Mode** - Toggle between light and dark themes
- **📊 Live Standings** - Real-time standings table with wins, losses, and points tracking
- **📤 Export Functionality** - Save tournament state as JSON for backup or sharing
- **♿ Accessible** - Semantic HTML, ARIA labels, keyboard navigation support
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

### Input Validation
- Team count limits: 2-64 teams
- Duplicate team prevention
- Real-time error messages
- Safe reset with confirmation dialog

## Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn/pnpm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone https://github.com/naitk2/BracketMaster-Pro.git
cd BracketMaster-Pro

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

### Setting Up a Tournament

1. **Enter Tournament Name** - Give your tournament a name (optional)
2. **Choose Format** - Select between Single Elimination or Round Robin
3. **Add Teams** - Either:
   - Type individual team names and click "Add Team"
   - Paste multiple names and use "Bulk Upload"
   - Click "Quick Populate" for test data
4. **Generate Tournament** - Click "Generate Tournament" to create the bracket

### Managing a Single Elimination Tournament

- **View Bracket** - See all rounds from initial matches to the final
- **Select Winners** - Click on a team name to mark them as the winner
- **Reset Matches** - Use the reset button (↻) to undo a selection
- **Track Progress** - Watch winners automatically advance to the next round
- **View Champion** - Once all rounds complete, the champion is displayed

### Managing a Round Robin Tournament

- **Review Schedule** - View all matches organized by week
- **Enter Scores** - Click any match to enter scores for both teams
- **Check Standings** - See live rankings with wins, losses, and point differentials
- **Update Results** - Edit scores anytime to recalculate standings

## Architecture

### Project Structure

```
src/
├── algorithms/              # Core scheduling & bracket logic
│   ├── elimination.ts      # Single elimination generation
│   ├── roundRobin.ts       # Circle Method scheduler
│   ├── byeCalculator.ts    # Bye computation
│   └── shuffle.ts          # Fisher-Yates & seeding
├── components/              # React UI components
│   ├── TeamInput.tsx       # Team management
│   ├── MatchCard.tsx       # Individual match display
│   ├── BracketView.tsx     # Bracket visualization
│   └── RoundRobinView.tsx  # Schedule & standings
├── hooks/                   # React custom hooks
│   └── useTournament.ts    # Tournament state management
├── types/                   # TypeScript interfaces
│   └── index.ts            # Type definitions
├── utils/                   # Utility functions
│   ├── validation.ts       # Input validation
│   └── storage.ts          # LocalStorage & export
├── styles/                  # CSS stylesheets
│   ├── app.css             # Main styles & dark mode
│   ├── team-input.css      # Team input component
│   ├── match-card.css      # Match display
│   ├── bracket-view.css    # Bracket layout
│   └── round-robin-view.css # Schedule & standings
├── App.tsx                  # Main application component
└── main.tsx                 # React entry point
```

### Technology Stack

- **Frontend** - React 18 with TypeScript
- **Build Tool** - Vite 5
- **Styling** - CSS with CSS variables for theming
- **State Management** - Custom React Hook (useTournament)
- **Persistence** - Browser LocalStorage API
- **Algorithms** - Pure JavaScript/TypeScript implementations

## Algorithm Details

### Single Elimination Bracket

The single elimination algorithm:
1. Calculates required byes using formula: `Byes = 2^⌈log₂(N)⌉ - N`
2. Adds bye entries to reach the next power of two
3. Creates balanced bracket structure with proper round progression
4. Tracks winner advancement through subsequent rounds

**Time Complexity:** O(n) where n is number of teams  
**Space Complexity:** O(n log n) for bracket structure

### Round Robin Scheduling (Circle Method)

The Circle Method ensures every team plays every other team exactly once:
1. Arranges teams in a circle formation
2. Holds the first position fixed
3. For each week, pairs teams at matching positions
4. Rotates remaining teams clockwise for next week
5. Handles odd number of teams with virtual "bye" position

**Time Complexity:** O(n²) where n is number of teams  
**Space Complexity:** O(n²) for match list

### Bye Calculation

The bye system ensures balanced brackets:
- For 5-8 teams: 3 byes added to reach 8 (2³)
- For 9-16 teams: 7 byes added to reach 16 (2⁴)
- Byes automatically advance in first round

### Seeding & Randomization

- **Fisher-Yates Shuffle** - Unbiased randomization of team order
- **Optional Seeding** - Places stronger teams (1st, 2nd, 3rd...) at bracket extremes
- **Bracket Arrangement** - Alternates teams between sides for balanced matchups

## State Management

The `useTournament` hook provides:

```typescript
interface TournamentState {
  teams: Team[];                          // Registered teams
  format: 'elimination' | 'roundRobin';   // Tournament format
  bracket?: Bracket;                      // Single elimination data
  roundRobinMatches?: RoundRobinMatch[];  // RR schedule
  roundRobinStandings?: RoundRobinStanding[]; // RR rankings
  tournamentName: string;                 // Tournament title
  createdAt: number;                      // Timestamp
  lastModified: number;                   // Last update time
  isSaved: boolean;                       // Storage sync flag
}
```

### Key Methods

- `addTeam(name)` - Add single team
- `bulkAddTeams(names)` - Import multiple teams
- `removeTeam(teamId)` - Remove a team
- `generateTournament()` - Create bracket/schedule
- `selectWinner(round, match, winner)` - Mark winner
- `resetMatchResult(round, match)` - Undo selection
- `updateMatchScore(matchId, score1, score2)` - RR score update
- `resetTournament()` - Clear all data

## LocalStorage & Export

### Auto-Save
- Tournament state automatically persists to LocalStorage
- Survives browser refresh and restarts
- Last saved state loads on app initialization

### JSON Export
- Download complete tournament data as JSON
- Includes all teams, matches, results, and metadata
- Can be used for archival or sharing

```bash
# Example export filename
tournament-Spring-Championship-2024-1704067200000.json
```

## Responsive Design

### Breakpoints
- **Desktop** (1024px+) - Full layout with side-by-side columns
- **Tablet** (768px-1023px) - Stacked layout, optimized spacing
- **Mobile** (< 768px) - Single column, horizontal scroll for brackets

### Mobile Optimizations
- Touch-friendly button sizes (44x44px minimum)
- Horizontal scrollable bracket for large tournaments
- Simplified navigation on small screens
- Readable fonts and contrast ratios

## Accessibility

- ✅ Semantic HTML5 elements
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support (Enter, Escape keys)
- ✅ Color-blind friendly design
- ✅ Screen reader compatible
- ✅ High contrast mode support

## Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome  | 90+     | ✅ Full |
| Firefox | 88+     | ✅ Full |
| Safari  | 14+     | ✅ Full |
| Edge    | 90+     | ✅ Full |

## Validation Rules

### Team Input
- **Length** - Team names: 1-50 characters
- **Duplicates** - Prevented case-insensitive
- **Count** - 2 minimum, 64 maximum
- **Format** - Supports CSV, semicolon, newline separated

### Tournament Name
- **Length** - 1-100 characters
- **Required** - For identification

### Match Results
- **Scores** - Non-negative integers
- **Validation** - Real-time recalculation of standings

## Performance Considerations

- Bracket generation: O(n log n)
- Round robin generation: O(n²)
- Standings calculation: O(m) where m = number of matches
- Connector line rendering: SVG-based (60fps smooth animations)
- LocalStorage limit: ~5-10MB per domain (sufficient for 64 teams)

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Write TypeScript with strict mode enabled
- Follow existing code style (2-space indent)
- Add tests for new algorithms
- Keep components focused and reusable
- Document complex logic with comments

## Roadmap

### Phase 2: Advanced Features
- [ ] PDF/PNG export with custom branding
- [ ] Score tracking for elimination rounds
- [ ] Custom bracket styling (colors, fonts, logos)
- [ ] Tournament templates (best-of-3, seeding presets)
- [ ] Multi-bracket support (groups, qualifiers)

### Phase 3: Tournament Manager
- [ ] Score input fields for all formats
- [ ] Points For/Against statistics
- [ ] Automated Grand Final generation
- [ ] Real-time leaderboard
- [ ] Match history and replays

### Phase 4: Cloud Integration
- [ ] Cloud storage for tournaments
- [ ] Multi-user collaboration
- [ ] Tournament sharing via unique URLs
- [ ] Email notifications
- [ ] Mobile app (React Native)

## Troubleshooting

### Tournament data not persisting?
- Check if LocalStorage is enabled in your browser
- Clear browser cache and try again
- Try exporting and re-importing JSON file

### Bracket lines not showing?
- Ensure SVG support is enabled
- Try a different browser
- Check browser console for errors

### Performance issues with 64+ teams?
- Limitation: App currently maxes at 64 teams
- Consider splitting into sub-tournaments
- Report performance issues on GitHub

## License

MIT License - See LICENSE file for details

## Author

**Naitik** - Senior Full-Stack Developer specializing in algorithmic logic and responsive web design

## Acknowledgments

- Fisher-Yates Shuffle algorithm
- Circle Method for round-robin scheduling
- React and Vite communities
- SVG rendering for bracket visualization

## Support

For issues, questions, or suggestions:
- 📧 Open an issue on GitHub
- 💬 Discussions for feature requests
- 🐛 Report bugs with reproduction steps

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Status:** Production Ready ✅

Built with ❤️ for tournament organizers everywhere.
