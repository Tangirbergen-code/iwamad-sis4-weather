import { Link, Stack } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Theme, useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={styles.screen}>
        <Text style={styles.title}>Page not found</Text>
        <Text style={styles.text}>This page does not exist.</Text>
        <Link href="/" replace style={styles.link}>
          Back to the search
        </Link>
      </View>
    </>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: t.spacing.lg },
    title: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.title,
      fontWeight: '700',
    },
    text: {
      color: t.colors.textMuted,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      marginTop: t.spacing.sm,
    },
    link: {
      color: t.colors.primary,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      fontWeight: '600',
      marginTop: t.spacing.lg,
      paddingVertical: t.spacing.sm,
    },
  });
