import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  Modal,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SCREEN_HEIGHT = Dimensions.get("window").height;

export default function ImageGalleryApp() {
  const images = [
    { id: "1", url: "https://picsum.photos/300/300?random=1" },
    { id: "2", url: "https://picsum.photos/300/300?random=2" },
    { id: "3", url: "https://picsum.photos/300/300?random=3" },
    { id: "4", url: "https://picsum.photos/300/300?random=4" },
    { id: "5", url: "https://picsum.photos/300/300?random=5" },
    { id: "6", url: "https://picsum.photos/300/300?random=6" },
    { id: "7", url: "https://picsum.photos/300/300?random=7" },
    { id: "8", url: "https://picsum.photos/300/300?random=8" },
    { id: "9", url: "https://picsum.photos/300/300?random=9" },
    { id: "10", url: "https://picsum.photos/300/300?random=10" },
    { id: "11", url: "https://picsum.photos/300/300?random=11" },
    { id: "12", url: "https://picsum.photos/300/300?random=12" },
  ];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const scrollViewRef = useRef<FlatList>(null);
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderRelease: (evt, gestureState) => {
        const { dx } = gestureState;

        if (dx > 50) {
          // Vuốt sang phải → ảnh trước
          if (selectedImageIndex > 0) {
            setSelectedImageIndex(selectedImageIndex - 1);
          }
        } else if (dx < -50) {
          // Vuốt sang trái → ảnh tiếp
          if (selectedImageIndex < images.length - 1) {
            setSelectedImageIndex(selectedImageIndex + 1);
          }
        }

        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
      onPanResponderMove: (evt, gestureState) => {
        translateX.setValue(gestureState.dx);
      },
    })
  ).current;

  const openImageModal = (index: number) => {
    setSelectedImageIndex(index);
    setShowModal(true);
  };

  const renderGridItem = ({ item, index }: any) => (
    <TouchableOpacity
      style={styles.gridItem}
      onPress={() => openImageModal(index)}
    >
      <Image
        source={{ uri: item.url }}
        style={styles.gridImage}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thư viện hình ảnh</Text>

      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        renderItem={renderGridItem}
        numColumns={3}
        scrollEnabled={true}
      />

      {/* Full-Screen Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setShowModal(false)}
          >
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>

          {/* Image Counter */}
          <Text style={styles.counter}>
            {selectedImageIndex + 1} / {images.length}
          </Text>

          {/* Swipeable Image */}
          <Animated.View
            style={[
              styles.imageWrapper,
              { transform: [{ translateX }] },
            ]}
            {...panResponder.panHandlers}
          >
            <Image
              source={{ uri: images[selectedImageIndex].url }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          </Animated.View>

          {/* Navigation Buttons */}
          <View style={styles.navButtons}>
            <TouchableOpacity
              style={styles.navBtn}
              onPress={() => {
                if (selectedImageIndex > 0) {
                  setSelectedImageIndex(selectedImageIndex - 1);
                }
              }}
              disabled={selectedImageIndex === 0}
            >
              <Text style={styles.navBtnText}>← Trước</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navBtn}
              onPress={() => {
                if (selectedImageIndex < images.length - 1) {
                  setSelectedImageIndex(selectedImageIndex + 1);
                }
              }}
              disabled={selectedImageIndex === images.length - 1}
            >
              <Text style={styles.navBtnText}>Tiếp →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
    color: "#333",
  },
  gridItem: {
    flex: 1,
    margin: 5,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  gridImage: {
    width: "100%",
    height: 120,
    borderRadius: 8,
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  closeBtn: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeBtnText: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
  },
  counter: {
    position: "absolute",
    top: 40,
    left: 20,
    fontSize: 16,
    color: "#fff",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  imageWrapper: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.7,
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
  navButtons: {
    position: "absolute",
    bottom: 40,
    flexDirection: "row",
    gap: 20,
  },
  navBtn: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#fff",
  },
  navBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});