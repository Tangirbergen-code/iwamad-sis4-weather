import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '../src/components/Button';
import { RecentList } from '../src/components/RecentList';
import { Theme, useTheme } from '../src/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');

  function search(value: string) {
    const city = value.trim();
    if (!city) {
      setMessage('Enter a city name');
      return;
    }
    setMessage('');
    router.push({ pathname: '/weather/[city]', params: { city } });
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Weather forecast</Text>
      <Text style={styles.subtitle}>Search a city to see its temperature, humidity and conditions.</Text>

      <TextInput
        value={query}
        onChangeText={(text) => {
          setQuery(text);
          if (message) setMessage('');
        }}
        onSubmitEditing={() => search(query)}
        placeholder="City, e.g. Almaty"
        placeholderTextColor={theme.colors.textMuted}
        returnKeyType="search"
        autoCapitalize="words"
        autoCorrect={false}
        accessibilityLabel="City name"
        style={[styles.input, message ? styles.inputInvalid : null]}
      />
      {message ? (
        <Text accessibilityRole="alert" style={styles.message}>
          {message}
        </Text>
      ) : null}

      <View style={styles.searchButton}>
        <Button title="Search" onPress={() => search(query)} />
      </View>

      <RecentList
        onSelect={(city: string) => {
          setQuery(city);
          search(city);
        }}
      />
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, padding: t.spacing.lg, maxWidth: 640, width: '100%', alignSelf: 'center' },
    title: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.title,
      fontWeight: '700',
    },
    subtitle: {
      color: t.colors.textMuted,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      marginTop: t.spacing.sm,
      marginBottom: t.spacing.lg,
    },
    input: {
      backgroundColor: t.colors.surface,
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      minHeight: 52,
      paddingHorizontal: t.spacing.md,
      borderRadius: t.radius,
      borderWidth: 1,
      borderColor: t.colors.border,
    },
    inputInvalid: { borderColor: t.colors.error },
    message: {
      color: t.colors.error,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.small,
      marginTop: t.spacing.sm,
    },
    searchButton: { marginTop: t.spacing.md, marginBottom: t.spacing.lg },
  });
