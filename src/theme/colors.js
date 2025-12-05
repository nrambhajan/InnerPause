// Aesthetic Color Themes for Daily Thinking Prompts
// Inspired by Japanese minimalism, forest bathing, and twilight skies

export const themes = {
  // Default: Twilight Forest
  twilight: {
    name: 'Twilight Forest',
    gradient: ['#0F0C29', '#302B63', '#24243E'],
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(255, 255, 255, 0.12)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    textMuted: 'rgba(255, 255, 255, 0.4)',
    accent: '#A78BFA',
    accentSoft: 'rgba(167, 139, 250, 0.2)',
    buttonPrimary: '#7C3AED',
    buttonSecondary: 'rgba(255, 255, 255, 0.1)',
  },

  // Aurora Borealis
  aurora: {
    name: 'Aurora',
    gradient: ['#134E5E', '#71B280', '#134E5E'],
    cardBg: 'rgba(255, 255, 255, 0.1)',
    cardBorder: 'rgba(255, 255, 255, 0.15)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.75)',
    textMuted: 'rgba(255, 255, 255, 0.45)',
    accent: '#86EFAC',
    accentSoft: 'rgba(134, 239, 172, 0.2)',
    buttonPrimary: '#059669',
    buttonSecondary: 'rgba(255, 255, 255, 0.12)',
  },

  // Sunset Calm
  sunset: {
    name: 'Sunset Calm',
    gradient: ['#4A1942', '#8B2F5F', '#D76D77', '#FFAF7B'],
    cardBg: 'rgba(255, 255, 255, 0.12)',
    cardBorder: 'rgba(255, 255, 255, 0.18)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.8)',
    textMuted: 'rgba(255, 255, 255, 0.5)',
    accent: '#FCD34D',
    accentSoft: 'rgba(252, 211, 77, 0.25)',
    buttonPrimary: '#F59E0B',
    buttonSecondary: 'rgba(255, 255, 255, 0.15)',
  },

  // Midnight Ocean
  ocean: {
    name: 'Midnight Ocean',
    gradient: ['#0F2027', '#203A43', '#2C5364'],
    cardBg: 'rgba(255, 255, 255, 0.07)',
    cardBorder: 'rgba(255, 255, 255, 0.1)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    textMuted: 'rgba(255, 255, 255, 0.4)',
    accent: '#67E8F9',
    accentSoft: 'rgba(103, 232, 249, 0.2)',
    buttonPrimary: '#0891B2',
    buttonSecondary: 'rgba(255, 255, 255, 0.1)',
  },

  // Lavender Dream
  lavender: {
    name: 'Lavender Dream',
    gradient: ['#2D1B4E', '#4A2C6A', '#6B4190', '#8B5CB0'],
    cardBg: 'rgba(255, 255, 255, 0.1)',
    cardBorder: 'rgba(255, 255, 255, 0.15)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.75)',
    textMuted: 'rgba(255, 255, 255, 0.45)',
    accent: '#E9D5FF',
    accentSoft: 'rgba(233, 213, 255, 0.2)',
    buttonPrimary: '#9333EA',
    buttonSecondary: 'rgba(255, 255, 255, 0.12)',
  },

  // Zen Garden (Light theme)
  zen: {
    name: 'Zen Garden',
    gradient: ['#F5F5F0', '#EBE9E1', '#E0DED4'],
    cardBg: 'rgba(255, 255, 255, 0.9)',
    cardBorder: 'rgba(0, 0, 0, 0.08)',
    textPrimary: '#2D2D2D',
    textSecondary: 'rgba(45, 45, 45, 0.7)',
    textMuted: 'rgba(45, 45, 45, 0.4)',
    accent: '#8B7355',
    accentSoft: 'rgba(139, 115, 85, 0.15)',
    buttonPrimary: '#5C5347',
    buttonSecondary: 'rgba(0, 0, 0, 0.05)',
  },
};

export const defaultTheme = 'twilight';

export const getTheme = (themeName) => {
  return themes[themeName] || themes[defaultTheme];
};

