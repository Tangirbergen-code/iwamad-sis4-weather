import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useCityWeather } from '../../src/api/useWeather';
import { Button } from '../../src/components/Button';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { Theme, useTheme } from '../../src/theme';

export default function WeatherScreen() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const params = useLocalSearchParams<{ city: string }>();
  const name = (Array.isArray(params.city) ? params.city[0] : params.city) ?? '';

  const { data, isPending, isError, error, refetch, isRefetching, fetchStatus } = useCityWeather(name);
  const { add } = useRecentSearches();

  // In a browser that is offline TanStack Query pauses the request instead of failing it,
  // so a paused first request is shown as a network error (with Retry), not as endless loading.
  const offline = isPending && fetchStatus === 'paused';

  // Only a city that was found is saved, under the name Open-Meteo gives it.
  useEffect(() => {
    if (data) add(data.city.name);
  }, [data]);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  let content;
  if (isPending && !offline) {
    content = (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.status}>Loading weather</Text>
      </View>
    );
  } else if (data) {
    content = (
      <View style={styles.card}>
        <Text style={styles.cityName}>{data.city.name}</Text>
        <Text style={styles.temperature}>{Math.round(data.temperature)}°C</Text>
        <Text style={styles.condition}>{describeWeather(data.weatherCode)}</Text>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Humidity</Text>
          <Text style={styles.rowValue}>{data.humidity}%</Text>
        </View>
        {isError ? <Text style={styles.refreshError}>Could not load the weather</Text> : null}
      </View>
    );
  } else if (isError && error.message === 'City not found') {
    content = (
      <View style={styles.center}>
        <Text style={styles.status}>City not found</Text>
        <Text style={styles.hint}>We could not find “{name}”. Check the spelling and try again.</Text>
        <View style={styles.action}>
          <Button title="Back to search" onPress={goBack} />
        </View>
      </View>
    );
  } else {
    content = (
      <View style={styles.center}>
        <Text style={styles.status}>Could not load the weather</Text>
        <Text style={styles.hint}>Check your connection and try again.</Text>
        <View style={styles.action}>
          <Button title="Retry" onPress={() => refetch()} />
        </View>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: data?.city.name ?? name }} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => void refetch()}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
            progressBackgroundColor={theme.colors.surface}
          />
        }
      >
        {content}
      </ScrollView>
    </>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    scroll: {
      flexGrow: 1,
      padding: t.spacing.lg,
      maxWidth: 640,
      width: '100%',
      alignSelf: 'center',
    },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: t.spacing.sm },
    status: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.large,
      fontWeight: '600',
      textAlign: 'center',
      marginTop: t.spacing.sm,
    },
    hint: {
      color: t.colors.textMuted,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      textAlign: 'center',
    },
    action: { marginTop: t.spacing.md, alignSelf: 'stretch' },
    card: {
      backgroundColor: t.colors.surface,
      borderRadius: t.radius,
      borderWidth: 1,
      borderColor: t.colors.border,
      padding: t.spacing.lg,
      alignItems: 'center',
    },
    cityName: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.title,
      fontWeight: '700',
      textAlign: 'center',
    },
    temperature: {
      color: t.colors.primary,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.display,
      fontWeight: '300',
      marginTop: t.spacing.md,
    },
    condition: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.large,
    },
    divider: {
      alignSelf: 'stretch',
      height: 1,
      backgroundColor: t.colors.border,
      marginVertical: t.spacing.lg,
    },
    row: { alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'space-between' },
    rowLabel: { color: t.colors.textMuted, fontFamily: t.fontFamily, fontSize: t.fontSizes.body },
    rowValue: {
      color: t.colors.text,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      fontWeight: '600',
    },
    refreshError: {
      color: t.colors.error,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.small,
      marginTop: t.spacing.md,
    },
  });
