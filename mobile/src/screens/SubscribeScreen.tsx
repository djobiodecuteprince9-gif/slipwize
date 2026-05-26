import React, { useState } from "react";
import { View, Text, Button, Alert } from "react-native";
import { api } from "../api/client";

interface SubscribeProps {
  navigation: any;
}

export default function SubscribeScreen({ navigation }: SubscribeProps) {
  const [loading, setLoading] = useState(false);

  const subscribe = async (plan: string) => {
    setLoading(true);
    try {
      const res = await api.post("/billing/subscribe", { plan });
      // In real implementation, open Paystack payment URL
      // For now, simulate success
      Alert.alert("Success", "Subscription initiated!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Subscription failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Choose Your Plan</Text>

      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 18 }}>Pro Plan - ₦2,500/month</Text>
        <Text>• Live match AI predictions</Text>
        <Text>• xG analysis</Text>
        <Text>• Basic notifications</Text>
        <Button
          title="Subscribe Pro"
          onPress={() => subscribe("pro")}
          disabled={loading}
        />
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 18 }}>Elite Plan - ₦7,000/month</Text>
        <Text>• Everything in Pro</Text>
        <Text>• Advanced stats</Text>
        <Text>• Faster updates</Text>
        <Text>• Premium alerts</Text>
        <Button
          title="Subscribe Elite"
          onPress={() => subscribe("elite")}
          disabled={loading}
        />
      </View>
    </View>
  );
}