import * as Notifications from "expo-notifications";
import { api } from "../api/client";

export async function registerForPush() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") return;

  const token = (await Notifications.getExpoPushTokenAsync()).data;

  try {
    await api.post("/notifications/register", { token });
  } catch (error) {
    console.error("Failed to register push token", error);
  }

  return token;
}