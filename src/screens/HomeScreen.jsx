import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PromptCard from '../components/PromptCard';
import { prompts } from '../data/prompts';
import { depressionPrompts, anxietyPrompts, getDailyAffirmation } from '../data/wellness';
import { getDailyPromptState, saveDailyPromptState, getSavedTheme, saveTheme, getUser } from '../storage';
import { themes, defaultTheme } from '../theme/colors';

const { width } = Dimensions.get('window');

// Combine all prompts
const allPrompts = [...prompts, ...depressionPrompts, ...anxietyPrompts];

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [promptIndex, setPromptIndex] = useState(0);
  const [currentTheme, setCurrentTheme] = useState(defaultTheme);
  const [fadeAnim] = useState(new Animated.Value(1));
  const [dailyAffirmation] = useState(getDailyAffirmation());
  const [userName, setUserName] = useState('');
  
  const theme = themes[currentTheme];

  useFocusEffect(
    useCallback(() => {
      loadDailyPrompt();
      loadSavedTheme();
      loadUserName();
    }, [])
  );

  const loadUserName = async () => {
    const user = await getUser();
    if (user) {
      setUserName(user.name);
    }
  };

  const loadSavedTheme = async () => {
    const saved = await getSavedTheme();
    if (saved && themes[saved]) {
      setCurrentTheme(saved);
    }
  };

  const loadDailyPrompt = async () => {
    const { lastDate, lastIndex } = await getDailyPromptState();
    const today = new Date().toDateString();

    if (lastDate === today && lastIndex !== null) {
      setCurrentPrompt(allPrompts[lastIndex % allPrompts.length]);
      setPromptIndex(lastIndex);
    } else {
      const dayOfYear = Math.floor(
        (new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
      );
      const newIndex = dayOfYear % allPrompts.length;
      setCurrentPrompt(allPrompts[newIndex]);
      setPromptIndex(newIndex);
      await saveDailyPromptState(newIndex);
    }
  };

  const handleNewQuestion = async () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(async () => {
      const newIndex = Math.floor(Math.random() * allPrompts.length);
      setCurrentPrompt(allPrompts[newIndex]);
      setPromptIndex(newIndex);
      await saveDailyPromptState(newIndex);
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  const cycleTheme = async () => {
    const themeKeys = Object.keys(themes);
    const currentIndex = themeKeys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    const newTheme = themeKeys[nextIndex];
    setCurrentTheme(newTheme);
    await saveTheme(newTheme);
  };

  const handleReflect = () => {
    navigation.navigate('Journal', {
      prompt: currentPrompt,
      promptIndex: promptIndex,
      themeName: currentTheme,
    });
  };

  const handleViewHistory = () => {
    navigation.navigate('History', { themeName: currentTheme });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <LinearGradient
      colors={theme.gradient}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Decorative Background */}
      <View style={styles.bgDecoration}>
        <View style={[styles.circle, styles.circle1, { backgroundColor: theme.accentSoft }]} />
        <View style={[styles.circle, styles.circle2, { backgroundColor: theme.accentSoft }]} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <View style={styles.headerLeft}>
            <Text style={[styles.greeting, { color: theme.textSecondary }]}>
              {getGreeting()},
            </Text>
            <Text style={[styles.userName, { color: theme.textPrimary }]}>
              {userName || 'Friend'} ✨
            </Text>
          </View>
          <View style={styles.headerButtons}>
            <TouchableOpacity
              style={[styles.iconButton, { backgroundColor: theme.buttonSecondary }]}
              onPress={() => navigation.navigate('Profile', { themeName: currentTheme })}
              activeOpacity={0.7}
            >
              <Text style={[styles.iconButtonText, { color: theme.textPrimary }]}>👤</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.iconButton, { backgroundColor: theme.buttonSecondary }]}
              onPress={cycleTheme}
              activeOpacity={0.7}
            >
              <Text style={[styles.iconButtonText, { color: theme.accent }]}>◐</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App Title & Date */}
        <View style={styles.titleSection}>
          <Text style={[styles.appTitle, { color: theme.accent }]}>InnerPause</Text>
          <Text style={[styles.date, { color: theme.textMuted }]}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </View>

        {/* Daily Affirmation Banner */}
        <View style={[styles.affirmationBanner, { backgroundColor: theme.accentSoft }]}>
          <Text style={[styles.affirmationText, { color: theme.textPrimary }]}>
            ✦ {dailyAffirmation}
          </Text>
        </View>

        {/* Prompt Card */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <PromptCard prompt={currentPrompt} theme={theme} />
        </Animated.View>

        {/* Primary Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: theme.buttonPrimary }]}
            onPress={handleReflect}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>⏸️  Pause & Reflect</Text>
          </TouchableOpacity>

          <View style={styles.secondaryActions}>
            <TouchableOpacity
              style={[styles.secondaryButton, { backgroundColor: theme.buttonSecondary }]}
              onPress={handleNewQuestion}
              activeOpacity={0.7}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.textSecondary }]}>
                ↻ New Prompt
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.secondaryButton, { backgroundColor: theme.buttonSecondary }]}
              onPress={handleViewHistory}
              activeOpacity={0.7}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.textSecondary }]}>
                ◷ Journal
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Wellness Tools Section */}
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Wellness Tools
        </Text>
        
        <View style={styles.wellnessGrid}>
          <TouchableOpacity
            style={[styles.wellnessCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
            onPress={() => navigation.navigate('Mood', { themeName: currentTheme })}
            activeOpacity={0.8}
          >
            <Text style={styles.wellnessEmoji}>💚</Text>
            <Text style={[styles.wellnessTitle, { color: theme.textPrimary }]}>Daily Check-in</Text>
            <Text style={[styles.wellnessDesc, { color: theme.textMuted }]}>Mood & gratitude</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.wellnessCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
            onPress={() => navigation.navigate('Breathing', { themeName: currentTheme })}
            activeOpacity={0.8}
          >
            <Text style={styles.wellnessEmoji}>🌬️</Text>
            <Text style={[styles.wellnessTitle, { color: theme.textPrimary }]}>Breathe</Text>
            <Text style={[styles.wellnessDesc, { color: theme.textMuted }]}>Calm anxiety</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.wellnessCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
            onPress={() => navigation.navigate('Grounding', { themeName: currentTheme })}
            activeOpacity={0.8}
          >
            <Text style={styles.wellnessEmoji}>🌿</Text>
            <Text style={[styles.wellnessTitle, { color: theme.textPrimary }]}>Ground</Text>
            <Text style={[styles.wellnessDesc, { color: theme.textMuted }]}>5-4-3-2-1 technique</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.wellnessCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
            onPress={() => navigation.navigate('Resources', { themeName: currentTheme })}
            activeOpacity={0.8}
          >
            <Text style={styles.wellnessEmoji}>🤝</Text>
            <Text style={[styles.wellnessTitle, { color: theme.textPrimary }]}>Support</Text>
            <Text style={[styles.wellnessDesc, { color: theme.textMuted }]}>Resources & help</Text>
          </TouchableOpacity>
        </View>

        {/* Theme Indicator */}
        <Text style={[styles.themeIndicator, { color: theme.textMuted }]}>
          {theme.name}
        </Text>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgDecoration: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.3,
  },
  circle1: {
    width: width * 0.8,
    height: width * 0.8,
    top: -width * 0.3,
    right: -width * 0.3,
  },
  circle2: {
    width: width * 0.6,
    height: width * 0.6,
    bottom: width * 0.2,
    left: -width * 0.3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingBottom: 4,
  },
  headerLeft: {},
  greeting: {
    fontSize: 14,
    letterSpacing: 0.3,
  },
  userName: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonText: {
    fontSize: 20,
  },
  titleSection: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  appTitle: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  date: {
    fontSize: 13,
    letterSpacing: 0.5,
  },
  affirmationBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  affirmationText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  actions: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  primaryButton: {
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  secondaryActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 32,
    marginBottom: 16,
    marginHorizontal: 24,
  },
  wellnessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  wellnessCard: {
    width: (width - 52) / 2,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  wellnessEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  wellnessTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  wellnessDesc: {
    fontSize: 12,
    textAlign: 'center',
  },
  themeIndicator: {
    textAlign: 'center',
    fontSize: 11,
    letterSpacing: 1,
    marginTop: 24,
    textTransform: 'uppercase',
  },
});

export default HomeScreen;
