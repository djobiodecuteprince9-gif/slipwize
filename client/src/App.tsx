import { useEffect, useState } from 'react';
import axios from 'axios';
import AdminDashboard from './AdminDashboard';

interface MatchInput {
  homeTeam: string;
  awayTeam: string;
  matchType: 'league' | 'cup' | 'friendly';
  odds: number;
}

interface AnalysisResult {
  score: number;
  risk: 'Safer' | 'Risky';
  summary: string;
}

interface BetHistoryEntry {
  id: number;
  slip: MatchInput[];
  result: 'win' | 'loss' | 'pending';
  createdAt: string;
}

const initialMatch: MatchInput = {
  homeTeam: '',
  awayTeam: '',
  matchType: 'league',
  odds: 1.8,
};

function App() {
  const [matches, setMatches] = useState<MatchInput[]>([initialMatch]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<BetHistoryEntry[]>([]);
  const [view, setView] = useState<'analyzer' | 'admin'>('analyzer');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('/api/history');
      setHistory(response.data || []);
    } catch (error) {
      console.error('Could not load history:', error);
    }
  };

  const updateMatch = (
    index: number,
    field: keyof MatchInput,
    value: string
  ) => {
    const updatedMatches = [...matches];

    updatedMatches[index] = {
      ...updatedMatches[index],
      [field]: field === 'odds' ? Number(value) : value,
    } as MatchInput;

    setMatches(updatedMatches);
  };

  const addMatch = () => {
    setMatches([...matches, initialMatch]);
  };

  const removeMatch = (index: number) => {
    const updatedMatches = matches.filter((_, i) => i !== index);
    setMatches(updatedMatches);
  };

  const analyzeSlip = async () => {
    try {
      const response = await axios.post('/api/analyze', {
        matches,
      });

      setAnalysis(response.data);
    } catch (error) {
      console.error('Analysis failed:', error);
    }
  };

  return (
    <div className="app-shell">
      <header className="header">
        <h1>SlipWize</h1>

        <p>
          Smart betting slip analyzer with match pattern logic and history
          insights.
        </p>

        <button
          onClick={() =>
            setView(view === 'analyzer' ? 'admin' : 'analyzer')
          }
        >
          {view === 'analyzer'
            ? 'Open Admin Dashboard'
            : 'Back to Analyzer'}
        </button>
      </header>

      {view === 'admin' ? (
        <AdminDashboard />
      ) : (
        <>
          <section className="panel">
            <h2>Slip Analyzer</h2>

            {matches.map((match, index) => (
              <div className="match-row" key={index}>
                <input
                  type="text"
                  placeholder="Home Team"
                  value={match.homeTeam}
                  onChange={(e) =>
                    updateMatch(index, 'homeTeam', e.target.value)
                  }
                />

                <input
                  type="text"
                  placeholder="Away Team"
                  value={match.awayTeam}
                  onChange={(e) =>
                    updateMatch(index, 'awayTeam', e.target.value)
                  }
                />

                <select
                  value={match.matchType}
                  onChange={(e) =>
                    updateMatch(index, 'matchType', e.target.value)
                  }
                >
                  <option value="league">League</option>
                  <option value="cup">Cup</option>
                  <option value="friendly">Friendly</option>
                </select>

                <input
                  type="number"
                  min="1"
                  step="0.05"
                  value={match.odds}
                  onChange={(e) =>
                    updateMatch(index, 'odds', e.target.value)
                  }
                />

                <button
                  className="danger"
                  onClick={() => removeMatch(index)}
                  disabled={matches.length === 1}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="actions">
              <button onClick={addMatch}>Add Match</button>

              <button onClick={analyzeSlip}>
                Analyze Slip
              </button>
            </div>
          </section>

          {analysis && (
            <section className="panel result-panel">
              <h2>Slip Summary</h2>

              <p className="badge">
                Risk: {analysis.risk}
              </p>

              <p>
                Risk Score: {analysis.score}/100
              </p>

              <p>{analysis.summary}</p>
            </section>
          )}

          <section className="panel">
            <h2>Bet History</h2>

            {history.length === 0 ? (
              <p>No bets tracked yet.</p>
            ) : (
              <div className="history-list">
                {history.map((entry) => (
                  <article
                    key={entry.id}
                    className="history-item"
                  >
                    <div>
                      <strong>
                        Slip #{entry.id}
                      </strong>

                      <span>
                        {' '}
                        —{' '}
                        {new Date(
                          entry.createdAt
                        ).toLocaleString()}
                      </span>
                    </div>

                    <div>
                      {entry.slip
                        .map(
                          (item) =>
                            `${item.homeTeam} vs ${item.awayTeam} (${item.odds})`
                        )
                        .join(', ')}
                    </div>

                    <div
                      className={`status ${entry.result}`}
                    >
                      {entry.result}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default App;