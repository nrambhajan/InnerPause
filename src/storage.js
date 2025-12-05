import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@user_profile';
const ENTRIES_KEY = '@daily_thinking_entries';
const LAST_PROMPT_DATE_KEY = '@last_prompt_date';
const LAST_PROMPT_INDEX_KEY = '@last_prompt_index';
const THEME_KEY = '@selected_theme';
const MOOD_ENTRIES_KEY = '@mood_entries';

// ============ USER MANAGEMENT ============

// Create user profile
export const createUser = async (userData) => {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(userData));
    return userData;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

// Get user profile
export const getUser = async () => {
  try {
    const userJson = await AsyncStorage.getItem(USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

// Update user profile
export const updateUser = async (updates) => {
  try {
    const user = await getUser();
    if (!user) return null;
    
    const updatedUser = { ...user, ...updates };
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
    return updatedUser;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

// Check if user exists
export const hasUser = async () => {
  try {
    const user = await getUser();
    return user !== null;
  } catch (error) {
    return false;
  }
};

// ============ JOURNAL ENTRIES ============

// Save a journal entry
export const saveEntry = async (entry) => {
  try {
    const existingEntries = await getEntries();
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...entry,
    };
    const updatedEntries = [newEntry, ...existingEntries];
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(updatedEntries));
    return newEntry;
  } catch (error) {
    console.error('Error saving entry:', error);
    throw error;
  }
};

// Get all journal entries
export const getEntries = async () => {
  try {
    const entriesJson = await AsyncStorage.getItem(ENTRIES_KEY);
    return entriesJson ? JSON.parse(entriesJson) : [];
  } catch (error) {
    console.error('Error getting entries:', error);
    return [];
  }
};

// Get a single entry by ID
export const getEntryById = async (id) => {
  try {
    const entries = await getEntries();
    return entries.find((entry) => entry.id === id) || null;
  } catch (error) {
    console.error('Error getting entry by ID:', error);
    return null;
  }
};

// Update an existing entry
export const updateEntry = async (id, updates) => {
  try {
    const entries = await getEntries();
    const index = entries.findIndex((entry) => entry.id === id);
    if (index === -1) return null;
    
    entries[index] = {
      ...entries[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
    return entries[index];
  } catch (error) {
    console.error('Error updating entry:', error);
    throw error;
  }
};

// Delete an entry
export const deleteEntry = async (id) => {
  try {
    const entries = await getEntries();
    const filteredEntries = entries.filter((entry) => entry.id !== id);
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(filteredEntries));
    return true;
  } catch (error) {
    console.error('Error deleting entry:', error);
    throw error;
  }
};

// ============ DAILY PROMPT STATE ============

// Track the daily prompt to ensure one per day
export const saveDailyPromptState = async (promptIndex) => {
  try {
    const today = new Date().toDateString();
    await AsyncStorage.setItem(LAST_PROMPT_DATE_KEY, today);
    await AsyncStorage.setItem(LAST_PROMPT_INDEX_KEY, promptIndex.toString());
  } catch (error) {
    console.error('Error saving daily prompt state:', error);
  }
};

export const getDailyPromptState = async () => {
  try {
    const lastDate = await AsyncStorage.getItem(LAST_PROMPT_DATE_KEY);
    const lastIndex = await AsyncStorage.getItem(LAST_PROMPT_INDEX_KEY);
    return {
      lastDate,
      lastIndex: lastIndex ? parseInt(lastIndex, 10) : null,
    };
  } catch (error) {
    console.error('Error getting daily prompt state:', error);
    return { lastDate: null, lastIndex: null };
  }
};

// ============ THEME ============

// Save selected theme
export const saveTheme = async (themeName) => {
  try {
    await AsyncStorage.setItem(THEME_KEY, themeName);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

// Get selected theme
export const getSavedTheme = async () => {
  try {
    return await AsyncStorage.getItem(THEME_KEY);
  } catch (error) {
    console.error('Error getting theme:', error);
    return null;
  }
};

// ============ MOOD TRACKING ============

// Save a mood entry
export const saveMoodEntry = async (entry) => {
  try {
    const existingEntries = await getMoodEntries();
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...entry,
    };
    const updatedEntries = [newEntry, ...existingEntries];
    await AsyncStorage.setItem(MOOD_ENTRIES_KEY, JSON.stringify(updatedEntries));
    return newEntry;
  } catch (error) {
    console.error('Error saving mood entry:', error);
    throw error;
  }
};

// Get all mood entries
export const getMoodEntries = async () => {
  try {
    const entriesJson = await AsyncStorage.getItem(MOOD_ENTRIES_KEY);
    return entriesJson ? JSON.parse(entriesJson) : [];
  } catch (error) {
    console.error('Error getting mood entries:', error);
    return [];
  }
};

// Get today's mood
export const getTodaysMood = async () => {
  try {
    const entries = await getMoodEntries();
    const today = new Date().toDateString();
    return entries.find(entry => new Date(entry.date).toDateString() === today) || null;
  } catch (error) {
    console.error('Error getting today\'s mood:', error);
    return null;
  }
};

// ============ CLEAR DATA ============

// Clear all data (for testing/reset)
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([
      USER_KEY,
      ENTRIES_KEY,
      LAST_PROMPT_DATE_KEY,
      LAST_PROMPT_INDEX_KEY,
      THEME_KEY,
      MOOD_ENTRIES_KEY,
    ]);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
