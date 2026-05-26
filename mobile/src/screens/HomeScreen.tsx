import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { api } from "../api/client";

interface Match {
  id: string;
  home: string;
  away: string;
}

export default function HomeScreen({ navigation }: any) {
  const [matches, setMatches] = useState<Match[]>([]);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const res = await api.get("/matches");
      setMatches(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>⚽ Live Matches</Text>

      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}
            onPress={() => navigation.navigate("Match", { match: item })}
          >
            <Text>{item.home} vs {item.away}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}