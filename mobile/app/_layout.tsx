import * as React from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import 'react-native-reanimated';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';
import { StatusBar } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Gunakan tema dasar bawaan Paper, lalu override warna kita
const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#252F40',
    secondary: '#a51c31',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    text: '#000000',
  },
  // Tambahkan variant default biar tidak error
  fonts: {
    ...MD3LightTheme.fonts,
    bodySmall: {
      ...MD3LightTheme.fonts.bodyMedium, // fallback ke bodyMedium
    },
  },
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <PaperProvider theme={theme}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
        <StatusBar barStyle="light-content" backgroundColor="#a51c31" />
      </ThemeProvider>
    </PaperProvider>
  );
}
