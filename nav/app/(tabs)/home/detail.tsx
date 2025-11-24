import { useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeDetailScreen() {
  const { id, title, summary } = useLocalSearchParams<{
    id: string;
    title: string;
    summary: string;
  }>();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type='mono'>{`Article #${id}`}</ThemedText>
      <ThemedText type="title" style={styles.heading}>
        {title}
      </ThemedText>
      <ThemedText>{summary}</ThemedText>
      <ThemedText style={styles.meta}>
        This detail screen is inside the Home stack and receives params via router.push.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  heading: {
    marginTop: 12,
  },
  meta: {
    marginTop: 24,
  },
});

