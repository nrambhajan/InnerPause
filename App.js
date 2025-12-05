import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';

import WelcomeScreen from './src/screens/WelcomeScreen';
import LockScreen from './src/screens/LockScreen';
import HomeScreen from './src/screens/HomeScreen';
import JournalScreen from './src/screens/JournalScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import BreathingScreen from './src/screens/BreathingScreen';
import GroundingScreen from './src/screens/GroundingScreen';
import MoodScreen from './src/screens/MoodScreen';
import ResourcesScreen from './src/screens/ResourcesScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import { getUser, hasUser } from './src/storage';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isNewUser, setIsNewUser] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkUserStatus();
  }, []);

  const checkUserStatus = async () => {
    try {
      const userExists = await hasUser();
      if (userExists) {
        const userData = await getUser();
        setUser(userData);
        setIsNewUser(false);
        if (userData?.pin) {
          setIsLocked(true);
        }
      } else {
        setIsNewUser(true);
      }
    } catch (error) {
      console.error('Error checking user status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWelcomeComplete = async () => {
    const userData = await getUser();
    setUser(userData);
    setIsNewUser(false);
    setIsLocked(false);
  };

  const handleUnlock = () => {
    setIsLocked(false);
  };

  // Loading screen
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.brainLogo}>
          <View style={styles.brainLeft} />
          <View style={styles.brainRight} />
        </View>
        <Text style={styles.loadingTitle}>InnerPause</Text>
        <ActivityIndicator size="large" color="#8FA5B2" style={styles.loader} />
      </View>
    );
  }

  // Welcome/Onboarding for new users
  if (isNewUser) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <WelcomeScreen onComplete={handleWelcomeComplete} />
      </SafeAreaProvider>
    );
  }

  // Lock screen for PIN-protected users
  if (isLocked && user?.pin) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <LockScreen
          userName={user.name}
          correctPin={user.pin}
          onUnlock={handleUnlock}
        />
      </SafeAreaProvider>
    );
  }

  // Main app
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: {
              backgroundColor: 'transparent',
            },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="Journal"
            component={JournalScreen}
            options={{
              animation: 'slide_from_bottom',
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="History"
            component={HistoryScreen}
            options={{
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="Breathing"
            component={BreathingScreen}
            options={{
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="Grounding"
            component={GroundingScreen}
            options={{
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="Mood"
            component={MoodScreen}
            options={{
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="Resources"
            component={ResourcesScreen}
            options={{
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              animation: 'slide_from_right',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#3D4F5F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brainLogo: {
    width: 80,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
    marginBottom: 16,
  },
  brainLeft: {
    width: 32,
    height: 56,
    backgroundColor: '#8FA5B2',
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    opacity: 0.9,
  },
  brainRight: {
    width: 32,
    height: 56,
    backgroundColor: '#6B8291',
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    opacity: 0.9,
  },
  loadingTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  loader: {
    marginTop: 10,
  },
});
