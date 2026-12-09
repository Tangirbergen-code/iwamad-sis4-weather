import { Platform, useColorScheme } from 'react-native';

// One place for the whole look: colours, font sizes, a font and spacing.
// Screens never type a colour or a font size - they read them from useTheme().

export type Theme = {
  dark: boolean;
  colors: {
    background: string; // screen background
    surface: string; // cards, header, input
    text: string;
    textMuted: string;
    primary: string; // buttons, links, spinner
    onPrimary: string; // text on a primary button
    border: string;
    error: string;
  };
  fontFamily: string;
  fontSizes: { small: number; body: number; large: number; title: number; display: number };
  spacing: { xs: number; sm: number; md: number; lg: number; xl: number };
  radius: number;
};

const fontFamily = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif-medium',
  default: "'Trebuchet MS', 'Segoe UI', Roboto, Helvetica, sans-serif",
}) as string;

const shared = {
  fontFamily,
  fontSizes: { small: 14, body: 17, large: 20, title: 28, display: 72 },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 },
  radius: 14,
};

// Daytime sky: pale blue background, white cards, deep blue accent.
export const lightTheme: Theme = {
  ...shared,
  dark: false,
  colors: {
    background: '#E8F3FC',
    surface: '#FFFFFF',
    text: '#0B2540',
    textMuted: '#46607A',
    primary: '#0B62B0',
    onPrimary: '#FFFFFF',
    border: '#B9D2E6',
    error: '#B3261E',
  },
};

// Night sky: navy background, lighter cards, bright sky-blue accent.
export const darkTheme: Theme = {
  ...shared,
  dark: true,
  colors: {
    background: '#0A1626',
    surface: '#122338',
    text: '#E9F2FB',
    textMuted: '#9CB3CA',
    primary: '#62B8FF',
    onPrimary: '#06213A',
    border: '#2A425D',
    error: '#FF8F86',
  },
};

// Follows the phone's light / dark setting.
export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme;
}
