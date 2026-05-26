import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import PaywallScreen from "./PaywallScreen";

interface LiveData {
  minute: number;
  home_xg: number;
  away_xg: number;
  probabilities: {
    home_win: number;
    draw: number;
    away_win: number;
  };
}

export default function LiveScreen({ navigation }: any) {
  const [liveData, setLiveData] = useState<LiveData | null>(null);

  // TODO: get user plan from context/state
  const userPlan = "free"; // placeholder

  useEffect(() => {
    if (userPlan === "free") return; // don't fetch if free

    const interval = setInterval(() => {
      fetch("http://localhost:5174/api/v1/live-update")
        .then(res => res.json())
        .then(data => setLiveData(data))
        .catch(console.error);
    }, 5000);

    return () => clearInterval(interval);
  }, [userPlan]);

  if (userPlan === "free") {
    return <PaywallScreen navigation={navigation} />;
  }

  if (!liveData) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Connecting live AI...</Text></View>;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Minute: {liveData.minute}</Text>

      <Text>Home xG: {liveData.home_xg}</Text>
      <Text>Away xG: {liveData.away_xg}</Text>

      <Text>Home Win: {liveData.probabilities.home_win}%</Text>
    </View>
  );
}