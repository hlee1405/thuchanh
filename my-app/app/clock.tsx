import React, { useEffect, useState } from "react";
import {
  Alert, StyleSheet, Text, TextInput, TouchableOpacity,
  Vibration,
  View,
} from "react-native";

export default function CountdownScreen() {
  const [inputSeconds, setInputSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Hết giờ
      setIsRunning(false);
      Vibration.vibrate(500); // Rung 500ms
      Alert.alert("Thông báo", "Time's up!", [
        { text: "OK", onPress: () => setTimeLeft(0) },
      ]);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    const seconds = parseInt(inputSeconds);
    if (seconds > 0) {
      setTimeLeft(seconds);
      setIsRunning(true);
    } else {
      Alert.alert("Lỗi", "Vui lòng nhập số giây hợp lệ (> 0)");
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleResume = () => {
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(0);
    setInputSeconds("");
  };

  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đồng hồ đếm ngược</Text>

      {timeLeft === 0 && !isRunning ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Nhập số giây"
            keyboardType="numeric"
            value={inputSeconds}
            onChangeText={setInputSeconds}
            editable={!isRunning}
          />
          <TouchableOpacity style={styles.button} onPress={handleStart}>
            <Text style={styles.buttonText}>Start</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.timer}>{formatTime(timeLeft)}</Text>

          <View style={styles.buttonContainer}>
            {isRunning ? (
              <TouchableOpacity style={styles.button} onPress={handlePause}>
                <Text style={styles.buttonText}>Pause</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.button} onPress={handleResume}>
                <Text style={styles.buttonText}>Resume</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[styles.button, styles.resetButton]}
              onPress={handleReset}
            >
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  input: {
    borderWidth: 2,
    borderColor: "#007AFF",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 18,
    width: "100%",
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  timer: {
    fontSize: 72,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 40,
    fontFamily: "Courier New",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  resetButton: {
    backgroundColor: "#FF3B30",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});