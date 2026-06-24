import { styles } from "@/src/styles/login.styles";
import { Image, Text, TextInput, TouchableOpacity, View, Animated, Dimensions  } from "react-native";
import { useState, useEffect, useRef } from "react";
import { login } from "@/src/api/auth";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WarningCircleIcon } from "phosphor-react-native";
import WinterRoad from "@/src/components/winterRoad";

export default function SignIn() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [error, setError] = useState("");
  const spin = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get("window");

  useEffect(() => {
    Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 20000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  
  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        router.replace("/tabs/home");
      }
    };

    checkToken();
  }, []);

  const handleLogin = async () => {
    try {
      setError(""); 

      const token = await login(email, password);

      await AsyncStorage.setItem("token", token);

      console.log("TOKEN GUARDADO");

      router.replace("/tabs/home");
    } catch (err) {
      console.log("ERROR LOGIN:", err);
      setError("Email o contraseña incorrectos");
    }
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
      <Text style={styles.title}>Iniciar sesión</Text>

      {/* ERROR INICIO */}
      {error ? (
        <View style={styles.errorContainer}>
          <WarningCircleIcon 
            size={20} 
            color="#b00020" 
            style={ styles.errorIcon } 
            weight="fill"
          />
          <Text style={{ color: "#b00020", flex: 1 }}>
            {error}
          </Text>
        </View>
      ) : null}

      {/* EMAIL */}
      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      {/* PASSWORD */}
      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      {/* BOTÓN ACCEDER */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Acceder</Text>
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

      {/* LINK A CREAR CUENTA */}
      <TouchableOpacity onPress={() => router.push("/auth/signup")}>
        <Text style={styles.loginText}>
          ¿No tienes cuenta?{" "}
          <Text style={styles.loginLink}>Crear cuenta</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}