export type MatchType = 'league' | 'cup' | 'friendly';

export interface MatchInput {
  homeTeam: string;
  awayTeam: string;
  matchType: MatchType;
  odds: number;
}

export interface AnalysisResult {
  score: number;
  risk: 'Safer' | 'Moderate' | 'Risky';
  summary: string;
}

export interface BetHistoryEntry {
  id: number;
  slip: MatchInput[];
  result: 'win' | 'loss' | 'pending';
  createdAt: string;
}

// New models for Football AI
export interface FootballMatch {
  id: string;
  home: string;
  away: string;
  home_stats: TeamStats;
  away_stats: TeamStats;
  date: string;
  league: string;
}

export interface TeamStats {
  goals_scored: number;
  goals_conceded: number;
  shots: number;
  shots_on_target: number;
  possession: number;
  // add more as needed
}

export interface MatchAnalysis {
  expected_goals: {
    home: number;
    away: number;
  };
  match_probabilities: {
    home_win: number;
    draw: number;
    away_win: number;
  };
}

export interface LiveData {
  minute: number;
  home_xg: number;
  away_xg: number;
  probabilities: {
    home_win: number;
    draw: number;
    away_win: number;
  };
}

export interface User {
  id: string;
  email: string;
  password: string;
  plan: 'free' | 'pro' | 'elite';
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: 'free' | 'pro' | 'elite';
  status: 'active' | 'expired';
  expires_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  amount: number;
  plan: string;
  status: 'success' | 'failed';
  created_at: string;
}

export interface PushToken {
  id: string;
  user_id: string;
  token: string;
}

export interface UserEvent {
  id: string;
  user_id: string;
  event_type: string;
  timestamp: string;
}
