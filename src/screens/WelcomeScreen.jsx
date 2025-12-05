import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createUser } from '../storage';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ onComplete }) => {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [usePin, setUsePin] = useState(false);
  const [error, setError] = useState('');

  const handleContinue = async () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (name.trim().length < 2) {
        setError('Please enter your name');
        return;
      }
      setError('');
      setStep(3);
    } else if (step === 3) {
      if (usePin) {
        if (pin.length !== 4) {
          setError('PIN must be 4 digits');
          return;
        }
        if (pin !== confirmPin) {
          setError('PINs do not match');
          return;
        }
      }
      
      await createUser({
        name: name.trim(),
        pin: usePin ? pin : null,
        createdAt: new Date().toISOString(),
      });
      
      onComplete();
    }
  };

  const handleSkipPin = async () => {
    await createUser({
      name: name.trim(),
      pin: null,
      createdAt: new Date().toISOString(),
    });
    onComplete();
  };

  return (
    <LinearGradient
      colors={['#2D3E4A', '#3D4F5F', '#4A5D6A']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.bgDecoration}>
        <View style={[styles.circle, styles.circle1]} />
        <View style={[styles.circle, styles.circle2]} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={[styles.content, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 40 }]}>
          
          {/* Step 1: Welcome */}
          {step === 1 && (
            <View style={styles.stepContent}>
              {/* Brain Logo */}
              <View style={styles.logoContainer}>
                <View style={styles.brainLogo}>
                  <View style={styles.brainLeft} />
                  <View style={styles.brainRight} />
                </View>
              </View>
              <Text style={styles.title}>InnerPause</Text>
              <Text style={styles.tagline}>Reflect once a day</Text>
              <Text style={styles.subtitle}>
                A mindful space for{'\n'}deep thinking & wellness
              </Text>
              
              <View style={styles.features}>
                <Text style={styles.feature}>✦ One meaningful prompt daily</Text>
                <Text style={styles.feature}>✦ Mood & gratitude tracking</Text>
                <Text style={styles.feature}>✦ Breathing & grounding exercises</Text>
                <Text style={styles.feature}>✦ Your private reflection journal</Text>
              </View>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleContinue}
                activeOpacity={0.8}
              >
                <Text style={styles.primaryButtonText}>Begin Your Journey</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Step 2: Name */}
          {step === 2 && (
            <View style={styles.stepContent}>
              <Text style={styles.emoji}>👋</Text>
              <Text style={styles.title}>What's your name?</Text>
              <Text style={styles.subtitle}>
                We'll personalize your experience
              </Text>
              
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setError('');
                }}
                autoFocus
                autoCapitalize="words"
              />
              
              {error ? <Text style={styles.error}>{error}</Text> : null}

              <TouchableOpacity
                style={[styles.primaryButton, !name.trim() && styles.buttonDisabled]}
                onPress={handleContinue}
                activeOpacity={0.8}
                disabled={!name.trim()}
              >
                <Text style={styles.primaryButtonText}>Continue</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Step 3: PIN */}
          {step === 3 && (
            <View style={styles.stepContent}>
              <Text style={styles.emoji}>🔒</Text>
              <Text style={styles.title}>Protect Your Journal?</Text>
              <Text style={styles.subtitle}>
                Add a PIN to keep your{'\n'}reflections private
              </Text>
              
              {!usePin ? (
                <View style={styles.pinChoice}>
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => setUsePin(true)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.primaryButtonText}>Yes, Add PIN</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.skipButton}
                    onPress={handleSkipPin}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.skipButtonText}>Skip for now</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.pinForm}>
                  <TextInput
                    style={styles.pinInput}
                    placeholder="Enter 4-digit PIN"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    value={pin}
                    onChangeText={(text) => {
                      setPin(text.replace(/[^0-9]/g, '').slice(0, 4));
                      setError('');
                    }}
                    keyboardType="numeric"
                    secureTextEntry
                    maxLength={4}
                    autoFocus
                  />
                  
                  <TextInput
                    style={styles.pinInput}
                    placeholder="Confirm PIN"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    value={confirmPin}
                    onChangeText={(text) => {
                      setConfirmPin(text.replace(/[^0-9]/g, '').slice(0, 4));
                      setError('');
                    }}
                    keyboardType="numeric"
                    secureTextEntry
                    maxLength={4}
                  />
                  
                  {error ? <Text style={styles.error}>{error}</Text> : null}

                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={handleContinue}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.primaryButtonText}>Create Profile</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.skipButton}
                    onPress={() => {
                      setUsePin(false);
                      setPin('');
                      setConfirmPin('');
                      setError('');
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.skipButtonText}>← Go back</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}

          {/* Progress dots */}
          <View style={styles.progressDots}>
            {[1, 2, 3].map((s) => (
              <View
                key={s}
                style={[
                  styles.dot,
                  { backgroundColor: step >= s ? '#8FA5B2' : 'rgba(255,255,255,0.2)' }
                ]}
              />
            ))}
          </View>
        </View>
      </KeyboardAvoidingView>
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
    backgroundColor: 'rgba(143, 165, 178, 0.1)',
  },
  circle1: {
    width: width * 0.8,
    height: width * 0.8,
    top: -width * 0.2,
    right: -width * 0.3,
  },
  circle2: {
    width: width * 0.6,
    height: width * 0.6,
    bottom: height * 0.1,
    left: -width * 0.3,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'space-between',
  },
  stepContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  brainLogo: {
    width: 100,
    height: 100,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  brainLeft: {
    width: 40,
    height: 70,
    backgroundColor: '#8FA5B2',
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    opacity: 0.9,
  },
  brainRight: {
    width: 40,
    height: 70,
    backgroundColor: '#6B8291',
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    opacity: 0.9,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 16,
    color: '#8FA5B2',
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '500',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 17,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 32,
  },
  features: {
    alignSelf: 'stretch',
    marginBottom: 40,
  },
  feature: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 12,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  pinInput: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    letterSpacing: 8,
  },
  pinChoice: {
    width: '100%',
  },
  pinForm: {
    width: '100%',
  },
  error: {
    color: '#EF4444',
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  primaryButton: {
    width: '100%',
    backgroundColor: '#5A7A8A',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  skipButton: {
    marginTop: 16,
    paddingVertical: 12,
  },
  skipButtonText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 15,
    textAlign: 'center',
  },
  progressDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

export default WelcomeScreen;
