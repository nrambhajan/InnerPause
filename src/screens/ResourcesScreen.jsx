import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { themes, defaultTheme } from '../theme/colors';
import { crisisResources } from '../data/wellness';

const ResourcesScreen = ({ navigation, route }) => {
  const { themeName = defaultTheme } = route.params || {};
  const insets = useSafeAreaInsets();
  const theme = themes[themeName];

  const openLink = (url) => {
    if (url.startsWith('http')) {
      Linking.openURL(url);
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
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Support & Resources</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Important Message */}
        <View style={[styles.importantCard, { backgroundColor: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.3)' }]}>
          <Text style={styles.importantEmoji}>💙</Text>
          <Text style={[styles.importantTitle, { color: theme.textPrimary }]}>
            You Are Not Alone
          </Text>
          <Text style={[styles.importantText, { color: theme.textSecondary }]}>
            {crisisResources.message}
          </Text>
        </View>

        {/* Crisis Hotlines */}
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Crisis Support Lines
        </Text>

        {crisisResources.resources.map((resource, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.resourceCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
            onPress={() => openLink(resource.contact)}
            activeOpacity={0.8}
          >
            <Text style={[styles.resourceName, { color: theme.textPrimary }]}>
              {resource.name}
            </Text>
            <Text style={[styles.resourceContact, { color: theme.accent }]}>
              {resource.contact}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Reminder */}
        <View style={[styles.reminderCard, { backgroundColor: theme.accentSoft }]}>
          <Text style={[styles.reminderText, { color: theme.textPrimary }]}>
            {crisisResources.reminder}
          </Text>
        </View>

        {/* Self-Help Tips */}
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          When You're Struggling
        </Text>

        <View style={[styles.tipCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <Text style={[styles.tipTitle, { color: theme.accent }]}>🌊 For Anxiety</Text>
          <Text style={[styles.tipText, { color: theme.textSecondary }]}>
            • Try the 4-7-8 breathing technique{'\n'}
            • Use the 5-4-3-2-1 grounding exercise{'\n'}
            • Remember: anxiety is temporary{'\n'}
            • Focus only on the next 5 minutes{'\n'}
            • Move your body - even a short walk helps
          </Text>
        </View>

        <View style={[styles.tipCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <Text style={[styles.tipTitle, { color: theme.accent }]}>🌙 For Depression</Text>
          <Text style={[styles.tipText, { color: theme.textSecondary }]}>
            • Be gentle with yourself today{'\n'}
            • One small task at a time is enough{'\n'}
            • Reach out to someone you trust{'\n'}
            • Getting out of bed is an achievement{'\n'}
            • Your feelings are valid, but not facts
          </Text>
        </View>

        <View style={[styles.tipCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <Text style={[styles.tipTitle, { color: theme.accent }]}>🌸 Daily Reminders</Text>
          <Text style={[styles.tipText, { color: theme.textSecondary }]}>
            • You deserve help and support{'\n'}
            • Recovery is not linear - bad days happen{'\n'}
            • Comparing your journey to others isn't fair to you{'\n'}
            • Small progress is still progress{'\n'}
            • It's okay to not be okay
          </Text>
        </View>

        {/* Encourage Professional Help */}
        <View style={[styles.proCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <Text style={[styles.proTitle, { color: theme.textPrimary }]}>
            Consider Professional Support
          </Text>
          <Text style={[styles.proText, { color: theme.textSecondary }]}>
            This app is designed to complement, not replace, professional mental health care. 
            If you're struggling, please consider reaching out to a therapist, counselor, or doctor.
            {'\n\n'}
            Seeking help is a sign of strength, not weakness.
          </Text>
        </View>

        {/* Emergency Button */}
        <TouchableOpacity
          style={[styles.emergencyButton, { backgroundColor: '#EF4444' }]}
          onPress={() => Linking.openURL('tel:988')}
          activeOpacity={0.8}
        >
          <Text style={styles.emergencyButtonText}>
            📞 Call Crisis Line (988)
          </Text>
        </TouchableOpacity>

        <Text style={[styles.footerText, { color: theme.textMuted }]}>
          You matter. Your life has value. Help is available.
        </Text>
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
    fontSize: 18,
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
  importantCard: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 24,
  },
  importantEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  importantTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  importantText: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
    marginTop: 8,
  },
  resourceCard: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  resourceName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  resourceContact: {
    fontSize: 15,
    fontWeight: '700',
  },
  reminderCard: {
    borderRadius: 14,
    padding: 20,
    marginVertical: 20,
  },
  reminderText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  tipCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 24,
  },
  proCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    marginTop: 12,
    marginBottom: 20,
  },
  proTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  proText: {
    fontSize: 14,
    lineHeight: 22,
  },
  emergencyButton: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 8,
  },
});

export default ResourcesScreen;

