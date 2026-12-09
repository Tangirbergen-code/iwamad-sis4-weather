// Part C – Storage. The list under the search: tap = search again, long-press = remove.
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useRecentSearches } from '../storage/RecentSearchesContext';
import { Theme, useTheme } from '../theme';

type Props = {
  onSelect: (city: string) => void;
};

export function RecentList({ onSelect }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const { recent, remove } = useRecentSearches();

  if (recent.length === 0) return null;

  return (
    <View>
      <Text accessibilityRole="header" style={styles.heading}>
        Recent searches
      </Text>
      <Text style={styles.hint}>Tap a city to search again, long-press to remove it.</Text>
      {recent.map((city) => (
        <Pressable
          key={city}
          accessibilityRole="button"
          accessibilityLabel={city}
          accessibilityHint="Long-press to remove"
          onPress={() => onSelect(city)}
          onLongPress={() => remove(city)}
          style={({ pressed }) => [styles.item, pressed && styles.pressed]}
        >
          <Text style={styles.city}>{city}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    heading: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.large,
      fontWeight: '700',
    },
    hint: {
      color: t.colors.textMuted,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.small,
      marginTop: t.spacing.xs,
      marginBottom: t.spacing.sm,
    },
    item: {
      backgroundColor: t.colors.surface,
      borderColor: t.colors.border,
      borderWidth: 1,
      borderRadius: t.radius,
      paddingVertical: t.spacing.md,
      paddingHorizontal: t.spacing.md,
      marginBottom: t.spacing.sm,
    },
    pressed: { opacity: 0.6 },
    city: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
    },
  });
