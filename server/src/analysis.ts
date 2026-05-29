import { AnalysisResult, MatchInput } from './models';

const oddsRiskFeature = (odds: number) => {
  if (odds < 1.7) return 20;
  if (odds < 2.0) return 40;
  if (odds < 2.5) return 70;
  return 100;
};

const isHighProfile = (home: string, away: string) => {
  const pattern =
    /city|united|real|barcelona|madrid|lakers|warriors|yankees|celtics/i;

  return pattern.test(home) && pattern.test(away);
};

const matchTypeRisk = (type: string) => {
  if (type === 'friendly') return 10;
  if (type === 'cup' || type === 'playoff' || type === 'tournament') return 25;
  return 0;
};

const computeRisk = (match: MatchInput) => {
  let risk = 0;

  risk += oddsRiskFeature(match.odds) * 0.5;
  risk += matchTypeRisk(match.matchType);
  risk += isHighProfile(match.homeTeam, match.awayTeam) ? 20 : 0;

  return risk; // 0 - 100+
};

const buildSummary = (matches: MatchInput[]) => {
  const highProfile = matches.some((m) =>
    isHighProfile(m.homeTeam, m.awayTeam)
  );

  const friendly = matches.some((m) => m.matchType === 'friendly');

  const reasons: string[] = [];

  if (highProfile) {
    reasons.push('High-profile teams increase unpredictability.');
  }

  if (friendly) {
    reasons.push('Friendly matches are less predictable.');
  }

  if (reasons.length === 0) {
    return 'This slip looks balanced across different matches.';
  }

  return reasons.join(' ');
};

export const analyzeSlip = (matches: MatchInput[]): AnalysisResult => {
  if (!matches.length) {
    return {
      score: 0,
      risk: 'Safer',
      summary: 'No matches provided.',
    };
  }

  const risks = matches.map(computeRisk);

  const avg = risks.reduce((a, b) => a + b, 0) / risks.length;

  const score = Math.min(100, Math.round(avg));

  const risk =
    score > 60 ? 'Risky' : score > 30 ? 'Moderate' : 'Safer';

  return {
    score,
    risk,
    summary: buildSummary(matches),
  };
};