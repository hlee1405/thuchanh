import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<
    { id: string; name: string; done: boolean }[]
  >([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const json = await AsyncStorage.getItem("TASKS");
      if (json) setTasks(JSON.parse(json));
    } catch (e) {
      console.log("Load error", e);
    }
  };

  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem("TASKS", JSON.stringify(tasks));
    } catch (e) {
      console.log("Save error", e);
    }
  };

  const addTask = () => {
    if (!task.trim()) {
      Alert.alert("Lỗi", "Tên công việc không được để trống");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      name: task,
      done: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleDone = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const openEditModal = (id: string, name: string) => {
    setEditId(id);
    setEditName(name);
    setShowEditModal(true);
  };

  // Save edited task
  const saveEditedTask = () => {
    if (!editName.trim()) {
      Alert.alert("Lỗi", "Tên công việc không được để trống");
      return;
    }

    setTasks(
      tasks.map((x) =>
        x.id === editId ? { ...x, name: editName } : x
      )
    );

    setShowEditModal(false);
    setEditId(null);
    setEditName("");
  };

  const deleteTask = (id: string) => {
    Alert.alert("Xóa?", "Bạn có chắc muốn xóa công việc này?", [
      { text: "Hủy" },
      { 
        text: "Xóa", 
        onPress: () => setTasks(tasks.filter((t) => t.id !== id)),
        style: "destructive"
      },
    ]);
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.task}>
      <TouchableOpacity 
        onPress={() => toggleDone(item.id)}
        style={styles.taskContent}
      >
        <View style={[styles.checkbox, item.done && styles.checkboxDone]}>
          {item.done && <Text style={styles.checkmark}>✓</Text>}
        </View>

        <Text style={[styles.taskText, item.done && styles.taskDone]}>
          {item.name}
        </Text>
      </TouchableOpacity>

      <View style={{ flexDirection: "row", gap: 6 }}>
        <TouchableOpacity
          style={styles.btnSmall}
          onPress={() => openEditModal(item.id, item.name)}
        >
          <Text style={styles.btnSmallText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnSmall, { backgroundColor: "#ff4d4d" }]}
          onPress={() => deleteTask(item.id)}
        >
          <Text style={styles.btnSmallText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-Do App</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc..."
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity style={styles.btn} onPress={addTask}>
          <Text style={styles.btnText}>Thêm</Text>
        </TouchableOpacity>
      </View>

      {tasks.length === 0 ? (
        <Text style={styles.emptyText}>Không có công việc nào</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          style={{ marginTop: 20 }}
        />
      )}

      <Modal
        visible={showEditModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowEditModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sửa công việc</Text>

            <TextInput
              style={styles.modalInput}
              placeholder="Nhập tên mới..."
              value={editName}
              onChangeText={setEditName}
              autoFocus
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setShowEditModal(false)}
              >
                <Text style={styles.modalBtnText}>Hủy</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, styles.saveBtn]}
                onPress={saveEditedTask}
              >
                <Text style={styles.modalBtnText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#1e90ff",
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  btn: {
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  task: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#1e90ff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  taskContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#1e90ff",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  checkboxDone: {
    backgroundColor: "#1e90ff",
    borderColor: "#1e90ff",
  },
  checkmark: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  taskText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  taskDone: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  btnSmall: {
    backgroundColor: "orange",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  btnSmallText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#999",
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: "85%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#333",
  },
  modalInput: {
    borderWidth: 2,
    borderColor: "#1e90ff",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: "#f9f9f9",
  },
  modalButtons: {
    flexDirection: "row",
    gap: 10,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelBtn: {
    backgroundColor: "#ccc",
  },
  saveBtn: {
    backgroundColor: "#1e90ff",
  },
  modalBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});