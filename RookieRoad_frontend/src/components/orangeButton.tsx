import { Pressable, Text, Animated, View } from "react-native";
import { useRef } from "react";
import { styles } from "@/src/styles/index.styles";

export default function OrangeButton({ title, onPress }) {
  const fillAnim = useRef(new Animated.Value(0)).current;

  const runEffect = () => {
    fillAnim.setValue(0);

    Animated.timing(fillAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: false, // importante porque animamos width
    }).start();
  };

  const widthInterpolate = fillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <Pressable
      onPress={() => {
        runEffect();
        onPress?.();
      }}
    >
      <View style={[styles.orangeButton]}>
        
        {/* TEXTO */}
        <Text style={styles.text}>{title}</Text>

        {/* OVERLAY QUE CUBRE */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.shineOverlay,
            {
              width: widthInterpolate,
            },
          ]}
        />

      </View>
    </Pressable>
  );
}