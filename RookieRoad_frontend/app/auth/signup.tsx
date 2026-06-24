import { styles } from "@/src/styles/login.styles";
import { useRouter } from "expo-router";
import { Image, Text, TextInput, TouchableOpacity, View, Animated, Dimensions } from "react-native";
import { useState, useRef } from "react";
import { register } from "@/src/api/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WarningCircleIcon } from "phosphor-react-native";
import WinterRoad from "@/src/components/winterRoad";
import OrangeButton from "@/src/components/orangeButton";

export default function SignUp() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const spin = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get("window");

  const getPasswordStrength = (pass: string) => {
    let score = 0;

    if (pass.length >= 6) score++;
    if (pass.length >= 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    return score; // 0-5
  };

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const strength = getPasswordStrength(password);

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleRegister = async () => {
    try {
      setError("");

      if (!validateEmail(email)) {
        setError("Email con formato incorrecto");
        return;
      }

      if (!username.trim()) {
        setError("El nombre de usuario es obligatorio");
        return;
      }

      if (password !== confirmPassword) {
        setError("Las contraseñas no coinciden");
        return;
      }

      if (strength < 3) {
        setError("La contraseña es demasiado débil");
        return;
      }

      const token = await register(email, username, password);

      await AsyncStorage.setItem("token", token);

      router.replace("/auth/selection");
    } catch (err) {
      setError("Error creando cuenta");
    }
  };

  const getBarColor = () => {
    if (strength <= 2) return "#b00020";
    if (strength === 3) return "#ff9800";
    return "#2e7d32";
  };

  return (
    <View style={styles.container}>
      <View style={{ width, height:220, position: "relative"}}>
        <View style={styles.cornerWrapper}>
          <Animated.Image
            source={require("../../assets/images/wheel.png")}
            style={[
              styles.cornerImage,
              { transform: [{ rotate }] }
            ]}
            resizeMode="cover"
          />
        </View>

        <WinterRoad />
      </View>
      {/* TÍTULO */}
      <Text style={styles.title}>Crear cuenta</Text>

      {/* ERROR */}
      {error ? (
        <View style={styles.errorContainer}>
          <WarningCircleIcon size={20} color="#b00020" weight="fill" />
          <Text style={{ color: "#b00020", flex: 1 }}>{error}</Text>
        </View>
      ) : null}

      {/* EMAIL */}
      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* USERNAME */}
      <TextInput
        placeholder="Nombre de usuario"
        style={styles.input}
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />

      {/* PASSWORD */}
      <TextInput
        placeholder="Contraseña"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* BARRA SEGURIDAD PASSWORD */}
      {password.length > 0 && (
        <View style={{ marginBottom: 10 }}>
          <View
            style={{
              height: 6,
              width: `${(strength / 5) * 100}%`,
              backgroundColor: getBarColor(),
              borderRadius: 10,
            }}
          />
          <Text style={{ fontSize: 12, marginTop: 4, color: getBarColor() }}>
            Seguridad:{" "}
            {strength <= 2
              ? "Débil"
              : strength === 3
              ? "Media"
              : "Fuerte"}
          </Text>
        </View>
      )}

      {/* CONFIRM PASSWORD */}
      <TextInput
        placeholder="Confirmar contraseña"
        style={styles.input}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {/* BOTÓN REGISTRAR */}
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Crear cuenta</Text>
      </TouchableOpacity>

      {/* SEPARADOR */}
      <Text style={styles.orText}>o continuar con</Text>

      {/* GOOGLE */}
      <TouchableOpacity style={styles.socialButton}>
        <Text style={styles.socialText}>Continuar con</Text>
        <Image
          source={require("@/assets/images/googleButton.png")}
          style={styles.socialIcon}
        />
      </TouchableOpacity>

      {/* APPLE */}
      <TouchableOpacity style={styles.socialButton}>
        <Text style={styles.socialText}>Continuar con</Text>
        <Image
          source={require("@/assets/images/appleButton.png")}
          style={styles.socialIcon}
        />
      </TouchableOpacity>

      {/* LINK A LOGIN */}
      <TouchableOpacity onPress={() => router.push("/auth/signin")}>
        <Text style={styles.loginText}>
          ¿Ya tienes cuenta?{" "}
          <Text style={styles.loginLink}>Inicia sesión</Text>
        </Text>
      </TouchableOpacity>

    </View>
  );
}