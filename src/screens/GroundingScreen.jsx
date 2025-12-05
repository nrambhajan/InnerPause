import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { themes, defaultTheme } from '../theme/colors';
import { groundingExercises } from '../data/wellness';

const { width } = Dimensions.get('window');

const GroundingScreen = ({ navigation, route }) => {
  const { themeName = defaultTheme } = route.params || {};
  const insets = useSafeAreaInsets();
  const theme = themes[themeName];

  const [selectedExercise, setSelectedExercise] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

  const exercise = groundingExercises[selectedExercise];

  const nextStep = () => {
    if (currentStep < exercise.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Completed
      setIsStarted(false);
      setCurrentStep(0);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const startExercise = () => {
    setIsStarted(true);
    setCurrentStep(0);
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
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Grounding</Text>
        <View style={styles.headerRight} />
      </View>

      {!isStarted ? (
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            Choose an exercise to help bring you back to the present moment
          </Text>

          {groundingExercises.map((ex, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.exerciseCard,
                { 
                  backgroundColor: theme.cardBg,
                  borderColor: selectedExercise === index ? theme.accent : theme.cardBorder,
                  borderWidth: selectedExercise === index ? 2 : 1,
                }
              ]}
              onPress={() => setSelectedExercise(index)}
              activeOpacity={0.8}
            >
              <View style={styles.exerciseHeader}>
                <Text style={[styles.exerciseName, { color: theme.textPrimary }]}>
                  {ex.name}
                </Text>
                <View style={[styles.durationBadge, { backgroundColor: theme.accentSoft }]}>
                  <Text style={[styles.durationText, { color: theme.accent }]}>
                    {ex.duration}
                  </Text>
                </View>
              </View>
              <Text style={[styles.exerciseDescription, { color: theme.textSecondary }]}>
                {ex.description}
              </Text>
              <Text style={[styles.stepsPreview, { color: theme.textMuted }]}>
                {ex.steps.length} steps
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.startButton, { backgroundColor: theme.buttonPrimary }]}
            onPress={startExercise}
            activeOpacity={0.8}
          >
            <Text style={styles.startButtonText}>Begin {exercise.name}</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <View style={styles.activeExercise}>
          {/* Progress Dots */}
          <View style={styles.progressDots}>
            {exercise.steps.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  {
                    backgroundColor: index <= currentStep ? theme.accent : theme.buttonSecondary,
                    width: index === currentStep ? 24 : 8,
                  }
                ]}
              />
            ))}
          </View>

          {/* Step Content */}
          <View style={styles.stepContainer}>
            <Text style={[styles.stepNumber, { color: theme.accent }]}>
              Step {currentStep + 1} of {exercise.steps.length}
            </Text>
            <View style={[styles.stepCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
              <Text style={[styles.stepText, { color: theme.textPrimary }]}>
                {exercise.steps[currentStep]}
              </Text>
            </View>
          </View>

          {/* Navigation */}
          <View style={[styles.navButtons, { paddingBottom: insets.bottom + 20 }]}>
            <TouchableOpacity
              style={[styles.navButton, { backgroundColor: theme.buttonSecondary, opacity: currentStep === 0 ? 0.5 : 1 }]}
              onPress={prevStep}
              disabled={currentStep === 0}
              activeOpacity={0.7}
            >
              <Text style={[styles.navButtonText, { color: theme.textPrimary }]}>← Previous</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.navButton, styles.nextButton, { backgroundColor: theme.buttonPrimary }]}
              onPress={nextStep}
              activeOpacity={0.8}
            >
              <Text style={styles.nextButtonText}>
                {currentStep === exercise.steps.length - 1 ? 'Complete ✓' : 'Next →'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Cancel */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setIsStarted(false)}
            activeOpacity={0.7}
          >
            <Text style={[styles.cancelText, { color: theme.textMuted }]}>End Exercise</Text>
          </TouchableOpacity>
        </View>
      )}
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
  sectionTitle: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  exerciseCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '700',
  },
  durationBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  durationText: {
    fontSize: 11,
    fontWeight: '600',
  },
  exerciseDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  stepsPreview: {
    fontSize: 12,
  },
  startButton: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 12,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  activeExercise: {
    flex: 1,
    padding: 20,
  },
  progressDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 40,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 1,
  },
  stepCard: {
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
  },
  stepText: {
    fontSize: 24,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 36,
    fontFamily: 'Georgia',
  },
  navButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 40,
  },
  navButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  navButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  nextButton: {},
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  cancelText: {
    fontSize: 14,
  },
});

export default GroundingScreen;

