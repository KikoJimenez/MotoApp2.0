export const colors = {
  background: '#1C1C1E',
  surface: '#2C2C2E',
  surfaceAlt: '#3A3A3C',
  accent: '#FFD60A',
  accentPressed: '#CCA800',
  textPrimary: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textMuted: '#8E8E93',
  danger: '#FF453A',
  success: '#32D74B',
  border: '#3A3A3C',
};

export const typography = {
  h1: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  numeric: {
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  numericLarge: {
    fontFamily: 'monospace',
    fontSize: 28,
    fontWeight: '700',
    color: colors.accent,
  },
  numericSmall: {
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: '400',
    color: colors.textSecondary,
  },
  body: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textSecondary,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};
