import { styles } from "@/src/styles/profile.styles";
import { useEffect, useRef } from "react";
import { Animated, Dimensions, Text, TouchableOpacity, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { UserIcon, QuestionIcon, SignOutIcon, XIcon } from "phosphor-react-native";

const { width } = Dimensions.get("window");

export default function ProfileMenu({ visible, onClose }: any) {
  const translateX = useRef(new Animated.Value(-width)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    router.replace("/auth/login");
  };

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: -width,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      
      {/* FONDO OSCURO */}
      <TouchableOpacity style={styles.backdrop} onPress={onClose} />

      {/* MENU DESLIZANTE */}
      <Animated.View
        style={[
          styles.menu,
          { transform: [{ translateX }],
          },
        ]}
      >

        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <XIcon size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <UserIcon size={22} color="#333" weight="regular" />
          <Text style={styles.itemText}>Cuenta</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <QuestionIcon size={22} color="#333" weight="regular" />
          <Text style={styles.itemText}>Ayuda</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={handleLogout}>
          <SignOutIcon size={22} color="red" weight="regular" />
          <Text style={[styles.itemText, { color: "red" }]}>
            Cerrar sesión
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}