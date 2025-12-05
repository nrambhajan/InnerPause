import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getEntries, deleteEntry } from '../storage';
import { format, isToday, isYesterday, parseISO } from 'date-fns';
import { themes, defaultTheme } from '../theme/colors';

const { width } = Dimensions.get('window');

const HistoryScreen = ({ navigation, route }) => {
  const { themeName = defaultTheme } = route.params || {};
  const insets = useSafeAreaInsets();
  const [entries, setEntries] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null);

  const theme = themes[themeName];

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const loadEntries = async () => {
    const loadedEntries = await getEntries();
    setEntries(loadedEntries);
  };

  const formatDate = (dateString) => {
    const date = parseISO(dateString);
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'MMM d, yyyy');
  };

  const formatTime = (dateString) => {
    return format(parseISO(dateString), 'h:mm a');
  };

  const handleEntryPress = (entry) => {
    setSelectedEntry(selectedEntry?.id === entry.id ? null : entry);
  };

  const handleEdit = (entry) => {
    navigation.navigate('Journal', {
      prompt: entry.prompt,
      promptIndex: entry.promptIndex,
      entryId: entry.id,
      isEditing: true,
      themeName: themeName,
    });
  };

  const handleDelete = (entry) => {
    Alert.alert(
      'Delete Reflection?',
      'This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteEntry(entry.id);
            setSelectedEntry(null);
            loadEntries();
          },
        },
      ]
    );
  };

  const renderEntry = ({ item, index }) => {
    const isSelected = selectedEntry?.id === item.id;

    return (
      <TouchableOpacity
        style={[
          styles.entryCard,
          { 
            backgroundColor: theme.cardBg,
            borderColor: isSelected ? theme.accent : theme.cardBorder,
          }
        ]}
        onPress={() => handleEntryPress(item)}
        activeOpacity={0.8}
      >
        {/* Entry Number Badge */}
        <View style={[styles.numberBadge, { backgroundColor: theme.accentSoft }]}>
          <Text style={[styles.numberText, { color: theme.accent }]}>
            {entries.length - index}
          </Text>
        </View>

        {/* Date & Time */}
        <View style={styles.dateRow}>
          <Text style={[styles.dateText, { color: theme.accent }]}>
            {formatDate(item.date)}
          </Text>
          <Text style={[styles.timeText, { color: theme.textMuted }]}>
            {formatTime(item.date)}
          </Text>
        </View>

        {/* Prompt */}
        <Text 
          style={[styles.promptPreview, { color: theme.textSecondary }]} 
          numberOfLines={isSelected ? 0 : 2}
        >
          "{item.prompt}"
        </Text>

        {/* Reflection */}
        <Text
          style={[styles.reflectionPreview, { color: theme.textPrimary }]}
          numberOfLines={isSelected ? 0 : 3}
        >
          {item.reflection}
        </Text>

        {/* Word count */}
        <View style={styles.statsRow}>
          <Text style={[styles.wordCountText, { color: theme.textMuted }]}>
            {item.reflection.split(/\s+/).filter(w => w).length} words
          </Text>
          {!isSelected && item.reflection.length > 150 && (
            <Text style={[styles.expandHint, { color: theme.accent }]}>
              Tap to expand →
            </Text>
          )}
        </View>

        {/* Actions */}
        {isSelected && (
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.editButton, { backgroundColor: theme.buttonSecondary }]}
              onPress={() => handleEdit(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.editButtonText, { color: theme.textPrimary }]}>
                ✎ Edit
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.deleteButton, { backgroundColor: 'rgba(239, 68, 68, 0.2)' }]}
              onPress={() => handleDelete(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.deleteButtonText, { color: '#EF4444' }]}>
                ✕ Delete
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={[styles.emptyIcon, { backgroundColor: theme.accentSoft }]}>
        <Text style={styles.emptyIconText}>📖</Text>
      </View>
      <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>
        Your journal awaits
      </Text>
      <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
        Start reflecting on today's prompt.{'\n'}Your thoughts will be saved here.
      </Text>
      <TouchableOpacity
        style={[styles.emptyButton, { backgroundColor: theme.buttonPrimary }]}
        onPress={() => navigation.navigate('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.emptyButtonText}>✦ Begin First Entry</Text>
      </TouchableOpacity>
    </View>
  );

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
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
            Journal
          </Text>
          <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
            {entries.length} {entries.length === 1 ? 'reflection' : 'reflections'}
          </Text>
        </View>
        <View style={styles.headerRight} />
      </View>

      {/* Entries */}
      {entries.length > 0 ? (
        <FlatList
          data={entries}
          renderItem={renderEntry}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 20 }]}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      ) : (
        renderEmptyState()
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
    paddingHorizontal: 16,
    paddingBottom: 16,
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
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  headerRight: {
    width: 44,
  },
  listContent: {
    padding: 20,
  },
  separator: {
    height: 14,
  },
  entryCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
  },
  numberBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontSize: 12,
    fontWeight: '700',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '700',
  },
  timeText: {
    fontSize: 12,
    marginLeft: 10,
  },
  promptPreview: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Georgia',
    fontStyle: 'italic',
    marginBottom: 10,
  },
  reflectionPreview: {
    fontSize: 15,
    lineHeight: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  wordCountText: {
    fontSize: 11,
    letterSpacing: 0.5,
  },
  expandHint: {
    fontSize: 11,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    gap: 12,
  },
  editButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyIconText: {
    fontSize: 44,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  emptyButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default HistoryScreen;
