import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { api } from "../api/client";

interface Match {
  id: string;
  home: string;
  away: string;
  home_stats: any;
  away_stats: any;
}

interface AnalysisData {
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

export default function MatchScreen({ route }: any) {
  const { match }: { match: Match } = route.params;
  const [data, setData] = useState<AnalysisData | null>(null);

  useEffect(() => {
    analyze();
  }, []);

  const analyze = async () => {
    try {
      const res = await api.post("/analyze", {
        home: match.home_stats,
        away: match.away_stats
      });
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!data) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Loading AI...</Text></View>;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>{match.home} vs {match.away}</Text>

      <Text>Home xG: {data.expected_goals.home}</Text>
      <Text>Away xG: {data.expected_goals.away}</Text>

      <Text>Home Win: {data.match_probabilities.home_win}%</Text>
      <Text>Draw: {data.match_probabilities.draw}%</Text>
      <Text>Away Win: {data.match_probabilities.away_win}%</Text>
    </View>
  );
}