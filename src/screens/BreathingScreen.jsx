import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { themes, defaultTheme } from '../theme/colors';
import { breathingExercises } from '../data/wellness';

const { width } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.6;

const BreathingScreen = ({ navigation, route }) => {
  const { themeName = defaultTheme } = route.params || {};
  const insets = useSafeAreaInsets();
  const theme = themes[themeName];

  const [selectedExercise, setSelectedExercise] = useState(breathingExercises[0]);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('ready'); // ready, inhale, hold, exhale, holdAfter
  const [cycleCount, setCycleCount] = useState(0);
  const [instruction, setInstruction] = useState('Tap to begin');

  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const opacityAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (!isActive) return;

    const runCycle = async () => {
      // Inhale
      setPhase('inhale');
      setInstruction('Breathe In');
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: selectedExercise.inhale * 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: selectedExercise.inhale * 1000,
          useNativeDriver: true,
        }),
      ]).start();

      await new Promise(r => setTimeout(r, selectedExercise.inhale * 1000));

      // Hold
      if (selectedExercise.hold > 0) {
        setPhase('hold');
        setInstruction('Hold');
        await new Promise(r => setTimeout(r, selectedExercise.hold * 1000));
      }

      // Exhale
      setPhase('exhale');
      setInstruction('Breathe Out');
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 0.6,
          duration: selectedExercise.exhale * 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.5,
          duration: selectedExercise.exhale * 1000,
          useNativeDriver: true,
        }),
      ]).start();

      await new Promise(r => setTimeout(r, selectedExercise.exhale * 1000));

      // Hold after exhale (for box breathing)
      if (selectedExercise.holdAfter > 0) {
        setPhase('holdAfter');
        setInstruction('Hold');
        await new Promise(r => setTimeout(r, selectedExercise.holdAfter * 1000));
      }

      setCycleCount(prev => {
        const newCount = prev + 1;
        if (newCount >= selectedExercise.cycles) {
          setIsActive(false);
          setPhase('ready');
          setInstruction('Complete ✓');
          setTimeout(() => setInstruction('Tap to begin'), 2000);
          return 0;
        }
        return newCount;
      });
    };

    runCycle();
  }, [isActive, cycleCount]);

  const toggleBreathing = () => {
    if (isActive) {
      setIsActive(false);
      setPhase('ready');
      setInstruction('Tap to begin');
      setCycleCount(0);
      scaleAnim.setValue(0.6);
      opacityAnim.setValue(0.5);
    } else {
      setIsActive(true);
      setCycleCount(0);
    }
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
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Breathe</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Exercise Selector */}
      <View style={styles.exerciseSelector}>
        {breathingExercises.map((exercise, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.exerciseTab,
              { backgroundColor: selectedExercise.name === exercise.name ? theme.accent : theme.buttonSecondary },
            ]}
            onPress={() => {
              if (!isActive) {
                setSelectedExercise(exercise);
              }
            }}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.exerciseTabText,
              { color: selectedExercise.name === exercise.name ? '#000' : theme.textSecondary }
            ]}>
              {exercise.name.split(' ')[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Breathing Circle */}
      <View style={styles.circleContainer}>
        <TouchableOpacity onPress={toggleBreathing} activeOpacity={0.9}>
          <Animated.View
            style={[
              styles.breathingCircle,
              {
                backgroundColor: theme.accent,
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim,
              },
            ]}
          >
            <View style={[styles.innerCircle, { backgroundColor: theme.gradient[0] }]}>
              <Text style={[styles.instruction, { color: theme.textPrimary }]}>
                {instruction}
              </Text>
              {isActive && (
                <Text style={[styles.cycleText, { color: theme.textSecondary }]}>
                  {cycleCount + 1} / {selectedExercise.cycles}
                </Text>
              )}
            </View>
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* Exercise Info */}
      <View style={[styles.infoCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
        <Text style={[styles.exerciseName, { color: theme.textPrimary }]}>
          {selectedExercise.name}
        </Text>
        <Text style={[styles.exerciseDescription, { color: theme.textSecondary }]}>
          {selectedExercise.description}
        </Text>
        <View style={styles.timingRow}>
          <View style={styles.timingItem}>
            <Text style={[styles.timingValue, { color: theme.accent }]}>{selectedExercise.inhale}s</Text>
            <Text style={[styles.timingLabel, { color: theme.textMuted }]}>Inhale</Text>
          </View>
          <View style={styles.timingItem}>
            <Text style={[styles.timingValue, { color: theme.accent }]}>{selectedExercise.hold}s</Text>
            <Text style={[styles.timingLabel, { color: theme.textMuted }]}>Hold</Text>
          </View>
          <View style={styles.timingItem}>
            <Text style={[styles.timingValue, { color: theme.accent }]}>{selectedExercise.exhale}s</Text>
            <Text style={[styles.timingLabel, { color: theme.textMuted }]}>Exhale</Text>
          </View>
          {selectedExercise.holdAfter && (
            <View style={styles.timingItem}>
              <Text style={[styles.timingValue, { color: theme.accent }]}>{selectedExercise.holdAfter}s</Text>
              <Text style={[styles.timingLabel, { color: theme.textMuted }]}>Hold</Text>
            </View>
          )}
        </View>
      </View>

      {/* Tip */}
      <Text style={[styles.tip, { color: theme.textMuted, paddingBottom: insets.bottom + 16 }]}>
        Find a comfortable position and let your shoulders relax
      </Text>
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
  exerciseSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 20,
  },
  exerciseTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  exerciseTabText: {
    fontSize: 12,
    fontWeight: '600',
  },
  circleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  breathingCircle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: CIRCLE_SIZE * 0.75,
    height: CIRCLE_SIZE * 0.75,
    borderRadius: (CIRCLE_SIZE * 0.75) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  instruction: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
  },
  cycleText: {
    fontSize: 14,
    marginTop: 8,
  },
  infoCard: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  exerciseDescription: {
    fontSize: 14,
    marginBottom: 16,
  },
  timingRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  timingItem: {
    alignItems: 'center',
  },
  timingValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  timingLabel: {
    fontSize: 11,
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  tip: {
    textAlign: 'center',
    fontSize: 13,
    fontStyle: 'italic',
    paddingHorizontal: 40,
    marginTop: 20,
  },
});

export default BreathingScreen;

