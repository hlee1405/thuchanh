import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function NewsScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">News Stack</ThemedText>
      <ThemedText>
        This tab is wired up with its own stack navigator. Add additional news-related screens here.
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
});

