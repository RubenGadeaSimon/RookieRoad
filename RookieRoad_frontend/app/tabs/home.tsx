import ProfileMenu from "@/src/components/profile";
import { styles } from "@/src/styles/index.styles";
import { useRouter } from "expo-router";
import { useState, useRef, useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  UserIcon ,
  CarProfileIcon ,
  TruckIcon,
  BusIcon,
  TruckTrailerIcon,
  BicycleIcon,
} from "phosphor-react-native";
import LottieView from "lottie-react-native";

export default function HomeScreen() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const bookRef = useRef(null);
  const graphRef = useRef(null);

  useEffect(() => {
    const run = () => {
      bookRef.current?.reset();
      bookRef.current?.play();

      setTimeout(run, 3000 + Math.random() * 2000);
    };

    const timeout = setTimeout(run, 2000);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const run = () => {
      graphRef.current?.reset();
      graphRef.current?.play();

      setTimeout(run, 3000 + Math.random() * 2000);
    };

    const timeout = setTimeout(run, 2000);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const loop = () => {
      graphRef.current?.play(0, 130);
    };

    loop();
    const interval = setInterval(loop, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>

      <ProfileMenu
        visible={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.profile} onPress={() => setMenuOpen(true)}>
          <UserIcon color="#ffffff"/>
        </Text>
        <View style={styles.logoContainer}>
          <CarProfileIcon size={22} color="#ffffff" weight="fill" />
          <Text style={styles.logo}>RookieRoad</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* SALUDO */}
        <Text style={styles.greeting}>
          ¡Hola, Usuario! <Text style={styles.sub}>Día 12 de estudio</Text>
        </Text>

        {/* TEST DIARIO */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>✏️ Test Diario</Text>
          <Text style={styles.cardSub}>30 preguntas · ~15 min</Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() =>
              router.push({
                pathname: "/tabs/test",
                params: {
                  type: "RANDOM",
                  numberOfQuestions: 30,
                },
              })
            }
          >
            <Text style={styles.primaryButtonText}>Comenzar Test</Text>
          </TouchableOpacity>
        </View>

        {/* PROGRESO */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.sectionTitle}>Tu progreso general</Text>
            <Text style={styles.percent}>62%</Text>
          </View>

          {/* Barra */}
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: "62%" }]} />
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>47</Text>
              <Text style={styles.statLabel}>Tests hechos</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Días racha</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>78%</Text>
              <Text style={styles.statLabel}>Aciertos</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Temas pend.</Text>
            </View>
          </View>
        </View>

        {/* ACCIONES */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => {
              bookRef.current?.play();
              router.push("/tabs/temario")}
            }
          >
            
            <LottieView
              ref={bookRef}
              source={require("../../assets/lottie/bookFast.json")}
              loop={false}
              style={{ width: 80, height: 80 }}
            />

            <Text style={styles.actionTitle}>Temario</Text>
            <Text style={styles.actionSub}>18 temas disponibles</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => {
              graphRef.current?.play();
              router.push("/tabs/progreso")}
            }
          >
            
            <LottieView
              ref={graphRef}
              source={require("../../assets/lottie/graphFast.json")}
              loop={false}
              segments={[0, 130]}
              style={{ width: 80, height: 80 }}
            />

            <Text style={styles.actionTitle}>Progreso</Text>
            <Text style={styles.actionSub}>Ver estadísticas</Text>
          </TouchableOpacity>
        </View>

        {/* RESULTADOS */}
        <View style={styles.resultsCard}>
          <Text style={styles.sectionTitle}>Últimos resultados</Text>

          <View style={styles.resultRow}>
            <Text style={styles.resultText}>✔ Test #47 - Señales</Text>
            <Text style={styles.resultGood}>87%</Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.resultText}>✔ Test #46 - Prioridad</Text>
            <Text style={styles.resultGood}>80%</Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.resultText}>✖ Test #45 - Mecánica</Text>
            <Text style={styles.resultBad}>53%</Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}