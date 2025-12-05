import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { themes, defaultTheme } from '../theme/colors';
import { moodOptions, getDailyAffirmation, getRandomGratitudePrompt, selfCareSuggestions } from '../data/wellness';
import { saveMoodEntry, getMoodEntries } from '../storage';

const MoodScreen = ({ navigation, route }) => {
  const { themeName = defaultTheme } = route.params || {};
  const insets = useSafeAreaInsets();
  const theme = themes[themeName];

  const [selectedMood, setSelectedMood] = useState(null);
  const [gratitudeText, setGratitudeText] = useState('');
  const [gratitudePrompt] = useState(getRandomGratitudePrompt());
  const [affirmation] = useState(getDailyAffirmation());
  const [recentMoods, setRecentMoods] = useState([]);
  const [showSelfCare, setShowSelfCare] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadRecentMoods();
    }, [])
  );

  const loadRecentMoods = async () => {
    const moods = await getMoodEntries();
    setRecentMoods(moods.slice(0, 7)); // Last 7 entries
  };

  const handleSaveMood = async () => {
    if (!selectedMood) return;
    
    await saveMoodEntry({
      mood: selectedMood,
      gratitude: gratitudeText.trim(),
    });
    
    // Reset and reload
    setSelectedMood(null);
    setGratitudeText('');
    loadRecentMoods();
  };

  return (
    <LinearGradient
      colors={theme.gradient}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: theme.buttonSecondary }]}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={[styles.backButtonText, { color: theme.textPrimary }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Daily Check-in</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Daily Affirmation */}
        <View style={[styles.affirmationCard, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
          <Text style={[styles.affirmationLabel, { color: theme.accent }]}>✦ TODAY'S AFFIRMATION</Text>
          <Text style={[styles.affirmationText, { color: theme.textPrimary }]}>
            "{affirmation}"
          </Text>
        </View>

        {/* Mood Selector */}
        <View style={[styles.section, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            How are you feeling right now?
          </Text>
          <View style={styles.moodRow}>
            {moodOptions.map((mood) => (
              <TouchableOpacity
                key={mood.value}
                style={[
                  styles.moodButton,
                  { 
                    backgroundColor: selectedMood?.value === mood.value ? mood.color : theme.buttonSecondary,
                    borderColor: selectedMood?.value === mood.value ? mood.color : 'transparent',
                  }
                ]}
                onPress={() => setSelectedMood(mood)}
                activeOpacity={0.7}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text style={[
                  styles.moodLabel,
                  { color: selectedMood?.value === mood.value ? '#000' : theme.textSecondary }
                ]}>
                  {mood.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Gratitude Section */}
        <View style={[styles.section, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            Gratitude Moment
          </Text>
          <Text style={[styles.gratitudePrompt, { color: theme.textSecondary }]}>
            {gratitudePrompt}
          </Text>
          <TextInput
            style={[styles.gratitudeInput, { 
              backgroundColor: theme.buttonSecondary,
              color: theme.textPrimary,
              borderColor: theme.cardBorder,
            }]}
            placeholder="Write something you're grateful for..."
            placeholderTextColor={theme.textMuted}
            multiline
            value={gratitudeText}
            onChangeText={setGratitudeText}
            textAlignVertical="top"
          />
        </View>

        {/* Save Button */}
        {selectedMood && (
          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: theme.buttonPrimary }]}
            onPress={handleSaveMood}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>Save Check-in</Text>
          </TouchableOpacity>
        )}

        {/* Mood History */}
        {recentMoods.length > 0 && (
          <View style={styles.historySection}>
            <Text style={[styles.historyTitle, { color: theme.textSecondary }]}>
              Recent Moods
            </Text>
            <View style={styles.moodHistory}>
              {recentMoods.map((entry, index) => {
                const moodData = moodOptions.find(m => m.value === entry.mood.value);
                return (
                  <View key={index} style={styles.historyItem}>
                    <Text style={styles.historyEmoji}>{moodData?.emoji || '😐'}</Text>
                    <Text style={[styles.historyDate, { color: theme.textMuted }]}>
                      {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Self-Care Suggestions */}
        <TouchableOpacity
          style={[styles.selfCareToggle, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
          onPress={() => setShowSelfCare(!showSelfCare)}
          activeOpacity={0.8}
        >
          <Text style={[styles.selfCareToggleText, { color: theme.textPrimary }]}>
            💚 Self-Care Ideas {showSelfCare ? '▲' : '▼'}
          </Text>
        </TouchableOpacity>

        {showSelfCare && (
          <View style={styles.selfCareGrid}>
            {selfCareSuggestions.map((category, index) => (
              <View 
                key={index} 
                style={[styles.selfCareCategory, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
              >
                <Text style={[styles.categoryTitle, { color: theme.accent }]}>
                  {category.category}
                </Text>
                {category.items.map((item, itemIndex) => (
                  <Text key={itemIndex} style={[styles.selfCareItem, { color: theme.textSecondary }]}>
                    • {item}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 22,
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  headerRight: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  affirmationCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    marginBottom: 16,
  },
  affirmationLabel: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '700',
    marginBottom: 8,
  },
  affirmationText: {
    fontSize: 18,
    fontWeight: '500',
    fontFamily: 'Georgia',
    lineHeight: 26,
  },
  section: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodButton: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 2,
    minWidth: 58,
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  gratitudePrompt: {
    fontSize: 15,
    fontStyle: 'italic',
    marginBottom: 12,
    lineHeight: 22,
  },
  gratitudeInput: {
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    minHeight: 80,
    borderWidth: 1,
  },
  saveButton: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 24,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  historySection: {
    marginBottom: 16,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  moodHistory: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  historyItem: {
    alignItems: 'center',
  },
  historyEmoji: {
    fontSize: 24,
  },
  historyDate: {
    fontSize: 10,
    marginTop: 4,
  },
  selfCareToggle: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  selfCareToggleText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  selfCareGrid: {
    gap: 12,
  },
  selfCareCategory: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  selfCareItem: {
    fontSize: 13,
    lineHeight: 22,
  },
});

export default MoodScreen;

