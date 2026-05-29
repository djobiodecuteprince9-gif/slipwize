import { AnalysisResult, MatchInput } from './models';

const riskByOdds = (odds: number) => {
  if (odds < 1.7) return 5;
  if (odds < 2.0) return 10;
  if (odds < 2.5) return 18;
  return 28;
};

const matchPatternScore = (match: MatchInput) => {
  let score = 15;

  if (match.matchType === 'cup') score += 10;
  if (match.matchType === 'friendly') score += 5;

  const bigTeamPattern = /big|city|united|real|barcelona|madrid/i;
  const isBigMatch = bigTeamPattern.test(match.homeTeam) && bigTeamPattern.test(match.awayTeam);
  if (isBigMatch) score += 25;

  score += riskByOdds(match.odds);
  return Math.min(Math.max(score, 10), 90);
};

const buildSummary = (matches: MatchInput[]) => {
  const bigMatches = matches.filter((match) => /big|city|united|real|barcelona|madrid/i.test(match.homeTeam) && /big|city|united|real|barcelona|madrid/i.test(match.awayTeam));
  const mediumOvers = matches.filter((match) => match.odds >= 1.9 && match.odds <= 2.4).length;

  const reasons = [];
  if (bigMatches.length > 0) {
    reasons.push('Big-team matchups often show medium/high-scoring unpredictability and deserve a closer look.');
  }
  if (mediumOvers > 0) {
    reasons.push('Odds in the 1.9–2.4 range signal a balanced chance, often matching over/under 2.5 scenarios.');
  }
  if (matches.some((match) => match.matchType === 'friendly')) {
    reasons.push('Friendly matches can be less structured, so prediction confidence decreases.');
  }

  if (reasons.length === 0) {
    return 'This slip looks like a standard selection set. Review high-odds items carefully for added risk.';
  }

  return reasons.join(' ');
};

export const analyzeSlip = (matches: MatchInput[]): AnalysisResult => {
  const values = matches.map(matchPatternScore);
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  const score = Math.round(100 - average);
  const risk = score <= 40 ? 'Safer' : 'Risky';
  return {
    score,
    risk,
    summary: buildSummary(matches),
  };
};
