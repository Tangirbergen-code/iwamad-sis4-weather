import { useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Theme, useTheme } from '../theme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

export function Button({ title, onPress, variant = 'primary' }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const primary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, primary ? styles.primaryLabel : styles.secondaryLabel]}>{title}</Text>
    </Pressable>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    button: {
      minHeight: 48,
      paddingHorizontal: t.spacing.lg,
      borderRadius: t.radius,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primary: { backgroundColor: t.colors.primary },
    secondary: { backgroundColor: t.colors.surface, borderWidth: 1, borderColor: t.colors.primary },
    pressed: { opacity: 0.75 },
    label: { fontFamily: t.fontFamily, fontSize: t.fontSizes.body, fontWeight: '600' },
    primaryLabel: { color: t.colors.onPrimary },
    secondaryLabel: { color: t.colors.primary },
  });
