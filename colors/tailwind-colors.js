/**
 * Hone Brand Colors — Tailwind CSS Plugin
 * https://github.com/nicehone/brand
 *
 * Usage in tailwind.config.js:
 *   const honeColors = require('@honeide/brand/colors/tailwind-colors');
 *   module.exports = {
 *     theme: { extend: { colors: honeColors } }
 *   };
 *
 * Then use: bg-hone-teal, text-hone-dark-text, border-hone-dark-border, etc.
 */

module.exports = {
  hone: {
    // Primary brand
    teal: '#00D4AA',
    cyan: '#00B4D8',
    blue: '#0077B6',
    mint: '#00FFD0',

    // Dark theme
    dark: {
      bg: '#0D1117',
      surface: '#161B22',
      elevated: '#1C2128',
      border: '#30363D',
      'border-muted': '#21262D',
      text: '#E6EDF3',
      'text-secondary': '#8B949E',
      'text-tertiary': '#484F58',
    },

    // Light theme
    light: {
      bg: '#FFFFFF',
      surface: '#F6F8FA',
      elevated: '#EAEEF2',
      border: '#D0D7DE',
      'border-muted': '#D8DEE4',
      text: '#1F2328',
      'text-secondary': '#656D76',
      'text-tertiary': '#8B949E',
    },

    // Semantic
    success: '#3FB950',
    warning: '#D29922',
    error: '#F85149',
    info: '#58A6FF',
  },
};
