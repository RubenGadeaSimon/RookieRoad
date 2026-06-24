import Carousel from "@/src/components/carousel";
import { styles } from "@/src/styles/login.styles";
import { useRouter } from "expo-router";
import { Pressable, Text, TouchableOpacity, View, Animated } from "react-native";
import React, { useEffect, useRef } from "react";

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      <Carousel />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/auth/signup")}
      >
        <Text style={styles.buttonText}>EMPEZAR AHORA</Text>
      </TouchableOpacity>

      <View style={styles.loginRow}>
        <Text style={styles.loginText}>
          ¿Ya tienes una cuenta?
        </Text>

        <Pressable onPress={() => router.push("/auth/signin")}>
          {({ pressed }) => (
            <Text
              style={[
                styles.loginLink,
                pressed && { color: "#999999" }
              ]}
            >
              Inicia sesión
            </Text>
          )}
        </Pressable>
      </View>

    </View>
  );
}
