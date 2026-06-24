import { styles } from "@/src/styles/temario.styles";
import { ScrollView, Text, View } from "react-native";

export default function TemarioScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>🚗 RookieRoad</Text>
      </View>

      <Text style={styles.title}>Temario</Text>
      <Text style={styles.subtitle}>
        Estudia los temas de conducción a tu ritmo
      </Text>

      {/* TOP CARDS */}
      <View style={styles.cardHighlight}>
        <Text style={styles.cardTitle}>⭐ Tema recomendado</Text>
        <Text style={styles.cardMain}>Prioridad de paso</Text>
      </View>

      <View style={styles.cardSoft}>
        <Text>👁 Último tema visto</Text>
        <Text style={styles.bold}>Señales de tráfico</Text>
      </View>

      <View style={styles.cardSoft}>
        <Text>⚠ Más fallado en test</Text>
        <Text style={styles.bold}>Normas de circulación</Text>
      </View>

      {/* TODOS LOS TEMAS */}
      <Text style={styles.section}>Todos los temas</Text>

      {topics.map((t, i) => (
        <View key={i} style={styles.topicCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bold}>{t.title}</Text>
            <Text style={styles.small}>{t.subtitle}</Text>

            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${t.progress}%` }]} />
            </View>
          </View>

          <Text style={styles.percent}>{t.progress}%</Text>
        </View>
      ))}

    </ScrollView>
  );
}

const topics = [
  { title: "Señales de tráfico", subtitle: "12 lecciones", progress: 75 },
  { title: "Normas de circulación", subtitle: "10 lecciones", progress: 40 },
  { title: "Prioridad de paso", subtitle: "8 lecciones", progress: 25 },
  { title: "Seguridad vial", subtitle: "9 lecciones", progress: 60 },
  { title: "Mecánica básica", subtitle: "6 lecciones", progress: 0 },
];