import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Vibration,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const LockScreen = ({ userName, onUnlock, correctPin }) => {
  const insets = useSafeAreaInsets();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handlePinChange = (text) => {
    const cleanPin = text.replace(/[^0-9]/g, '').slice(0, 4);
    setPin(cleanPin);
    setError(false);

    if (cleanPin.length === 4) {
      if (cleanPin === correctPin) {
        onUnlock();
      } else {
        setError(true);
        setAttempts(prev => prev + 1);
        Vibration.vibrate(100);
        setTimeout(() => {
          setPin('');
          setError(false);
        }, 500);
      }
    }
  };

  const handleNumberPress = (num) => {
    if (pin.length < 4) {
      handlePinChange(pin + num);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  return (
    <LinearGradient
      colors={['#2D3E4A', '#3D4F5F', '#4A5D6A']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={[styles.content, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 40 }]}>
        {/* Header */}
        <View style={styles.header}>
          {/* Brain Logo */}
          <View style={styles.brainLogo}>
            <View style={styles.brainLeft} />
            <View style={styles.brainRight} />
          </View>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>{userName}</Text>
        </View>

        {/* PIN Display */}
        <View style={styles.pinDisplay}>
          {[0, 1, 2, 3].map((index) => (
            <View
              key={index}
              style={[
                styles.pinDot,
                pin.length > index && styles.pinDotFilled,
                error && styles.pinDotError,
              ]}
            />
          ))}
        </View>

        {error && (
          <Text style={styles.errorText}>Incorrect PIN</Text>
        )}

        {/* Number Pad */}
        <View style={styles.numPad}>
          {[
            [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9],
            ['', 0, '⌫'],
          ].map((row, rowIndex) => (
            <View key={rowIndex} style={styles.numRow}>
              {row.map((num, numIndex) => (
                <TouchableOpacity
                  key={numIndex}
                  style={[
                    styles.numButton,
                    num === '' && styles.numButtonEmpty,
                  ]}
                  onPress={() => {
                    if (num === '⌫') {
                      handleDelete();
                    } else if (num !== '') {
                      handleNumberPress(num.toString());
                    }
                  }}
                  activeOpacity={num === '' ? 1 : 0.6}
                  disabled={num === ''}
                >
                  <Text style={[
                    styles.numText,
                    num === '⌫' && styles.deleteText,
                  ]}>
                    {num}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        {attempts >= 3 && (
          <Text style={styles.hint}>
            Hint: Your 4-digit PIN you set during signup
          </Text>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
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
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.7)',
  },
  pinDisplay: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  pinDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'transparent',
  },
  pinDotFilled: {
    backgroundColor: '#8FA5B2',
    borderColor: '#8FA5B2',
  },
  pinDotError: {
    backgroundColor: '#EF4444',
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    marginBottom: 20,
  },
  numPad: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: 300,
  },
  numRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  numButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numButtonEmpty: {
    backgroundColor: 'transparent',
  },
  numText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  deleteText: {
    fontSize: 24,
  },
  hint: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default LockScreen;
