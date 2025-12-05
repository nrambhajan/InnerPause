import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { saveEntry, updateEntry, getEntryById } from '../storage';
import { themes, defaultTheme } from '../theme/colors';

const { height } = Dimensions.get('window');

const JournalScreen = ({ navigation, route }) => {
  const { prompt, promptIndex, entryId, isEditing, themeName = defaultTheme } = route.params || {};
  const insets = useSafeAreaInsets();
  const [reflection, setReflection] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const textInputRef = useRef(null);

  const theme = themes[themeName];

  useEffect(() => {
    if (isEditing && entryId) {
      loadExistingEntry();
    }
  }, [entryId, isEditing]);

  useEffect(() => {
    const words = reflection.trim().split(/\s+/).filter((word) => word.length > 0);
    setWordCount(words.length);
  }, [reflection]);

  const loadExistingEntry = async () => {
    const entry = await getEntryById(entryId);
    if (entry) {
      setReflection(entry.reflection);
    }
  };

  const handleSave = async () => {
    if (reflection.trim().length === 0) {
      Alert.alert(
        'Empty Reflection',
        'Write down your thoughts before saving.',
        [{ text: 'OK' }]
      );
      return;
    }

    setIsSaving(true);
    try {
      if (isEditing && entryId) {
        await updateEntry(entryId, { reflection: reflection.trim() });
      } else {
        await saveEntry({
          prompt,
          promptIndex,
          reflection: reflection.trim(),
        });
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save your reflection. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscard = () => {
    if (reflection.trim().length > 0) {
      Alert.alert(
        'Discard Changes?',
        'Your reflection will be lost.',
        [
          { text: 'Keep Writing', style: 'cancel' },
          {
            text: 'Discard',
            style: 'destructive',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  return (
    <LinearGradient
      colors={theme.gradient}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: theme.buttonSecondary }]}
            onPress={handleDiscard}
            activeOpacity={0.7}
          >
            <Text style={[styles.backButtonText, { color: theme.textPrimary }]}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
              {isEditing ? 'Edit' : 'Reflect'}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: theme.buttonPrimary }, isSaving && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={isSaving}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>
              {isSaving ? '...' : '✓'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Prompt Display */}
          <View style={[styles.promptContainer, { 
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
          }]}>
            <View style={styles.promptHeader}>
              <View style={[styles.promptIcon, { backgroundColor: theme.accentSoft }]}>
                <Text style={[styles.promptIconText, { color: theme.accent }]}>?</Text>
              </View>
              <Text style={[styles.promptLabel, { color: theme.textMuted }]}>TODAY'S QUESTION</Text>
            </View>
            <Text style={[styles.promptText, { color: theme.textPrimary }]}>{prompt}</Text>
          </View>

          {/* Writing Area */}
          <View style={[styles.writingContainer, { 
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
          }]}>
            <View style={styles.writingHeader}>
              <Text style={[styles.writingLabel, { color: theme.textMuted }]}>YOUR THOUGHTS</Text>
              <Text style={[styles.wordCount, { color: theme.accent }]}>
                {wordCount} words
              </Text>
            </View>
            <TextInput
              ref={textInputRef}
              style={[styles.textInput, { color: theme.textPrimary }]}
              placeholder="Let your thoughts flow freely..."
              placeholderTextColor={theme.textMuted}
              multiline
              value={reflection}
              onChangeText={setReflection}
              textAlignVertical="top"
              autoFocus={!isEditing}
            />
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={[styles.footer, { 
          paddingBottom: insets.bottom + 12,
          borderTopColor: theme.cardBorder,
        }]}>
          <Text style={[styles.footerHint, { color: theme.textMuted }]}>
            ✦ Take your time. There's no rush.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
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
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  saveButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  promptContainer: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
  },
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  promptIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  promptIconText: {
    fontSize: 16,
    fontWeight: '700',
  },
  promptLabel: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '700',
  },
  promptText: {
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 28,
    fontFamily: 'Georgia',
  },
  writingContainer: {
    borderRadius: 20,
    padding: 20,
    minHeight: height * 0.35,
    borderWidth: 1,
  },
  writingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  writingLabel: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '700',
  },
  wordCount: {
    fontSize: 12,
    fontWeight: '600',
  },
  textInput: {
    fontSize: 16,
    lineHeight: 26,
    flex: 1,
    minHeight: 200,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  footerHint: {
    fontSize: 12,
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
});

export default JournalScreen;
