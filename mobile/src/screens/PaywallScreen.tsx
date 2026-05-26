import React from "react";
import { View, Text, Button } from "react-native";

interface PaywallProps {
  navigation: any;
}

export default function PaywallScreen({ navigation }: PaywallProps) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>🔒 Premium Feature Locked</Text>
      <Text style={{ textAlign: "center", marginBottom: 20 }}>
        Upgrade to access live AI predictions and advanced analytics
      </Text>
      <Button
        title="Upgrade to Pro (₦2,500)"
        onPress={() => navigation.navigate("Subscribe")}
      />
    </View>
  );
}