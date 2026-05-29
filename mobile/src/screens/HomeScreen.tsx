import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, ScrollView } from "react-native";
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
    <ScrollView style={{ flex: 1, backgroundColor: "#0B1220" }}>
      <View style={{ padding: 20 }}>
  
        <Text
          style={{
            color: "white",
            fontSize: 32,
            fontWeight: "bold",
            marginTop: 40,
          }}
        >
          SlipWize AI
        </Text>
  
        <Text
          style={{
            color: "#94A3B8",
            marginTop: 10,
            marginBottom: 20,
            fontSize: 16,
          }}
        >
          Smart football predictions powered by AI.
        </Text>
  
        <Image
          source={require("../../public/mockup-preview.png")}
          style={{
            width: "100%",
            height: 250,
            resizeMode: "contain",
            marginBottom: 30,
          }}
        />
  
        <Text
          style={{
            color: "white",
            fontSize: 24,
            fontWeight: "bold",
            marginBottom: 20,
          }}
        >
          ⚽ Live Matches
        </Text>
  
        <FlatList
          data={matches}
          scrollEnabled={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                padding: 16,
                backgroundColor: "#111827",
                borderRadius: 12,
                marginBottom: 12,
              }}
              onPress={() => navigation.navigate("Match", { match: item })}
            >
              <Text style={{ color: "white", fontSize: 16 }}>
                {item.home} vs {item.away}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </ScrollView>
  );
}