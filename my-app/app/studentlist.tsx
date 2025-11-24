import React from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StudentListScreen() {
  const students = Array.from({ length: 20 }, (_, index) => ({
    id: index + 1,
    name: `Sinh viên ${index + 1}`,
    age: 18 + (index % 5),
    class: `Lớp ${index % 3 + 1}`
  }));

  const handlePress = (name: string) => {
    Alert.alert("Thông tin sinh viên", `${name}`);
  };

  const renderItem = ({ item }: { item: { id: number; name: string; age: number; class: string } }) => (
    <TouchableOpacity 
      style={styles.item} 
      onPress={() => handlePress(item.name)}
      activeOpacity={0.7}
    >
      <Text style={styles.name}>Tên: {item.name}</Text>
      <Text style={styles.info}>Tuổi: {item.age}</Text>
      <Text style={styles.info}>Lớp: {item.class}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách sinh viên</Text>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  item: {
    padding: 14,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: "#fff",
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  name: {
    fontWeight: "bold",
    marginBottom: 4,
    fontSize: 16,
    color: "#333",
  },
  info: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
});