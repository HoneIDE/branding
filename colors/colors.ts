/**
 * Hone Brand Colors — TypeScript
 * https://github.com/nicehone/brand
 */

export const HoneColors = {
  // Primary brand
  teal: '#00D4AA',
  cyan: '#00B4D8',
  blue: '#0077B6',
  mint: '#00FFD0',

  // Brand gradient (CSS)
  gradient: 'linear-gradient(135deg, #00D4AA 0%, #00B4D8 50%, #0077B6 100%)',

  dark: {
    bg: '#0D1117',
    surface: '#161B22',
    elevated: '#1C2128',
    border: '#30363D',
    borderMuted: '#21262D',
    text: '#E6EDF3',
    textSecondary: '#8B949E',
    textTertiary: '#484F58',
  },

  light: {
    bg: '#FFFFFF',
    surface: '#F6F8FA',
    elevated: '#EAEEF2',
    border: '#D0D7DE',
    borderMuted: '#D8DEE4',
    text: '#1F2328',
    textSecondary: '#656D76',
    textTertiary: '#8B949E',
  },

  semantic: {
    success: '#3FB950',
    warning: '#D29922',
    error: '#F85149',
    info: '#58A6FF',
  },
} as const;

export type HoneColorToken = typeof HoneColors;
export default HoneColors;
