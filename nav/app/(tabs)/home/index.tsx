import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Article = {
  id: string;
  title: string;
  summary: string;
};

const articles: Article[] = [
  {
    id: '1',
    title: 'React Native 0.76 Released',
    summary: 'New architecture improvements plus smaller bundle sizes.',
  },
  {
    id: '2',
    title: 'Expo SDK 52 Highlights',
    summary: 'Faster builds, better dev menus, and more web parity.',
  },
  {
    id: '3',
    title: 'Navigation Patterns 2025',
    summary: 'Stack + tabs combo for predictable mobile UX.',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const handlePress = (item: Article) => {
    router.push({
      pathname: '/(tabs)/home/detail',
      params: { id: item.id, title: item.title, summary: item.summary },
    });
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>
        Latest Highlights
      </ThemedText>
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => handlePress(item)}>
            <ThemedText type="subtitle">{item.title}</ThemedText>
            <ThemedText numberOfLines={2}>{item.summary}</ThemedText>
            <ThemedText type="link" style={styles.detailLink}>
              See detail →
            </ThemedText>
          </Pressable>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  separator: {
    height: 12,
  },
  detailLink: {
    marginTop: 8,
  },
});

