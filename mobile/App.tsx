import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as Notifications from 'expo-notifications';

import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';
import MatchScreen from './src/screens/MatchScreen';
import LiveScreen from './src/screens/LiveScreen';
import PaywallScreen from './src/screens/PaywallScreen';
import SubscribeScreen from './src/screens/SubscribeScreen';
import { registerForPush } from './src/utils/notifications';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    registerForPush();

    Notifications.addNotificationReceivedListener((notification: Notifications.Notification) => {
      console.log(notification);
    });
  }, []);

  // TODO: check if user is logged in
  const isLoggedIn = false; // placeholder

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isLoggedIn ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Match" component={MatchScreen} />
            <Stack.Screen name="Live" component={LiveScreen} />
            <Stack.Screen name="Paywall" component={PaywallScreen} />
            <Stack.Screen name="Subscribe" component={SubscribeScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
