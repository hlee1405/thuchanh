import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const API_KEY = "3d2d08aacc118ffb1063b36d09d6ec71";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Vui lòng nhập tên thành phố");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric&lang=vi`
      );

      if (!res.ok) {
        if (res.status === 404) setError("Không tìm thấy thành phố");
        else setError("Lỗi khi gọi API");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setWeather(data);
    } catch (e) {
      setError("Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  const iconFor = (desc: string) => {
    const d = desc.toLowerCase();
    if (d.includes("rain")) return "🌧️";
    if (d.includes("cloud")) return "☁️";
    if (d.includes("clear")) return "☀️";
    if (d.includes("snow")) return "❄️";
    return "🌤️";
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Ứng dụng thời tiết</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Nhập thành phố"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={fetchWeather}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.btn} onPress={fetchWeather}>
          <Text style={styles.btnText}>Tìm</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1e90ff" />
        </View>
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : weather ? (
        <View style={styles.card}>
          <Text style={styles.city}>
            {weather.name}, {weather.sys?.country}
          </Text>

          <Text style={styles.temp}>
            {Math.round(weather.main.temp)}°C {iconFor(weather.weather[0].main)}
          </Text>

          <Text style={styles.desc}>
            {weather.weather[0].main} — {weather.weather[0].description}
          </Text>

          <View style={styles.detailsRow}>
            <Text style={styles.detail}>Độ ẩm: {weather.main.humidity}%</Text>
            <Text style={styles.detail}>Gió: {weather.wind.speed} m/s</Text>
          </View>
        </View>
      ) : (
        <Text style={styles.hint}>Nhập tên thành phố và nhấn "Tìm"</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: "#fafafa",
  },
  btn: {
    width: 72,
    height: 44,
    backgroundColor: "#1e90ff",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "600" },
  center: { marginTop: 30, alignItems: "center" },
  error: {
    color: "#d32f2f",
    textAlign: "center",
    marginTop: 16,
  },
  card: {
    marginTop: 18,
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#f6f9ff",
    alignItems: "center",
  },
  city: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  temp: { fontSize: 40, fontWeight: "800", color: "#1e90ff" },
  desc: { fontSize: 14, color: "#555", marginTop: 8, textAlign: "center" },
  detailsRow: {
    flexDirection: "row",
    marginTop: 12,
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 12,
  },
  detail: { fontSize: 14, color: "#444" },
  hint: { textAlign: "center", color: "#888", marginTop: 24 },
});