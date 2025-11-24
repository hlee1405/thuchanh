import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ paddingTop: 50, paddingLeft: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Trang chủ</Text>
      <Link
        href="/login"
        style={{ fontSize: 18, color: "blue", marginTop: 20 }}
      >
        Login
      </Link>

      <Link
        href="/studentlist"
        style={{ fontSize: 18, color: "blue", marginTop: 20 }}
      >
        Student List
      </Link>

      <Link
        href="/clock"
        style={{ fontSize: 18, color: "blue", marginTop: 20 }}
      >
        Đồng hồ đếm ngược
      </Link>

      <Link
        href="/todo"
        style={{ fontSize: 18, color: "blue", marginTop: 20 }}
      >
        Ứng dụng todo
      </Link>

      <Link
        href="/image"
        style={{ fontSize: 18, color: "blue", marginTop: 20 }}
      >
        Ứng dụng xem hình ảnh
      </Link>

      <Link
        href="/weather"
        style={{ fontSize: 18, color: "blue", marginTop: 20 }}
      >
        Ứng dụng xem thời tiết
      </Link>

      <Link
        href="/write"
        style={{ fontSize: 18, color: "blue", marginTop: 20 }}
      >
        Danh sách bài viết
      </Link>
    </View>
  );
}
