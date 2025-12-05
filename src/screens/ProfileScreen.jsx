import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { themes, defaultTheme } from '../theme/colors';
import { getUser, updateUser, getEntries, getMoodEntries, clearAllData } from '../storage';

const ProfileScreen = ({ navigation, route }) => {
  const { themeName = defaultTheme } = route.params || {};
  const insets = useSafeAreaInsets();
  const theme = themes[themeName];

  const [user, setUser] = useState(null);
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState('');
  const [stats, setStats] = useState({ entries: 0, moods: 0, streak: 0 });
  const [changingPin, setChangingPin] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');

  useEffect(() => {
    loadUserData();
    loadStats();
  }, []);

  const loadUserData = async () => {
    const userData = await getUser();
    setUser(userData);
    setNewName(userData?.name || '');
  };

  const loadStats = async () => {
    const entries = await getEntries();
    const moods = await getMoodEntries();
    
    // Calculate streak (consecutive days with entries)
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toDateString();
      
      const hasEntry = entries.some(e => new Date(e.date).toDateString() === dateStr) ||
                       moods.some(m => new Date(m.date).toDateString() === dateStr);
      
      if (hasEntry) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    setStats({
      entries: entries.length,
      moods: moods.length,
      streak,
    });
  };

  const handleSaveName = async () => {
    if (newName.trim().length < 2) {
      Alert.alert('Invalid Name', 'Name must be at least 2 characters');
      return;
    }
    await updateUser({ name: newName.trim() });
    setEditingName(false);
    loadUserData();
  };

  const handleChangePin = async () => {
    setPinError('');
    
    if (user?.pin && currentPin !== user.pin) {
      setPinError('Current PIN is incorrect');
      return;
    }
    
    if (newPin.length !== 4) {
      setPinError('New PIN must be 4 digits');
      return;
    }
    
    if (newPin !== confirmPin) {
      setPinError('PINs do not match');
      return;
    }
    
    await updateUser({ pin: newPin });
    setChangingPin(false);
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    loadUserData();
    Alert.alert('Success', 'PIN updated successfully');
  };

  const handleRemovePin = () => {
    Alert.alert(
      'Remove PIN?',
      'Your journal will no longer be protected.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await updateUser({ pin: null });
            loadUserData();
          },
        },
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data?',
      'This will delete all your journal entries, mood logs, and settings. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Everything',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            // App will restart to welcome screen
            Alert.alert('Done', 'All data has been cleared. Please restart the app.');
          },
        },
      ]
    );
  };

  if (!user) return null;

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
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Profile</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Avatar */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
            <Text style={styles.avatarText}>
              {user.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          
          {editingName ? (
            <View style={styles.editNameContainer}>
              <TextInput
                style={[styles.nameInput, { 
                  backgroundColor: theme.buttonSecondary,
                  color: theme.textPrimary,
                }]}
                value={newName}
                onChangeText={setNewName}
                autoFocus
              />
              <View style={styles.editButtons}>
                <TouchableOpacity
                  style={[styles.editBtn, { backgroundColor: theme.buttonSecondary }]}
                  onPress={() => {
                    setEditingName(false);
                    setNewName(user.name);
                  }}
                >
                  <Text style={[styles.editBtnText, { color: theme.textSecondary }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.editBtn, { backgroundColor: theme.buttonPrimary }]}
                  onPress={handleSaveName}
                >
                  <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity onPress={() => setEditingName(true)}>
              <Text style={[styles.userName, { color: theme.textPrimary }]}>
                {user.name}
              </Text>
              <Text style={[styles.editHint, { color: theme.textMuted }]}>
                Tap to edit
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Stats */}
        <View style={[styles.statsCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: theme.accent }]}>{stats.entries}</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Reflections</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: theme.accent }]}>{stats.moods}</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Check-ins</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: theme.accent }]}>{stats.streak}</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Day Streak</Text>
          </View>
        </View>

        {/* Member Since */}
        <View style={[styles.infoCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
          <Text style={[styles.infoLabel, { color: theme.textMuted }]}>Member since</Text>
          <Text style={[styles.infoValue, { color: theme.textPrimary }]}>
            {new Date(user.createdAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </Text>
        </View>

        {/* PIN Section */}
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Security</Text>
        
        {!changingPin ? (
          <View style={[styles.settingsCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
            <View style={styles.settingRow}>
              <View>
                <Text style={[styles.settingLabel, { color: theme.textPrimary }]}>
                  PIN Protection
                </Text>
                <Text style={[styles.settingDesc, { color: theme.textMuted }]}>
                  {user.pin ? 'Enabled' : 'Disabled'}
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.settingBtn, { backgroundColor: theme.buttonSecondary }]}
                onPress={() => setChangingPin(true)}
              >
                <Text style={[styles.settingBtnText, { color: theme.textPrimary }]}>
                  {user.pin ? 'Change' : 'Enable'}
                </Text>
              </TouchableOpacity>
            </View>
            
            {user.pin && (
              <TouchableOpacity
                style={styles.removePin}
                onPress={handleRemovePin}
              >
                <Text style={styles.removePinText}>Remove PIN</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={[styles.pinCard, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
            {user.pin && (
              <TextInput
                style={[styles.pinInput, { backgroundColor: theme.buttonSecondary, color: theme.textPrimary }]}
                placeholder="Current PIN"
                placeholderTextColor={theme.textMuted}
                value={currentPin}
                onChangeText={(t) => setCurrentPin(t.replace(/[^0-9]/g, '').slice(0, 4))}
                keyboardType="numeric"
                secureTextEntry
                maxLength={4}
              />
            )}
            <TextInput
              style={[styles.pinInput, { backgroundColor: theme.buttonSecondary, color: theme.textPrimary }]}
              placeholder="New PIN (4 digits)"
              placeholderTextColor={theme.textMuted}
              value={newPin}
              onChangeText={(t) => {
                setNewPin(t.replace(/[^0-9]/g, '').slice(0, 4));
                setPinError('');
              }}
              keyboardType="numeric"
              secureTextEntry
              maxLength={4}
            />
            <TextInput
              style={[styles.pinInput, { backgroundColor: theme.buttonSecondary, color: theme.textPrimary }]}
              placeholder="Confirm PIN"
              placeholderTextColor={theme.textMuted}
              value={confirmPin}
              onChangeText={(t) => {
                setConfirmPin(t.replace(/[^0-9]/g, '').slice(0, 4));
                setPinError('');
              }}
              keyboardType="numeric"
              secureTextEntry
              maxLength={4}
            />
            
            {pinError ? <Text style={styles.pinError}>{pinError}</Text> : null}
            
            <View style={styles.pinButtons}>
              <TouchableOpacity
                style={[styles.pinBtn, { backgroundColor: theme.buttonSecondary }]}
                onPress={() => {
                  setChangingPin(false);
                  setCurrentPin('');
                  setNewPin('');
                  setConfirmPin('');
                  setPinError('');
                }}
              >
                <Text style={[styles.pinBtnText, { color: theme.textSecondary }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.pinBtn, { backgroundColor: theme.buttonPrimary }]}
                onPress={handleChangePin}
              >
                <Text style={styles.pinBtnSaveText}>Save PIN</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Danger Zone */}
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Data</Text>
        
        <TouchableOpacity
          style={[styles.dangerBtn, { borderColor: '#EF4444' }]}
          onPress={handleClearData}
        >
          <Text style={styles.dangerBtnText}>Clear All Data</Text>
        </TouchableOpacity>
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
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '700',
    color: '#000',
  },
  userName: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  editHint: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  editNameContainer: {
    width: '100%',
    alignItems: 'center',
  },
  nameInput: {
    width: '80%',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 12,
  },
  editButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  editBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  statsCard: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    marginHorizontal: 12,
  },
  infoCard: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  settingsCard: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingDesc: {
    fontSize: 13,
    marginTop: 2,
  },
  settingBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  settingBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  removePin: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  removePinText: {
    color: '#EF4444',
    fontSize: 14,
    textAlign: 'center',
  },
  pinCard: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  pinInput: {
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 12,
  },
  pinError: {
    color: '#EF4444',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  pinButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  pinBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  pinBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  pinBtnSaveText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  dangerBtn: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  dangerBtnText: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default ProfileScreen;

