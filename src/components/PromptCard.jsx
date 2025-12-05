import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PromptCard = ({ prompt, theme }) => {
  return (
    <View style={[styles.container, { 
      backgroundColor: theme.cardBg,
      borderColor: theme.cardBorder,
    }]}>
      {/* Decorative Elements */}
      <View style={styles.decorativeTop}>
        <View style={[styles.dot, { backgroundColor: theme.accent }]} />
        <View style={[styles.line, { backgroundColor: theme.accentSoft }]} />
        <View style={[styles.dot, { backgroundColor: theme.accent }]} />
      </View>

      {/* Quote Mark */}
      <Text style={[styles.quoteIcon, { color: theme.accent }]}>"</Text>
      
      {/* Prompt Text */}
      <Text style={[styles.promptText, { color: theme.textPrimary }]}>
        {prompt}
      </Text>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={[styles.footerLine, { backgroundColor: theme.accentSoft }]} />
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          REFLECT ON THIS
        </Text>
        <View style={[styles.footerLine, { backgroundColor: theme.accentSoft }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 28,
    padding: 28,
    marginHorizontal: 20,
    borderWidth: 1,
    // Glassmorphism effect
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15,
    shadowRadius: 40,
    elevation: 10,
  },
  decorativeTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    opacity: 0.8,
  },
  line: {
    height: 1,
    width: 40,
    marginHorizontal: 12,
  },
  quoteIcon: {
    fontSize: 72,
    fontFamily: 'Georgia',
    lineHeight: 72,
    marginLeft: -8,
    marginTop: -8,
    opacity: 0.6,
  },
  promptText: {
    fontSize: 24,
    fontWeight: '500',
    lineHeight: 36,
    letterSpacing: 0.3,
    fontFamily: 'Georgia',
    marginTop: -20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
  },
  footerLine: {
    height: 1,
    flex: 1,
  },
  subtitle: {
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: '700',
    marginHorizontal: 16,
  },
});

export default PromptCard;
