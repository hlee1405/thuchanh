import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ArticleListApp() {
  const [articles, setArticles] = useState<any[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");

  const fetchArticles = async (pageNum: number = 1) => {
    try {
      setError("");
      const start = (pageNum - 1) * 10;
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=10`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch articles");
      }

      const data = await response.json();

      if (data.length === 0) {
        setHasMore(false);
        return;
      }

      if (pageNum === 1) {
        setArticles(data);
        setFilteredArticles(data);
      } else {
        setArticles((prev) => [...prev, ...data]);
        setFilteredArticles((prev) => [...prev, ...data]);
      }

      setPage(pageNum);
      setHasMore(data.length === 10);
    } catch (err) {
      setError("Lỗi: " + (err as Error).message);
      Alert.alert("Lỗi", "Không thể tải bài viết");
    }
  };

  const loadMore = async () => {
    if (!loading && !loadingMore && hasMore) {
      setLoadingMore(true);
      await fetchArticles(page + 1);
      setLoadingMore(false);
    }
  };

  const reload = async () => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    setSearchText("");
    await fetchArticles(1);
    setRefreshing(false);
  };

  const handleSearch = (text: string) => {
    setSearchText(text);

    if (text.trim() === "") {
      setFilteredArticles(articles);
    } else {
      const filtered = articles.filter(
        (article) =>
          article.title.toLowerCase().includes(text.toLowerCase()) ||
          article.body.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredArticles(filtered);
    }
  };

  React.useEffect(() => {
    fetchArticles(1);
  }, []);

  const renderArticleItem = ({ item, index }: any) => (
    <View style={styles.articleCard}>
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{index + 1}</Text>
      </View>
      <View style={styles.articleContent}>
        <Text style={styles.articleTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.articleBody} numberOfLines={3}>
          {item.body}
        </Text>
        <View style={styles.articleFooter}>
          <Text style={styles.articleId}>ID: {item.id}</Text>
          <Text style={styles.articleUser}>User ID: {item.userId}</Text>
        </View>
      </View>
    </View>
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="large" color="#1e90ff" />
        <Text style={styles.loadingText}>Đang tải thêm...</Text>
      </View>
    );
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {searchText ? "❌ Không tìm thấy bài viết" : "Chưa có bài viết"}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách bài viết</Text>

      {/* Search Box */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm bài viết..."
          value={searchText}
          onChangeText={handleSearch}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.reloadBtn} onPress={reload}>
          <Text style={styles.reloadBtnText}>🔄</Text>
        </TouchableOpacity>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {loading && page === 1 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1e90ff" />
          <Text style={styles.loadingText}>Đang tải bài viết...</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={filteredArticles}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderArticleItem}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            ListEmptyComponent={renderEmptyList}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={reload}
                colors={["#1e90ff"]}
              />
            }
            scrollEventThrottle={16}
          />

          <View style={styles.infoFooter}>
            <Text style={styles.infoText}>
              Đang hiển thị {filteredArticles.length} bài viết
              {searchText && ` (Tìm: "${searchText}")`}
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    paddingVertical: 16,
    color: "#333",
    backgroundColor: "#fff",
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    gap: 8,
  },
  searchInput: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#1e90ff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: "#f9f9f9",
  },
  reloadBtn: {
    backgroundColor: "#1e90ff",
    width: 44,
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  reloadBtnText: {
    fontSize: 20,
  },
  errorContainer: {
    backgroundColor: "#ffe6e6",
    marginHorizontal: 12,
    marginTop: 8,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#ff4d4d",
  },
  errorText: {
    fontSize: 14,
    color: "#d32f2f",
    fontWeight: "600",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#1e90ff",
    fontWeight: "600",
  },
  articleCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginVertical: 8,
    borderRadius: 10,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  numberBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1e90ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  numberText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  articleContent: {
    flex: 1,
  },
  articleTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 6,
    lineHeight: 20,
  },
  articleBody: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
    marginBottom: 8,
  },
  articleFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  articleId: {
    fontSize: 11,
    color: "#999",
    fontWeight: "600",
  },
  articleUser: {
    fontSize: 11,
    color: "#999",
    fontWeight: "600",
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 18,
    color: "#999",
    textAlign: "center",
  },
  infoFooter: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    alignItems: "center",
  },
  infoText: {
    fontSize: 13,
    color: "#666",
    fontWeight: "600",
  },
});