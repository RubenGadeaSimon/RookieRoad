import { useEffect, useRef } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";
type Props = {
  score: number;
  total: number;
  onFinish: () => void;
};

export default function TestResultOverlay({ score, total, onFinish }: Props) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage >= 90) return "🔥 Eres imparable";
    if (percentage >= 70) return "💪 Muy buen nivel";
    if (percentage >= 50) return "👍 Vas por buen camino";
    return "📚 Hay que seguir practicando";
  };

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.85)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View
        style={{
          transform: [{ scale }],
          opacity,
          alignItems: "center",
          padding: 30,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#fff",
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          {getMessage()}
        </Text>

        <Text style={{ color: "#fff", fontSize: 18, marginBottom: 30 }}>
          Has acertado {score} / {total}
        </Text>

        <TouchableOpacity
          onPress={onFinish}
          style={{
            backgroundColor: "#E89B5B",
            paddingHorizontal: 25,
            paddingVertical: 12,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            Finalizar
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}